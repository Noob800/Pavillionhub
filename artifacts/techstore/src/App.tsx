import { Switch, Route, Router as WouterRouter } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { ThemeProvider } from "next-themes";
import NotFound from "@/pages/not-found";
import { Layout } from "@/components/layout/Layout";

// Import all pages
import HomePage from "@/pages/home";
import ProductsPage from "@/pages/products";
import ProductDetailPage from "@/pages/product-detail";
import CartPage from "@/pages/cart";
import CheckoutPage from "@/pages/checkout";
import OrderConfirmationPage from "@/pages/order-confirmation";
import ComparePage from "@/pages/compare";
import SearchPage from "@/pages/search";
import DealsPage from "@/pages/deals";
import SupportPage from "@/pages/support";

// Service Pages
import RepairsPage from "@/pages/services/repairs";
import UpgradesPage from "@/pages/services/upgrades";
import TradeInPage from "@/pages/services/trade-in";
import BusinessPage from "@/pages/services/business";

// Admin Pages
import AdminDashboardPage from "@/pages/admin/dashboard";
import AdminProductsPage from "@/pages/admin/products";
import AdminOrdersPage from "@/pages/admin/orders";
import AdminCustomersPage from "@/pages/admin/customers";
import AdminInventoryPage from "@/pages/admin/inventory";
import AdminQuotationsPage from "@/pages/admin/quotations";
import PosPage from "@/pages/admin/pos";
import AdminPromotionsPage from "@/pages/admin/promotions";
import AdminAnalyticsPage from "@/pages/admin/analytics";

const queryClient = new QueryClient();

function Router() {
  return (
    <Layout>
      <Switch>
        <Route path="/" component={HomePage} />
        <Route path="/products" component={ProductsPage} />
        <Route path="/products/:id" component={ProductDetailPage} />
        <Route path="/cart" component={CartPage} />
        <Route path="/checkout" component={CheckoutPage} />
        <Route path="/order-confirmation/:orderId" component={OrderConfirmationPage} />
        <Route path="/compare" component={ComparePage} />
        <Route path="/search" component={SearchPage} />
        <Route path="/deals" component={DealsPage} />
        <Route path="/support" component={SupportPage} />
        
        {/* Service Routes */}
        <Route path="/services/repairs" component={RepairsPage} />
        <Route path="/services/upgrades" component={UpgradesPage} />
        <Route path="/services/trade-in" component={TradeInPage} />
        <Route path="/services/business" component={BusinessPage} />
        
        {/* Admin Routes */}
        <Route path="/admin" component={AdminDashboardPage} />
        <Route path="/admin/products" component={AdminProductsPage} />
        <Route path="/admin/orders" component={AdminOrdersPage} />
        <Route path="/admin/customers" component={AdminCustomersPage} />
        <Route path="/admin/inventory" component={AdminInventoryPage} />
        <Route path="/admin/quotations" component={AdminQuotationsPage} />
        <Route path="/admin/pos" component={PosPage} />
        <Route path="/admin/promotions" component={AdminPromotionsPage} />
        <Route path="/admin/analytics" component={AdminAnalyticsPage} />

        <Route component={NotFound} />
      </Switch>
    </Layout>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider attribute="class" defaultTheme="light">
        <TooltipProvider>
          <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
            <Router />
          </WouterRouter>
          <Toaster />
        </TooltipProvider>
      </ThemeProvider>
    </QueryClientProvider>
  );
}

export default App;
