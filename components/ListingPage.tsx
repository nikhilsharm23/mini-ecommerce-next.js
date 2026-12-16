"use client";
import { Suspense, useEffect, useMemo, useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import { products } from "@/data/products";
import Header from "./Header";
import FilterPanel from "./FilterPanel";
import ProductGrid from "./ProductGrid";
import { readMaxPrice, updateFilterUrl } from "@/lib/filter-url";
import EmptyState from "./EmptyState";

function Catalog() {
  const params = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();
  const category = (params.get("category") || "all").toLowerCase();
  const price = readMaxPrice(params.get("price"));
  const [query, setQuery] = useState(params.get("q") || "");
  useEffect(() => setQuery(params.get("q") || ""), [params]);
  const update = (key: string, value: string) => {
    router.replace(updateFilterUrl(new URLSearchParams(params.toString()), pathname, key, value), { scroll: false });
  };
  const visible = useMemo(() => products.filter((product) =>
    (category === "all" || product.category.toLowerCase() === category) && product.price <= price && product.title.toLowerCase().includes(query.trim().toLowerCase())), [category, price, query]);
  const reset = () => { setQuery(""); router.replace(pathname, { scroll: false }); };
  return <><Header query={query} onSearch={(value) => { setQuery(value); update("q", value); }} /><main className="page-shell"><div className="page-intro"><div><span className="eyebrow">THE EVERYDAY EDIT</span><h1>Product Listing</h1><p>Good things for the way you live, work, and unwind.</p></div><span className="result-count">{visible.length} items <ArrowUpRight size={15} /></span></div><div className="catalog-layout"><FilterPanel category={category} price={price} onCategory={(value) => update("category", value)} onPrice={(value) => update("price", `0-${value}`)} onReset={reset} /><section className="listing-content" aria-label="Products">{visible.length ? <ProductGrid products={visible} /> : <EmptyState onReset={reset} />}</section></div></main></>;
}

export default function ListingPage() {
  return <Suspense fallback={<div className="loading-state">Loading the collection…</div>}><Catalog /></Suspense>;
}
