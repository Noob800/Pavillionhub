import { Navbar } from "./Navbar";
import { Footer } from "./Footer";
import { FloatingChat } from "@/components/common/FloatingChat";

interface LayoutProps {
  children: React.ReactNode;
}

export function Layout({ children }: LayoutProps) {
  return (
    <div className="relative flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1">{children}</main>
      <Footer />
      <FloatingChat />
    </div>
  );
}
