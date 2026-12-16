"use client";
import { Minus, Plus } from "lucide-react";

export default function QuantitySelector({ value, onChange }: { value: number; onChange: (value: number) => void }) {
  return <div className="quantity-selector"><button aria-label="Decrease quantity" onClick={() => onChange(Math.max(1, value - 1))}><Minus size={15} /></button><span>{value}</span><button aria-label="Increase quantity" onClick={() => onChange(value + 1)}><Plus size={15} /></button></div>;
}
