import { Star } from "lucide-react";

export default function Rating({ value }: { value: number }) {
  return <span className="rating" aria-label={`${value} out of 5 stars`}>{Array.from({ length: 5 }, (_, index) => <Star key={index} size={14} fill={index < value ? "currentColor" : "none"} />)}</span>;
}
