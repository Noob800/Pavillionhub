export const LOGO = "/__mockup/images/pavillion-icon.png";

export const MOCK_PRODUCTS = [
  {
    id: 1, brand: "APPLE", name: "MacBook Pro 16\" M3 Max",
    price: 489000, compareAt: 519000, isNew: true, isSale: true,
    image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=800&q=85",
    specs: [["CPU","Apple M3 Max"],["RAM","36GB"],["SSD","1TB"]] as [string,string][],
    rating: 4.9, reviews: 142,
  },
  {
    id: 2, brand: "DELL", name: "Dell XPS 15 OLED",
    price: 285000, compareAt: 310000, isNew: false, isSale: true,
    image: "https://images.unsplash.com/photo-1593642632559-0c6d3fc62b89?w=800&q=85",
    specs: [["CPU","Intel i9-13900H"],["RAM","32GB DDR5"],["SSD","1TB PCIe"]] as [string,string][],
    rating: 4.7, reviews: 89,
  },
  {
    id: 3, brand: "ASUS", name: "ROG Zephyrus G16",
    price: 320000, compareAt: null, isNew: true, isSale: false,
    image: "https://images.unsplash.com/photo-1603302576837-37561b2e2302?w=800&q=85",
    specs: [["CPU","Ryzen 9 7945HX"],["RAM","32GB DDR5"],["SSD","2TB NVMe"]] as [string,string][],
    rating: 4.8, reviews: 67,
  },
  {
    id: 4, brand: "PAVILLION CUSTOM", name: "Custom RTX 4090 Gaming PC",
    price: 580000, compareAt: 620000, isNew: true, isSale: true,
    image: "https://images.unsplash.com/photo-1587202372634-32705e3bf49c?w=800&q=85",
    specs: [["CPU","Intel Core i9"],["GPU","RTX 4090"],["RAM","64GB DDR5"]] as [string,string][],
    rating: 5.0, reviews: 23,
  },
  {
    id: 5, brand: "APPLE", name: "AirPods Pro 2 (USB-C)",
    price: 38000, compareAt: null, isNew: false, isSale: false,
    image: "https://images.unsplash.com/photo-1606220588913-b3aacb4d2f46?w=800&q=85",
    specs: [["Type","Wireless"],["ANC","Yes"],["Battery","30hr"]] as [string,string][],
    rating: 4.8, reviews: 312,
  },
  {
    id: 6, brand: "SAMSUNG", name: "Galaxy S24 Ultra 512GB",
    price: 215000, compareAt: 235000, isNew: true, isSale: true,
    image: "https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?w=800&q=85",
    specs: [["Display","6.8\" AMOLED"],["RAM","12GB"],["Storage","512GB"]] as [string,string][],
    rating: 4.7, reviews: 198,
  },
  {
    id: 7, brand: "APPLE", name: "iPad Pro M4 13\"",
    price: 195000, compareAt: null, isNew: true, isSale: false,
    image: "https://images.unsplash.com/photo-1561154464-82e9adf32764?w=800&q=85",
    specs: [["Chip","Apple M4"],["Display","13\" OLED"],["Storage","256GB"]] as [string,string][],
    rating: 4.9, reviews: 56,
  },
  {
    id: 8, brand: "SONY", name: "Sony WH-1000XM5",
    price: 47000, compareAt: 52000, isNew: false, isSale: true,
    image: "https://images.unsplash.com/photo-1583394838336-acd977736f90?w=800&q=85",
    specs: [["Type","Over-ear"],["ANC","Best-in-class"],["Battery","30hr"]] as [string,string][],
    rating: 4.8, reviews: 421,
  },
];

export const MOCK_CATEGORIES = [
  { name: "Laptops",     image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=600&q=85", isService: false },
  { name: "Desktops",    image: "https://images.unsplash.com/photo-1587202372775-e229f172b9d7?w=600&q=85", isService: false },
  { name: "Phones",      image: "https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=600&q=85", isService: false },
  { name: "Audio",       image: "https://images.unsplash.com/photo-1606220588913-b3aacb4d2f46?w=600&q=85", isService: false },
  { name: "Components",  image: "https://images.unsplash.com/photo-1591488320449-011701bb6704?w=600&q=85", isService: false },
  { name: "Accessories", image: "https://images.unsplash.com/photo-1618384887929-16ec33fab9ef?w=600&q=85", isService: false },
  { name: "Repairs",     image: "https://images.unsplash.com/photo-1580191947416-62d35a55e71d?w=600&q=85", isService: true },
  { name: "Trade-In",    image: "https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=600&q=85", isService: true },
];

export const TRUST_ITEMS = [
  { icon: "Truck",         title: "Free Nairobi Delivery", sub: "Orders over KES 50,000" },
  { icon: "Wrench",        title: "Same-Day Repairs",      sub: "Walk-in or book ahead" },
  { icon: "ShieldCheck",   title: "1-Year Warranty",       sub: "On all products" },
  { icon: "RefreshCw",     title: "Trade-In Programme",    sub: "Upgrade & save" },
  { icon: "MessageCircle", title: "WhatsApp Support",      sub: "0700 123 456" },
];

export const QUICK_CHIPS = [
  "Laptop under 80K", "MacBook Pro", "Screen repair", "Gaming PC build", "Compare laptops",
];

export function formatKES(price: number): string {
  return `KES ${price.toLocaleString("en-KE")}`;
}
