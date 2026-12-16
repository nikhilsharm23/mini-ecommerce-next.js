"use client";
import { useState } from "react";
import { ShoppingBag, Check } from "lucide-react";
import type { Product } from "@/data/products";
import { useCart } from "@/store/cart";
import QuantitySelector from "./QuantitySelector";
import Rating from "./Rating";
import Reviews from "./Reviews";

export default function ProductDetail({ product }: { product: Product }) {
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);
  const addToCart = useCart((state) => state.addToCart);
  return <><section className="detail-card"><div className="detail-image"><img src={product.image} alt={product.title} /></div><div className="detail-info"><span className="eyebrow">{product.brand} · {product.category}</span><h1>{product.title}</h1><div className="detail-rating"><Rating value={product.rating} /><span>{product.rating.toFixed(1)} (28 reviews)</span></div><strong className="detail-price">${product.price}</strong><p className="detail-description">{product.description} Thoughtfully selected for lasting quality and everyday comfort.</p><div className="detail-perks"><span><Check size={15} />In stock and ready to ship</span><span><Check size={15} />Free shipping over $50</span></div><div className="detail-purchase"><QuantitySelector value={quantity} onChange={setQuantity} /><button className="button button-primary" onClick={() => { addToCart(product, quantity); setAdded(true); }}><ShoppingBag size={17} />{added ? "Added to Cart" : "Add to Cart"}</button></div><p className="detail-note">Easy returns within 30 days</p></div></section><Reviews rating={product.rating} /></>;
}
