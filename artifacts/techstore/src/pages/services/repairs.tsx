import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Wrench, ShieldCheck, Clock, CheckCircle2 } from 'lucide-react';
import { apiFetch } from '@/lib/api';
import { toast } from '@/hooks/use-toast';
import { useState } from 'react';

const repairServices = [
  { title: "Screen Replacement", price: "From KES 5,000", image: "https://images.unsplash.com/photo-1588508065123-287b28e013da?w=400&q=80" },
  { title: "Battery Replacement", price: "From KES 3,500", image: "https://images.unsplash.com/photo-1599015091219-c149021e902b?w=400&q=80" },
  { title: "Keyboard Repair", price: "From KES 2,500", image: "https://images.unsplash.com/photo-1511467687858-23d96c32e4ae?w=400&q=80" },
  { title: "Motherboard Repair", price: "From KES 8,000", image: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=400&q=80" },
  { title: "Data Recovery", price: "From KES 4,000", image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc48?w=400&q=80" },
  { title: "Free Diagnosis", price: "FREE", image: "https://images.unsplash.com/photo-1597733336794-12d05021d510?w=400&q=80" },
];

const brands = ["Apple", "Dell", "HP", "Lenovo", "Asus", "Samsung"];

export default function RepairsPage() {
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    const formData = new FormData(e.currentTarget);
    const data = {
      customerName: formData.get('name'),
      customerEmail: formData.get('email'),
      customerPhone: formData.get('phone'),
      notes: `Device: ${formData.get('brand')} ${formData.get('model')}\nIssue: ${formData.get('issue')}\nPreferred Date: ${formData.get('date')}`,
      items: [],
      status: 'pending'
    };

    try {
      await apiFetch('/quotations', {
        method: 'POST',
        body: JSON.stringify(data),
      });
      toast({
        title: "Booking Received",
        description: "We'll contact you shortly to confirm your repair appointment.",
      });
      (e.target as HTMLFormElement).reset();
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to submit booking. Please try again or call us.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="bg-zinc-950 text-white py-20 px-4">
        <div className="container mx-auto text-center max-w-3xl">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">Expert Laptop Repair in Nairobi</h1>
          <p className="text-xl text-zinc-400 mb-8">
            Fast, affordable, warranty-backed repairs. Most repairs done same day at our Westlands center.
          </p>
          <div className="flex flex-wrap justify-center gap-8 text-sm font-medium">
            <div className="flex items-center gap-2"><Clock className="text-emerald-500" size={20} /> 30-min diagnosis</div>
            <div className="flex items-center gap-2"><ShieldCheck className="text-emerald-500" size={20} /> 90-day repair warranty</div>
            <div className="flex items-center gap-2"><CheckCircle2 className="text-emerald-500" size={20} /> Genuine parts</div>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-16 container mx-auto px-4">
        <h2 className="text-2xl font-bold mb-10 text-center uppercase tracking-wider">Our Repair Services</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {repairServices.map((service, idx) => (
            <Card key={idx} className="overflow-hidden border-zinc-200 hover:shadow-md transition-shadow">
              <div className="aspect-video relative">
                <img src={service.image} alt={service.title} className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-4">
                  <span className="text-white font-bold text-lg">{service.price}</span>
                </div>
              </div>
              <CardHeader>
                <CardTitle className="text-lg">{service.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <Button className="w-full bg-emerald-600 hover:bg-emerald-700" onClick={() => document.getElementById('booking-form')?.scrollIntoView({ behavior: 'smooth' })}>
                  Book Now
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Booking Form */}
      <section id="booking-form" className="py-16 bg-zinc-50 border-y border-zinc-200">
        <div className="container mx-auto px-4 max-w-2xl">
          <Card className="p-8">
            <h2 className="text-2xl font-bold mb-6">Book Your Repair</h2>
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
                <Label htmlFor="email">Email Address</Label>
                <Input id="email" name="email" type="email" placeholder="john@example.com" required />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="brand">Device Brand</Label>
                  <select id="brand" name="brand" className="w-full h-10 px-3 rounded-md border border-input bg-background text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500" required>
                    <option value="">Select Brand</option>
                    {brands.map(b => <option key={b} value={b}>{b}</option>)}
                    <option value="Other">Other</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="model">Model Name/Number</Label>
                  <Input id="model" name="model" placeholder="e.g. MacBook Pro M1 2020" required />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="issue">Issue Description</Label>
                <Textarea id="issue" name="issue" placeholder="Please describe the problem..." required />
              </div>
              <div className="space-y-2">
                <Label htmlFor="date">Preferred Date</Label>
                <Input id="date" name="date" type="date" required />
              </div>
              <Button type="submit" className="w-full bg-emerald-600 hover:bg-emerald-700 h-12 text-lg font-semibold" disabled={isSubmitting}>
                {isSubmitting ? "Submitting..." : "Confirm Booking"}
              </Button>
            </form>
          </Card>
        </div>
      </section>

      {/* Brand Trust */}
      <section className="py-16 container mx-auto px-4 text-center">
        <h3 className="text-zinc-400 uppercase tracking-widest text-xs font-bold mb-8">Brands We Service</h3>
        <div className="flex flex-wrap justify-center items-center gap-8 md:gap-16 opacity-50 grayscale">
          {brands.map(brand => (
            <span key={brand} className="text-2xl font-bold tracking-tighter">{brand}</span>
          ))}
        </div>
      </section>
    </div>
  );
}
