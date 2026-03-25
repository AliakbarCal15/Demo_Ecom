import { Link } from "react-router-dom";
import { ArrowRight, Shield, Leaf, Heart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { products } from "@/data/products";
import ProductCard from "@/components/ProductCard";
import heroBg from "@/assets/hero-bg.jpg";

const Index = () => {
  return (
    <div>
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0">
          <img src={heroBg} alt="Ayurvedic herbs" className="w-full h-full object-cover" width={1920} height={1080} />
          <div className="absolute inset-0 bg-gradient-to-r from-card/95 via-card/80 to-card/40" />
        </div>
        <div className="container mx-auto px-4 relative z-10 py-24 md:py-32">
          <div className="max-w-xl space-y-6">
            <span className="inline-flex items-center gap-1.5 bg-accent/10 text-accent font-sans text-xs font-semibold px-3 py-1.5 rounded-full animate-fade-in">
              <Leaf className="h-3.5 w-3.5" /> 100% Organic & Natural
            </span>
            <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-foreground leading-tight opacity-0 animate-fade-in-up">
              Pure Ayurveda for a Healthier Life
            </h1>
            <p className="font-body text-lg text-muted-foreground opacity-0 animate-fade-in-up" style={{ animationDelay: "150ms" }}>
              Discover time-tested herbal remedies crafted from the finest organic ingredients. Nourish your body, mind, and soul — the Ayurvedic way.
            </p>
            <div className="flex gap-3 opacity-0 animate-fade-in-up" style={{ animationDelay: "300ms" }}>
              <Button asChild className="rounded-full bg-accent text-accent-foreground hover:bg-accent/90 font-sans gap-2 px-6">
                <Link to="/products">
                  Shop Now <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Badges */}
      <section className="container mx-auto px-4 -mt-8 relative z-20">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {[
            { icon: Shield, title: "Lab Tested", desc: "Every product is tested for purity & safety" },
            { icon: Leaf, title: "100% Organic", desc: "Sourced from certified organic farms" },
            { icon: Heart, title: "Ayurveda Approved", desc: "Formulated by Ayurvedic practitioners" },
          ].map((badge, i) => (
            <div key={i} className="bg-card rounded-xl p-5 shadow-sm flex items-start gap-4 opacity-0 animate-fade-in-up" style={{ animationDelay: `${400 + i * 100}ms` }}>
              <div className="h-10 w-10 rounded-full bg-accent/10 flex items-center justify-center shrink-0">
                <badge.icon className="h-5 w-5 text-accent" />
              </div>
              <div>
                <h3 className="font-display text-sm font-semibold">{badge.title}</h3>
                <p className="font-sans text-xs text-muted-foreground mt-0.5">{badge.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Featured Products */}
      <section className="container mx-auto px-4 py-20">
        <div className="text-center mb-12 space-y-2">
          <h2 className="font-display text-3xl font-bold">Our Bestsellers</h2>
          <p className="font-body text-muted-foreground">Handpicked Ayurvedic essentials for your wellness journey</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {products.slice(0, 3).map((product, i) => (
            <ProductCard key={product.id} product={product} index={i} />
          ))}
        </div>
        <div className="text-center mt-10">
          <Button asChild variant="outline" className="rounded-full font-sans gap-2 border-accent text-accent hover:bg-accent/10">
            <Link to="/products">
              View All Products <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
        </div>
      </section>
    </div>
  );
};

export default Index;
