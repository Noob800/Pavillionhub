import { Link } from "wouter";
import { Facebook, Twitter, Instagram, Youtube, Mail, Phone, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export function Footer() {
  return (
    <footer className="w-full bg-zinc-950 text-white">
      <div className="container py-12 md:py-16">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-4">
          <div className="space-y-6">
            <Link href="/" className="text-xl font-bold tracking-tight">
              TECH<span className="text-emerald-500 font-black">STORE</span>
            </Link>
            <p className="text-sm text-zinc-400 leading-relaxed">
              Premium electronics marketplace. We provide the latest gadgets, computers, and accessories with a commitment to quality and excellence.
            </p>
            <div className="flex space-x-2">
              <Button variant="ghost" size="icon" className="text-zinc-400 hover:text-white hover:bg-zinc-800" asChild>
                <a href="#"><Facebook className="h-4 w-4" /></a>
              </Button>
              <Button variant="ghost" size="icon" className="text-zinc-400 hover:text-white hover:bg-zinc-800" asChild>
                <a href="#"><Twitter className="h-4 w-4" /></a>
              </Button>
              <Button variant="ghost" size="icon" className="text-zinc-400 hover:text-white hover:bg-zinc-800" asChild>
                <a href="#"><Instagram className="h-4 w-4" /></a>
              </Button>
              <Button variant="ghost" size="icon" className="text-zinc-400 hover:text-white hover:bg-zinc-800" asChild>
                <a href="#"><Youtube className="h-4 w-4" /></a>
              </Button>
            </div>
          </div>

          <div>
            <h3 className="mb-6 text-sm font-semibold uppercase tracking-wider text-white">Shop</h3>
            <ul className="space-y-3 text-sm">
              <li><Link href="/products?category=laptops" className="text-zinc-400 hover:text-emerald-500 transition-colors">Laptops</Link></li>
              <li><Link href="/products?category=desktops" className="text-zinc-400 hover:text-emerald-500 transition-colors">Desktops</Link></li>
              <li><Link href="/products?category=accessories" className="text-zinc-400 hover:text-emerald-500 transition-colors">Accessories</Link></li>
              <li><Link href="/deals" className="text-zinc-400 hover:text-emerald-500 transition-colors">Special Deals</Link></li>
              <li><Link href="/products" className="text-zinc-400 hover:text-emerald-500 transition-colors">All Products</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="mb-6 text-sm font-semibold uppercase tracking-wider text-white">Support</h3>
            <ul className="space-y-3 text-sm">
              <li><Link href="/about" className="text-zinc-400 hover:text-emerald-500 transition-colors">About Us</Link></li>
              <li><Link href="/contact" className="text-zinc-400 hover:text-emerald-500 transition-colors">Contact Us</Link></li>
              <li><Link href="/shipping" className="text-zinc-400 hover:text-emerald-500 transition-colors">Shipping Policy</Link></li>
              <li><Link href="/returns" className="text-zinc-400 hover:text-emerald-500 transition-colors">Returns & Exchanges</Link></li>
              <li><Link href="/faq" className="text-zinc-400 hover:text-emerald-500 transition-colors">FAQs</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="mb-6 text-sm font-semibold uppercase tracking-wider text-white">Newsletter</h3>
            <p className="mb-4 text-sm text-zinc-400">Subscribe to get notified about product launches and special offers.</p>
            <form className="flex flex-col gap-3">
              <Input
                type="email"
                placeholder="Enter your email"
                className="bg-zinc-900 border-zinc-800 text-white placeholder:text-zinc-500 focus-visible:ring-emerald-500"
              />
              <Button type="submit" className="bg-emerald-600 hover:bg-emerald-700 text-white border-none">Subscribe</Button>
            </form>
          </div>
        </div>
        
        <div className="mt-16 border-t border-zinc-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-zinc-500">
          <p>© {new Date().getFullYear()} TECHSTORE. All rights reserved.</p>
          <div className="flex gap-6">
            <Link href="/privacy" className="hover:text-white">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-white">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
