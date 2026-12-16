"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Trash2 } from "lucide-react";
import { useCart } from "@/store/cart";
import QuantitySelector from "./QuantitySelector";

export default function CartPage() {
  const [mounted, setMounted] = useState(false);
  const [checkoutMessage, setCheckoutMessage] = useState("");
  const { items, updateQuantity, removeFromCart } = useCart();
  useEffect(() => setMounted(true), []);
  const subtotal = items.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  if (!mounted) return <main className="page-shell cart-shell"><div className="loading-state">Loading your bag…</div></main>;
  return <main className="page-shell cart-shell"><Link className="back-link" href="/"><ArrowLeft size={16} />Continue shopping</Link><div className="page-intro cart-intro"><div><span className="eyebrow">YOUR SELECTION</span><h1>Shopping bag</h1><p>{items.length} {items.length === 1 ? "kind of good thing" : "kinds of good things"} in your bag</p></div></div>{items.length === 0 ? <section className="empty-state cart-empty"><div className="empty-icon">♡</div><h2>Your bag is taking a breather</h2><p>Find something you love and it will show up here.</p><Link className="button button-primary" href="/">Explore the collection<ArrowRight size={16} /></Link></section> : <div className="cart-layout"><section className="cart-items">{items.map(({ product, quantity }) => <article className="cart-item" key={product.id}><Link className="cart-item-image" href={`/product/${product.id}`}><img src={product.image} alt={product.title} /></Link><div className="cart-item-details"><Link href={`/product/${product.id}`}><h2>{product.title}</h2></Link><span className="cart-item-category">{product.category} · ${product.price} each</span><QuantitySelector value={quantity} onChange={(value) => updateQuantity(product.id, value)} /></div><div className="cart-item-end"><strong>${product.price * quantity}</strong><button aria-label={`Remove ${product.title}`} className="remove-button" onClick={() => removeFromCart(product.id)}><Trash2 size={17} /></button></div></article>)}</section><aside className="order-summary"><span className="eyebrow">THE TOTAL</span><h2>Order summary</h2><div className="summary-line"><span>Subtotal</span><strong>${subtotal.toFixed(2)}</strong></div><div className="summary-line"><span>Shipping</span><span className="free-shipping">Free</span></div><div className="summary-line summary-total"><strong>Total</strong><strong>${subtotal.toFixed(2)}</strong></div><p>Taxes included where applicable. Shipping is on us.</p><button className="button button-primary checkout-button" onClick={() => setCheckoutMessage("Checkout isn’t connected in this demo. Your bag is saved here.")}>Continue to checkout<ArrowRight size={16} /></button>{checkoutMessage && <p className="checkout-message" role="status">{checkoutMessage}</p>}<span className="secure-note">Secure checkout · Free returns</span></aside></div>}</main>;
}
