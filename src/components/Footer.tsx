import { Leaf } from "lucide-react";

const Footer = () => (
  <footer className="bg-card border-t mt-20">
    <div className="container mx-auto px-4 py-12">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Brand */}
        <div className="space-y-3">
          <div className="flex items-center gap-2">
            <Leaf className="h-5 w-5 text-accent" />
            <span className="font-display text-lg font-bold">AyurVeda Naturals</span>
          </div>
          <p className="font-body text-sm text-muted-foreground leading-relaxed">
            Bringing the ancient wisdom of Ayurveda to modern life. Pure, organic, and crafted with care.
          </p>
        </div>

        {/* Quick Links */}
        <div className="space-y-3">
          <h4 className="font-display font-semibold text-sm">Quick Links</h4>
          <div className="flex flex-col gap-1.5 font-sans text-sm text-muted-foreground">
            <span className="hover:text-accent cursor-pointer transition-colors">Home</span>
            <span className="hover:text-accent cursor-pointer transition-colors">Products</span>
            <span className="hover:text-accent cursor-pointer transition-colors">About Us</span>
            <span className="hover:text-accent cursor-pointer transition-colors">Contact</span>
          </div>
        </div>

        {/* Contact */}
        <div className="space-y-3">
          <h4 className="font-display font-semibold text-sm">Contact</h4>
          <div className="flex flex-col gap-1.5 font-sans text-sm text-muted-foreground">
            <span>hello@ayurvedanaturals.com</span>
            <span>+91 98765 43210</span>
            <span>Mumbai, India</span>
          </div>
        </div>
      </div>

      <div className="border-t mt-8 pt-6 text-center font-sans text-xs text-muted-foreground">
        © 2026 AyurVeda Naturals. All rights reserved. This is a demo website.
      </div>
    </div>
  </footer>
);

export default Footer;
