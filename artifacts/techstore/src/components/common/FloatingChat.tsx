import { MessageCircle, X } from "lucide-react";
import { useState } from "react";

export function FloatingChat() {
  const [dismissed, setDismissed] = useState(false);
  const [hovered, setHovered] = useState(false);

  const openWhatsApp = () => {
    const msg = encodeURIComponent("Hi Pavillion Hub! I'd like some help finding the right tech.");
    window.open(`https://wa.me/254700123456?text=${msg}`, "_blank");
  };

  if (dismissed) return null;

  return (
    <div className="fixed bottom-6 right-6 z-[90] flex flex-col items-end gap-2">
      {/* Tooltip */}
      {hovered && (
        <div className="bg-zinc-900 text-white text-[12px] font-semibold px-3 py-2 rounded-xl shadow-lg whitespace-nowrap animate-in fade-in slide-in-from-bottom-2 duration-150">
          Chat with us on WhatsApp
          <div className="absolute bottom-[-5px] right-5 w-2.5 h-2.5 bg-zinc-900 rotate-45" />
        </div>
      )}

      <div className="relative flex items-center gap-2">
        {/* Dismiss */}
        <button
          onClick={() => setDismissed(true)}
          className="w-5 h-5 bg-zinc-500 hover:bg-zinc-600 text-white rounded-full flex items-center justify-center transition-colors"
          title="Dismiss"
        >
          <X className="h-3 w-3" />
        </button>

        {/* Main chat button */}
        <button
          onClick={openWhatsApp}
          onMouseEnter={() => setHovered(true)}
          onMouseLeave={() => setHovered(false)}
          className="w-14 h-14 bg-[#25D366] hover:bg-[#1ebe5d] active:scale-95 text-white rounded-full flex items-center justify-center shadow-lg hover:shadow-xl transition-all duration-200"
          aria-label="Chat on WhatsApp"
        >
          <MessageCircle className="h-7 w-7" strokeWidth={2} />
        </button>
      </div>
    </div>
  );
}
