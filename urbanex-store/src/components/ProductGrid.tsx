import ProductCard from "@/components/ProductCard";
import type { Product } from "@/data/products";

type ProductGridProps = {
  products: Product[];
  className?: string;
};

export default function ProductGrid({ products, className = "" }: ProductGridProps) {
  return (
    <div className={`mx-auto grid max-w-7xl grid-cols-2 gap-8 md:grid-cols-3 ${className}`.trim()}>
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}
