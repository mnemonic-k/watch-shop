import type { ReactElement } from "react";

export function Footer(): ReactElement {
  return (
    <footer className="border-t border-border bg-background py-12 mt-20">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-12">
        <div className="space-y-4">
          <h3 className="text-sm font-semibold uppercase tracking-wider">About</h3>
          <p className="text-sm text-muted-foreground leading-relaxed">
            Curated selection of premium timepieces for the modern collector. 
            Quality and authenticity guaranteed.
          </p>
        </div>
        <div className="space-y-4">
          <h3 className="text-sm font-semibold uppercase tracking-wider">Collections</h3>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li><a href="#" className="hover:text-foreground transition-colors">Rolex</a></li>
            <li><a href="#" className="hover:text-foreground transition-colors">Patek Philippe</a></li>
            <li><a href="#" className="hover:text-foreground transition-colors">Omega</a></li>
            <li><a href="#" className="hover:text-foreground transition-colors">Audemars Piguet</a></li>
          </ul>
        </div>
        <div className="space-y-4">
          <h3 className="text-sm font-semibold uppercase tracking-wider">Support</h3>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li><a href="#" className="hover:text-foreground transition-colors">Shipping</a></li>
            <li><a href="#" className="hover:text-foreground transition-colors">Returns</a></li>
            <li><a href="#" className="hover:text-foreground transition-colors">Contact</a></li>
            <li><a href="#" className="hover:text-foreground transition-colors">FAQ</a></li>
          </ul>
        </div>
        <div className="space-y-4">
          <h3 className="text-sm font-semibold uppercase tracking-wider">Newsletter</h3>
          <p className="text-sm text-muted-foreground">
            Join our newsletter for exclusive updates.
          </p>
          <div className="flex gap-2">
            <input 
              type="email" 
              placeholder="Email address" 
              className="bg-muted border border-border px-3 py-1.5 text-sm rounded-md focus:outline-none focus:ring-1 focus:ring-ring w-full"
            />
            <button className="bg-foreground text-background px-4 py-1.5 text-sm rounded-md hover:opacity-90 transition-opacity">
              Join
            </button>
          </div>
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-6 mt-12 pt-8 border-t border-border flex flex-col md:flex-row justify-between items-center gap-4">
        <p className="text-xs text-muted-foreground">
          © {new Date().getFullYear()} Timepiece Gallery. All rights reserved.
        </p>
        <div className="flex gap-6">
          <a href="#" className="text-xs text-muted-foreground hover:text-foreground">Privacy Policy</a>
          <a href="#" className="text-xs text-muted-foreground hover:text-foreground">Terms of Service</a>
        </div>
      </div>
    </footer>
  );
}
