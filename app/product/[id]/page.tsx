import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { products } from "@/data/products";
import Header from "@/components/Header";
import ProductDetail from "@/components/ProductDetail";

export default async function ProductPage({ params }: PageProps<"/product/[id]">) {
  const { id } = await params;
  const product = products.find((item) => item.id === id);
  return <><Header /><main className="page-shell detail-shell"><Link className="back-link" href="/"><ArrowLeft size={16} />Back to listing</Link>{product ? <ProductDetail product={product} /> : <div className="empty-state"><h1>Product not found</h1><p>That item may have moved out of the collection.</p><Link className="button button-primary" href="/">Return to products</Link></div>}</main></>;
}
