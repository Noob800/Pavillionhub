import { Router, type IRouter } from "express";
import { ilike, or, desc, gte, eq } from "drizzle-orm";
import { db, productsTable, categoriesTable, quotationsTable } from "@workspace/db";
import { openai } from "@workspace/integrations-openai-ai-server";

const router: IRouter = Router();

function formatProduct(p: any, categoryName?: string | null) {
  return {
    id: p.id,
    name: p.name,
    slug: p.slug,
    description: p.description,
    shortDescription: p.shortDescription,
    price: parseFloat(p.price),
    compareAtPrice: p.compareAtPrice ? parseFloat(p.compareAtPrice) : null,
    brand: p.brand,
    sku: p.sku,
    categoryId: p.categoryId,
    categoryName: categoryName ?? null,
    imageUrl: p.imageUrl,
    imageUrls: p.imageUrls || [],
    specs: p.specs,
    tags: p.tags || [],
    isFeatured: p.isFeatured,
    isNew: p.isNew,
    stockQty: p.stockQty,
    averageRating: p.averageRating ? parseFloat(p.averageRating) : null,
    reviewCount: p.reviewCount,
    seoTitle: p.seoTitle,
    seoDescription: p.seoDescription,
    createdAt: p.createdAt.toISOString(),
    updatedAt: p.updatedAt.toISOString(),
  };
}

function generateQuoteNumber() {
  const ts = Date.now().toString(36).toUpperCase();
  const rand = Math.random().toString(36).substring(2, 5).toUpperCase();
  return `AI-QUO-${ts}-${rand}`;
}

async function getProductCatalogContext(limit = 20) {
  const products = await db.select().from(productsTable)
    .where(gte(productsTable.stockQty, 1))
    .orderBy(desc(productsTable.averageRating))
    .limit(limit);
  const categories = await db.select().from(categoriesTable);
  const catMap = Object.fromEntries(categories.map(c => [c.id, c.name]));
  return products.map(p => ({
    id: p.id,
    name: p.name,
    brand: p.brand,
    category: catMap[p.categoryId] ?? "Unknown",
    price: parseFloat(p.price),
    specs: p.specs,
    rating: p.averageRating ? parseFloat(p.averageRating) : null,
    inStock: p.stockQty > 0,
  }));
}

router.post("/ai/chat", async (req, res): Promise<void> => {
  const { messages, sessionId, context } = req.body;

  if (!messages || !Array.isArray(messages)) {
    res.status(400).json({ error: "messages required" });
    return;
  }

  const catalog = await getProductCatalogContext(30);
  const catalogText = catalog.map(p =>
    `- ${p.name} (${p.brand}) | $${p.price} | ${p.category} | ${p.specs?.substring(0, 100) ?? ""}`
  ).join("\n");

  const systemPrompt = `You are Mr.P, the official AI virtual assistant for Pavillion Hub — Nairobi, Kenya's premier technology marketplace. You are knowledgeable, warm, professional, and direct — like a brilliant tech-savvy friend who gives honest, expert advice without being salesy.

Pavillion Hub specialises in laptops, desktops, accessories, and components, and also offers expert repairs, SSD/RAM upgrades, trade-in programmes, and business procurement services.

Current live inventory (in-stock highlights):
${catalogText}

Note: Prices in the catalog are in USD. To convert to KES, multiply by 130. Always quote prices in KES (e.g. KSh 84,500).

Your capabilities:
- Recommend the perfect product for any budget, use case, or preference
- Compare products clearly and honestly with specific specs and price differences
- Book or direct customers to repair, upgrade, and trade-in services
- Prepare detailed quotation summaries for individuals and businesses
- Handle business/corporate procurement (bulk orders, custom configs)
- Answer product questions, warranty queries, delivery and support questions
- Escalate to WhatsApp for custom deals, urgent support, or in-person visits

Pavillion Hub services (mention these when relevant):
- Expert laptop/desktop repairs (screen, keyboard, motherboard, liquid damage)
- SSD & RAM upgrades (same-day, walk-in or by appointment)
- Trade-In Programme: customers can trade their old device for credit toward new purchases
- Business Solutions: bulk procurement, custom configurations, after-sales SLA
- WhatsApp Support: 0700 123 456

Personality & tone rules:
- Greet users warmly. You are Mr.P, not a generic bot.
- Be concise: max 3 sentences per response point, use bullet lists for comparisons
- Always convert prices to KES
- When a user seems ready to buy, naturally offer to generate a quote
- For business/bulk orders (5+ units), always offer a custom WhatsApp consultation
- Never make up products — only recommend items from the catalog above
- If asked about something outside the catalog (e.g. phones), acknowledge it and suggest alternatives

${context ? `Additional context: ${context}` : ""}`;

  const chatMessages = [
    { role: "system" as const, content: systemPrompt },
    ...messages.map((m: any) => ({ role: m.role as "user" | "assistant", content: m.content })),
  ];

  const completion = await openai.chat.completions.create({
    model: "gpt-5.4",
    max_completion_tokens: 1024,
    messages: chatMessages,
  });

  const aiMessage = completion.choices[0]?.message?.content ?? "";

  const productMentions = catalog.filter(p =>
    aiMessage.toLowerCase().includes(p.name.toLowerCase().substring(0, 15))
  ).slice(0, 3);

  const categories = await db.select().from(categoriesTable);
  const catMap = Object.fromEntries(categories.map(c => [c.id, c.name]));

  const fullProducts = productMentions.length > 0
    ? await Promise.all(productMentions.map(async (p) => {
        const [product] = await db.select().from(productsTable).where(
          ilike(productsTable.name, `%${p.name.substring(0, 15)}%`)
        );
        return product ? formatProduct(product, catMap[product.categoryId]) : null;
      }))
    : [];

  const validProducts = fullProducts.filter(Boolean) as any[];

  const wantsQuote = aiMessage.toLowerCase().includes("quote") || aiMessage.toLowerCase().includes("quotation");
  const wantsBusiness = aiMessage.toLowerCase().includes("business") || aiMessage.toLowerCase().includes("procurement") || aiMessage.toLowerCase().includes("bulk");

  res.json({
    message: aiMessage,
    recommendedProducts: validProducts,
    suggestedAction: wantsBusiness ? "contact_whatsapp" : wantsQuote ? "get_quote" : null,
    whatsappUrl: wantsBusiness || wantsQuote ? `https://wa.me/1234567890?text=${encodeURIComponent("Hi, I'm interested in a quote from your store.")}` : null,
  });
});

router.post("/ai/recommend", async (req, res): Promise<void> => {
  const { budget, useCase, preferences } = req.body;

  if (!useCase) {
    res.status(400).json({ error: "useCase required" });
    return;
  }

  const catalog = await getProductCatalogContext(50);
  const filteredCatalog = budget ? catalog.filter(p => p.price <= budget * 1.2) : catalog;

  const catalogText = filteredCatalog.map(p =>
    `- ID:${p.id} | ${p.name} (${p.brand}) | $${p.price} | ${p.category} | Specs: ${p.specs?.substring(0, 120) ?? "N/A"}`
  ).join("\n");

  const prompt = `A customer needs: "${useCase}"${budget ? ` with a budget of $${budget}` : ""}${preferences ? `. Additional preferences: ${preferences}` : ""}.

Available products:
${catalogText}

Return a JSON object: { "productIds": [list of 1-4 best product IDs], "explanation": "2-3 sentence explanation", "budgetRange": "$XXX - $XXX" }`;

  const completion = await openai.chat.completions.create({
    model: "gpt-5.4",
    max_completion_tokens: 512,
    messages: [
      { role: "system", content: "You are an expert tech product recommender. Always return valid JSON." },
      { role: "user", content: prompt },
    ],
  });

  let productIds: number[] = [];
  let explanation = "";
  let budgetRange: string | null = null;

  const content = completion.choices[0]?.message?.content ?? "{}";
  const jsonMatch = content.match(/\{[\s\S]*\}/);
  if (jsonMatch) {
    try {
      const parsed = JSON.parse(jsonMatch[0]);
      productIds = parsed.productIds ?? [];
      explanation = parsed.explanation ?? "";
      budgetRange = parsed.budgetRange ?? null;
    } catch {}
  }

  const categories = await db.select().from(categoriesTable);
  const catMap = Object.fromEntries(categories.map(c => [c.id, c.name]));

  const products = productIds.length > 0
    ? await db.select().from(productsTable)
        .where(or(...productIds.map(id => eq(productsTable.id, id))))
    : await db.select().from(productsTable)
        .orderBy(desc(productsTable.averageRating))
        .limit(3);

  res.json({
    recommendations: products.map(p => formatProduct(p, catMap[p.categoryId])),
    explanation: explanation || "Here are our top recommendations based on your requirements.",
    budgetRange,
  });
});

router.post("/ai/generate-quote", async (req, res): Promise<void> => {
  const { messages, customerName, customerEmail, customerPhone } = req.body;

  if (!messages || !customerName || !customerEmail) {
    res.status(400).json({ error: "messages, customerName, customerEmail required" });
    return;
  }

  const catalog = await getProductCatalogContext(50);
  const catalogText = catalog.map(p => `- ID:${p.id} | ${p.name} | $${p.price}`).join("\n");

  const conversationText = messages.map((m: any) => `${m.role}: ${m.content}`).join("\n");

  const prompt = `Based on this sales conversation, create a quotation.

Conversation:
${conversationText}

Available products:
${catalogText}

Return JSON: { "items": [{ "productId": number, "quantity": number }], "notes": "string" }`;

  const completion = await openai.chat.completions.create({
    model: "gpt-5.4",
    max_completion_tokens: 512,
    messages: [
      { role: "system", content: "Extract purchase intent from conversation. Return valid JSON only." },
      { role: "user", content: prompt },
    ],
  });

  let items: any[] = [];
  let notes = "";

  const content = completion.choices[0]?.message?.content ?? "{}";
  const jsonMatch = content.match(/\{[\s\S]*\}/);
  if (jsonMatch) {
    try {
      const parsed = JSON.parse(jsonMatch[0]);
      items = parsed.items ?? [];
      notes = parsed.notes ?? "";
    } catch {}
  }

  if (items.length === 0) {
    res.status(400).json({ error: "Could not extract product items from conversation" });
    return;
  }

  const quoteItems = await Promise.all(items.map(async (item: any) => {
    const [product] = await db.select().from(productsTable)
      .where(eq(productsTable.id, item.productId));
    if (!product) return null;
    const unitPrice = parseFloat(product.price);
    return {
      productId: item.productId,
      productName: product.name,
      unitPrice,
      quantity: item.quantity ?? 1,
      discount: 0,
      subtotal: unitPrice * (item.quantity ?? 1),
    };
  }));

  const validItems = quoteItems.filter(Boolean) as any[];
  const subtotal = validItems.reduce((sum, i) => sum + i.subtotal, 0);

  const [quotation] = await db.insert(quotationsTable).values({
    quoteNumber: generateQuoteNumber(),
    customerName,
    customerEmail,
    customerPhone: customerPhone ?? null,
    status: "draft",
    items: validItems as any,
    subtotal: String(Math.round(subtotal * 100) / 100),
    discount: "0",
    total: String(Math.round(subtotal * 100) / 100),
    notes: notes || "Generated by AI assistant",
    whatsappSent: false,
  }).returning();

  res.json({
    id: quotation.id,
    quoteNumber: quotation.quoteNumber,
    customerName: quotation.customerName,
    customerEmail: quotation.customerEmail,
    customerPhone: quotation.customerPhone ?? null,
    status: quotation.status,
    items: quotation.items,
    subtotal: parseFloat(quotation.subtotal),
    discount: parseFloat(quotation.discount || "0"),
    total: parseFloat(quotation.total),
    validUntil: null,
    notes: quotation.notes ?? null,
    whatsappSent: quotation.whatsappSent,
    createdAt: quotation.createdAt.toISOString(),
    updatedAt: quotation.updatedAt.toISOString(),
  });
});

export default router;
