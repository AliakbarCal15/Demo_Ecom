import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useCart } from "@/context/CartContext";
import { Button } from "@/components/ui/button";
import { CreditCard, Smartphone, Truck, Loader2, CheckCircle2 } from "lucide-react";

const paymentMethods = [
  { id: "upi", label: "UPI", icon: Smartphone },
  { id: "card", label: "Card", icon: CreditCard },
  { id: "cod", label: "Cash on Delivery", icon: Truck },
];

const Payment = () => {
  const { totalPrice, clearCart } = useCart();
  const navigate = useNavigate();
  const [selected, setSelected] = useState("upi");
  const [status, setStatus] = useState<"idle" | "processing" | "success">("idle");

  const handlePay = () => {
    setStatus("processing");
    setTimeout(() => {
      setStatus("success");
      setTimeout(() => {
        clearCart();
        navigate("/success");
      }, 1500);
    }, 2000);
  };

  if (totalPrice === 0 && status === "idle") {
    navigate("/products");
    return null;
  }

  return (
    <div className="container mx-auto px-4 py-12 max-w-md">
      <h1 className="font-display text-3xl font-bold mb-8 text-center">Payment</h1>

      {status === "success" ? (
        <div className="text-center space-y-4 py-12 animate-scale-in">
          <CheckCircle2 className="h-16 w-16 text-accent mx-auto animate-check-pop" />
          <h2 className="font-display text-2xl font-bold">Payment Successful ✅</h2>
          <p className="font-body text-muted-foreground">Redirecting to your order details...</p>
        </div>
      ) : status === "processing" ? (
        <div className="text-center space-y-4 py-12">
          <Loader2 className="h-12 w-12 text-accent mx-auto animate-spin" />
          <p className="font-body text-muted-foreground">Processing your payment...</p>
        </div>
      ) : (
        <div className="space-y-6">
          {/* Payment Methods */}
          <div className="space-y-3">
            <h2 className="font-display text-sm font-semibold">Select Payment Method</h2>
            {paymentMethods.map((method) => (
              <button
                key={method.id}
                onClick={() => setSelected(method.id)}
                className={`w-full flex items-center gap-3 p-4 rounded-xl border-2 transition-all font-sans text-sm ${
                  selected === method.id
                    ? "border-accent bg-accent/5"
                    : "border-border hover:border-accent/40"
                }`}
              >
                <method.icon className={`h-5 w-5 ${selected === method.id ? "text-accent" : "text-muted-foreground"}`} />
                <span className="font-medium">{method.label}</span>
              </button>
            ))}
          </div>

          {/* Total */}
          <div className="bg-secondary/50 rounded-xl p-4 flex justify-between font-sans">
            <span className="text-muted-foreground">Amount to Pay</span>
            <span className="text-lg font-bold">₹{totalPrice}</span>
          </div>

          <Button onClick={handlePay} className="w-full rounded-full bg-accent text-accent-foreground hover:bg-accent/90 font-sans">
            Pay ₹{totalPrice}
          </Button>
        </div>
      )}
    </div>
  );
};

export default Payment;
