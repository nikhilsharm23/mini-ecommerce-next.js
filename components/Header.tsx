"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { UserRound } from "lucide-react";
import SearchBar from "./SearchBar";
import CartBadge from "./CartBadge";

export default function Header({ query = "", onSearch }: { query?: string; onSearch?: (value: string) => void }) {
  const router = useRouter();
  const handleSearch = (value: string) => {
    if (onSearch) onSearch(value);
    else router.push(value.trim() ? `/?q=${encodeURIComponent(value)}` : "/");
  };
  return <header className="site-header"><div className="header-inner"><Link className="wordmark" href="/">whatbytes<span>.</span></Link><SearchBar query={query} onSearch={handleSearch} /><nav className="header-actions" aria-label="Main navigation"><CartBadge /><button className="avatar-button" aria-label="Profile"><UserRound size={19} /></button></nav></div></header>;
}
