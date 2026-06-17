import type { ReactElement } from "react";
import { Link } from "react-router-dom";

export function Header(): ReactElement {
  return (
    <header className="border-b border-border bg-background/80 backdrop-blur-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        <Link to="/" className="text-xl font-bold tracking-tight">
          TIMEPIECE<span className="font-light text-muted-foreground">GALLERY</span>
        </Link>
        
        <nav className="hidden md:flex items-center gap-8 text-sm font-medium">
          <Link to="/" className="hover:text-muted-foreground transition-colors">Catalog</Link>
          <a href="#" className="hover:text-muted-foreground transition-colors">Collections</a>
          <a href="#" className="hover:text-muted-foreground transition-colors">Sell</a>
          <a href="#" className="hover:text-muted-foreground transition-colors">Magazine</a>
        </nav>

        <div className="flex items-center gap-4">
          <button className="text-sm font-medium px-4 py-2 hover:bg-muted rounded-md transition-colors">
            Log in
          </button>
          <button className="text-sm font-medium bg-foreground text-background px-4 py-2 rounded-md hover:opacity-90 transition-opacity">
            Sign up
          </button>
        </div>
      </div>
    </header>
  );
}
