"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { Search, ShoppingBag, UserRound } from "lucide-react";
import { useCart } from "@/store/cart";

export default function Header({ query = "", onSearch }: { query?: string; onSearch?: (value: string) => void }) {
  const [mounted, setMounted] = useState(false);
  const count = useCart((state) => state.items.reduce((sum, item) => sum + item.quantity, 0));
  useEffect(() => setMounted(true), []);
  return <header className="site-header"><div className="header-inner"><Link className="wordmark" href="/">whatbytes<span>.</span></Link><label className="search-box"><Search size={18} /><input aria-label="Search products" placeholder="Search for products..." value={query} onChange={(event) => onSearch?.(event.target.value)} /></label><nav className="header-actions" aria-label="Main navigation"><Link className="header-icon cart-link" href="/cart" aria-label={`Cart, ${mounted ? count : 0} items`}><ShoppingBag size={21} /><span className="cart-count">{mounted ? count : 0}</span></Link><button className="avatar-button" aria-label="Profile"><UserRound size={19} /></button></nav></div></header>;
}
