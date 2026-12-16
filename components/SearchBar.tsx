"use client";
import { Search } from "lucide-react";

export default function SearchBar({ query = "", onSearch }: { query?: string; onSearch?: (value: string) => void }) {
  return <label className="search-box"><Search size={18} /><input aria-label="Search products" placeholder="Search for products..." value={query} onChange={(event) => onSearch?.(event.target.value)} /></label>;
}
