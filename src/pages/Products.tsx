import { products } from "@/data/products";
import ProductCard from "@/components/ProductCard";

const Products = () => (
  <div className="container mx-auto px-4 py-12">
    <div className="text-center mb-12 space-y-2">
      <h1 className="font-display text-3xl md:text-4xl font-bold">All Products</h1>
      <p className="font-body text-muted-foreground">Pure Ayurvedic wellness, delivered to your door</p>
    </div>
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
      {products.map((product, i) => (
        <ProductCard key={product.id} product={product} index={i} />
      ))}
    </div>
  </div>
);

export default Products;
