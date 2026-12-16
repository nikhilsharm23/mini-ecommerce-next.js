"use client";
import Link from "next/link";
import { ShoppingCart } from "lucide-react";
import type { Product } from "@/data/products";
import { useCart } from "@/store/cart";
import Rating from "./Rating";

export default function ProductCard({ product }: { product: Product }) {
  const addToCart = useCart((state) => state.addToCart);
  return <article className="product-card"><Link className="product-image-wrap" href={`/product/${product.id}`}><img className="product-image" src={product.image} alt={product.title} /><span className="category-chip">{product.category}</span></Link><div className="product-card-body"><div className="product-card-heading"><Link href={`/product/${product.id}`}><h3>{product.title}</h3></Link><strong>${product.price}</strong></div><Rating value={product.rating} /><p className="product-brand">{product.brand}</p><button className="button button-primary add-button" onClick={() => addToCart(product)}><ShoppingCart size={16} />Add to Cart</button></div></article>;
}
