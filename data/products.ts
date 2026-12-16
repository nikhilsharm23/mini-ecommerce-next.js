export type Category = "Electronics" | "Clothing" | "Home";

export interface Product {
  id: string;
  title: string;
  price: number;
  category: Category;
  image: string;
  rating: number;
  description: string;
  brand?: string;
}

export const products: Product[] = [
  { id: "running-shoes", title: "Running Shoes", price: 99, category: "Clothing", image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=1000&q=85", rating: 5, description: "Lightweight everyday trainers with a cushioned sole and a breathable, comfortable fit.", brand: "Stride" },
  { id: "wireless-headphones", title: "Wireless Headphones", price: 129, category: "Electronics", image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=1000&q=85", rating: 4, description: "Rich, balanced sound and comfortable ear cushions for music, work, and travel.", brand: "Soundcore" },
  { id: "backpack", title: "Backpack", price: 79, category: "Clothing", image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=1000&q=85", rating: 4, description: "A versatile carryall with roomy storage and a clean, durable everyday design.", brand: "Northline" },
  { id: "smartwatch", title: "Smartwatch", price: 249, category: "Electronics", image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=1000&q=85", rating: 5, description: "Keep your day moving with useful wellness tracking, notifications, and a bright display.", brand: "Tempo" },
  { id: "sunglasses", title: "Sunglasses", price: 149, category: "Clothing", image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=1000&q=85", rating: 4, description: "Classic frames with UV protection and a lightweight fit for sunny days.", brand: "Sol" },
  { id: "digital-camera", title: "Digital Camera", price: 499, category: "Electronics", image: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=1000&q=85", rating: 5, description: "Capture crisp detail and rich color with this easy-to-carry digital camera.", brand: "Focus" },
  { id: "t-shirt", title: "T-shirt", price: 29, category: "Clothing", image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=1000&q=85", rating: 4, description: "A soft cotton staple made for a relaxed fit and comfortable daily wear.", brand: "Basics" },
  { id: "smartphone", title: "Smartphone", price: 699, category: "Electronics", image: "https://images.unsplash.com/photo-1592899677977-9c10ca588bbd?auto=format&fit=crop&w=1200&q=90", rating: 4, description: "A powerful everyday phone with a brilliant edge-to-edge display, sharp camera, and all-day battery life.", brand: "Pixel" },
  { id: "table-lamp", title: "Table Lamp", price: 59, category: "Home", image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=1000&q=85", rating: 4, description: "A warm, modern accent lamp that brings a softer glow to your favorite room.", brand: "Forma" },
  { id: "coffee-mug", title: "Ceramic Coffee Mug", price: 18, category: "Home", image: "https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?auto=format&fit=crop&w=1000&q=85", rating: 5, description: "A thoughtfully shaped ceramic mug for slow mornings and your daily coffee ritual.", brand: "Forma" },
];
