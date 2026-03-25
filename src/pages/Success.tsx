import { Link } from "react-router-dom";
import { CheckCircle2, Package, MapPin, Calendar } from "lucide-react";
import { Button } from "@/components/ui/button";

const Success = () => {
  const orderId = `AYN-${Math.random().toString(36).substring(2, 8).toUpperCase()}`;
  const address = sessionStorage.getItem("checkout_address") || "Mumbai, India";
  const deliveryDate = new Date(Date.now() + 4 * 86400000).toLocaleDateString("en-IN", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return (
    <div className="container mx-auto px-4 py-16 max-w-md text-center">
      <div className="space-y-6 animate-fade-in-up">
        <CheckCircle2 className="h-20 w-20 text-accent mx-auto animate-check-pop" />
        <h1 className="font-display text-3xl font-bold">Order Confirmed!</h1>
        <p className="font-body text-muted-foreground">Thank you for choosing AyurVeda Naturals. Your order is on its way!</p>

        <div className="bg-card rounded-2xl shadow-sm p-6 text-left space-y-4 mt-8">
          <div className="flex items-center gap-3">
            <Package className="h-5 w-5 text-accent shrink-0" />
            <div>
              <p className="font-sans text-xs text-muted-foreground">Order ID</p>
              <p className="font-sans text-sm font-bold">{orderId}</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <Calendar className="h-5 w-5 text-accent shrink-0" />
            <div>
              <p className="font-sans text-xs text-muted-foreground">Estimated Delivery</p>
              <p className="font-sans text-sm font-medium">{deliveryDate}</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <MapPin className="h-5 w-5 text-accent shrink-0" />
            <div>
              <p className="font-sans text-xs text-muted-foreground">Delivery Address</p>
              <p className="font-sans text-sm font-medium">{address}</p>
            </div>
          </div>
        </div>

        <Button asChild className="rounded-full bg-accent text-accent-foreground hover:bg-accent/90 font-sans gap-2 mt-6">
          <Link to="/">Continue Shopping</Link>
        </Button>
      </div>
    </div>
  );
};

export default Success;
