import React, { useState } from 'react';
import { useRoute, Link } from 'wouter';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { apiFetch } from '@/lib/api';
import { Product } from '@/components/products/ProductCard';
import { ProductGrid } from '@/components/products/ProductGrid';
import { StarRating } from '@/components/common/StarRating';
import { PriceDisplay } from '@/components/common/PriceDisplay';
import { AddToCartButton } from '@/components/common/AddToCartButton';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { toast } from '@/hooks/use-toast';
import { Loader2, MessageSquare, Package, ShieldCheck, Truck } from 'lucide-react';
import { cn } from '@/lib/utils';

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
    queryFn: () => apiFetch(`/reviews?productId=${productId}`),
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
        <h2 className="text-2xl font-bold">Product not found</h2>
        <Link href="/products" className="text-emerald-500 hover:underline mt-4 inline-block">
          Back to Products
        </Link>
      </div>
    );
  }

  const specs = product.specs ? JSON.parse(product.specs) : {};

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
        {/* Image Gallery */}
        <div className="space-y-4">
          <div className="aspect-square bg-zinc-900 rounded-2xl overflow-hidden border border-zinc-800">
            <img 
              src={product.imageUrl || 'https://via.placeholder.com/600x600'} 
              alt={product.name}
              className="w-full h-full object-cover"
            />
          </div>
          <div className="grid grid-cols-4 gap-4">
            {product.imageUrls.map((url, i) => (
              <div key={i} className="aspect-square bg-zinc-900 rounded-lg overflow-hidden border border-zinc-800 cursor-pointer hover:border-emerald-500/50 transition-colors">
                <img src={url} alt={`${product.name} ${i + 1}`} className="w-full h-full object-cover" />
              </div>
            ))}
          </div>
        </div>

        {/* Product Info */}
        <div className="flex flex-col">
          <div className="mb-6">
            <div className="text-sm font-medium text-emerald-500 uppercase tracking-widest mb-2">
              {product.brand}
            </div>
            <h1 className="text-4xl font-bold mb-4">{product.name}</h1>
            <div className="flex items-center gap-4 mb-4">
              <div className="flex items-center gap-2">
                <StarRating rating={product.averageRating || 0} />
                <span className="text-sm text-muted-foreground">({product.reviewCount} reviews)</span>
              </div>
              <Badge variant={product.stockQty > 0 ? "outline" : "destructive"}>
                {product.stockQty > 0 ? `${product.stockQty} In Stock` : "Out of Stock"}
              </Badge>
            </div>
            <PriceDisplay 
              price={product.price} 
              compareAtPrice={product.compareAtPrice} 
              className="text-3xl font-bold"
            />
          </div>

          <p className="text-zinc-400 mb-8 text-lg leading-relaxed">
            {product.shortDescription}
          </p>

          <div className="flex flex-col sm:flex-row gap-4 mb-8">
            <AddToCartButton 
              productId={product.id} 
              size="lg" 
              className="flex-grow h-14 text-lg font-bold"
              disabled={product.stockQty <= 0}
            />
            <Button variant="outline" size="lg" className="h-14 px-8 border-zinc-800">
              Add to Wishlist
            </Button>
          </div>

          <div className="grid grid-cols-3 gap-4 py-8 border-y border-zinc-800">
             <div className="flex flex-col items-center text-center gap-2">
                <Truck className="h-5 w-5 text-emerald-500" />
                <span className="text-xs font-medium">Fast Delivery</span>
             </div>
             <div className="flex flex-col items-center text-center gap-2">
                <ShieldCheck className="h-5 w-5 text-emerald-500" />
                <span className="text-xs font-medium">2 Year Warranty</span>
             </div>
             <div className="flex flex-col items-center text-center gap-2">
                <Package className="h-5 w-5 text-emerald-500" />
                <span className="text-xs font-medium">Secure Packaging</span>
             </div>
          </div>
        </div>
      </div>

      <Tabs defaultValue="description" className="mb-16">
        <TabsList className="bg-transparent border-b border-zinc-800 rounded-none w-full justify-start gap-8 h-12 p-0">
          <TabsTrigger value="description" className="data-[state=active]:bg-transparent data-[state=active]:border-b-2 data-[state=active]:border-emerald-500 rounded-none h-full px-0">Description</TabsTrigger>
          <TabsTrigger value="specs" className="data-[state=active]:bg-transparent data-[state=active]:border-b-2 data-[state=active]:border-emerald-500 rounded-none h-full px-0">Specifications</TabsTrigger>
          <TabsTrigger value="reviews" className="data-[state=active]:bg-transparent data-[state=active]:border-b-2 data-[state=active]:border-emerald-500 rounded-none h-full px-0">Reviews ({reviews?.length || 0})</TabsTrigger>
        </TabsList>
        <TabsContent value="description" className="py-8">
          <div className="prose prose-invert max-w-none">
            {product.description}
          </div>
        </TabsContent>
        <TabsContent value="specs" className="py-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-4">
            {Object.entries(specs).map(([key, value]: [string, any]) => (
              <div key={key} className="flex justify-between py-3 border-b border-zinc-800">
                <span className="text-muted-foreground capitalize">{key.replace(/([A-Z])/g, ' $1').trim()}</span>
                <span className="font-medium">{value}</span>
              </div>
            ))}
          </div>
        </TabsContent>
        <TabsContent value="reviews" className="py-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            <div className="lg:col-span-2 space-y-8">
              {reviews?.map((review) => (
                <div key={review.id} className="pb-8 border-b border-zinc-800">
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-bold">{review.customerName}</span>
                    <span className="text-xs text-muted-foreground">{new Date(review.createdAt).toLocaleDateString()}</span>
                  </div>
                  <StarRating rating={review.rating} size={14} className="mb-3" />
                  <p className="text-zinc-400">{review.comment}</p>
                </div>
              ))}
              {(!reviews || reviews.length === 0) && (
                <p className="text-muted-foreground italic">No reviews yet. Be the first to review this product!</p>
              )}
            </div>

            <div className="bg-zinc-900 p-6 rounded-2xl border border-zinc-800 h-fit">
              <h3 className="text-xl font-bold mb-4">Write a Review</h3>
              <div className="space-y-4">
                <div>
                  <Label>Name</Label>
                  <Input 
                    placeholder="Your name" 
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                  />
                </div>
                <div>
                  <Label>Rating</Label>
                  <div className="flex gap-1 mt-1">
                    {[1, 2, 3, 4, 5].map((s) => (
                      <button 
                        key={s} 
                        onClick={() => setReviewRating(s)}
                        className="focus:outline-none"
                      >
                        <MessageSquare className={cn("h-6 w-6", s <= reviewRating ? "text-amber-500 fill-amber-500" : "text-zinc-700")} />
                      </button>
                    ))}
                  </div>
                </div>
                <div>
                  <Label>Comment</Label>
                  <Textarea 
                    placeholder="Share your experience" 
                    className="min-h-[100px]"
                    value={reviewComment}
                    onChange={(e) => setReviewComment(e.target.value)}
                  />
                </div>
                <Button 
                  className="w-full bg-emerald-600 hover:bg-emerald-700"
                  onClick={() => submitReview.mutate({ productId: product.id, customerName, rating: reviewRating, comment: reviewComment })}
                  disabled={submitReview.isPending || !customerName || !reviewComment}
                >
                  {submitReview.isPending ? <Loader2 className="h-4 w-4 animate-spin" /> : "Submit Review"}
                </Button>
              </div>
            </div>
          </div>
        </TabsContent>
      </Tabs>

      {relatedProducts && relatedProducts.length > 0 && (
        <section className="py-12 border-t border-zinc-800">
          <h2 className="text-2xl font-bold mb-8">Related Products</h2>
          <ProductGrid products={relatedProducts} />
        </section>
      )}
    </div>
  );
}
