import React, { useState } from 'react';
import { Sparkles, Bot, Loader2 } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { apiFetch } from '@/lib/api';
import { toast } from '@/hooks/use-toast';
import { ProductCard } from '@/components/products/ProductCard';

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
    <section className="py-20 bg-zinc-950 text-white overflow-hidden">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center justify-center p-3 bg-emerald-500/10 rounded-full mb-6">
            <Bot className="h-8 w-8 text-emerald-500" />
          </div>
          <h2 className="text-3xl md:text-4xl font-bold mb-4">AI Shopping Assistant</h2>
          <p className="text-zinc-400 mb-10 max-w-2xl mx-auto">
            Describe what you need in plain English, and our AI will find the perfect tech for your specific needs and budget.
          </p>

          <form onSubmit={handleRecommend} className="relative max-w-2xl mx-auto mb-16">
            <div className="relative group">
              <div className="absolute -inset-1 bg-gradient-to-r from-emerald-600 to-blue-600 rounded-full blur opacity-25 group-hover:opacity-40 transition duration-1000 group-hover:duration-200"></div>
              <div className="relative flex items-center">
                <Input
                  placeholder="Describe what you need (e.g. 'I need a laptop for video editing under $2000')"
                  className="pl-6 pr-44 py-7 rounded-full bg-zinc-900 border-zinc-800 text-white placeholder:text-zinc-500 focus:ring-emerald-500/20"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  disabled={isLoading}
                />
                <Button 
                  type="submit" 
                  className="absolute right-1.5 top-1.5 bottom-1.5 rounded-full bg-emerald-600 hover:bg-emerald-700 px-8 text-sm font-bold"
                  disabled={!input.trim() || isLoading}
                >
                  {isLoading ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Searching...
                    </>
                  ) : (
                    <>
                      <Sparkles className="mr-2 h-4 w-4" />
                      Get Recommendations
                    </>
                  )}
                </Button>
              </div>
            </div>
          </form>

          {recommendations && (
            <div className="animate-in fade-in slide-in-from-bottom-8 duration-700">
              {recommendations.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 text-left">
                  {recommendations.slice(0, 4).map((product) => (
                    <ProductCard key={product.id} product={product} />
                  ))}
                </div>
              ) : (
                <div className="p-8 rounded-2xl bg-zinc-900/50 border border-zinc-800">
                  <p className="text-zinc-400 italic">No specific products found. Try broading your search description.</p>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
