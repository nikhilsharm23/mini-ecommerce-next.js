"use client";
import Link from "next/link";
import { UserRound } from "lucide-react";
import SearchBar from "./SearchBar";
import CartBadge from "./CartBadge";

export default function Header({ query = "", onSearch }: { query?: string; onSearch?: (value: string) => void }) {
  return <header className="site-header"><div className="header-inner"><Link className="wordmark" href="/">whatbytes<span>.</span></Link><SearchBar query={query} onSearch={onSearch} /><nav className="header-actions" aria-label="Main navigation"><CartBadge /><button className="avatar-button" aria-label="Profile"><UserRound size={19} /></button></nav></div></header>;
}
