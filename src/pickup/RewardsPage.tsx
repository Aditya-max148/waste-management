// src/pages/RewardsPage.tsx
import { Gift, Leaf, Trophy, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import Header from "@/components/Header";

const rewards = [
  { name: "Amazon ₹100 Voucher", points: 500, color: "yellow" },
  { name: "Flipkart ₹200 Gift Card", points: 800, color: "blue" },
  { name: "Zomato 50% Off", points: 400, color: "red" },
  { name: "Tree Plantation", points: 300, color: "green" },
  { name: "Jio Recharge ₹149", points: 600, color: "blue" },
];

const RewardsPage = () => {
  return (
    <div className="min-h-screen bg-gradient-to-b from-green-50 to-emerald-50">
        <Header/>
      <div className="container mx-auto px-6 pt-40 py-12 max-w-5xl">
        <h1 className="text-5xl font-bold text-center text-green-800 mb-12">
          तुमचे ग्रीन रिवॉर्ड्स 🌿
        </h1>

        {/* Points Card */}
        <div className="bg-gradient-to-r from-green-600 to-emerald-600 rounded-3xl p-10 text-center text-white shadow-2xl mb-12">
          <Leaf className="w-24 h-24 mx-auto mb-6" />
          <p className="text-7xl font-bold mb-4">1,850</p>
          <p className="text-3xl">ग्रीन पॉइंट्स</p>
          <div className="flex justify-center gap-2 mt-6">
            {[1, 2, 3, 4, 5].map(i => (
              <Star key={i} className={`w-12 h-12 ${i <= 4 ? "fill-yellow-400 text-yellow-400" : "text-gray-400"}`} />
            ))}
          </div>
          <p className="text-2xl mt-4">Gold Recycler Rank 🏆</p>
        </div>

        {/* Monthly Report */}
        <div className="bg-white rounded-3xl p-8 shadow-xl mb-12">
          <h2 className="text-3xl font-bold mb-6 text-center">या महिन्याचा रिपोर्ट</h2>
          <div className="grid grid-cols-3 gap-6 text-center">
            <div>
              <p className="text-4xl font-bold text-green-600">45 kg</p>
              <p className="text-gray-600">रिसायकल केले</p>
            </div>
            <div>
              <p className="text-4xl font-bold text-green-600">₹2,400</p>
              <p className="text-gray-600">कमावले</p>
            </div>
            <div>
              <p className="text-4xl font-bold text-green-600">180</p>
              <p className="text-gray-600">पॉइंट्स मिळाले</p>
            </div>
          </div>
        </div>

        {/* Redeem Rewards */}
        <h2 className="text-4xl font-bold text-center mb-8">रिवॉर्ड्स रिडीम करा</h2>
        <div className="grid md:grid-cols-2 gap-8">
          {rewards.map((r, i) => (
            <div key={i} className="bg-white rounded-3xl p-8 shadow-2xl flex items-center justify-between">
              <div className="flex items-center gap-6">
                <Gift className={`w-16 h-16 text-${r.color}-600`} />
                <div>
                  <h3 className="text-2xl font-bold">{r.name}</h3>
                  <p className="text-xl text-green-700 font-semibold">{r.points} पॉइंट्स</p>
                </div>
              </div>
              <Button className="bg-green-600 hover:bg-green-700 text-white text-lg px-8 py-6">
                रिडीम करा
              </Button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default RewardsPage;