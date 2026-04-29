import React, { useState, useEffect, useRef, useCallback } from "react";
import {
  X, Send, Minus, Sparkles, ChevronRight,
  Wrench, Zap, ArrowLeftRight, Building2, ShoppingCart, GitCompare,
  MessageCircle, ExternalLink, RotateCcw,
} from "lucide-react";
import { Link } from "wouter";
import { apiFetch } from "@/lib/api";
import { cn } from "@/lib/utils";
import { formatKES } from "@/lib/currency";

/* ── Types ─────────────────────────────────────────────────── */
interface Message {
  role: "user" | "assistant";
  content: string;
  recommendedProducts?: Product[];
  suggestedAction?: string | null;
  whatsappUrl?: string | null;
}

interface Product {
  id: number;
  name: string;
  brand: string;
  price: number;
  imageUrl: string | null;
  categoryName: string | null;
}

/* ── Quick actions (Dell-style shortcut chips) ─────────────── */
const QUICK_ACTIONS = [
  { label: "Find me a laptop",    icon: ShoppingCart,  msg: "Help me find the right laptop for my needs." },
  { label: "Book a repair",       icon: Wrench,        msg: "I need to book a device repair." },
  { label: "Get a quote",         icon: Sparkles,      msg: "I'd like to get a quotation for a purchase." },
  { label: "Trade-In my device",  icon: ArrowLeftRight, msg: "I want to trade in my old device." },
  { label: "Compare products",    icon: GitCompare,    msg: "Help me compare two or more products." },
  { label: "Business pricing",    icon: Building2,     msg: "I need pricing for a business or corporate purchase." },
  { label: "SSD or RAM upgrade",  icon: Zap,           msg: "I want to upgrade my laptop's SSD or RAM." },
  { label: "Delivery & support",  icon: MessageCircle, msg: "What are your delivery options and support channels?" },
];

/* ── Avatar component ─────────────────────────────────────── */
function MrPAvatar({ size = "sm" }: { size?: "sm" | "md" | "lg" }) {
  const sizes = { sm: "w-7 h-7 text-[11px]", md: "w-9 h-9 text-[13px]", lg: "w-14 h-14 text-[22px]" };
  return (
    <div className={cn(
      "rounded-full bg-gradient-to-br from-blue-600 to-blue-800 flex items-center justify-center font-extrabold text-white flex-shrink-0 select-none shadow-sm",
      sizes[size]
    )}>
      P
    </div>
  );
}

/* ── Typing indicator ─────────────────────────────────────── */
function TypingIndicator() {
  return (
    <div className="flex items-end gap-2">
      <MrPAvatar size="sm" />
      <div className="bg-white border border-zinc-200 rounded-2xl rounded-bl-sm px-4 py-3 shadow-sm">
        <div className="flex gap-1 items-center h-4">
          {[0, 1, 2].map((i) => (
            <span
              key={i}
              className="w-1.5 h-1.5 bg-zinc-400 rounded-full animate-bounce"
              style={{ animationDelay: `${i * 150}ms`, animationDuration: "900ms" }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

/* ── Inline product card ──────────────────────────────────── */
function ProductCard({ product }: { product: Product }) {
  return (
    <Link href={`/products/${product.id}`}>
      <div className="flex items-center gap-3 p-2.5 bg-zinc-50 hover:bg-blue-50 border border-zinc-200 hover:border-blue-300 rounded-xl transition-colors cursor-pointer group">
        <img
          src={product.imageUrl || "https://placehold.co/48x48/f4f4f5/a1a1aa?text=?"}
          alt={product.name}
          className="w-11 h-11 object-contain rounded-lg bg-white border border-zinc-100 flex-shrink-0"
        />
        <div className="flex-1 min-w-0">
          <p className="text-[12px] font-bold text-zinc-900 line-clamp-1 group-hover:text-blue-700">{product.name}</p>
          <p className="text-[10px] text-zinc-400 font-medium uppercase tracking-wider">{product.brand}</p>
          <p className="text-[12px] font-extrabold text-blue-600 mt-0.5">{formatKES(product.price)}</p>
        </div>
        <ExternalLink className="h-3.5 w-3.5 text-zinc-300 group-hover:text-blue-500 flex-shrink-0" />
      </div>
    </Link>
  );
}

/* ── Message bubble ───────────────────────────────────────── */
function MessageBubble({ msg }: { msg: Message }) {
  const isUser = msg.role === "user";
  return (
    <div className={cn("flex items-end gap-2", isUser ? "flex-row-reverse" : "flex-row")}>
      {!isUser && <MrPAvatar size="sm" />}
      <div className={cn("flex flex-col gap-2 max-w-[82%]", isUser && "items-end")}>
        {/* Text */}
        <div className={cn(
          "px-4 py-3 text-[13px] leading-relaxed shadow-sm",
          isUser
            ? "bg-blue-600 text-white rounded-2xl rounded-br-sm"
            : "bg-white border border-zinc-200 text-zinc-800 rounded-2xl rounded-bl-sm"
        )}>
          {msg.content.split("\n").map((line, i) => (
            <React.Fragment key={i}>
              {line}
              {i < msg.content.split("\n").length - 1 && <br />}
            </React.Fragment>
          ))}
        </div>

        {/* Product recommendations */}
        {!isUser && msg.recommendedProducts && msg.recommendedProducts.length > 0 && (
          <div className="w-full flex flex-col gap-1.5">
            <p className="text-[10px] font-bold uppercase tracking-widest text-zinc-400 pl-1">
              Recommended for you
            </p>
            {msg.recommendedProducts.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        )}

        {/* Suggested action */}
        {!isUser && msg.suggestedAction && (
          <div className="flex gap-2 flex-wrap">
            {msg.suggestedAction === "get_quote" && (
              <Link href="/admin/quotations">
                <button className="flex items-center gap-1.5 px-3 py-1.5 bg-blue-50 hover:bg-blue-100 border border-blue-200 rounded-full text-[11px] font-semibold text-blue-700 transition-colors">
                  <Sparkles className="h-3 w-3" />
                  Generate Quote
                </button>
              </Link>
            )}
            {(msg.suggestedAction === "contact_whatsapp" || msg.whatsappUrl) && (
              <a
                href={`https://wa.me/254700123456?text=${encodeURIComponent("Hi Mr.P! I'd like to discuss a purchase.")}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                <button className="flex items-center gap-1.5 px-3 py-1.5 bg-[#25D366]/10 hover:bg-[#25D366]/20 border border-[#25D366]/30 rounded-full text-[11px] font-semibold text-[#128C7E] transition-colors">
                  <MessageCircle className="h-3 w-3" />
                  Chat on WhatsApp
                </button>
              </a>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

/* ── Main MrP component ───────────────────────────────────── */
export function MrP() {
  const [isOpen, setIsOpen] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [showWelcome, setShowWelcome] = useState(true);
  const [unread, setUnread] = useState(0);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const scrollToBottom = useCallback(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, []);

  useEffect(() => {
    if (messages.length > 0) scrollToBottom();
  }, [messages, isLoading, scrollToBottom]);

  useEffect(() => {
    if (isOpen) {
      setUnread(0);
      setIsMinimized(false);
      setTimeout(() => inputRef.current?.focus(), 200);
    }
  }, [isOpen]);

  const sendMessage = useCallback(async (text: string) => {
    if (!text.trim() || isLoading) return;

    setShowWelcome(false);
    const userMsg: Message = { role: "user", content: text };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setIsLoading(true);

    try {
      const allMsgs = [...messages, userMsg];
      const res: any = await apiFetch("/ai/chat", {
        method: "POST",
        body: JSON.stringify({
          messages: allMsgs.map((m) => ({ role: m.role, content: m.content })),
        }),
      });

      const assistantMsg: Message = {
        role: "assistant",
        content: res.message ?? res.content ?? "I'm not sure about that — let me connect you with our team.",
        recommendedProducts: res.recommendedProducts ?? [],
        suggestedAction: res.suggestedAction ?? null,
        whatsappUrl: res.whatsappUrl ?? null,
      };
      setMessages((prev) => [...prev, assistantMsg]);
      if (!isOpen) setUnread((n) => n + 1);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content: "Sorry, I ran into an issue. Please try again or reach us on WhatsApp: 0700 123 456.",
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  }, [isLoading, messages, isOpen]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    sendMessage(input);
  };

  const reset = () => {
    setMessages([]);
    setShowWelcome(true);
    setInput("");
  };

  return (
    <>
      {/* ── Floating button ──────────────────────────────── */}
      {!isOpen && (
        <div className="fixed bottom-6 right-6 z-[90] flex flex-col items-end gap-2">
          {/* Unread badge nudge */}
          {unread > 0 && (
            <div className="bg-zinc-900 text-white text-[12px] font-semibold px-3 py-2 rounded-xl shadow-lg animate-in fade-in slide-in-from-bottom-2 duration-200">
              Mr.P has a response for you
            </div>
          )}

          <button
            onClick={() => setIsOpen(true)}
            className="group flex items-center gap-2.5 bg-blue-600 hover:bg-blue-700 active:scale-95 text-white rounded-full shadow-xl hover:shadow-2xl transition-all duration-200 pl-2 pr-4 py-2"
            aria-label="Open Mr.P assistant"
          >
            <MrPAvatar size="sm" />
            <div className="leading-none">
              <p className="text-[13px] font-extrabold">Ask Mr.P</p>
              <p className="text-[10px] text-blue-200 font-medium">AI Assistant</p>
            </div>
            {unread > 0 && (
              <span className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 text-white text-[10px] font-bold rounded-full flex items-center justify-center">
                {unread}
              </span>
            )}
          </button>
        </div>
      )}

      {/* ── Chat window ─────────────────────────────────── */}
      {isOpen && (
        <div className={cn(
          "fixed bottom-6 right-6 z-[90] w-[390px] max-w-[calc(100vw-24px)]",
          "flex flex-col bg-white rounded-2xl shadow-[0_20px_60px_rgba(0,0,0,0.22)] border border-zinc-200",
          "animate-in fade-in slide-in-from-bottom-4 duration-250",
          isMinimized ? "h-auto" : "h-[560px]"
        )}>

          {/* ── Header ──────────────────────────────────── */}
          <div className="flex items-center gap-3 px-4 py-3 bg-zinc-950 rounded-t-2xl flex-shrink-0">
            <MrPAvatar size="md" />
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2">
                <p className="text-[15px] font-extrabold text-white leading-none">Mr.P</p>
                <span className="flex items-center gap-1 bg-emerald-500/20 border border-emerald-500/30 rounded-full px-2 py-0.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  <span className="text-[10px] font-bold text-emerald-400">Online</span>
                </span>
              </div>
              <p className="text-[11px] text-zinc-400 font-medium mt-0.5">Pavillion Hub AI Assistant</p>
            </div>
            <div className="flex items-center gap-1">
              <button
                onClick={reset}
                title="Start new conversation"
                className="w-8 h-8 flex items-center justify-center hover:bg-white/10 rounded-lg transition-colors"
              >
                <RotateCcw className="h-3.5 w-3.5 text-zinc-400 hover:text-white" />
              </button>
              <button
                onClick={() => setIsMinimized(!isMinimized)}
                className="w-8 h-8 flex items-center justify-center hover:bg-white/10 rounded-lg transition-colors"
              >
                <Minus className="h-4 w-4 text-zinc-400 hover:text-white" />
              </button>
              <button
                onClick={() => setIsOpen(false)}
                className="w-8 h-8 flex items-center justify-center hover:bg-white/10 rounded-lg transition-colors"
              >
                <X className="h-4 w-4 text-zinc-400 hover:text-white" />
              </button>
            </div>
          </div>

          {!isMinimized && (
            <>
              {/* ── Messages / Welcome area ────────────── */}
              <div className="flex-1 overflow-y-auto bg-zinc-50">
                {showWelcome ? (
                  /* Welcome screen */
                  <div className="p-5 flex flex-col gap-4">
                    {/* Greeting */}
                    <div className="flex items-end gap-2">
                      <MrPAvatar size="sm" />
                      <div className="bg-white border border-zinc-200 rounded-2xl rounded-bl-sm px-4 py-3 shadow-sm">
                        <p className="text-[13px] text-zinc-800 leading-relaxed">
                          Hi there! 👋 I'm <strong>Mr.P</strong>, your personal tech assistant at Pavillion Hub.
                          <br /><br />
                          I can help you find the right laptop, book a repair, get a quote, or answer any product question. What can I do for you today?
                        </p>
                      </div>
                    </div>

                    {/* Quick action grid — Dell-style */}
                    <div>
                      <p className="text-[10px] font-bold uppercase tracking-widest text-zinc-400 mb-2.5 pl-1">
                        How can I help?
                      </p>
                      <div className="grid grid-cols-2 gap-2">
                        {QUICK_ACTIONS.map((action) => {
                          const Icon = action.icon;
                          return (
                            <button
                              key={action.label}
                              onClick={() => sendMessage(action.msg)}
                              className="flex items-center gap-2.5 p-3 bg-white hover:bg-blue-50 border border-zinc-200 hover:border-blue-300 rounded-xl text-left transition-colors group"
                            >
                              <div className="bg-blue-50 group-hover:bg-blue-100 rounded-lg p-1.5 flex-shrink-0 transition-colors">
                                <Icon className="h-3.5 w-3.5 text-blue-600" />
                              </div>
                              <span className="text-[12px] font-semibold text-zinc-700 group-hover:text-zinc-900 leading-tight">
                                {action.label}
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* WhatsApp direct */}
                    <a
                      href="https://wa.me/254700123456?text=Hi%20Mr.P!%20I%20need%20help%20with%20a%20tech%20purchase."
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between px-4 py-3 bg-[#25D366]/10 hover:bg-[#25D366]/20 border border-[#25D366]/25 rounded-xl transition-colors group"
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 bg-[#25D366] rounded-full flex items-center justify-center flex-shrink-0">
                          <MessageCircle className="h-4 w-4 text-white" />
                        </div>
                        <div>
                          <p className="text-[12px] font-bold text-zinc-800">Prefer WhatsApp?</p>
                          <p className="text-[11px] text-zinc-500">Chat with our team: 0700 123 456</p>
                        </div>
                      </div>
                      <ChevronRight className="h-4 w-4 text-zinc-400 group-hover:text-zinc-600" />
                    </a>
                  </div>
                ) : (
                  /* Conversation */
                  <div className="p-4 flex flex-col gap-4">
                    {messages.map((msg, i) => (
                      <MessageBubble key={i} msg={msg} />
                    ))}
                    {isLoading && <TypingIndicator />}
                    <div ref={messagesEndRef} />
                  </div>
                )}
              </div>

              {/* ── Footer / Input ───────────────────────── */}
              <div className="flex-shrink-0 border-t border-zinc-200 bg-white rounded-b-2xl">
                <form
                  onSubmit={handleSubmit}
                  className="flex items-center gap-2 px-3 py-3"
                >
                  <input
                    ref={inputRef}
                    type="text"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    placeholder="Ask Mr.P anything…"
                    className="flex-1 bg-zinc-100 focus:bg-white border border-transparent focus:border-blue-400 focus:ring-2 focus:ring-blue-100 rounded-full px-4 py-2.5 text-[13px] text-zinc-900 placeholder:text-zinc-400 outline-none transition-all duration-150"
                  />
                  <button
                    type="submit"
                    disabled={!input.trim() || isLoading}
                    className="w-9 h-9 flex items-center justify-center bg-blue-600 hover:bg-blue-700 disabled:bg-zinc-200 disabled:text-zinc-400 text-white rounded-full transition-all duration-150 flex-shrink-0 active:scale-95"
                  >
                    <Send className="h-4 w-4" />
                  </button>
                </form>
                <p className="text-center text-[10px] text-zinc-400 pb-2.5 px-4">
                  Powered by Pavillion Hub AI · Responses may vary
                </p>
              </div>
            </>
          )}

        </div>
      )}
    </>
  );
}
