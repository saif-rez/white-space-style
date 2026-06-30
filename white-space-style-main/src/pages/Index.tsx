import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import heroImage from "@/assets/hero-image.jpg";

const Index = () => {
  // Mock data for featured products
  const featuredProducts = [
    {
      id: 1,
      name: "Chemise Lin Écru",
      price: "89,00 €",
      category: "Femme",
      image: "https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=800&q=80",
    },
    {
      id: 2,
      name: "Pantalon Tailleur Noir",
      price: "129,00 €",
      category: "Femme",
      image: "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=800&q=80",
    },
    {
      id: 3,
      name: "Pull Cachemire Beige",
      price: "159,00 €",
      category: "Homme",
      image: "https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?w=800&q=80",
    },
    {
      id: 4,
      name: "Manteau Laine Camel",
      price: "299,00 €",
      category: "Homme",
      image: "https://images.unsplash.com/photo-1539533113208-f6df8cc8b543?w=800&q=80",
    },
  ];

  return (
    <div className="min-h-screen">
      <Navbar />

      {/* Hero Section */}
      <section className="relative h-screen pt-20">
        <div className="absolute inset-0">
          <img
            src={heroImage}
            alt="Collection ATELIER"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent to-background/30" />
        </div>
        
        <div className="relative h-full flex items-center justify-center text-center px-4">
          <div className="max-w-3xl">
            <h1 className="text-5xl md:text-7xl font-serif mb-6 text-balance animate-in fade-in slide-in-from-bottom-4 duration-1000">
              L'Élégance Intemporelle
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground mb-8 animate-in fade-in slide-in-from-bottom-4 duration-1000 delay-200">
              Découvrez notre nouvelle collection minimaliste
            </p>
            <Link to="/collection">
              <Button size="lg" className="group animate-in fade-in slide-in-from-bottom-4 duration-1000 delay-300">
                Découvrir
                <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-serif mb-4">Nouveautés</h2>
          <p className="text-muted-foreground">Les pièces essentielles de la saison</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {featuredProducts.map((product, index) => (
            <Link
              key={product.id}
              to={`/produit/${product.id}`}
              className="group animate-in fade-in slide-in-from-bottom-4 duration-700"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="aspect-[3/4] overflow-hidden bg-muted mb-4">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
              </div>
              <div className="space-y-1">
                <p className="text-xs text-muted-foreground tracking-wide uppercase">
                  {product.category}
                </p>
                <h3 className="font-medium">{product.name}</h3>
                <p className="text-sm">{product.price}</p>
              </div>
            </Link>
          ))}
        </div>

        <div className="text-center mt-12">
          <Link to="/collection">
            <Button variant="outline" size="lg">
              Voir toute la collection
            </Button>
          </Link>
        </div>
      </section>

      {/* Values Section */}
      <section className="bg-muted py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <div className="text-center">
              <h3 className="text-xl font-serif mb-4">Qualité Premium</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Matériaux nobles et confection artisanale pour des pièces qui traversent le temps
              </p>
            </div>
            <div className="text-center">
              <h3 className="text-xl font-serif mb-4">Livraison Rapide</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Expédition sous 48h et suivi de votre commande en temps réel
              </p>
            </div>
            <div className="text-center">
              <h3 className="text-xl font-serif mb-4">Retours Faciles</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                30 jours pour changer d'avis, retours gratuits et remboursement rapide
              </p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Index;
