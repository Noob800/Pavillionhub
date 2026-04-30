import { Switch, Route, Router as WouterRouter } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { ThemeProvider } from "next-themes";
import { HelmetProvider } from "react-helmet-async";
import NotFound from "@/pages/not-found";
import { Layout } from "@/components/layout/Layout";

// Public pages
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
import TrackOrderPage from "@/pages/track-order";

// Service pages
import RepairsServicePage from "@/pages/services/repairs";
import UpgradesPage from "@/pages/services/upgrades";
import TradeInServicePage from "@/pages/services/trade-in";
import BusinessPage from "@/pages/services/business";

// SEO Authority pages
import LaptopsPage from "@/pages/seo/laptops";
import DesktopsPage from "@/pages/seo/desktops";
import AccessoriesPage from "@/pages/seo/accessories";
import RepairsNairobiPage from "@/pages/seo/repairs-nairobi";
import ItUpgradesPage from "@/pages/seo/it-upgrades";
import BusinessITPage from "@/pages/seo/business-it";

// SEO Collection + Programmatic pages
import CollectionPage from "@/pages/seo/collection";
import ProgrammaticPage from "@/pages/seo/programmatic";

// SEO Comparison engine
import ProductComparePage from "@/pages/seo/product-compare";

// Admin — core
import AdminDashboardPage from "@/pages/admin/dashboard";
import AdminProductsPage from "@/pages/admin/products";
import AdminOrdersPage from "@/pages/admin/orders";
import AdminCustomersPage from "@/pages/admin/customers";
import AdminInventoryPage from "@/pages/admin/inventory";
import AdminQuotationsPage from "@/pages/admin/quotations";
import PosPage from "@/pages/admin/pos";
import AdminPromotionsPage from "@/pages/admin/promotions";
import AdminAnalyticsPage from "@/pages/admin/analytics";
import AdminSEOPage from "@/pages/admin/seo";

// Admin — new ERP modules
import AdminRepairsPage from "@/pages/admin/repairs";
import AdminTradeInPage from "@/pages/admin/trade-in";
import AdminMpesaPage from "@/pages/admin/mpesa";
import AdminLeadsPage from "@/pages/admin/leads";
import AdminProcurementPage from "@/pages/admin/procurement";
import AdminWarrantiesPage from "@/pages/admin/warranties";

const queryClient = new QueryClient({
  defaultOptions: {
    queries: { staleTime: 30000, retry: 1 },
  },
});

function Router() {
  return (
    <Layout>
      <Switch>
        {/* Public */}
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
        <Route path="/track-order" component={TrackOrderPage} />

        {/* Service pages */}
        <Route path="/services/repairs" component={RepairsServicePage} />
        <Route path="/services/upgrades" component={UpgradesPage} />
        <Route path="/services/trade-in" component={TradeInServicePage} />
        <Route path="/services/business" component={BusinessPage} />

        {/* SEO Authority pages */}
        <Route path="/laptops" component={LaptopsPage} />
        <Route path="/desktops" component={DesktopsPage} />
        <Route path="/accessories" component={AccessoriesPage} />
        <Route path="/repairs-nairobi" component={RepairsNairobiPage} />
        <Route path="/it-upgrades" component={ItUpgradesPage} />
        <Route path="/business-it" component={BusinessITPage} />

        {/* SEO Collection pages */}
        <Route path="/collections/:slug" component={CollectionPage} />

        {/* SEO Programmatic pages */}
        <Route path="/best/:slug" component={ProgrammaticPage} />

        {/* SEO Comparison engine — URL-based */}
        <Route path="/compare/:slug1-vs-:slug2" component={ProductComparePage} />

        {/* Admin — core ERP */}
        <Route path="/admin" component={AdminDashboardPage} />
        <Route path="/admin/pos" component={PosPage} />
        <Route path="/admin/orders" component={AdminOrdersPage} />
        <Route path="/admin/customers" component={AdminCustomersPage} />
        <Route path="/admin/quotations" component={AdminQuotationsPage} />
        <Route path="/admin/analytics" component={AdminAnalyticsPage} />
        <Route path="/admin/seo" component={AdminSEOPage} />

        {/* Admin — operations */}
        <Route path="/admin/repairs" component={AdminRepairsPage} />
        <Route path="/admin/trade-in" component={AdminTradeInPage} />
        <Route path="/admin/leads" component={AdminLeadsPage} />
        <Route path="/admin/warranties" component={AdminWarrantiesPage} />

        {/* Admin — finance */}
        <Route path="/admin/mpesa" component={AdminMpesaPage} />

        {/* Admin — inventory & supply */}
        <Route path="/admin/inventory" component={AdminInventoryPage} />
        <Route path="/admin/procurement" component={AdminProcurementPage} />

        {/* Admin — website */}
        <Route path="/admin/products" component={AdminProductsPage} />
        <Route path="/admin/promotions" component={AdminPromotionsPage} />

        <Route component={NotFound} />
      </Switch>
    </Layout>
  );
}

function App() {
  return (
    <HelmetProvider>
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
    </HelmetProvider>
  );
}

export default App;
