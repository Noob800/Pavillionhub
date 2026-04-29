import React, { useState, useEffect } from 'react';
import { useQuery } from '@tanstack/react-query';
import { apiFetch } from '@/lib/api';
import { Product } from '@/components/products/ProductCard';
import { Button } from '@/components/ui/button';
import { Table, TableBody, TableCell, TableRow } from '@/components/ui/table';
import { PriceDisplay } from '@/components/common/PriceDisplay';
import { AddToCartButton } from '@/components/common/AddToCartButton';
import { X, Scale, PlusCircle, Check, Minus, MessageSquare } from 'lucide-react';
import { Link } from 'wouter';
import { Badge } from '@/components/ui/badge';
import { formatKES, usdToKes } from '@/lib/currency';

export default function ComparePage() {
  const [productIds, setProductIds] = useState<number[]>([]);

  useEffect(() => {
    const saved = localStorage.getItem('compare_products');
    if (saved) {
      try {
        setProductIds(JSON.parse(saved));
      } catch (e) {
        console.error("Failed to parse compare products", e);
      }
    }
  }, []);

  const { data: products, isLoading } = useQuery<Product[]>({
    queryKey: ['compare-data', productIds],
    queryFn: async () => {
      if (productIds.length === 0) return [];
      // Fetch each product details
      const results = await Promise.all(
        productIds.map(id => apiFetch<Product>(`/products/${id}`))
      );
      return results;
    },
    enabled: productIds.length > 0,
  });

  const removeProduct = (id: number) => {
    const newIds = productIds.filter(p => p !== id);
    setProductIds(newIds);
    localStorage.setItem('compare_products', JSON.stringify(newIds));
  };

  if (productIds.length === 0) {
    return (
      <div className="container py-24 text-center">
        <div className="bg-zinc-100 p-6 rounded-full inline-block mb-6">
          <Scale size={48} className="text-zinc-400" />
        </div>
        <h1 className="text-3xl font-bold mb-4">Compare Products</h1>
        <p className="text-zinc-500 mb-8 max-w-md mx-auto">
          Add products to compare them side-by-side and find the perfect tech for you.
        </p>
        <Link href="/products">
          <Button size="lg" className="bg-blue-600 hover:bg-blue-700 gap-2">
            <PlusCircle size={18} /> Browse Laptops
          </Button>
        </Link>
      </div>
    );
  }

  // Parse all specs to get a master list of categories and keys
  const specCategories: Record<string, Set<string>> = {};
  products?.forEach(p => {
    if (p.specs) {
      try {
        const specs = JSON.parse(p.specs);
        Object.entries(specs).forEach(([key, value]) => {
          // Simplistic grouping: if key contains 'Processor/CPU' -> Performance, etc.
          let cat = "Other Specifications";
          const k = key.toLowerCase();
          if (k.includes('processor') || k.includes('cpu') || k.includes('ram') || k.includes('memory') || k.includes('storage') || k.includes('ssd') || k.includes('graphics') || k.includes('gpu')) {
            cat = "Performance";
          } else if (k.includes('display') || k.includes('screen') || k.includes('resolution') || k.includes('refresh')) {
            cat = "Display";
          } else if (k.includes('port') || k.includes('usb') || k.includes('hdmi') || k.includes('wifi') || k.includes('bluetooth')) {
            cat = "Connectivity";
          }
          
          if (!specCategories[cat]) specCategories[cat] = new Set();
          specCategories[cat].add(key);
        });
      } catch (e) {}
    }
  });

  const cheapestInStock = products
    ?.filter(p => p.stockQty > 0)
    .sort((a, b) => a.price - b.price)[0];

  return (
    <div className="container py-12">
      <div className="flex justify-between items-end mb-8 border-b border-zinc-200 pb-6">
        <div>
          <h1 className="text-3xl font-black tracking-tight">Product Comparison</h1>
          <p className="text-zinc-500 mt-1">Comparing {productIds.length} items</p>
        </div>
        <Button variant="ghost" onClick={() => { setProductIds([]); localStorage.removeItem('compare_products'); }} className="text-zinc-500">
          Clear All
        </Button>
      </div>

      <div className="overflow-x-auto">
        <div className="min-w-[800px]">
          {/* Sticky Header with Images */}
          <div className="grid grid-cols-[200px_repeat(4,1fr)] sticky top-[100px] z-20 bg-white border-b border-zinc-200 shadow-sm">
            <div className="p-4 bg-zinc-50 flex items-center font-bold text-zinc-400 uppercase tracking-widest text-xs">
              Model Details
            </div>
            {products?.map((product) => (
              <div key={product.id} className="p-4 border-l border-zinc-100 relative group flex flex-col">
                <Button 
                  variant="ghost" 
                  size="icon" 
                  className="absolute top-2 right-2 h-6 w-6 rounded-full bg-white border shadow-sm opacity-0 group-hover:opacity-100 transition-opacity z-10"
                  onClick={() => removeProduct(product.id)}
                >
                  <X size={12} />
                </Button>
                
                {cheapestInStock?.id === product.id && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-emerald-600 text-white text-[10px] font-black px-2 py-0.5 rounded-full uppercase tracking-widest whitespace-nowrap">
                    Best Value
                  </div>
                )}

                <div className="aspect-square bg-zinc-50 rounded-lg mb-3 overflow-hidden p-4">
                  <img src={product.imageUrl || ''} alt={product.name} className="w-full h-full object-contain" />
                </div>
                <h3 className="font-bold text-sm mb-2 line-clamp-2 min-h-[40px]">
                  {product.name}
                </h3>
                <div className="mt-auto pt-2">
                  <PriceDisplay price={product.price} compareAtPrice={product.compareAtPrice} size="sm" />
                  <AddToCartButton productId={product.id} size="sm" className="w-full mt-3 bg-blue-600 hover:bg-blue-700 font-bold" />
                </div>
              </div>
            ))}
            {/* Fill empty columns up to 4 */}
            {Array.from({ length: Math.max(0, 4 - (products?.length || 0)) }).map((_, i) => (
              <div key={`empty-${i}`} className="p-4 border-l border-zinc-100 flex flex-col items-center justify-center text-center">
                <Link href="/products">
                  <div className="h-full w-full flex flex-col items-center justify-center border-2 border-dashed rounded-lg p-4 bg-zinc-50 hover:bg-zinc-100 transition-colors cursor-pointer group">
                    <PlusCircle className="text-zinc-300 group-hover:text-blue-500 mb-2" size={32} />
                    <span className="text-xs font-bold text-zinc-400 group-hover:text-blue-500 uppercase tracking-widest">Add Device</span>
                  </div>
                </Link>
              </div>
            ))}
          </div>

          {/* Comparison Content */}
          <Table className="border-collapse">
            <TableBody>
              {/* Trust Section */}
              <TableRow className="bg-blue-50/50">
                <TableCell className="font-bold text-blue-900 uppercase tracking-widest text-[10px] bg-blue-100/50 border-r border-blue-200">Pavillion Hub Trust</TableCell>
                {products?.map((product) => (
                  <TableCell key={product.id} className="p-4 border-l border-blue-100 text-center">
                    <div className="space-y-2">
                      <div className="flex items-center justify-center gap-1 text-[10px] font-bold text-emerald-700">
                        <Check size={10} /> 1 Year Warranty
                      </div>
                      <div className="flex items-center justify-center gap-1 text-[10px] font-bold text-blue-700">
                        <Check size={10} /> Trade-In Value Up to {formatKES(usdToKes(product.price * 0.3))}
                      </div>
                      <div className="flex items-center justify-center gap-1 text-[10px] font-bold text-zinc-700">
                        {product.stockQty > 0 ? <><Check size={10} /> In Stock ({product.stockQty} units)</> : <><X size={10} /> Out of Stock</>}
                      </div>
                    </div>
                  </TableCell>
                ))}
                {Array.from({ length: Math.max(0, 4 - (products?.length || 0)) }).map((_, i) => (
                  <TableCell key={`empty-trust-${i}`} className="border-l border-blue-100" />
                ))}
              </TableRow>

              {/* Spec Rows */}
              {Object.entries(specCategories).map(([category, keys]) => (
                <React.Fragment key={category}>
                  <TableRow className="bg-zinc-900 text-white hover:bg-zinc-900">
                    <TableCell colSpan={5} className="py-2 px-4 font-black uppercase tracking-[0.2em] text-[10px]">
                      {category}
                    </TableCell>
                  </TableRow>
                  {Array.from(keys).map(key => (
                    <TableRow key={key} className="hover:bg-transparent border-b border-zinc-100">
                      <TableCell className="font-semibold text-zinc-500 text-xs py-3 px-4 bg-zinc-50/50 border-r border-zinc-100">{key}</TableCell>
                      {products?.map((product) => {
                        let value = <Minus size={14} className="text-zinc-300 mx-auto" />;
                        if (product.specs) {
                          try {
                            const specs = JSON.parse(product.specs);
                            if (specs[key]) value = <span className="text-xs text-zinc-900 font-medium">{specs[key]}</span>;
                          } catch (e) {}
                        }
                        return (
                          <TableCell key={product.id} className="text-center p-4 border-l border-zinc-100">
                            {value}
                          </TableCell>
                        );
                      })}
                      {Array.from({ length: Math.max(0, 4 - (products?.length || 0)) }).map((_, i) => (
                        <TableCell key={`empty-spec-${i}`} className="border-l border-zinc-100" />
                      ))}
                    </TableRow>
                  ))}
                </React.Fragment>
              ))}
            </TableBody>
          </Table>

          {/* Decision Guidance Footer */}
          <div className="mt-12 p-8 bg-zinc-950 rounded-2xl text-white relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-blue-600/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
            <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-8">
              <div className="text-center md:text-left">
                <h3 className="text-2xl font-black mb-2 tracking-tight">Still Not Sure Which To Choose?</h3>
                <p className="text-zinc-400 max-w-lg">
                  Ask our AI expert. It can analyze these products based on your specific needs, budget, and workflow.
                </p>
              </div>
              <Button size="lg" className="bg-blue-600 hover:bg-blue-700 h-14 px-8 rounded-full font-bold gap-2 text-lg">
                <MessageSquare size={20} /> Ask AI Expert
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
