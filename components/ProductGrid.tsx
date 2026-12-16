import type { Product } from "@/data/products";
import ProductCard from "./ProductCard";
import FeaturedProductCard from "./FeaturedProductCard";

export default function ProductGrid({ products }: { products: Product[] }) {
  const featured = products.find((product) => product.id === "smartphone");
  const remaining = products.filter((product) => product.id !== "smartphone");
  return <div className="product-results">{featured && <FeaturedProductCard product={featured} />}<div className="product-grid">{remaining.map((product) => <ProductCard key={product.id} product={product} />)}</div></div>;
}
