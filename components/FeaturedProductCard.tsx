"use client";
import Link from "next/link";
import { ShoppingCart } from "lucide-react";
import type { Product } from "@/data/products";
import { useCart } from "@/store/cart";
import Rating from "./Rating";

export default function FeaturedProductCard({ product }: { product: Product }) {
  const addToCart = useCart((state) => state.addToCart);
  return <article className="featured-card"><Link className="featured-image" href={`/product/${product.id}`}><img src={product.image} alt={product.title} /></Link><div className="featured-content"><span className="eyebrow">FEATURED PRODUCT</span><Link href={`/product/${product.id}`}><h2>{product.title}</h2></Link><strong className="featured-price">${product.price}</strong><Rating value={product.rating} /><p>{product.description}</p><span className="category-chip">{product.category}</span><button className="button button-primary" onClick={() => addToCart(product)}><ShoppingCart size={16} />Add to Cart</button></div></article>;
}
