import React from "react";
import { Phone, MessageSquare, Mail, MapPin, ChevronRight, Wrench, Zap, ArrowLeftRight, Building2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Link } from "wouter";

export default function SupportPage() {
  const contactMethods = [
    {
      icon: <Phone className="h-6 w-6 text-emerald-600" />,
      title: "Call Us",
      value: "0700 123 456",
      subtext: "Mon-Sat 8am-7pm",
      buttonText: "Call Now",
      href: "tel:0700123456",
    },
    {
      icon: <MessageSquare className="h-6 w-6 text-emerald-600" />,
      title: "WhatsApp",
      value: "Chat on WhatsApp",
      subtext: "Typical response: Under 5 minutes",
      buttonText: "Open WhatsApp",
      href: "https://wa.me/254700123456",
    },
    {
      icon: <Mail className="h-6 w-6 text-emerald-600" />,
      title: "Email",
      value: "info@pavillionhub.co.ke",
      subtext: "Response within 2 hours",
      buttonText: "Send Email",
      href: "mailto:info@pavillionhub.co.ke",
    },
  ];

  const faqs = [
    {
      question: "How do I book a repair?",
      answer: "Visit our Repairs page or call us at 0700 123 456 to schedule a pickup or drop-off at our Westlands store.",
    },
    {
      question: "What laptop brands do you service?",
      answer: "We service all major brands including Apple, Dell, HP, Lenovo, Asus, and more. Our technicians are certified to handle both hardware and software issues.",
    },
    {
      question: "What is your trade-in process?",
      answer: "Bring your device to our store in Westlands for a free valuation. If you accept the offer, the value will be deducted from your new purchase.",
    },
    {
      question: "Do you offer business/bulk pricing?",
      answer: "Yes, we offer competitive pricing for business procurement. Visit our Business page or contact our corporate sales team for a custom quote.",
    },
    {
      question: "What warranty do you provide?",
      answer: "All products come with a minimum 1-year manufacturer warranty. Some brands may offer extended warranty options at the time of purchase.",
    },
    {
      question: "How long do repairs take?",
      answer: "Most minor repairs and upgrades are completed same-day. More complex hardware repairs may take 24-48 hours depending on part availability.",
    },
  ];

  const quickLinks = [
    { name: "Laptop Repair", href: "/services/repairs", icon: <Wrench className="h-5 w-5" /> },
    { name: "Upgrades", href: "/services/upgrades", icon: <Zap className="h-5 w-5" /> },
    { name: "Trade-In", href: "/services/trade-in", icon: <ArrowLeftRight className="h-5 w-5" /> },
    { name: "Business Procurement", href: "/services/business", icon: <Building2 className="h-5 w-5" /> },
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="bg-zinc-950 text-white py-16 md:py-24">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">We're here to help.</h1>
          <p className="text-xl text-zinc-400 max-w-2xl mx-auto mb-8">
            Contact our Nairobi team by phone, WhatsApp, email, or visit us at Westlands.
          </p>
        </div>
      </section>

      <div className="container mx-auto px-4 -mt-12">
        {/* Contact Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          {contactMethods.map((method, idx) => (
            <Card key={idx} className="border-zinc-200 shadow-sm hover:shadow-md transition-shadow">
              <CardContent className="pt-8 pb-6 text-center">
                <div className="bg-emerald-50 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4">
                  {method.icon}
                </div>
                <h3 className="text-lg font-semibold text-zinc-900 mb-1">{method.title}</h3>
                <p className="text-zinc-900 font-medium mb-1">{method.value}</p>
                <p className="text-sm text-zinc-500 mb-6">{method.subtext}</p>
                <Button className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-semibold" asChild>
                  <a href={method.href}>{method.buttonText}</a>
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Visit Us & FAQ Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
          {/* Visit Us */}
          <section>
            <h2 className="text-2xl font-bold text-zinc-900 mb-6">Visit Our Store</h2>
            <div className="bg-zinc-100 rounded-2xl aspect-video mb-6 flex items-center justify-center border border-zinc-200">
              <div className="text-center p-6">
                <MapPin className="h-10 w-10 text-zinc-400 mx-auto mb-2" />
                <p className="text-zinc-500 font-medium">Map View</p>
              </div>
            </div>
            <div className="space-y-4">
              <div className="flex gap-4">
                <MapPin className="h-6 w-6 text-emerald-600 shrink-0 mt-1" />
                <div>
                  <h4 className="font-bold text-zinc-900">Address</h4>
                  <p className="text-zinc-600">Pavillion Hub, Westlands Square, Waiyaki Way, Westlands, Nairobi.</p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="w-6 h-6 shrink-0" />
                <div>
                  <h4 className="font-bold text-zinc-900">Opening Hours</h4>
                  <p className="text-zinc-600">Mon – Sat: 8:00 AM – 7:00 PM</p>
                  <p className="text-zinc-600">Sun: Closed</p>
                </div>
              </div>
            </div>
          </section>

          {/* FAQ */}
          <section>
            <h2 className="text-2xl font-bold text-zinc-900 mb-6">Frequently Asked Questions</h2>
            <Accordion type="single" collapsible className="w-full">
              {faqs.map((faq, idx) => (
                <AccordionItem key={idx} value={`item-${idx}`} className="border-zinc-200">
                  <AccordionTrigger className="text-left font-medium hover:text-emerald-600 transition-colors">
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-zinc-600">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </section>
        </div>

        {/* Service Quick Links */}
        <section className="pb-16">
          <h2 className="text-2xl font-bold text-zinc-900 mb-6">Our Services</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {quickLinks.map((link, idx) => (
              <Link key={idx} href={link.href} className="flex items-center justify-between p-4 rounded-xl border border-zinc-200 hover:border-emerald-600 hover:bg-emerald-50 transition-all group">
                <div className="flex items-center gap-3">
                  <div className="text-zinc-400 group-hover:text-emerald-600 transition-colors">
                    {link.icon}
                  </div>
                  <span className="font-semibold text-zinc-900">{link.name}</span>
                </div>
                <ChevronRight className="h-4 w-4 text-zinc-300 group-hover:text-emerald-600 transition-colors" />
              </Link>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
