import React from 'react';
import { Link } from 'wouter';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';

export const FeaturedBanner: React.FC = () => {
  return (
    <section className="py-12 bg-zinc-950 overflow-hidden relative">
      <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] [background-size:16px_16px]" />
      <div className="container mx-auto px-4 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          <div className="text-white">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Pavillion Hub. <br />
              Nairobi's Choice for Premium Tech.
            </h2>
            <p className="text-zinc-400 mb-8 max-w-md">
              From the latest MacBook Pro to professional repair services. We are your complete technology destination in Westlands.
            </p>
            <Link href="/products">
              <Button size="lg" className="bg-emerald-600 text-white hover:bg-emerald-700">
                Browse All Products
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          </div>
          <div className="flex justify-center md:justify-end">
            <div className="relative w-full max-w-lg aspect-video rounded-xl overflow-hidden shadow-2xl">
              <img 
                src="https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=600&q=80" 
                alt="MacBook Pro"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
