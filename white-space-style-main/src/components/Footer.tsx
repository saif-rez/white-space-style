import { Link } from "react-router-dom";

export const Footer = () => {
  return (
    <footer className="bg-muted mt-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          {/* Brand */}
          <div>
            <h3 className="text-xl font-serif tracking-wider mb-6">ATELIER</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Mode minimaliste et intemporelle pour femmes et hommes exigeants.
            </p>
          </div>

          {/* Shop */}
          <div>
            <h4 className="text-sm font-medium tracking-wider mb-4">BOUTIQUE</h4>
            <ul className="space-y-3">
              <li>
                <Link to="/nouveautes" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                  Nouveautés
                </Link>
              </li>
              <li>
                <Link to="/femme" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                  Femme
                </Link>
              </li>
              <li>
                <Link to="/homme" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                  Homme
                </Link>
              </li>
              <li>
                <Link to="/collection" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                  Collection
                </Link>
              </li>
            </ul>
          </div>

          {/* Help */}
          <div>
            <h4 className="text-sm font-medium tracking-wider mb-4">AIDE</h4>
            <ul className="space-y-3">
              <li>
                <Link to="/contact" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                  Contact
                </Link>
              </li>
              <li>
                <Link to="/livraison" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                  Livraison
                </Link>
              </li>
              <li>
                <Link to="/retours" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                  Retours
                </Link>
              </li>
              <li>
                <Link to="/faq" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                  FAQ
                </Link>
              </li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="text-sm font-medium tracking-wider mb-4">LÉGAL</h4>
            <ul className="space-y-3">
              <li>
                <Link to="/cgv" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                  CGV
                </Link>
              </li>
              <li>
                <Link to="/mentions-legales" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                  Mentions légales
                </Link>
              </li>
              <li>
                <Link to="/confidentialite" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                  Confidentialité
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-border text-center">
          <p className="text-sm text-muted-foreground">
            © 2025 ATELIER. Tous droits réservés.
          </p>
        </div>
      </div>
    </footer>
  );
};
