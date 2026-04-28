import React, { useState } from 'react';
import { Sparkles, ArrowRight, Loader2 } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { apiFetch } from '@/lib/api';
import { toast } from '@/hooks/use-toast';
import { Link } from 'wouter';

export const AIRecommendWidget: React.FC = () => {
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [recommendations, setRecommendations] = useState<any[] | null>(null);

  const handleRecommend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;

    setIsLoading(true);
    try {
      const response: any = await apiFetch('/ai/recommend', {
        method: 'POST',
        body: JSON.stringify({
          useCase: input,
          preferences: 'general',
          budget: 5000,
        }),
      });
      setRecommendations(response.recommendations || []);
    } catch (error) {
      toast({
        title: "Recommendation error",
        description: "Failed to get AI recommendations. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <section className="py-12 bg-accent/5 rounded-3xl overflow-hidden my-12 border border-accent/10">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center">
          <div className="inline-flex items-center justify-center p-2 bg-emerald-500/10 rounded-full mb-4">
            <Sparkles className="h-5 w-5 text-emerald-500" />
          </div>
          <h2 className="text-3xl font-bold mb-4">What are you looking for today?</h2>
          <p className="text-muted-foreground mb-8">
            Tell our AI what you need, and we'll find the perfect match from our curated collection.
          </p>

          <form onSubmit={handleRecommend} className="relative max-w-xl mx-auto mb-8">
            <Input
              placeholder="e.g. 'I need a high-performance laptop for video editing under $2000'"
              className="pr-32 py-6 rounded-full border-accent/20 focus:ring-emerald-500/20"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              disabled={isLoading}
            />
            <Button 
              type="submit" 
              className="absolute right-1.5 top-1.5 bottom-1.5 rounded-full bg-emerald-600 hover:bg-emerald-700 px-6"
              disabled={!input.trim() || isLoading}
            >
              {isLoading ? <Loader2 className="h-4 w-4 animate-spin" /> : "Ask AI"}
            </Button>
          </form>

          {recommendations && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 animate-in fade-in slide-in-from-bottom-4 duration-500">
              {recommendations.map((product) => (
                <Card key={product.id} className="bg-card border-accent/10 hover:border-accent/30 transition-all text-left overflow-hidden group">
                  <Link href={`/products/${product.id}`}>
                    <CardContent className="p-0 flex items-center cursor-pointer">
                      <div className="w-24 h-24 shrink-0 bg-muted overflow-hidden">
                        <img src={product.imageUrl || 'https://via.placeholder.com/100x100'} alt={product.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform" />
                      </div>
                      <div className="p-4 flex-grow min-w-0">
                        <h4 className="font-semibold text-sm line-clamp-1 group-hover:text-emerald-500 transition-colors">{product.name}</h4>
                        <p className="text-xs text-muted-foreground line-clamp-1 mb-1">{product.shortDescription}</p>
                        <div className="flex items-center justify-between">
                           <span className="text-emerald-500 font-bold">${product.price}</span>
                           <ArrowRight className="h-3 w-3 text-muted-foreground group-hover:translate-x-1 transition-transform" />
                        </div>
                      </div>
                    </CardContent>
                  </Link>
                </Card>
              ))}
              {recommendations.length === 0 && (
                <p className="col-span-full text-muted-foreground italic">No specific products found. Try broading your search.</p>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
