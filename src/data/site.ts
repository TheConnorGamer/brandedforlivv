import hoodie from "@/assets/product-hoodie.jpg";
import tee from "@/assets/product-tee.jpg";
import hivis from "@/assets/product-hivis.jpg";
import polo from "@/assets/product-polo.jpg";
import jacket from "@/assets/product-jacket.jpg";
import tunic from "@/assets/product-tunic.jpg";
import beauty from "@/assets/industry-beauty.jpg";
import construction from "@/assets/industry-construction.jpg";
import hospitality from "@/assets/industry-hospitality.jpg";
import fitness from "@/assets/industry-fitness.jpg";
import hero from "@/assets/hero-stack.jpg";

export type Department = "Women" | "Men" | "Kids" | "Unisex";

export type Product = {
  id: string;
  name: string;
  category: string;
  department: Department;
  price: number;
  salePrice?: number;
  colours: string[];
  image: string;
  badge?: "New" | "Bestseller" | "Sale";
};

export const products: Product[] = [
  { id: "oversized-hoodie", name: "Oversized Fleece Hoodie", category: "Hoodies", department: "Unisex", price: 68, colours: ["#1a1a1a", "#585858", "#a89f8f", "#3b4a3d"], image: hoodie, badge: "Bestseller" },
  { id: "organic-tee", name: "Organic Cotton Tee", category: "T-Shirts", department: "Unisex", price: 32, salePrice: 24, colours: ["#f4ecd8", "#1a1a1a", "#3b4a3d", "#8a5a3b"], image: tee, badge: "Sale" },
  { id: "utility-jacket", name: "Utility Shell Jacket", category: "Jackets", department: "Women", price: 128, colours: ["#a89f8f", "#1a1a1a", "#3b4a3d"], image: jacket, badge: "New" },
  { id: "relaxed-polo", name: "Relaxed Piqué Polo", category: "Polos", department: "Men", price: 54, colours: ["#1a1a1a", "#0f2340", "#a89f8f", "#f4ecd8"], image: polo },
  { id: "linen-tunic", name: "Linen Blend Tunic", category: "Tops", department: "Women", price: 72, colours: ["#f4ecd8", "#eddcc2", "#1a1a1a"], image: tunic, badge: "New" },
  { id: "performance-tee", name: "Performance Training Tee", category: "Activewear", department: "Unisex", price: 38, colours: ["#1a1a1a", "#3b4a3d", "#ff6a1f"], image: fitness, badge: "Bestseller" },
  { id: "kids-hoodie", name: "Kids Cozy Hoodie", category: "Hoodies", department: "Kids", price: 42, colours: ["#3b4a3d", "#1a1a1a", "#f4ecd8"], image: hoodie },
  { id: "kids-tee", name: "Kids Graphic Tee", category: "T-Shirts", department: "Kids", price: 22, colours: ["#f4ecd8", "#1a1a1a", "#8a5a3b"], image: tee, badge: "New" },
  { id: "wool-blend-coat", name: "Wool Blend Coat", category: "Outerwear", department: "Women", price: 198, colours: ["#a89f8f", "#1a1a1a"], image: jacket },
  { id: "cargo-trousers", name: "Relaxed Cargo Trousers", category: "Trousers", department: "Men", price: 86, colours: ["#3b4a3d", "#1a1a1a", "#585858"], image: construction },
  { id: "ribbed-tank", name: "Ribbed Cotton Tank", category: "Tops", department: "Women", price: 28, colours: ["#f4ecd8", "#1a1a1a", "#eddcc2"], image: beauty },
  { id: "weekend-overshirt", name: "Weekend Overshirt", category: "Shirts", department: "Men", price: 78, colours: ["#a89f8f", "#3b4a3d", "#1a1a1a"], image: hospitality },
];

export type Collection = {
  id: string;
  name: string;
  tagline: string;
  headline: string;
  image: string;
  accent: string;
};

export const collections: Collection[] = [
  { id: "spring", name: "Spring 2026", tagline: "Light layers, effortless silhouettes", headline: "The Spring Edit", image: hero, accent: "#3b4a3d" },
  { id: "essentials", name: "Everyday Essentials", tagline: "Wardrobe staples for every day", headline: "Built for real life", image: tee, accent: "#2a2420" },
  { id: "active", name: "Move", tagline: "From studio to street", headline: "Activewear that moves with you", image: fitness, accent: "#1a3a2a" },
  { id: "outerwear", name: "Outerwear", tagline: "Layer up in style", headline: "Coats & jackets", image: jacket, accent: "#0f2340" },
  { id: "kids", name: "Little Bloom", tagline: "Comfort they'll love", headline: "Kids collection", image: hoodie, accent: "#6b7f6b" },
];

export type CatalogCategory = {
  name: string;
  image: string;
  count: number;
  department?: Department;
};

export const catalogCategories: CatalogCategory[] = [
  { name: "Women", image: tunic, count: 120, department: "Women" },
  { name: "Men", image: polo, count: 98, department: "Men" },
  { name: "Kids", image: hoodie, count: 64, department: "Kids" },
  { name: "T-Shirts", image: tee, count: 48 },
  { name: "Hoodies", image: hoodie, count: 32 },
  { name: "Jackets", image: jacket, count: 28 },
  { name: "Activewear", image: fitness, count: 36 },
  { name: "Tops", image: beauty, count: 42 },
  { name: "Trousers", image: construction, count: 24 },
  { name: "Accessories", image: hospitality, count: 18 },
];

export const departments: { name: Department; image: string; copy: string }[] = [
  { name: "Women", image: tunic, copy: "Thoughtfully designed pieces for every occasion." },
  { name: "Men", image: polo, copy: "Modern classics with a relaxed, refined fit." },
  { name: "Kids", image: hoodie, copy: "Soft, durable styles they'll reach for every day." },
  { name: "Unisex", image: tee, copy: "Inclusive fits made for everyone." },
];

export const faqs = [
  { q: "What is your shipping policy?", a: "Free standard shipping on orders over £50. Express delivery available at checkout. Most UK orders arrive within 2–4 working days." },
  { q: "How do returns work?", a: "Returns are free within 30 days. Items must be unworn with tags attached. Start a return from your account or contact our team." },
  { q: "How do I find my size?", a: "Each product page includes a detailed size guide. Our fits range from relaxed to tailored — check the fit notes on each item." },
  { q: "Are your fabrics sustainable?", a: "We prioritise organic cotton, recycled polyester and responsibly sourced materials. Look for the 'Conscious' badge on qualifying products." },
  { q: "Do you ship internationally?", a: "Yes — we ship to most of Europe, the US, and Australia. Duties and taxes are calculated at checkout." },
  { q: "Can I track my order?", a: "Once dispatched, you'll receive a tracking link by email. You can also view order status in your account." },
  { q: "Do you offer gift cards?", a: "Digital gift cards are available from £25 to £200. They never expire and can be used on any collection." },
  { q: "How do I care for my garments?", a: "Care instructions are on every garment label. We recommend cold washes and air drying to extend the life of your pieces." },
];

export const galleryTags = ["All", "Women", "Men", "Kids", "Lifestyle", "New"] as const;

export const galleryItems = [
  { tag: "Lifestyle", image: hero, caption: "Spring layering — shot in London" },
  { tag: "Women", image: tunic, caption: "Linen blend tunic, stone" },
  { tag: "Men", image: polo, caption: "Weekend overshirt styling" },
  { tag: "Kids", image: hoodie, caption: "Little Bloom — cozy hoodies" },
  { tag: "Lifestyle", image: beauty, caption: "Soft neutrals for everyday" },
  { tag: "Women", image: jacket, caption: "Utility shell jacket" },
  { tag: "Men", image: hospitality, caption: "Relaxed weekend edit" },
  { tag: "Lifestyle", image: fitness, caption: "Studio to street" },
];

export const trustSignals = [
  "Free shipping over £50",
  "30-day free returns",
  "Sustainable fabrics",
  "Inclusive sizing",
  "Secure checkout",
  "New arrivals weekly",
];

export const testimonials = [
  { name: "Sarah M.", body: "The quality is incredible — my hoodie still looks brand new after a year of weekly washes. Finally found a brand that fits everyone in our family." },
  { name: "James T.", body: "Clean design, great fabrics, and the sizing guide is actually accurate. Ordered three more tees after my first delivery." },
  { name: "Priya K.", body: "Love that they have thoughtful pieces for kids and adults. The linen tunic is my go-to for work and weekends." },
];

export const brandValues = [
  { title: "Made to last", body: "Quality construction and timeless design — pieces you'll wear season after season." },
  { title: "For everyone", body: "Inclusive sizing and gender-neutral styles. Fashion that fits real bodies and real lives." },
  { title: "Conscious choices", body: "Organic cotton, recycled fibres and responsible manufacturing wherever we can." },
];
