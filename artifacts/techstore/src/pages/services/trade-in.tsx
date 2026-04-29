import React, { useState } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { ArrowLeftRight, CheckCircle2, DollarSign, Smartphone, Laptop, Monitor, Tablet } from 'lucide-react';
import { apiFetch } from '@/lib/api';
import { toast } from '@/hooks/use-toast';

const steps = [
  { title: "Tell Us About Your Device", description: "Provide the model and condition of your old tech." },
  { title: "Get Instant Estimate", description: "Receive a fair market value range for your device." },
  { title: "Bring It In, Get Credit", description: "Visit our Westlands shop for a final check and credit." }
];

export default function TradeInPage() {
  const [deviceType, setDeviceType] = useState('Laptop');
  const [estimate, setEstimate] = useState<{ min: number; max: number } | null>(null);
  const [isCalculating, setIsCalculating] = useState(false);

  const handleEstimate = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsCalculating(true);
    
    // Mock calculation logic for the estimator
    setTimeout(() => {
      const baseValue = deviceType === 'Laptop' ? 25000 : deviceType === 'Desktop' ? 15000 : 10000;
      const condition = (e.currentTarget.elements.namedItem('condition') as HTMLSelectElement).value;
      const multipliers: Record<string, number> = { 'Excellent': 1.2, 'Good': 1.0, 'Fair': 0.7, 'Poor': 0.4 };
      const val = baseValue * (multipliers[condition] || 1);
      
      setEstimate({
        min: Math.floor(val * 0.8),
        max: Math.ceil(val * 1.2)
      });
      setIsCalculating(false);
    }, 800);
  };

  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="bg-zinc-950 text-white py-20 px-4">
        <div className="container mx-auto text-center max-w-3xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-bold uppercase tracking-widest mb-6">
            <ArrowLeftRight size={14} /> Sustainable Tech
          </div>
          <h1 className="text-4xl md:text-5xl font-bold mb-6">Turn Your Old Tech Into New Tech</h1>
          <p className="text-xl text-zinc-400 mb-8">
            Trade-in with Pavillion Hub and get credit towards your next purchase. Instant estimates, fair pricing.
          </p>
        </div>
      </section>

      {/* How it Works */}
      <section className="py-16 container mx-auto px-4 border-b border-zinc-100">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {steps.map((step, idx) => (
            <div key={idx} className="text-center space-y-4">
              <div className="w-12 h-12 rounded-full bg-emerald-600 text-white flex items-center justify-center text-xl font-bold mx-auto mb-4">
                {idx + 1}
              </div>
              <h3 className="text-lg font-bold">{step.title}</h3>
              <p className="text-zinc-500 text-sm">{step.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Estimator Widget */}
      <section className="py-20 bg-zinc-50">
        <div className="container mx-auto px-4 max-w-4xl">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
            <Card className="p-8 border-zinc-200">
              <h2 className="text-2xl font-bold mb-6">Trade-In Estimator</h2>
              <form onSubmit={handleEstimate} className="space-y-6">
                <div className="space-y-3">
                  <Label>Device Type</Label>
                  <div className="grid grid-cols-4 gap-2">
                    {[
                      { id: 'Laptop', icon: <Laptop size={18} /> },
                      { id: 'Desktop', icon: <Monitor size={18} /> },
                      { id: 'Tablet', icon: <Tablet size={18} /> },
                      { id: 'Phone', icon: <Smartphone size={18} /> }
                    ].map(type => (
                      <button
                        key={type.id}
                        type="button"
                        onClick={() => setDeviceType(type.id)}
                        className={`flex flex-col items-center justify-center p-3 rounded-lg border transition-all ${deviceType === type.id ? 'bg-blue-600 border-blue-600 text-white' : 'bg-white border-zinc-200 text-zinc-500 hover:border-blue-400'}`}
                      >
                        {type.icon}
                        <span className="text-[10px] mt-1 font-bold">{type.id}</span>
                      </button>
                    ))}
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="brand">Brand & Model</Label>
                  <Input id="brand" name="brand" placeholder="e.g. MacBook Pro 2019" required />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="condition">Condition</Label>
                  <select id="condition" name="condition" className="w-full h-10 px-3 rounded-md border border-input bg-background text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" required>
                    <option value="Excellent">Excellent (No scratches, fully functional)</option>
                    <option value="Good">Good (Minor wear, fully functional)</option>
                    <option value="Fair">Fair (Noticeable wear, fully functional)</option>
                    <option value="Poor">Poor (Damaged or non-functional parts)</option>
                  </select>
                </div>

                <Button type="submit" className="w-full bg-blue-600 hover:bg-blue-700 h-12 text-lg font-semibold" disabled={isCalculating}>
                  {isCalculating ? "Calculating..." : "Get Instant Estimate"}
                </Button>
              </form>
            </Card>

            <div className="space-y-8">
              {estimate ? (
                <div className="bg-white p-8 rounded-xl border border-blue-200 shadow-sm animate-in fade-in slide-in-from-bottom-4 duration-500">
                  <h3 className="text-zinc-500 uppercase tracking-widest text-xs font-bold mb-2">Estimated Value</h3>
                  <div className="text-4xl font-black text-blue-600 mb-4">
                    KES {estimate.min.toLocaleString()} – {estimate.max.toLocaleString()}
                  </div>
                  <p className="text-sm text-zinc-500 mb-6">
                    This is an initial estimate based on your description. Final value depends on in-person inspection.
                  </p>
                  <Button className="w-full bg-emerald-600 hover:bg-emerald-700 h-12 font-bold" onClick={() => toast({ title: "Booking Form", description: "This would open a booking calendar." })}>
                    Claim This Offer
                  </Button>
                </div>
              ) : (
                <div className="bg-blue-50 p-8 rounded-xl border border-blue-100 flex flex-col items-center justify-center text-center min-h-[300px]">
                  <DollarSign size={48} className="text-blue-200 mb-4" />
                  <p className="text-blue-900 font-medium">Use the estimator to see how much your old device is worth.</p>
                </div>
              )}

              <div className="space-y-4">
                <h3 className="font-bold text-lg">Why Trade-In?</h3>
                <div className="space-y-3">
                  <div className="flex gap-3">
                    <CheckCircle2 className="text-emerald-500 shrink-0" size={20} />
                    <p className="text-sm text-zinc-600"><strong>Instant Credit:</strong> Apply the value immediately to your new purchase.</p>
                  </div>
                  <div className="flex gap-3">
                    <CheckCircle2 className="text-emerald-500 shrink-0" size={20} />
                    <p className="text-sm text-zinc-600"><strong>Eco-Friendly:</strong> We ensure old parts are recycled or refurbished responsibly.</p>
                  </div>
                  <div className="flex gap-3">
                    <CheckCircle2 className="text-emerald-500 shrink-0" size={20} />
                    <p className="text-sm text-zinc-600"><strong>Hassle-Free:</strong> No need to find a buyer or worry about shipping.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Accepted Brands */}
      <section className="py-16 container mx-auto px-4 max-w-4xl">
        <div className="border border-zinc-200 rounded-xl p-8 bg-white">
          <h3 className="text-lg font-bold mb-4">Accepted Brands & Terms</h3>
          <p className="text-sm text-zinc-500 mb-6">
            We currently accept laptops, desktops, and high-end tablets from the following brands: Apple, Dell, HP, Lenovo, ASUS, Microsoft, and Samsung.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm">
            <div>
              <h4 className="font-bold mb-2">What's Accepted:</h4>
              <ul className="list-disc pl-5 space-y-1 text-zinc-600">
                <li>Devices up to 7 years old</li>
                <li>Working chargers (preferred)</li>
                <li>International models</li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-2">What's NOT Accepted:</h4>
              <ul className="list-disc pl-5 space-y-1 text-zinc-600">
                <li>Stolen or blacklisted devices</li>
                <li>Devices with severe water damage</li>
                <li>Custom-built non-branded PCs</li>
              </ul>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
