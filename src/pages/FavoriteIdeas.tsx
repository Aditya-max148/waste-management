import { useState, useEffect } from "react";
import Navigation from "@/components/Navigation";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { Heart, X } from "lucide-react";
import { CraftIdea } from "@/data/ideasData";

const FavoriteIdeas = () => {
  const [favorites, setFavorites] = useState<CraftIdea[]>([]);

  useEffect(() => {
    const saved = localStorage.getItem("favoriteIdeas");
    if (saved) {
      setFavorites(JSON.parse(saved));
    }
  }, []);

  const removeFavorite = (title: string) => {
    const updated = favorites.filter(idea => idea.title !== title);
    setFavorites(updated);
    localStorage.setItem("favoriteIdeas", JSON.stringify(updated));
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-green-50/50 to-white">
       

      <div className="container mx-auto px-4 py-12 max-w-6xl">
        <motion.div className="text-center mb-12">
          <div className="inline-flex items-center gap-3 bg-pink-100 text-pink-800 px-6 py-3 rounded-full text-lg font-semibold mb-6">
            <Heart className="w-6 h-6" />
            Your Favorite Ideas
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Saved Upcycling Projects
          </h1>
          <p className="text-xl text-gray-600">
            {favorites.length > 0 
              ? "Here are all the craft ideas you've saved ❤️" 
              : "You haven't saved any ideas yet. Go explore and tap the heart!"}
          </p>
        </motion.div>

        {favorites.length === 0 ? (
          <div className="text-center py-20">
            <Heart className="w-24 h-24 text-gray-300 mx-auto mb-6" />
            <p className="text-2xl text-gray-500">No favorites yet</p>
            <p className="text-gray-600 mt-4">Start saving ideas you love!</p>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
            {favorites.map((idea, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="h-full bg-white shadow-2xl rounded-3xl overflow-hidden border border-pink-100 flex flex-col">
                  {idea.img && (
                    <div className="relative h-64 overflow-hidden">
                      <img
                        src={idea.img}
                        alt={idea.title}
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                    </div>
                  )}

                  <div className="p-6 flex-1 flex flex-col justify-between">
                    <div>
                      <h3 className="text-2xl font-bold text-gray-900 mb-3">{idea.title}</h3>

                      {idea.price && (
                        <div className="inline-flex items-center gap-2 bg-pink-100 text-pink-800 px-4 py-2 rounded-full text-lg font-semibold mb-4">
                          💰 {idea.price}
                        </div>
                      )}

                      <ol className="space-y-2 text-gray-700 text-sm mb-6">
                        {idea.steps.map((step, i) => (
                          <li key={i} className="flex items-center gap-3">
                            <span className="w-6 h-6 bg-pink-600 text-white rounded-full flex items-center justify-center text-xs font-bold">
                              {i + 1}
                            </span>
                            <span>{step}</span>
                          </li>
                        ))}
                      </ol>
                    </div>

                    <Button
                      variant="outline"
                      className="w-full border-pink-300 text-pink-700 hover:bg-pink-50 gap-2"
                      onClick={() => removeFavorite(idea.title)}
                    >
                      <X className="w-5 h-5" />
                      Remove from Favorites
                    </Button>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default FavoriteIdeas;