"use client";
import { SearchX } from "lucide-react";

export default function EmptyState({ onReset }: { onReset: () => void }) {
  return <div className="empty-state"><span className="empty-icon"><SearchX size={25} /></span><h2>No products found</h2><p>Try another search or clear a filter to see more of the collection.</p><button className="button button-primary" onClick={onReset}>Clear filters</button></div>;
}
