"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { ShoppingBag } from "lucide-react";
import { useCart } from "@/store/cart";

export default function CartBadge() {
  const [mounted, setMounted] = useState(false);
  const count = useCart((state) => state.items.reduce((sum, item) => sum + item.quantity, 0));
  useEffect(() => setMounted(true), []);
  return <Link className="header-icon cart-link" href="/cart" aria-label={`Cart, ${mounted ? count : 0} items`}><ShoppingBag size={21} /><span className="cart-count">{mounted ? count : 0}</span></Link>;
}
