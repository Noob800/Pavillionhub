import { Link } from "wouter";
import { Facebook, Twitter, Instagram, Youtube, Mail, Phone, MapPin, MessageSquare } from "lucide-react";
import { Button } from "@/components/ui/button";

export function Footer() {
  return (
    <footer className="w-full bg-zinc-950 text-white border-t border-zinc-800">
      <div className="container py-12 md:py-16">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-4">
          <div className="space-y-6">
            <Link href="/" className="text-xl font-bold tracking-tight">
              PAVILLION<span className="text-emerald-500 font-black">HUB</span>
            </Link>
            <p className="text-sm text-zinc-400 leading-relaxed">
              Kenya's Premier Tech Destination. Authorized reseller of Dell, HP, Lenovo, Asus & more. Serving Nairobi and all of Kenya.
            </p>
            <div className="flex space-x-2">
              <Button variant="ghost" size="icon" className="text-zinc-400 hover:text-white hover:bg-zinc-800 rounded-full" asChild>
                <a href="#"><Facebook className="h-4 w-4" /></a>
              </Button>
              <Button variant="ghost" size="icon" className="text-zinc-400 hover:text-white hover:bg-zinc-800 rounded-full" asChild>
                <a href="#"><Twitter className="h-4 w-4" /></a>
              </Button>
              <Button variant="ghost" size="icon" className="text-zinc-400 hover:text-white hover:bg-zinc-800 rounded-full" asChild>
                <a href="#"><Instagram className="h-4 w-4" /></a>
              </Button>
              <Button variant="ghost" size="icon" className="text-zinc-400 hover:text-white hover:bg-zinc-800 rounded-full" asChild>
                <a href="#"><Youtube className="h-4 w-4" /></a>
              </Button>
            </div>
            <div className="pt-4 border-t border-zinc-900">
              <div className="bg-zinc-900 px-4 py-3 rounded-lg border border-zinc-800 flex items-center gap-3">
                <div className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
                <span className="text-xs font-bold uppercase tracking-wider text-zinc-300">Authorized Dealer</span>
              </div>
            </div>
          </div>

          <div>
            <h3 className="mb-6 text-[11px] font-bold uppercase tracking-[0.2em] text-zinc-500">Shop</h3>
            <ul className="space-y-3 text-sm">
              <li><Link href="/products?category=laptops" className="text-zinc-400 hover:text-emerald-500 transition-colors">Laptops</Link></li>
              <li><Link href="/products?category=desktops" className="text-zinc-400 hover:text-emerald-500 transition-colors">Desktops</Link></li>
              <li><Link href="/products?category=accessories" className="text-zinc-400 hover:text-emerald-500 transition-colors">Accessories</Link></li>
              <li><Link href="/products?category=components" className="text-zinc-400 hover:text-emerald-500 transition-colors">Components</Link></li>
              <li><Link href="/deals" className="text-zinc-400 hover:text-emerald-500 transition-colors">Special Deals</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="mb-6 text-[11px] font-bold uppercase tracking-[0.2em] text-zinc-500">Services</h3>
            <ul className="space-y-3 text-sm">
              <li><Link href="/services/repairs" className="text-zinc-400 hover:text-emerald-500 transition-colors">Laptop Repair</Link></li>
              <li><Link href="/services/upgrades" className="text-zinc-400 hover:text-emerald-500 transition-colors">SSD/RAM Upgrades</Link></li>
              <li><Link href="/services/trade-in" className="text-zinc-400 hover:text-emerald-500 transition-colors">Trade-In Program</Link></li>
              <li><Link href="/services/business" className="text-zinc-400 hover:text-emerald-500 transition-colors">Business Procurement</Link></li>
              <li><Link href="/services/business" className="text-zinc-400 hover:text-emerald-500 transition-colors">Service Quotation</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="mb-6 text-[11px] font-bold uppercase tracking-[0.2em] text-zinc-500">Contact Us</h3>
            <ul className="space-y-4 text-sm">
              <li className="flex items-start gap-3">
                <Phone className="h-4 w-4 text-emerald-500 mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-zinc-200 font-medium">0700 123 456</p>
                  <p className="text-zinc-500 text-xs">Customer Support</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <MessageSquare className="h-4 w-4 text-emerald-500 mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-zinc-200 font-medium">WhatsApp Support</p>
                  <p className="text-zinc-500 text-xs">Fast Response</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="h-4 w-4 text-emerald-500 mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-zinc-200 font-medium">info@pavillionhub.co.ke</p>
                  <p className="text-zinc-500 text-xs">Email Enquiries</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="h-4 w-4 text-emerald-500 mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-zinc-200 font-medium">Westlands, Nairobi</p>
                  <p className="text-zinc-500 text-xs">Visit Our Store</p>
                </div>
              </li>
            </ul>
            <div className="mt-6 text-xs text-zinc-500 font-medium">
              <p>Mon - Sat: 8:00 AM - 7:00 PM</p>
              <p>Sun: Closed</p>
            </div>
          </div>
        </div>
        
        <div className="mt-16 border-t border-zinc-900 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs font-medium text-zinc-500">
          <div className="flex items-center gap-2">
            <span>© {new Date().getFullYear()} Pavillion Hub. All rights reserved.</span>
            <span className="mx-2">|</span>
            <span className="flex items-center gap-1">Made in 🇰🇪 Kenya</span>
          </div>
          <div className="flex items-center gap-6">
            <span className="text-zinc-400">All prices in KES</span>
            <Link href="/support" className="hover:text-white transition-colors">Privacy Policy</Link>
            <Link href="/support" className="hover:text-white transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
