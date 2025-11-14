import Navigation from "@/components/Navigation";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ShoppingBag, Plus, Star, TrendingUp } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import craftLamp from "@/assets/craft-lamp.jpg";
import craftOrganizer from "@/assets/craft-organizer.jpg";
import craftFlowerpot from "@/assets/craft-flowerpot.jpg";

const Marketplace = () => {
  const listings = [
    {
      image: craftLamp,
      title: "Handmade Bottle Lamp",
      seller: "Priya K.",
      price: "₹150",
      rating: 4.8,
      ecoPoints: 20,
      type: "craft",
    },
    {
      image: craftOrganizer,
      title: "Desk Organizer Set",
      seller: "Amit R.",
      price: "₹100",
      rating: 4.9,
      ecoPoints: 15,
      type: "craft",
    },
    {
      image: craftFlowerpot,
      title: "Glass Bottle Planter",
      seller: "Sunita M.",
      price: "₹120",
      rating: 4.7,
      ecoPoints: 18,
      type: "craft",
    },
  ];

  const materials = [
    { name: "Plastic Bottles", quantity: "5kg", price: "₹75", seller: "Ravi S." },
    { name: "Cardboard Boxes", quantity: "10kg", price: "₹90", seller: "Meena P." },
    { name: "Glass Jars", quantity: "3kg", price: "₹60", seller: "Vijay K." },
  ];

  return (
    <div className="min-h-screen">
      <Navigation />
      
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-primary flex items-center justify-center brutalist-border">
                <ShoppingBag className="w-6 h-6 text-primary-foreground" />
              </div>
              <div>
                <h2 className="text-4xl font-bold">Eco Marketplace</h2>
                <p className="text-xl text-muted-foreground">Buy crafts or sell your creations</p>
              </div>
            </div>
            <Button className="brutalist-border gap-2">
              <Plus className="w-5 h-5" />
              List Item
            </Button>
          </div>
        </div>

        <Tabs defaultValue="crafts" className="mb-8">
          <TabsList className="brutalist-border mb-6">
            <TabsTrigger value="crafts" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground brutalist-border">
              Finished Crafts
            </TabsTrigger>
            <TabsTrigger value="materials" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground brutalist-border">
              Raw Materials
            </TabsTrigger>
          </TabsList>

          <TabsContent value="crafts">
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {listings.map((item, index) => (
                <Card key={index} className="brutalist-border-thick brutalist-shadow overflow-hidden hover:translate-x-1 hover:translate-y-1 transition-transform">
                  <div className="h-64 overflow-hidden brutalist-border">
                    <img 
                      src={item.image} 
                      alt={item.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="p-6">
                    <h3 className="text-xl font-bold mb-2">{item.title}</h3>
                    <p className="text-sm text-muted-foreground mb-4">by {item.seller}</p>
                    
                    <div className="flex items-center gap-2 mb-4">
                      <div className="flex items-center gap-1">
                        <Star className="w-4 h-4 fill-eco-yellow text-eco-yellow" />
                        <span className="font-bold">{item.rating}</span>
                      </div>
                      <span className="text-sm text-muted-foreground">•</span>
                      <span className="text-sm bg-primary/10 text-primary px-2 py-1 brutalist-border">
                        +{item.ecoPoints} Eco Points
                      </span>
                    </div>

                    <div className="flex items-center justify-between mb-4">
                      <span className="text-3xl font-bold text-primary">{item.price}</span>
                      <Button className="brutalist-border">Buy Now</Button>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="materials">
            <div className="space-y-4">
              {materials.map((material, index) => (
                <Card key={index} className="p-6 brutalist-border-thick brutalist-shadow flex items-center justify-between hover:translate-x-1 hover:translate-y-1 transition-transform">
                  <div className="flex items-center gap-4">
                    <div className="w-16 h-16 bg-muted brutalist-border flex items-center justify-center">
                      <span className="text-3xl">📦</span>
                    </div>
                    <div>
                      <h3 className="text-xl font-bold mb-1">{material.name}</h3>
                      <p className="text-sm text-muted-foreground">
                        {material.quantity} • Sold by {material.seller}
                      </p>
                    </div>
                  </div>
                  <div className="text-right flex items-center gap-4">
                    <span className="text-2xl font-bold text-primary">{material.price}</span>
                    <Button className="brutalist-border">Purchase</Button>
                  </div>
                </Card>
              ))}
            </div>
          </TabsContent>
        </Tabs>

        {/* Stats Section */}
        <div className="grid md:grid-cols-3 gap-6">
          <Card className="p-6 brutalist-border-thick bg-primary text-primary-foreground">
            <TrendingUp className="w-8 h-8 mb-3" />
            <p className="text-sm opacity-90 mb-1">Your Listings</p>
            <p className="text-3xl font-bold">8 Active</p>
          </Card>

          <Card className="p-6 brutalist-border-thick">
            <ShoppingBag className="w-8 h-8 text-accent mb-3" />
            <p className="text-sm text-muted-foreground mb-1">Total Sales</p>
            <p className="text-3xl font-bold">₹2,450</p>
          </Card>

          <Card className="p-6 brutalist-border-thick">
            <Star className="w-8 h-8 text-eco-yellow mb-3" />
            <p className="text-sm text-muted-foreground mb-1">Seller Rating</p>
            <p className="text-3xl font-bold">4.8 ⭐</p>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Marketplace;
