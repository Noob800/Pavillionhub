import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

interface FAQ {
  question: string;
  answer: string;
}

interface FAQSectionProps {
  faqs: FAQ[];
  title?: string;
  className?: string;
}

export function FAQSection({ faqs, title = "Frequently Asked Questions", className }: FAQSectionProps) {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section className={cn("py-12", className)}>
      <div className="container mx-auto px-4 max-w-3xl">
        <h2 className="text-2xl font-bold text-zinc-900 mb-8">{title}</h2>
        <div className="space-y-3">
          {faqs.map((faq, i) => (
            <div key={i} className="bg-white border border-zinc-200 rounded-xl overflow-hidden">
              <button
                className="w-full flex items-center justify-between gap-4 px-5 py-4 text-left"
                onClick={() => setOpen(open === i ? null : i)}
                aria-expanded={open === i}
              >
                <span className="text-[15px] font-semibold text-zinc-900">{faq.question}</span>
                <ChevronDown className={cn(
                  "h-4 w-4 text-zinc-400 flex-shrink-0 transition-transform duration-200",
                  open === i && "rotate-180"
                )} />
              </button>
              {open === i && (
                <div className="px-5 pb-5">
                  <p className="text-[14px] text-zinc-600 leading-relaxed">{faq.answer}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
