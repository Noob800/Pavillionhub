import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Zap, ArrowUpCircle, Cpu, HardDrive, Smartphone, HelpCircle } from 'lucide-react';
import { apiFetch } from '@/lib/api';
import { toast } from '@/hooks/use-toast';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';

const upgradeOptions = [
  {
    title: "RAM Upgrade",
    icon: <Cpu className="text-blue-500" />,
    description: "Faster multitasking and smoother performance.",
    options: [
      { label: "8GB to 16GB", price: "KES 5,500" },
      { label: "8GB to 32GB", price: "KES 12,000" }
    ]
  },
  {
    title: "SSD Upgrade",
    icon: <HardDrive className="text-emerald-500" />,
    description: "More storage and lightning-fast boot times.",
    options: [
      { label: "256GB to 512GB", price: "KES 6,500" },
      { label: "256GB to 1TB", price: "KES 14,000" }
    ]
  },
  {
    title: "Battery Replacement",
    icon: <Zap className="text-yellow-500" />,
    description: "Restore your laptop's original battery life.",
    options: [
      { label: "Standard Replacement", price: "From KES 3,500" }
    ]
  },
  {
    title: "Screen Upgrade",
    icon: <Smartphone className="text-purple-500" />,
    description: "Crisper visuals with higher resolution panels.",
    options: [
      { label: "Full HD Replacement", price: "From KES 8,000" }
    ]
  }
];

export default function UpgradesPage() {
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    const formData = new FormData(e.currentTarget);
    const data = {
      customerName: formData.get('name'),
      customerEmail: formData.get('email'),
      customerPhone: formData.get('phone'),
      notes: `Upgrade Request\nDevice: ${formData.get('device')}\nRequirements: ${formData.get('requirements')}`,
      items: [],
      status: 'pending'
    };

    try {
      await apiFetch('/quotations', {
        method: 'POST',
        body: JSON.stringify(data),
      });
      toast({
        title: "Quote Request Sent",
        description: "We'll analyze your device specs and send you a custom upgrade quote.",
      });
      (e.target as HTMLFormElement).reset();
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to submit request. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="bg-zinc-950 text-white py-20 px-4 border-b border-emerald-500/20">
        <div className="container mx-auto text-center max-w-3xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-500 text-xs font-bold uppercase tracking-widest mb-6">
            <ArrowUpCircle size={14} /> Performance Boost
          </div>
          <h1 className="text-4xl md:text-5xl font-bold mb-6">Supercharge Your Laptop</h1>
          <p className="text-xl text-zinc-400 mb-8">
            Professional upgrades from KES 2,500. Don't buy new—make your current tech faster than ever.
          </p>
          <Button size="lg" className="bg-emerald-600 hover:bg-emerald-700 h-12 px-8 font-bold" onClick={() => document.getElementById('booking-form')?.scrollIntoView({ behavior: 'smooth' })}>
            Request an Upgrade Quote
          </Button>
        </div>
      </section>

      {/* Upgrade Options */}
      <section className="py-16 container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {upgradeOptions.map((upgrade, idx) => (
            <Card key={idx} className="border-zinc-200">
              <CardHeader>
                <div className="mb-4">{upgrade.icon}</div>
                <CardTitle className="text-xl">{upgrade.title}</CardTitle>
                <p className="text-sm text-zinc-500">{upgrade.description}</p>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  {upgrade.options.map((opt, i) => (
                    <div key={i} className="flex justify-between items-center text-sm p-2 bg-zinc-50 rounded border border-zinc-100">
                      <span className="font-medium">{opt.label}</span>
                      <span className="text-emerald-600 font-bold">{opt.price}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Before & After */}
      <section className="py-16 bg-zinc-950 text-white overflow-hidden">
        <div className="container mx-auto px-4">
          <h2 className="text-2xl font-bold mb-12 text-center">Performance Comparison</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div className="space-y-6">
              <h3 className="text-lg font-semibold flex items-center gap-2"><HelpCircle className="text-zinc-500" /> Standard 8GB RAM / HDD</h3>
              <div className="space-y-4">
                <div className="space-y-1">
                  <div className="flex justify-between text-xs uppercase tracking-wider text-zinc-500"><span>Boot Time</span> <span>45 Seconds</span></div>
                  <div className="h-2 w-full bg-zinc-800 rounded-full overflow-hidden">
                    <div className="h-full bg-zinc-600 w-[80%]" />
                  </div>
                </div>
                <div className="space-y-1">
                  <div className="flex justify-between text-xs uppercase tracking-wider text-zinc-500"><span>App Opening</span> <span>Slow / Laggy</span></div>
                  <div className="h-2 w-full bg-zinc-800 rounded-full overflow-hidden">
                    <div className="h-full bg-zinc-600 w-[60%]" />
                  </div>
                </div>
              </div>
            </div>
            <div className="space-y-6">
              <h3 className="text-lg font-semibold flex items-center gap-2 text-emerald-400"><Zap className="text-emerald-400" /> Upgraded 16GB RAM / NVMe SSD</h3>
              <div className="space-y-4">
                <div className="space-y-1">
                  <div className="flex justify-between text-xs uppercase tracking-wider text-emerald-500/50"><span>Boot Time</span> <span>8 Seconds</span></div>
                  <div className="h-2 w-full bg-zinc-800 rounded-full overflow-hidden">
                    <div className="h-full bg-emerald-500 w-[15%]" />
                  </div>
                </div>
                <div className="space-y-1">
                  <div className="flex justify-between text-xs uppercase tracking-wider text-emerald-500/50"><span>App Opening</span> <span>Instant</span></div>
                  <div className="h-2 w-full bg-zinc-800 rounded-full overflow-hidden">
                    <div className="h-full bg-emerald-500 w-[5%]" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Booking Form */}
      <section id="booking-form" className="py-16 bg-zinc-50 border-y border-zinc-200">
        <div className="container mx-auto px-4 max-w-2xl">
          <Card className="p-8">
            <h2 className="text-2xl font-bold mb-6">Request Your Upgrade Quote</h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="name">Full Name</Label>
                  <Input id="name" name="name" placeholder="John Doe" required />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="phone">Phone Number</Label>
                  <Input id="phone" name="phone" placeholder="0700 123 456" required />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="device">Your Device Model</Label>
                <Input id="device" name="device" placeholder="e.g. Dell Latitude 5420" required />
              </div>
              <div className="space-y-2">
                <Label htmlFor="requirements">What do you want to upgrade?</Label>
                <Textarea id="requirements" name="requirements" placeholder="e.g. I want to increase my RAM to 16GB and install a 512GB SSD." required />
              </div>
              <Button type="submit" className="w-full bg-emerald-600 hover:bg-emerald-700 h-12 text-lg font-semibold" disabled={isSubmitting}>
                {isSubmitting ? "Submitting..." : "Get Free Quote"}
              </Button>
            </form>
          </Card>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16 container mx-auto px-4 max-w-3xl">
        <h2 className="text-2xl font-bold mb-8 text-center">Frequently Asked Questions</h2>
        <Accordion type="single" collapsible className="w-full">
          <AccordionItem value="item-1">
            <AccordionTrigger>Will upgrading void my warranty?</AccordionTrigger>
            <AccordionContent>
              In many cases, RAM and SSD upgrades do not void the manufacturer's warranty if performed by professionals. We use genuine parts and follow industry standards.
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value="item-2">
            <AccordionTrigger>How long does an upgrade take?</AccordionTrigger>
            <AccordionContent>
              Most RAM and SSD upgrades are completed within 2-4 hours. Data migration can take longer depending on the amount of data being moved.
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value="item-3">
            <AccordionTrigger>Do you back up my data?</AccordionTrigger>
            <AccordionContent>
              We always recommend customers back up their data before any service. However, we also offer data cloning services to move your entire OS and files to a new drive.
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      </section>
    </div>
  );
}
