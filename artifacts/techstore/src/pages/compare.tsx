import React, { useState, useEffect } from 'react';
import { useQuery } from '@tanstack/react-query';
import { apiFetch } from '@/lib/api';
import { Product } from '@/components/products/ProductCard';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { StarRating } from '@/components/common/StarRating';
import { PriceDisplay } from '@/components/common/PriceDisplay';
import { AddToCartButton } from '@/components/common/AddToCartButton';
import { X, Scale, PlusCircle } from 'lucide-react';
import { Link } from 'wouter';
import { Badge } from '@/components/ui/badge';

export default function ComparePage() {
  const [productIds, setProductIds] = useState<number[]>([]);

  // In a real app, this would likely come from search params or local storage
  // For this mockup, we'll allow adding from a list or pre-populate if needed
  
  const { data: products, isLoading } = useQuery<Product[]>({
    queryKey: ['compare', productIds],
    queryFn: async () => {
      if (productIds.length === 0) return [];
      const res = await apiFetch<any>(`/compare`, {
        method: 'POST',
        body: JSON.stringify({ productIds }),
      });
      return res.products;
    },
    enabled: productIds.length > 0,
  });

  const removeProduct = (id: number) => {
    setProductIds(prev => prev.filter(p => p !== id));
  };

  const clearAll = () => setProductIds([]);

  if (productIds.length === 0) {
    return (
      <div className="container py-24 text-center">
        <div className="bg-muted p-6 rounded-full inline-block mb-6">
          <Scale size={48} className="text-muted-foreground" />
        </div>
        <h1 className="text-3xl font-bold mb-4">Compare Products</h1>
        <p className="text-muted-foreground mb-8 max-w-md mx-auto">
          Add products to compare them side-by-side and find the perfect tech for you.
        </p>
        <Link href="/products">
          <Button size="lg" className="gap-2">
            <PlusCircle size={18} /> Add Products to Compare
          </Button>
        </Link>
      </div>
    );
  }

  const features = [
    { label: 'Brand', key: 'brand' },
    { label: 'Category', key: 'categoryName' },
    { label: 'Price', key: 'price', render: (val: number) => <PriceDisplay price={val} /> },
    { label: 'Rating', key: 'averageRating', render: (val: number, p: Product) => (
      <div className="flex flex-col gap-1">
        <StarRating rating={val || 0} size={14} />
        <span className="text-xs text-muted-foreground">({p.reviewCount} reviews)</span>
      </div>
    )},
    { label: 'Stock Status', key: 'stockQty', render: (val: number) => (
      val > 0 ? (
        <Badge variant="secondary" className="bg-emerald-500/10 text-emerald-500 border-none">In Stock</Badge>
      ) : (
        <Badge variant="destructive">Out of Stock</Badge>
      )
    )},
    { label: 'Description', key: 'shortDescription' },
  ];

  return (
    <div className="container py-12">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold">Product Comparison</h1>
        <Button variant="ghost" onClick={clearAll} className="text-muted-foreground">
          Clear All
        </Button>
      </div>

      <div className="overflow-x-auto">
        <Table className="border-collapse">
          <TableHeader>
            <TableRow className="hover:bg-transparent">
              <TableHead className="w-[200px] bg-muted/50"></TableHead>
              {products?.map((product) => (
                <TableHead key={product.id} className="min-w-[250px] p-4 text-center">
                  <div className="relative group">
                    <Button 
                      variant="ghost" 
                      size="icon" 
                      className="absolute -top-2 -right-2 h-6 w-6 rounded-full bg-background border shadow-sm opacity-0 group-hover:opacity-100 transition-opacity"
                      onClick={() => removeProduct(product.id)}
                    >
                      <X size={12} />
                    </Button>
                    <div className="aspect-square bg-muted rounded-md mb-4 overflow-hidden">
                      <img src={product.imageUrl || ''} alt={product.name} className="w-full h-full object-cover" />
                    </div>
                    <Link href={`/products/${product.id}`}>
                      <h3 className="font-bold text-sm mb-2 hover:text-accent cursor-pointer line-clamp-2">
                        {product.name}
                      </h3>
                    </Link>
                    <AddToCartButton productId={product.id} size="sm" className="w-full" />
                  </div>
                </TableHead>
              ))}
              {productIds.length < 4 && (
                <TableHead className="min-w-[250px] p-4 text-center">
                  <div className="h-full flex flex-col items-center justify-center border-2 border-dashed rounded-md p-8 bg-muted/20">
                    <PlusCircle className="text-muted-foreground mb-2" size={32} />
                    <Link href="/products">
                      <Button variant="link" size="sm">Add more</Button>
                    </Link>
                  </div>
                </TableHead>
              )}
            </TableRow>
          </TableHeader>
          <TableBody>
            {features.map((feature) => (
              <TableRow key={feature.key}>
                <TableCell className="font-semibold bg-muted/30">{feature.label}</TableCell>
                {products?.map((product) => (
                  <TableCell key={product.id} className="text-center p-6 align-top">
                    {feature.render ? feature.render((product as any)[feature.key], product) : (product as any)[feature.key]}
                  </TableCell>
                ))}
                {productIds.length < 4 && <TableCell className="bg-muted/5"></TableCell>}
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
