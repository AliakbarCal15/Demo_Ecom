import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useCart } from "@/context/CartContext";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

const Checkout = () => {
  const { items, totalPrice } = useCart();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: "", phone: "", address: "" });
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validate = () => {
    const e: Record<string, string> = {};
    if (!form.name.trim()) e.name = "Name is required";
    if (!form.phone.trim() || form.phone.length < 10) e.phone = "Valid phone required";
    if (!form.address.trim()) e.address = "Address is required";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validate() && items.length > 0) {
      // Store address for success page
      sessionStorage.setItem("checkout_address", form.address);
      navigate("/payment");
    }
  };

  if (items.length === 0) {
    return (
      <div className="container mx-auto px-4 py-20 text-center space-y-4">
        <h1 className="font-display text-2xl font-bold">Your cart is empty</h1>
        <Button onClick={() => navigate("/products")} className="rounded-full bg-accent text-accent-foreground font-sans">
          Browse Products
        </Button>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-12 max-w-3xl">
      <h1 className="font-display text-3xl font-bold mb-8">Checkout</h1>

      <div className="grid md:grid-cols-5 gap-8">
        {/* Form */}
        <form onSubmit={handleSubmit} className="md:col-span-3 space-y-5">
          <h2 className="font-display text-lg font-semibold">Customer Details</h2>

          <div className="space-y-1.5">
            <Label htmlFor="name" className="font-sans text-sm">Full Name</Label>
            <Input id="name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Enter your name" className="rounded-xl" />
            {errors.name && <p className="text-destructive text-xs font-sans">{errors.name}</p>}
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="phone" className="font-sans text-sm">Phone Number</Label>
            <Input id="phone" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} placeholder="+91 98765 43210" className="rounded-xl" />
            {errors.phone && <p className="text-destructive text-xs font-sans">{errors.phone}</p>}
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="address" className="font-sans text-sm">Delivery Address</Label>
            <Input id="address" value={form.address} onChange={(e) => setForm({ ...form, address: e.target.value })} placeholder="Full address with pincode" className="rounded-xl" />
            {errors.address && <p className="text-destructive text-xs font-sans">{errors.address}</p>}
          </div>

          <Button type="submit" className="w-full rounded-full bg-accent text-accent-foreground hover:bg-accent/90 font-sans mt-4">
            Continue to Payment
          </Button>
        </form>

        {/* Order Summary */}
        <div className="md:col-span-2 bg-secondary/50 rounded-2xl p-5 h-fit space-y-4">
          <h2 className="font-display text-lg font-semibold">Order Summary</h2>
          <div className="space-y-3">
            {items.map((item) => (
              <div key={item.id} className="flex justify-between font-sans text-sm">
                <span className="text-muted-foreground">{item.name} × {item.quantity}</span>
                <span className="font-medium">₹{item.price * item.quantity}</span>
              </div>
            ))}
          </div>
          <div className="border-t pt-3 flex justify-between font-sans font-bold">
            <span>Total</span>
            <span>₹{totalPrice}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
