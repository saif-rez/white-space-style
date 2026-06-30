import { ShoppingBag, User, Search, Menu } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { useState } from "react";

export const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-sm border-b border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center">
            <h1 className="text-2xl tracking-wider font-serif">ATELIER</h1>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-12">
            <Link to="/nouveautes" className="text-sm tracking-wide hover:text-muted-foreground transition-colors">
              NOUVEAUTÉS
            </Link>
            <Link to="/femme" className="text-sm tracking-wide hover:text-muted-foreground transition-colors">
              FEMME
            </Link>
            <Link to="/homme" className="text-sm tracking-wide hover:text-muted-foreground transition-colors">
              HOMME
            </Link>
            <Link to="/collection" className="text-sm tracking-wide hover:text-muted-foreground transition-colors">
              COLLECTION
            </Link>
          </div>

          {/* Right Actions */}
          <div className="flex items-center space-x-6">
            <Button variant="ghost" size="icon" className="hidden md:flex">
              <Search className="h-5 w-5" />
            </Button>
            <Link to="/auth">
              <Button variant="ghost" size="icon">
                <User className="h-5 w-5" />
              </Button>
            </Link>
            <Link to="/panier">
              <Button variant="ghost" size="icon" className="relative">
                <ShoppingBag className="h-5 w-5" />
                <span className="absolute -top-1 -right-1 bg-primary text-primary-foreground text-xs rounded-full h-5 w-5 flex items-center justify-center">
                  0
                </span>
              </Button>
            </Link>
            <Button
              variant="ghost"
              size="icon"
              className="md:hidden"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              <Menu className="h-5 w-5" />
            </Button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden py-6 space-y-4 border-t border-border">
            <Link
              to="/nouveautes"
              className="block text-sm tracking-wide hover:text-muted-foreground transition-colors"
              onClick={() => setIsMenuOpen(false)}
            >
              NOUVEAUTÉS
            </Link>
            <Link
              to="/femme"
              className="block text-sm tracking-wide hover:text-muted-foreground transition-colors"
              onClick={() => setIsMenuOpen(false)}
            >
              FEMME
            </Link>
            <Link
              to="/homme"
              className="block text-sm tracking-wide hover:text-muted-foreground transition-colors"
              onClick={() => setIsMenuOpen(false)}
            >
              HOMME
            </Link>
            <Link
              to="/collection"
              className="block text-sm tracking-wide hover:text-muted-foreground transition-colors"
              onClick={() => setIsMenuOpen(false)}
            >
              COLLECTION
            </Link>
          </div>
        )}
      </div>
    </nav>
  );
};
