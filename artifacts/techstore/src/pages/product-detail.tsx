import React, { useState, useEffect } from 'react';
import { useRoute, Link } from 'wouter';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { apiFetch } from '@/lib/api';
import { Product } from '@/components/products/ProductCard';
import { ProductGrid } from '@/components/products/ProductGrid';
import { PriceDisplay } from '@/components/common/PriceDisplay';
import { AddToCartButton } from '@/components/common/AddToCartButton';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Separator } from '@/components/ui/separator';
import { toast } from '@/hooks/use-toast';
import { Loader2, MessageSquare, Package, ShieldCheck, Truck, ChevronRight, Share2, Minus, Plus, ArrowLeftRight, Zap } from 'lucide-react';
import { cn } from '@/lib/utils';
import { formatKES, usdToKes } from '@/lib/currency';
import { SEOHead } from '@/components/seo/SEOHead';

interface Review {
  id: number;
  productId: number;
  customerName: string;
  rating: number;
  comment: string;
  createdAt: string;
}

export default function ProductDetailPage() {
  const [, params] = useRoute('/products/:id');
  const productId = params?.id;
  const queryClient = useQueryClient();

  const [reviewRating, setReviewRating] = useState(5);
  const [reviewComment, setReviewComment] = useState('');
  const [customerName, setCustomerName] = useState('');
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [quantity, setQuantity] = useState(1);
  const [isInCompare, setIsInCompare] = useState(false);

  useEffect(() => {
    if (productId) {
      const compareList = JSON.parse(localStorage.getItem('compare_products') || '[]');
      setIsInCompare(compareList.includes(parseInt(productId)));
    }
  }, [productId]);

  const { data: product, isLoading: productLoading } = useQuery<Product>({
    queryKey: ['product', productId],
    queryFn: () => apiFetch(`/products/${productId}`),
    enabled: !!productId,
  });

  const { data: relatedProducts } = useQuery<Product[]>({
    queryKey: ['related-products', productId],
    queryFn: () => apiFetch(`/products/${productId}/related`),
    enabled: !!productId,
  });

  const { data: reviews } = useQuery<Review[]>({
    queryKey: ['reviews', productId],
    queryFn: () => apiFetch(`/products/${productId}/reviews`),
    enabled: !!productId,
  });

  const submitReview = useMutation({
    mutationFn: (newReview: any) => apiFetch('/reviews', {
      method: 'POST',
      body: JSON.stringify(newReview),
    }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['reviews', productId] });
      toast({ title: "Review submitted", description: "Thank you for your feedback!" });
      setReviewComment('');
      setCustomerName('');
    },
  });

  const toggleCompare = () => {
    if (!productId) return;
    const compareList = JSON.parse(localStorage.getItem('compare_products') || '[]');
    const idNum = parseInt(productId);
    
    let newList;
    if (compareList.includes(idNum)) {
      newList = compareList.filter((id: number) => id !== idNum);
      setIsInCompare(false);
      toast({ title: "Removed from comparison" });
    } else {
      if (compareList.length >= 4) {
        toast({ title: "Comparison limit reached", description: "You can compare up to 4 products.", variant: "destructive" });
        return;
      }
      newList = [...compareList, idNum];
      setIsInCompare(true);
      toast({ title: "Added to comparison", description: "Product added to your comparison list." });
    }
    localStorage.setItem('compare_products', JSON.stringify(newList));
  };

  if (productLoading) {
    return (
      <div className="container mx-auto px-4 py-20 flex justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-emerald-500" />
      </div>
    );
  }

  if (!product) {
    return (
      <div className="container mx-auto px-4 py-20 text-center">
        <h2 className="text-2xl font-bold text-zinc-900">Product not found</h2>
        <Link href="/products" className="text-emerald-600 hover:underline mt-4 inline-block font-medium">
          Back to Products
        </Link>
      </div>
    );
  }

  const specs = product.specs ? JSON.parse(product.specs) : {};
  const mainImage = selectedImage || product.imageUrl || 'https://via.placeholder.com/600x600';
  const allImages = [product.imageUrl, ...(product.imageUrls || [])].filter(Boolean) as string[];

  const keySpecs = Object.entries(specs).slice(0, 4);

  const productSlug = (product as any).slug || product.id;
  const priceKES = product.salePrice
    ? usdToKes(product.salePrice)
    : usdToKes(product.price);
  const avgRating = reviews?.length
    ? reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length
    : undefined;

  const breadcrumbs = [
    { name: "Home", url: "/" },
    { name: "Products", url: "/products" },
    ...(product.categoryName ? [{ name: product.categoryName, url: `/products?category=${product.categoryName.toLowerCase()}` }] : []),
    { name: product.name, url: `/products/${productSlug}` },
  ];

  return (
    <div className="bg-white min-h-screen">
      <SEOHead
        title={(product as any).seoTitle || `${product.name} — Buy in Kenya | Pavillion Hub`}
        description={(product as any).seoDescription || `Buy ${product.name} in Nairobi, Kenya. ${product.description?.slice(0, 120) || ''} Fast delivery, warranty, and M-Pesa accepted.`}
        canonical={`/products/${productSlug}`}
        ogType="product"
        ogImage={product.imageUrl || undefined}
        breadcrumbs={breadcrumbs}
        productSchema={{
          name: product.name,
          description: product.description || product.name,
          image: product.imageUrl || "",
          priceKES,
          sku: String((product as any).sku || product.id),
          brand: (product as any).brand || "Various",
          inStock: product.inStock !== false,
          rating: avgRating,
          reviewCount: reviews?.length,
          url: `/products/${productSlug}`,
        }}
      />
      <div className="container mx-auto px-4 py-6">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-xs text-zinc-500 mb-8">
          <Link href="/" className="hover:text-emerald-600">Home</Link>
          <ChevronRight className="h-3 w-3" />
          <Link href={`/products?category=${product.categoryName?.toLowerCase()}`} className="hover:text-emerald-600 capitalize">
            {product.categoryName || 'Products'}
          </Link>
          <ChevronRight className="h-3 w-3" />
          <span className="text-zinc-900 font-medium line-clamp-1">{product.name}</span>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 mb-16">
          {/* Left Column: Image Gallery */}
          <div className="lg:col-span-7">
            <div className="sticky top-[100px] space-y-4">
              <div className="aspect-square bg-zinc-50 rounded-2xl overflow-hidden border border-zinc-200 flex items-center justify-center p-8">
                <img 
                  src={mainImage} 
                  alt={product.name}
                  className="max-w-full max-h-full object-contain transition-transform duration-500"
                />
              </div>
              {allImages.length > 1 && (
                <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-hide">
                  {allImages.map((url, i) => (
                    <button 
                      key={i} 
                      onClick={() => setSelectedImage(url)}
                      className={cn(
                        "flex-shrink-0 w-20 h-20 bg-zinc-50 rounded-lg overflow-hidden border-2 transition-all",
                        mainImage === url ? "border-emerald-500" : "border-zinc-200 hover:border-zinc-300"
                      )}
                    >
                      <img src={url} alt={`${product.name} ${i + 1}`} className="w-full h-full object-contain p-2" />
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Right Column: Product Info */}
          <div className="lg:col-span-5 flex flex-col">
            <div className="mb-6">
              <div className="text-xs font-bold text-zinc-400 uppercase tracking-widest mb-2">
                {product.brand}
              </div>
              <h1 className="text-3xl md:text-4xl font-bold text-zinc-900 mb-4 leading-tight">{product.name}</h1>
              
              <div className="mb-6">
                <PriceDisplay 
                  price={product.price} 
                  compareAtPrice={product.compareAtPrice} 
                  size="lg"
                  className="text-3xl"
                />
              </div>

              <Separator className="mb-6" />

              {/* Key Specs */}
              {keySpecs.length > 0 && (
                <div className="mb-6">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-zinc-400 mb-4">Key Specifications</h3>
                  <div className="flex flex-wrap gap-2">
                    {keySpecs.map(([key, value]) => (
                      <div key={key} className="px-3 py-1.5 bg-zinc-100 rounded-lg text-xs font-medium text-zinc-700">
                        <span className="text-zinc-400 mr-1">{key}:</span>
                        {String(value)}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Availability & Financing */}
              <div className="flex flex-col gap-2.5 mb-6">
                <div className="flex items-center gap-2 text-xs font-bold">
                  <span
                    className={cn(
                      "w-2 h-2 rounded-full",
                      product.stockQty > 5
                        ? "bg-emerald-500"
                        : product.stockQty > 0
                          ? "bg-amber-500 animate-pulse"
                          : "bg-red-500"
                    )}
                  />
                  <span
                    className={cn(
                      product.stockQty > 5
                        ? "text-emerald-700"
                        : product.stockQty > 0
                          ? "text-amber-700"
                          : "text-red-600"
                    )}
                  >
                    {product.stockQty > 5
                      ? "In Stock · Ships within 24 hours"
                      : product.stockQty > 0
                        ? `Only ${product.stockQty} left — order soon`
                        : "Currently sold out"}
                  </span>
                  {product.stockQty > 0 && (
                    <>
                      <span className="text-zinc-300">·</span>
                      <span className="inline-flex items-center gap-1 text-zinc-500 font-semibold">
                        <Zap className="h-3 w-3 text-amber-500" />
                        Order in 4h for same-day dispatch
                      </span>
                    </>
                  )}
                </div>
                {(() => {
                  const priceKes = usdToKes(product.price);
                  if (priceKes < 10000) return null;
                  return (
                    <div className="flex items-center gap-2 text-xs">
                      <span className="px-2 py-0.5 rounded-md bg-emerald-50 text-emerald-700 font-extrabold tracking-wide border border-emerald-100">
                        M-PESA
                      </span>
                      <span className="text-zinc-600">
                        From{' '}
                        <span className="font-bold text-zinc-900">
                          {formatKES(Math.ceil(priceKes / 6))}
                        </span>
                        /mo over 6 months · 0% interest
                      </span>
                    </div>
                  );
                })()}
              </div>

              {/* Actions */}
              <div className="space-y-4 mb-6">
                <div className="flex items-center gap-4">
                  <div className="flex items-center border border-zinc-200 rounded-lg h-14 px-2">
                    <button 
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                      className="p-2 text-zinc-500 hover:text-zinc-900 transition-colors"
                    >
                      <Minus className="h-4 w-4" />
                    </button>
                    <span className="w-12 text-center font-bold text-zinc-900">{quantity}</span>
                    <button 
                      onClick={() => setQuantity(quantity + 1)}
                      className="p-2 text-zinc-500 hover:text-zinc-900 transition-colors"
                    >
                      <Plus className="h-4 w-4" />
                    </button>
                  </div>
                  <AddToCartButton 
                    productId={product.id} 
                    size="lg" 
                    className="flex-grow h-14 text-lg font-bold bg-emerald-600 hover:bg-emerald-700"
                    disabled={product.stockQty <= 0}
                    label={product.stockQty <= 0 ? "Sold Out" : "Add to Cart"}
                  />
                </div>
                <div className="flex gap-3">
                  <Button 
                    variant="outline" 
                    onClick={toggleCompare}
                    className={cn(
                      "flex-1 h-12 border-blue-200 font-semibold transition-colors",
                      isInCompare ? "bg-blue-50 text-blue-600" : "text-blue-600 hover:bg-blue-50"
                    )}
                  >
                    <ArrowLeftRight className="h-4 w-4 mr-2" />
                    {isInCompare ? "In Comparison" : "+ Add to Compare"}
                  </Button>
                  <Button variant="outline" className="h-12 border-zinc-200 hover:bg-zinc-50 px-4">
                    <Share2 className="h-4 w-4" />
                  </Button>
                </div>
              </div>

              {/* Trust Row */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 py-5 border-y border-zinc-100 mb-4">
                 <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-emerald-50 flex items-center justify-center">
                      <Truck className="h-5 w-5 text-emerald-600" />
                    </div>
                    <div className="flex flex-col">
                      <span className="text-xs font-bold text-zinc-900">Free Delivery</span>
                      <span className="text-[10px] text-zinc-500">Nairobi orders over KES 50k</span>
                    </div>
                 </div>
                 <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-emerald-50 flex items-center justify-center">
                      <ShieldCheck className="h-5 w-5 text-emerald-600" />
                    </div>
                    <div className="flex flex-col">
                      <span className="text-xs font-bold text-zinc-900">1 Year Warranty</span>
                      <span className="text-[10px] text-zinc-500">Official manufacturer</span>
                    </div>
                 </div>
                 <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-emerald-50 flex items-center justify-center">
                      <Package className="h-5 w-5 text-emerald-600" />
                    </div>
                    <div className="flex flex-col">
                      <span className="text-xs font-bold text-zinc-900">30-Day Support</span>
                      <span className="text-[10px] text-zinc-500">Satisfaction guarantee</span>
                    </div>
                 </div>
              </div>
              
              <div className="mb-2">
                <Link href="/services/repairs" className="text-sm font-bold text-emerald-600 hover:underline inline-flex items-center gap-1.5">
                  Need help with setup? <span className="font-normal underline">Book a free setup session</span>
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Product Tabs */}
        <div id="reviews-tab" className="mb-20 scroll-mt-24">
          <Tabs defaultValue="description" className="w-full">
            <TabsList className="w-full justify-start bg-transparent border-b border-zinc-200 rounded-none h-auto p-0 mb-8 overflow-x-auto overflow-y-hidden whitespace-nowrap scrollbar-hide">
              <TabsTrigger 
                value="description" 
                className="rounded-none border-b-2 border-transparent data-[state=active]:border-emerald-600 data-[state=active]:bg-transparent px-8 py-4 text-sm font-bold uppercase tracking-wider text-zinc-500 data-[state=active]:text-zinc-900"
              >
                Description
              </TabsTrigger>
              <TabsTrigger 
                value="specs" 
                className="rounded-none border-b-2 border-transparent data-[state=active]:border-emerald-600 data-[state=active]:bg-transparent px-8 py-4 text-sm font-bold uppercase tracking-wider text-zinc-500 data-[state=active]:text-zinc-900"
              >
                Specifications
              </TabsTrigger>
              <TabsTrigger 
                value="reviews" 
                className="rounded-none border-b-2 border-transparent data-[state=active]:border-emerald-600 data-[state=active]:bg-transparent px-8 py-4 text-sm font-bold uppercase tracking-wider text-zinc-500 data-[state=active]:text-zinc-900"
              >
                Reviews ({reviews?.length || 0})
              </TabsTrigger>
              <TabsTrigger 
                value="service" 
                className="rounded-none border-b-2 border-transparent data-[state=active]:border-emerald-600 data-[state=active]:bg-transparent px-8 py-4 text-sm font-bold uppercase tracking-wider text-zinc-500 data-[state=active]:text-zinc-900"
              >
                Service & Warranty
              </TabsTrigger>
            </TabsList>
            <TabsContent value="description" className="mt-0 focus-visible:outline-none">
              <div className="max-w-4xl prose prose-zinc prose-sm md:prose-base">
                <p className="text-zinc-600 leading-relaxed whitespace-pre-wrap">
                  {product.description}
                </p>
              </div>
            </TabsContent>
            <TabsContent value="specs" className="mt-0 focus-visible:outline-none">
              <div className="max-w-4xl bg-zinc-50 rounded-2xl overflow-hidden border border-zinc-200">
                <table className="w-full text-sm text-left">
                  <tbody>
                    {Object.entries(specs).map(([key, value]: [string, any], i) => (
                      <tr key={key} className={cn(i !== 0 && "border-t border-zinc-200")}>
                        <th className="px-6 py-4 font-bold text-zinc-400 uppercase tracking-wider bg-zinc-100/50 w-1/3 text-[10px]">
                          {key.replace(/([A-Z])/g, ' $1').trim()}
                        </th>
                        <td className="px-6 py-4 text-zinc-900 font-medium">
                          {String(value)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </TabsContent>
            <TabsContent value="reviews" className="mt-0 focus-visible:outline-none">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
                <div className="lg:col-span-8 space-y-8">
                  {reviews?.map((review) => (
                    <div key={review.id} className="pb-8 border-b border-zinc-100 last:border-0">
                      <div className="flex items-center justify-between mb-4">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-full bg-zinc-100 flex items-center justify-center font-bold text-zinc-400">
                            {review.customerName.charAt(0)}
                          </div>
                          <div>
                            <div className="font-bold text-zinc-900">{review.customerName}</div>
                            <div className="text-[10px] text-zinc-400 uppercase font-bold tracking-wider">
                              {new Date(review.createdAt).toLocaleDateString(undefined, { year: 'numeric', month: 'long', day: 'numeric' })}
                            </div>
                          </div>
                        </div>
                      </div>
                      <p className="text-zinc-600 text-sm leading-relaxed">{review.comment}</p>
                    </div>
                  ))}
                  {(!reviews || reviews.length === 0) && (
                    <div className="py-12 text-center bg-zinc-50 rounded-2xl border border-dashed border-zinc-200">
                      <MessageSquare className="h-8 w-8 text-zinc-300 mx-auto mb-3" />
                      <p className="text-zinc-500 font-medium">No reviews yet. Be the first to review this product!</p>
                    </div>
                  )}
                </div>

                <div className="lg:col-span-4">
                  <div className="bg-zinc-50 p-8 rounded-2xl border border-zinc-200 sticky top-[100px]">
                    <h3 className="text-xl font-bold text-zinc-900 mb-6">Write a Review</h3>
                    <div className="space-y-6">
                      <div className="space-y-2">
                        <Label className="text-xs font-bold uppercase tracking-wider text-zinc-400">Your Name</Label>
                        <Input 
                          placeholder="Enter your name" 
                          value={customerName}
                          onChange={(e) => setCustomerName(e.target.value)}
                          className="bg-white border-zinc-200 h-11"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label className="text-xs font-bold uppercase tracking-wider text-zinc-400">Rating</Label>
                        <div className="flex gap-2 p-3 bg-white border border-zinc-200 rounded-lg">
                          {[1, 2, 3, 4, 5].map((s) => (
                            <button 
                              key={s} 
                              onClick={() => setReviewRating(s)}
                              className="focus:outline-none transition-transform active:scale-90"
                            >
                              <MessageSquare className={cn("h-6 w-6", s <= reviewRating ? "text-emerald-500 fill-emerald-500" : "text-zinc-200")} />
                            </button>
                          ))}
                        </div>
                      </div>
                      <div className="space-y-2">
                        <Label className="text-xs font-bold uppercase tracking-wider text-zinc-400">Comment</Label>
                        <Textarea 
                          placeholder="Share your experience with this product" 
                          className="min-h-[120px] bg-white border-zinc-200 resize-none"
                          value={reviewComment}
                          onChange={(e) => setReviewComment(e.target.value)}
                        />
                      </div>
                      <Button 
                        className="w-full bg-emerald-600 hover:bg-emerald-700 h-12 text-lg font-bold"
                        onClick={() => submitReview.mutate({ productId: product.id, customerName, rating: reviewRating, comment: reviewComment })}
                        disabled={submitReview.isPending || !customerName || !reviewComment}
                      >
                        {submitReview.isPending ? <Loader2 className="h-5 w-5 animate-spin" /> : "Submit Review"}
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            </TabsContent>
            <TabsContent value="service" className="mt-0 focus-visible:outline-none">
              <div className="max-w-4xl space-y-8">
                <div>
                  <h3 className="text-lg font-bold text-zinc-900 mb-4">Manufacturer Warranty</h3>
                  <p className="text-zinc-600 leading-relaxed mb-4">
                    This product comes with a 1-year manufacturer warranty covering any defects in materials or workmanship under normal use. 
                  </p>
                  <ul className="list-disc list-inside text-zinc-600 space-y-2">
                    <li>Authorized service center support across Kenya</li>
                    <li>Original replacement parts</li>
                    <li>Software assistance during the warranty period</li>
                  </ul>
                </div>
                <div>
                  <h3 className="text-lg font-bold text-zinc-900 mb-4">Pavillion Hub Satisfaction Guarantee</h3>
                  <p className="text-zinc-600 leading-relaxed">
                    At Pavillion Hub, we stand by our products. If you're not completely satisfied with your purchase, you can return it within 30 days for an exchange or refund (terms and conditions apply).
                  </p>
                </div>
                <div>
                  <h3 className="text-lg font-bold text-zinc-900 mb-4">Nairobi Service Center</h3>
                  <p className="text-zinc-600 leading-relaxed mb-4">
                    Our main service center is located in Westlands, Nairobi. We offer:
                  </p>
                  <ul className="list-disc list-inside text-zinc-600 space-y-2">
                    <li>Free initial setup and data transfer</li>
                    <li>Priority repair services for our customers</li>
                    <li>Annual health checkups for your devices</li>
                  </ul>
                </div>
              </div>
            </TabsContent>
          </Tabs>
        </div>

        {/* Related Products */}
        {relatedProducts && relatedProducts.length > 0 && (
          <section className="py-20 border-t border-zinc-100">
            <div className="flex items-center justify-between mb-10">
              <h2 className="text-2xl font-bold text-zinc-900">Related Products</h2>
              <Link href="/products" className="text-sm font-bold text-emerald-600 hover:underline">
                View all
              </Link>
            </div>
            <ProductGrid products={relatedProducts.slice(0, 4)} />
          </section>
        )}
      </div>
    </div>
  );
}
