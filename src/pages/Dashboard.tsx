import Navigation from "@/components/Navigation";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Camera, TrendingUp, Award, Leaf, ArrowRight, Package } from "lucide-react";
import { Link } from "react-router-dom";
import { Progress } from "@/components/ui/progress";
import { motion } from "framer-motion";
import FavoriteIdeas from "./FavoriteIdeas";
import WasteGenerate from "./wastegenerate";
import KachraPickupPage from "./KachraPickupPage";

const Dashboard = () => {
  const stats = [
    {
      icon: Award,
      value: "425",
      label: "Eco Points",
      change: "+25 this week",
      color: "from-green-600 to-emerald-600",
      textColor: "text-green-600",
    },
    {
      icon: TrendingUp,
      value: "₹1,240",
      label: "Total Earnings",
      change: "+₹180 this month",
      color: "from-blue-600 to-cyan-600",
      textColor: "text-blue-600",
    },
    {
      icon: Leaf,
      value: "12kg",
      label: "Waste Recycled",
      change: "3kg this week",
      color: "from-emerald-600 to-teal-600",
      textColor: "text-emerald-600",
    },
  ];

  const recentScans = [
    { type: "Plastic Bottles", weight: "2kg", value: "₹30", date: "2 hours ago", status: "processed" },
    { type: "Cardboard", weight: "5kg", value: "₹45", date: "Yesterday", status: "crafted" },
    { type: "Glass Jars", weight: "1kg", value: "₹20", date: "2 days ago", status: "sold" },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-green-50/50 to-white">
      <Navigation />

      <div className="container mx-auto px-4 py-8 md:py-12">
        {/* Welcome Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-3">
            Welcome Back! <span className="text-green-600">👋</span>
          </h2>
          <p className="text-xl text-gray-600">
            Let's see how valuable your waste is today!
          </p>
        </motion.div>

        {/* Stats Grid */}
        <div className="grid md:grid-cols-3 gap-8 mb-12">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ y: -6, transition: { duration: 0.3 } }}
            >
              <Card className="p-8 bg-white border border-green-100 shadow-xl hover:shadow-2xl transition-all duration-500 rounded-3xl overflow-hidden relative">
                <div className={`absolute inset-0 bg-gradient-to-br ${stat.color} opacity-5`} />
                <div className="relative z-10">
                  <div className="flex items-center justify-between mb-6">
                    <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${stat.color} flex items-center justify-center shadow-lg`}>
                      <stat.icon className="w-8 h-8 text-white" />
                    </div>
                    <span className="text-4xl font-bold text-gray-900">{stat.value}</span>
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{stat.label}</h3>
                  <p className={`text-sm font-medium ${stat.textColor}`}>{stat.change}</p>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Quick Actions */}
        <div className="mb-12">
          <h3 className="text-3xl font-bold text-gray-900 mb-8">Quick Actions</h3>
          <div className="grid md:grid-cols-2 gap-8">
            <Link to="/scanner">
              <motion.div
                whileHover={{ scale: 1.03, y: -8 }}
                whileTap={{ scale: 0.98 }}
                transition={{ duration: 0.3 }}
              >
                <Card className="p-10 bg-gradient-to-br from-green-600 to-emerald-600 text-white shadow-2xl hover:shadow-3xl transition-all duration-500 rounded-3xl cursor-pointer group">
                  <Camera className="w-16 h-16 mb-6 text-white/90" />
                  <h4 className="text-3xl font-bold mb-4">Scan Garbage</h4>
                  <p className="text-lg text-white/90 mb-6">
                    Take a photo to discover its worth
                  </p>
                  <ArrowRight className="w-8 h-8 text-white group-hover:translate-x-2 transition-transform" />
                </Card>
              </motion.div>
            </Link>

            <Link to="/creativity">
              <motion.div
                whileHover={{ scale: 1.03, y: -8 }}
                whileTap={{ scale: 0.98 }}
                transition={{ duration: 0.3 }}
              >
                <Card className="p-10 bg-white border-2 border-green-200 shadow-2xl hover:shadow-3xl transition-all duration-500 rounded-3xl cursor-pointer group">
                  <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-pink-500 rounded-3xl flex items-center justify-center mb-6 shadow-lg">
                    <span className="text-4xl">✨</span>
                  </div>
                  <h4 className="text-3xl font-bold text-gray-900 mb-4">Get AI Ideas</h4>
                  <p className="text-lg text-gray-600 mb-6">
                    See creative ways to upcycle your waste
                  </p>
                  <ArrowRight className="w-8 h-8 text-green-600 group-hover:translate-x-2 transition-transform" />
                </Card>
              </motion.div>
            </Link>
          </div>
        </div>

        <div>
          <FavoriteIdeas/>
        </div>
         

        {/* Recent Activity */}
        <div className="mb-12">
          <h3 className="text-3xl font-bold text-gray-900 mb-8">Recent Scans</h3>
          <div className="space-y-6">
            {recentScans.map((scan, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ x: 8, transition: { duration: 0.3 } }}
              >
                <Card className="p-6 bg-white border border-green-100 shadow-lg hover:shadow-xl transition-all duration-400 rounded-2xl flex items-center justify-between">
                  <div className="flex items-center gap-6">
                    <div className="w-16 h-16 bg-green-100 rounded-2xl flex items-center justify-center">
                      <Package className="w-10 h-10 text-green-600" />
                    </div>
                    <div>
                      <p className="text-xl font-bold text-gray-900">{scan.type}</p>
                      <p className="text-gray-600">{scan.weight} • {scan.date}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-2xl font-bold text-green-600">{scan.value}</p>
                    <span className={`inline-block px-4 py-2 rounded-full text-sm font-semibold mt-2 ${
                      scan.status === "sold"
                        ? "bg-green-100 text-green-800"
                        : scan.status === "crafted"
                        ? "bg-purple-100 text-purple-800"
                        : "bg-blue-100 text-blue-800"
                    }`}>
                      {scan.status.charAt(0).toUpperCase() + scan.status.slice(1)}
                    </span>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Weekly Goal */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
        >
          <Card className="p-8 bg-gradient-to-r from-green-50 to-emerald-50 border border-green-200 shadow-xl rounded-3xl">
            <h3 className="text-2xl font-bold text-gray-900 mb-6">Weekly Recycling Goal</h3>
            <div className="mb-6">
              <div className="flex justify-between items-center mb-4">
                <span className="text-lg font-bold text-gray-900">3kg / 10kg</span>
                <span className="text-lg font-semibold text-green-600">30% Complete</span>
              </div>
              <Progress 
                value={30} 
                className="h-6 rounded-full bg-green-100"
              >
                <div className="h-full rounded-full bg-gradient-to-r from-green-500 to-emerald-500 transition-all duration-1000" />
              </Progress>
            </div>
            <p className="text-gray-700 leading-relaxed">
              You're doing great! Just <strong>7kg more</strong> to reach your weekly goal and earn bonus Eco Points.
            </p>
          </Card>
        </motion.div>
      </div>
    </div>
  );
};

export default Dashboard;