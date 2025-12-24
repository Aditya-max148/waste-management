// src/pages/Home.tsx
import { motion } from "framer-motion";
import { Recycle, Truck, Gift, MapPin, Trophy, Users, Leaf } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import Header from "@/components/Header"; // ← Imported shared header

const Home = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-emerald-50 to-teal-100">
      {/* Shared Top Header */}
      <Header />

      {/* Main Content - with padding to avoid overlap */}
      <div className="pt-32 pb-24 lg:pb-12 px-6">
        <div className="container mx-auto max-w-6xl">
          {/* Hero Section */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-6xl font-bold text-green-800 mb-6">
              कचरा विका, पैसे कमवा,<br />
              पर्यावरण वाचवा!
            </h2>
            <p className="text-xl md:text-2xl text-gray-700 mb-10 leading-relaxed max-w-3xl mx-auto">
              तुमचा जुना कचरा आता पैशात बदला! घरबसल्या रद्दीवाला बोलवा आणि ग्रीन पॉइंट्स कमवा.
            </p>

            <Link to="/pickup">
              <Button className="bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 text-white font-bold text-2xl py-8 px-12 rounded-full shadow-2xl gap-4 transform hover:scale-105 transition-all">
                <MapPin className="w-10 h-10" />
                आता पिकअप बुक करा
              </Button>
            </Link>
          </motion.div>

          {/* Features Grid */}
          <div className="grid md:grid-cols-3 gap-8 mb-16">
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="bg-white rounded-3xl p-10 shadow-2xl text-center border border-green-100"
            >
              <Recycle className="w-24 h-24 text-green-600 mx-auto mb-6" />
              <h3 className="text-3xl font-bold mb-4 text-gray-800">कचरा विका</h3>
              <p className="text-gray-600 text-lg leading-relaxed">
                कागद, प्लास्टिक, धातू, ई-कचरा — सर्व विका आणि त्वरित पैसे मिळवा
              </p>
            </motion.div>

            <motion.div
              whileHover={{ scale: 1.05 }}
              className="bg-white rounded-3xl p-10 shadow-2xl text-center border border-green-100"
            >
              <Truck className="w-24 h-24 text-emerald-600 mx-auto mb-6" />
              <h3 className="text-3xl font-bold mb-4 text-gray-800">डोअरस्टेप पिकअप</h3>
              <p className="text-gray-600 text-lg leading-relaxed">
                तुमच्या सोयीच्या वेळी विश्वासू रद्दीवाला थेट घरी येईल
              </p>
            </motion.div>

            <motion.div
              whileHover={{ scale: 1.05 }}
              className="bg-white rounded-3xl p-10 shadow-2xl text-center border border-green-100"
            >
              <Gift className="w-24 h-24 text-pink-600 mx-auto mb-6" />
              <h3 className="text-3xl font-bold mb-4 text-gray-800">ग्रीन पॉइंट्स मिळवा</h3>
              <p className="text-gray-600 text-lg leading-relaxed">
                प्रत्येक पिकअपवर रिवॉर्ड्स, कूपन्स आणि खास ऑफर्स मिळवा
              </p>
            </motion.div>
          </div>

          {/* Stats Section */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center mb-16">
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="bg-white rounded-3xl py-12 shadow-2xl border border-green-100"
            >
              <Trophy className="w-20 h-20 text-yellow-500 mx-auto mb-6" />
              <p className="text-5xl font-bold text-green-700 mb-3">50,000+</p>
              <p className="text-xl text-gray-600">खुश ग्राहक</p>
            </motion.div>

            <motion.div
              whileHover={{ scale: 1.05 }}
              className="bg-white rounded-3xl py-12 shadow-2xl border border-green-100"
            >
              <Leaf className="w-20 h-20 text-green-600 mx-auto mb-6" />
              <p className="text-5xl font-bold text-green-700 mb-3">100 टन+</p>
              <p className="text-xl text-gray-600">कचरा रिसायकल केला</p>
            </motion.div>

            <motion.div
              whileHover={{ scale: 1.05 }}
              className="bg-white rounded-3xl py-12 shadow-2xl border border-green-100"
            >
              <Users className="w-20 h-20 text-emerald-600 mx-auto mb-6" />
              <p className="text-5xl font-bold text-green-700 mb-3">₹15 लाख+</p>
              <p className="text-xl text-gray-600">ग्राहकांना दिले</p>
            </motion.div>
          </div>

          {/* Rewards CTA */}
          <div className="text-center">
            <Link to="/rewards">
              <Button
                variant="outline"
                size="lg"
                className="text-2xl py-8 px-20 border-4 border-green-600 text-green-700 hover:bg-green-50 font-bold shadow-2xl"
              >
                तुमचे रिवॉर्ड्स पहा →
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;