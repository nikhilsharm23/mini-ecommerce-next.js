"use client";
import { Suspense, useEffect, useMemo, useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { ArrowUpRight, SearchX } from "lucide-react";
import Link from "next/link";
import { products } from "@/data/products";
import Header from "./Header";
import FilterPanel from "./FilterPanel";
import ProductGrid from "./ProductGrid";

function Catalog() {
  const params = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();
  const category = (params.get("category") || "all").toLowerCase();
  const price = Number((params.get("price") || "0-1000").split("-").at(-1)) || 1000;
  const [query, setQuery] = useState(params.get("q") || "");
  useEffect(() => setQuery(params.get("q") || ""), [params]);
  const update = (key: string, value: string) => {
    const next = new URLSearchParams(params.toString());
    if (!value || (key === "category" && value === "all")) next.delete(key);
    else next.set(key, value);
    const search = next.toString();
    router.replace(search ? `${pathname}?${search}` : pathname, { scroll: false });
  };
  const visible = useMemo(() => products.filter((product) =>
    (category === "all" || product.category.toLowerCase() === category) && product.price <= price && product.title.toLowerCase().includes(query.trim().toLowerCase())), [category, price, query]);
  return <><Header query={query} onSearch={(value) => { setQuery(value); update("q", value); }} /><main className="page-shell"><div className="page-intro"><div><span className="eyebrow">THE EVERYDAY EDIT</span><h1>Product Listing</h1><p>Good things for the way you live, work, and unwind.</p></div><span className="result-count">{visible.length} items <ArrowUpRight size={15} /></span></div><div className="catalog-layout"><FilterPanel category={category} price={price} onCategory={(value) => update("category", value)} onPrice={(value) => update("price", `0-${value}`)} onReset={() => { setQuery(""); router.replace(pathname, { scroll: false }); }} /><section className="listing-content" aria-label="Products">{visible.length ? <ProductGrid products={visible} /> : <div className="empty-state"><span className="empty-icon"><SearchX size={25} /></span><h2>No products found</h2><p>Try another search or clear a filter to see more of the collection.</p><button className="button button-primary" onClick={() => { setQuery(""); router.replace(pathname, { scroll: false }); }}>Clear filters</button></div>}</section></div></main></>;
}

export default function ListingPage() {
  return <Suspense fallback={<div className="loading-state">Loading the collection…</div>}><Catalog /></Suspense>;
}
