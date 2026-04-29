import React, { useState } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Building2, Users, Truck, ShieldCheck, Briefcase, FileText } from 'lucide-react';
import { apiFetch } from '@/lib/api';
import { toast } from '@/hooks/use-toast';

const benefits = [
  { icon: <Briefcase className="text-blue-500" />, title: "Volume Discounts", description: "Competitive pricing for bulk laptop and hardware orders." },
  { icon: <Users className="text-emerald-500" />, title: "Dedicated Support", description: "Personal account manager for all your IT requirements." },
  { icon: <Truck className="text-purple-500" />, title: "Nairobi-wide Delivery", description: "Fast, secure delivery to your office anywhere in Nairobi." },
  { icon: <ShieldCheck className="text-yellow-500" />, title: "Service Contracts", description: "Maintenance & repair agreements to keep your team productive." }
];

export default function BusinessPage() {
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    const formData = new FormData(e.currentTarget);
    const data = {
      customerName: formData.get('contact'),
      customerEmail: formData.get('email'),
      customerPhone: formData.get('phone'),
      notes: `Business Procurement Request\nCompany: ${formData.get('company')}\nUnits: ${formData.get('units')}\nRequirements: ${formData.get('requirements')}\nLocation: ${formData.get('location')}`,
      items: [],
      status: 'pending'
    };

    try {
      await apiFetch('/quotations', {
        method: 'POST',
        body: JSON.stringify(data),
      });
      toast({
        title: "Request Received",
        description: "Your account manager will contact you with a formal quotation within 24 hours.",
      });
      (e.target as HTMLFormElement).reset();
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to submit request. Please email info@pavillionhub.co.ke.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="bg-zinc-950 text-white py-24 px-4 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-600/10 to-transparent" />
        <div className="container mx-auto text-center max-w-4xl relative z-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-bold uppercase tracking-widest mb-6">
            <Building2 size={14} /> Enterprise Solutions
          </div>
          <h1 className="text-4xl md:text-6xl font-black mb-6 tracking-tight">Technology Solutions for Kenyan Businesses</h1>
          <p className="text-xl text-zinc-400 mb-10 max-w-2xl mx-auto">
            From bulk procurement to IT maintenance, Pavillion Hub is Kenya's trusted partner for modern business technology.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Button size="lg" className="bg-blue-600 hover:bg-blue-700 h-14 px-8 text-lg font-bold" onClick={() => document.getElementById('procurement-form')?.scrollIntoView({ behavior: 'smooth' })}>
              Request Business Quote
            </Button>
            <Button size="lg" variant="outline" className="border-zinc-700 text-white hover:bg-zinc-800 h-14 px-8 text-lg font-bold">
              Download Catalog
            </Button>
          </div>
        </div>
      </section>

      {/* Benefits Grid */}
      <section className="py-20 container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {benefits.map((benefit, idx) => (
            <div key={idx} className="p-6 rounded-2xl border border-zinc-100 bg-white hover:border-blue-200 transition-colors">
              <div className="w-12 h-12 rounded-xl bg-zinc-50 flex items-center justify-center mb-6">
                {benefit.icon}
              </div>
              <h3 className="text-lg font-bold mb-2">{benefit.title}</h3>
              <p className="text-sm text-zinc-500 leading-relaxed">{benefit.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Procurement Form */}
      <section id="procurement-form" className="py-20 bg-zinc-50 border-y border-zinc-200">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            <div>
              <h2 className="text-3xl font-black mb-6 uppercase tracking-tight">Bulk Procurement & RFQs</h2>
              <p className="text-zinc-600 mb-8 leading-relaxed">
                Need to equip a new office or upgrade your team's hardware? Our business team specializes in sourcing large volumes of laptops, desktops, and peripherals at preferential rates.
              </p>
              
              <div className="space-y-6">
                <div className="flex gap-4 p-4 bg-white rounded-xl border border-zinc-100">
                  <div className="w-10 h-10 rounded-full bg-blue-50 flex items-center justify-center shrink-0">
                    <FileText className="text-blue-600" size={20} />
                  </div>
                  <div>
                    <h4 className="font-bold">Formal Quotations</h4>
                    <p className="text-xs text-zinc-500">We provide KRA-compliant ETR invoices and formal PDF quotes for internal approvals.</p>
                  </div>
                </div>
                <div className="flex gap-4 p-4 bg-white rounded-xl border border-zinc-100">
                  <div className="w-10 h-10 rounded-full bg-emerald-50 flex items-center justify-center shrink-0">
                    <Truck className="text-emerald-600" size={20} />
                  </div>
                  <div>
                    <h4 className="font-bold">Managed Rollouts</h4>
                    <p className="text-xs text-zinc-500">Free delivery and optional on-site setup for orders within Nairobi.</p>
                  </div>
                </div>
              </div>
            </div>

            <Card className="p-8 border-zinc-200 shadow-xl">
              <h3 className="text-xl font-bold mb-6">Business Inquiry Form</h3>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="company">Company Name</Label>
                    <Input id="company" name="company" placeholder="Pavillion Hub Ltd" required />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="contact">Contact Person</Label>
                    <Input id="contact" name="contact" placeholder="Jane Smith" required />
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="email">Work Email</Label>
                    <Input id="email" name="email" type="email" placeholder="procurement@company.co.ke" required />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="phone">Phone Number</Label>
                    <Input id="phone" name="phone" placeholder="0700 123 456" required />
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="units">Estimated Units</Label>
                    <Input id="units" name="units" type="number" placeholder="e.g. 10" required />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="location">Delivery Location</Label>
                    <Input id="location" name="location" placeholder="e.g. Westlands, Nairobi" required />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="requirements">Requirements</Label>
                  <Textarea id="requirements" name="requirements" placeholder="Describe the products or services you need..." className="h-32" required />
                </div>
                <Button type="submit" className="w-full bg-blue-600 hover:bg-blue-700 h-12 text-lg font-bold" disabled={isSubmitting}>
                  {isSubmitting ? "Submitting..." : "Send Request"}
                </Button>
              </form>
            </Card>
          </div>
        </div>
      </section>

      {/* Trusted By */}
      <section className="py-20 container mx-auto px-4 text-center">
        <h3 className="text-zinc-400 uppercase tracking-widest text-xs font-bold mb-12">Trusted By Leading Kenyan Enterprises</h3>
        <div className="flex flex-wrap justify-center items-center gap-12 md:gap-24 opacity-30 grayscale contrast-125">
          <span className="text-3xl font-black">TECHCO</span>
          <span className="text-3xl font-black">NAIROBI LABS</span>
          <span className="text-3xl font-black">WESTLANDS IT</span>
          <span className="text-3xl font-black">SAFARI TECH</span>
          <span className="text-3xl font-black">EMERALD BIZ</span>
        </div>
      </section>
    </div>
  );
}
