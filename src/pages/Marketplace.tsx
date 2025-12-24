// src/pages/Marketplace.tsx
import { useState } from "react";
import Navigation from "@/components/Navigation";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ShoppingBag, Plus, Star, TrendingUp, Package, Leaf, IndianRupee } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { motion } from "framer-motion";
import ListProductForm from "@/components/ListProductForm";
import OrderForm from "@/components/OrderForm";

// Placeholder images
import placeholder1 from "@/assets/craft-flowerpot.jpg";
import placeholder2 from "@/assets/craft-lamp.jpg";
import placeholder3 from "@/assets/craft-organizer.jpg";

interface Product {
  id: string;
  image: string; // URL (string) - either asset or object URL from upload
  title: string;
  seller: string;
  price: string;
  rating: number;
  reviews: number;
  ecoPoints: number;
  category: "craft" | "material";
}

interface Order {
  orderId: string;
  productId: string;
  productTitle: string;
  productImage: string;
  seller: string;
  buyer: string;
  quantity: number;
  totalPrice: string;
  ecoPointsEarned: number;
  shippingAddress: string;
  paymentMethod: string;
  orderDate: string;
  status: string;
}

const Marketplace = () => {
  const [showForm, setShowForm] = useState(false);
  const [activeTab, setActiveTab] = useState("crafts");
  const [userProducts, setUserProducts] = useState<Product[]>([]);
  const [showOrderForm, setShowOrderForm] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [userOrders, setUserOrders] = useState<Order[]>([]);

  // Initial static crafts (from community)
  const initialCrafts: Product[] = [
    {
      id: "c1",
      image: placeholder1,
      title: "Handmade Bottle Lamp",
      seller: "Priya K.",
      price: "₹150",
      rating: 4.8,
      reviews: 42,
      ecoPoints: 20,
      category: "craft",
    },
    {
      id: "c2",
      image: placeholder2,
      title: "Cardboard Desk Organizer",
      seller: "Amit R.",
      price: "₹100",
      rating: 4.9,
      reviews: 58,
      ecoPoints: 15,
      category: "craft",
    },
    {
      id: "c3",
      image: placeholder3,
      title: "Glass Bottle Planter Set (3 pcs)",
      seller: "Sunita M.",
      price: "₹280",
      rating: 4.7,
      reviews: 31,
      ecoPoints: 35,
      category: "craft",
    },
  ];

  // Combine community + user-listed crafts
  const allCrafts = [...initialCrafts, ...userProducts.filter(p => p.category === "craft")];

  // Raw materials (you can extend this later)
  const rawMaterials = [
    { name: "Clean Plastic Bottles", quantity: "8kg", price: "₹120", seller: "Ravi S." },
    { name: "Flattened Cardboard", quantity: "15kg", price: "₹140", seller: "Meena P." },
    { name: "Glass Jars", quantity: "6kg", price: "₹95", seller: "Vijay K." },
  ];

  const handleProductAdded = (data: {
    title: string;
    price: string;
    imageFile: File | null;
    category: string;
    ecoPoints: number;
  }) => {
    const imageUrl = data.imageFile
      ? URL.createObjectURL(data.imageFile)
      : "https://via.placeholder.com/400x300?text=No+Image";

    const newProduct: Product = {
      id: Date.now().toString(),
      title: data.title,
      price: `₹${data.price}`,
      image: imageUrl,
      seller: "You",
      rating: 0,
      reviews: 0,
      ecoPoints: data.ecoPoints,
      category: data.category as "craft" | "material",
    };

    setUserProducts(prev => [newProduct, ...prev]);
    setActiveTab(data.category === "craft" ? "crafts" : "materials");
  };

  const handleBuyNow = (product: Product) => {
    setSelectedProduct(product);
    setShowOrderForm(true);
  };

  const handleOrderPlaced = (orderDetails: Order) => {
    setUserOrders(prev => [orderDetails, ...prev]);
  };

  // User stats
  const userStats = {
    activeListings: userProducts.length,
    totalEarnings: userProducts.reduce((sum, p) => {
      const price = parseInt(p.price.replace("₹", "")) || 0;
      return sum + price;
    }, 0),
    totalOrders: userOrders.length,
    ecoPointsEarned: userOrders.reduce((sum, o) => sum + o.ecoPointsEarned, 0),
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-green-50/50 to-white">
      <Navigation />

      <div className="container mx-auto px-4 py-12 max-w-7xl">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-col md:flex-row items-start md:items-center justify-between mb-12 gap-6"
        >
          <div className="flex items-center gap-5">
            <div className="w-16 h-16 bg-gradient-to-br from-green-600 to-emerald-600 rounded-2xl flex items-center justify-center shadow-xl">
              <ShoppingBag className="w-9 h-9 text-white" />
            </div>
            <div>
              <h1 className="text-5xl font-bold text-gray-900">Eco Marketplace</h1>
              <p className="text-xl text-gray-600 mt-2">
                Buy sustainable crafts • Sell your creations • Earn Eco Points
              </p>
            </div>
          </div>

          <Button
            size="lg"
            onClick={() => setShowForm(true)}
            className="bg-green-600 hover:bg-green-700 text-white font-bold px-8 py-6 text-lg shadow-xl gap-3"
          >
            <Plus className="w-6 h-6" />
            List Your Item
          </Button>
        </motion.div>

        {/* Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="mb-16">
          <TabsList className="grid w-full max-w-md grid-cols-2 bg-green-100 rounded-2xl p-1">
            <TabsTrigger value="crafts" className="data-[state=active]:bg-white data-[state=active]:shadow-md rounded-xl font-semibold">
              Crafts ({allCrafts.length})
            </TabsTrigger>
            <TabsTrigger value="materials" className="data-[state=active]:bg-white data-[state=active]:shadow-md rounded-xl font-semibold">
              Raw Materials ({rawMaterials.length})
            </TabsTrigger>
          </TabsList>

          {/* Crafts Tab */}
          <TabsContent value="crafts" className="mt-10">
            {/* Your Listed Crafts */}
            {userProducts.filter(p => p.category === "craft").length > 0 && (
              <div className="mb-12">
                <h3 className="text-3xl font-bold text-gray-900 mb-6">Your Listed Crafts</h3>
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {userProducts
                    .filter(p => p.category === "craft")
                    .map(product => (
                      <motion.div
                        key={product.id}
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        whileHover={{ y: -10 }}
                      >
                        <Card className="overflow-hidden shadow-xl border-2 border-green-200">
                          <div className="relative h-64">
                            <img
                              src={product.image}
                              alt={product.title}
                              className="w-full h-full object-cover"
                            />
                            <span className="absolute top-2 left-2 bg-green-600 text-white text-xs px-3 py-1 rounded-full">
                              Your Listing
                            </span>
                          </div>
                          <div className="p-6">
                            <h4 className="text-xl font-bold mb-2">{product.title}</h4>
                            <p className="text-2xl font-bold text-green-600 mb-4">{product.price}</p>
                            <div className="flex items-center justify-between">
                              <span className="text-sm flex items-center gap-1">
                                <Leaf className="w-4 h-4 text-green-600" />
                                +{product.ecoPoints} Eco Points
                              </span>
                              <Button variant="outline" size="sm">
                                Edit
                              </Button>
                            </div>
                          </div>
                        </Card>
                      </motion.div>
                    ))}
                </div>
              </div>
            )}

            {/* All Crafts */}
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {allCrafts.map((item) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  whileHover={{ y: -10 }}
                >
                  <Card className="overflow-hidden shadow-xl hover:shadow-2xl transition-shadow">
                    <div className="relative h-64">
                      <img
                        src={item.image}
                        alt={item.title}
                        className="w-full h-full object-cover"
                      />
                      <span className="absolute top-2 right-2 bg-white/90 px-3 py-1 rounded-full text-sm flex items-center gap-1">
                        <Leaf className="w-4 h-4 text-green-600" />
                        +{item.ecoPoints}
                      </span>
                    </div>
                    <div className="p-6">
                      <h3 className="text-2xl font-bold mb-2">{item.title}</h3>
                      <p className="text-gray-600 mb-4">by {item.seller}</p>
                      <div className="flex items-center justify-between mb-4">
                        <div className="flex items-center gap-1">
                          <Star className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                          <span className="font-bold">{item.rating}</span>
                          <span className="text-sm text-gray-500">({item.reviews})</span>
                        </div>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-3xl font-bold text-green-600">{item.price}</span>
                        <Button onClick={() => handleBuyNow(item)}>
                          Buy Now
                        </Button>
                      </div>
                    </div>
                  </Card>
                </motion.div>
              ))}
            </div>
          </TabsContent>

          {/* Materials Tab */}
          <TabsContent value="materials" className="mt-10">
            <div className="space-y-6">
              {rawMaterials.map((mat, i) => (
                <Card key={i} className="p-8 shadow-lg hover:shadow-xl transition-shadow">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-6">
                      <div className="w-20 h-20 bg-green-100 rounded-2xl flex items-center justify-center">
                        <Package className="w-12 h-12 text-green-600" />
                      </div>
                      <div>
                        <h3 className="text-2xl font-bold">{mat.name}</h3>
                        <p className="text-lg text-gray-600">{mat.quantity} • by {mat.seller}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-3xl font-bold text-green-600">{mat.price}</p>
                      <Button className="mt-3">Contact Seller</Button>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </TabsContent>
        </Tabs>

        {/* Stats Section */}
        <div className="mt-20 grid md:grid-cols-4 gap-8">
          <Card className="p-8 text-center bg-gradient-to-br from-green-500 to-emerald-600 text-white">
            <TrendingUp className="w-12 h-12 mx-auto mb-4" />
            <p className="text-5xl font-bold">{userStats.activeListings}</p>
            <p className="text-xl mt-2">Active Listings</p>
          </Card>
          <Card className="p-8 text-center bg-white shadow-xl">
            <IndianRupee className="w-12 h-12 mx-auto mb-4 text-green-600" />
            <p className="text-5xl font-bold text-green-700">₹{userStats.totalEarnings}</p>
            <p className="text-xl mt-2">Total Earnings</p>
          </Card>
          <Card className="p-8 text-center bg-gradient-to-br from-blue-500 to-indigo-600 text-white">
            <ShoppingBag className="w-12 h-12 mx-auto mb-4" />
            <p className="text-5xl font-bold">{userStats.totalOrders}</p>
            <p className="text-xl mt-2">Orders Placed</p>
          </Card>
          <Card className="p-8 text-center bg-gradient-to-br from-yellow-400 to-amber-500 text-white">
            <Leaf className="w-12 h-12 mx-auto mb-4" />
            <p className="text-5xl font-bold">{userStats.ecoPointsEarned}</p>
            <p className="text-xl mt-2">Eco Points</p>
          </Card>
        </div>
      </div>

      {/* Forms */}
      <ListProductForm
        isOpen={showForm}
        onClose={() => setShowForm(false)}
        onProductAdded={handleProductAdded}
      />

      {selectedProduct && (
        <OrderForm
          isOpen={showOrderForm}
          onClose={() => {
            setShowOrderForm(false);
            setSelectedProduct(null);
          }}
          product={selectedProduct}
          onOrderPlaced={handleOrderPlaced}
        />
      )}
    </div>
  );
};

export default Marketplace;