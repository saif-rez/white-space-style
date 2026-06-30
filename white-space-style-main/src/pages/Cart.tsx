import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Minus, Plus, Trash2 } from "lucide-react";

const Cart = () => {
  // Mock cart data
  const cartItems = [
    {
      id: 1,
      name: "Chemise Lin Écru",
      price: 89,
      quantity: 1,
      size: "M",
      image: "https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=400&q=80",
    },
  ];

  const subtotal = cartItems.reduce((acc, item) => acc + item.price * item.quantity, 0);
  const shipping = 0; // Free shipping
  const total = subtotal + shipping;

  return (
    <div className="min-h-screen">
      <Navbar />
      
      <div className="pt-32 pb-24 px-4">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-serif mb-12">Panier</h1>

          {cartItems.length === 0 ? (
            <div className="text-center py-24">
              <p className="text-muted-foreground mb-6">Votre panier est vide</p>
              <Button>Continuer les achats</Button>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
              {/* Cart Items */}
              <div className="lg:col-span-2 space-y-6">
                {cartItems.map((item) => (
                  <div key={item.id} className="flex gap-6 pb-6 border-b border-border">
                    <div className="w-32 h-40 bg-muted overflow-hidden flex-shrink-0">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    
                    <div className="flex-1">
                      <div className="flex justify-between mb-2">
                        <div>
                          <h3 className="font-medium mb-1">{item.name}</h3>
                          <p className="text-sm text-muted-foreground">Taille: {item.size}</p>
                        </div>
                        <p className="font-medium">{item.price},00 €</p>
                      </div>

                      <div className="flex items-center justify-between mt-4">
                        <div className="flex items-center gap-3">
                          <Button variant="outline" size="icon" className="h-8 w-8">
                            <Minus className="h-3 w-3" />
                          </Button>
                          <span className="w-8 text-center">{item.quantity}</span>
                          <Button variant="outline" size="icon" className="h-8 w-8">
                            <Plus className="h-3 w-3" />
                          </Button>
                        </div>
                        <Button variant="ghost" size="icon">
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Order Summary */}
              <div className="lg:col-span-1">
                <div className="bg-muted p-8 sticky top-32">
                  <h2 className="text-xl font-serif mb-6">Résumé</h2>
                  
                  <div className="space-y-4 mb-6">
                    <div className="flex justify-between text-sm">
                      <span>Sous-total</span>
                      <span>{subtotal},00 €</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span>Livraison</span>
                      <span className="text-green-600">Gratuite</span>
                    </div>
                    <div className="border-t border-border pt-4 flex justify-between font-medium">
                      <span>Total</span>
                      <span>{total},00 €</span>
                    </div>
                  </div>

                  <Button className="w-full mb-4">Commander</Button>
                  <Button variant="outline" className="w-full">
                    Continuer les achats
                  </Button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default Cart;
