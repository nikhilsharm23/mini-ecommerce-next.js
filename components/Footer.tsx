import Link from "next/link";
import { Facebook, Instagram, Twitter } from "lucide-react";

export default function Footer() {
  return <footer className="site-footer"><div className="footer-inner"><div className="footer-columns"><div><h3>Filters</h3><Link href="/">All products</Link><Link href="/?category=electronics">Electronics</Link></div><div><h3>About Us</h3><Link href="/">Our story</Link><a href="mailto:hello@whatbytes.com">Contact</a></div><div><h3>Follow Us</h3><div className="social-links"><a aria-label="Facebook" href="https://facebook.com"><Facebook size={17} /></a><a aria-label="Twitter" href="https://x.com"><Twitter size={17} /></a><a aria-label="Instagram" href="https://instagram.com"><Instagram size={17} /></a></div></div></div><div className="footer-bottom"><Link className="footer-logo" href="/">whatbytes.</Link><span>© 2024 Whatbytes. All rights reserved.</span><span>Thoughtful finds, made for everyday.</span></div></div></footer>;
}
