// src/pages/EcoDashboard.tsx
import { useState, useEffect } from "react";
import Navigation from "@/components/Navigation";
import { Card } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Leaf, TrendingDown, Award, Lightbulb, Trees, Zap, IndianRupee, Package } from "lucide-react";
import { motion } from "framer-motion";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Legend,
} from "recharts";
import { Button } from "@/components/ui/button";

const EcoDashboard = () => {
  const weeklyData = [
    { day: "Mon", kg: 2.5 },
    { day: "Tue", kg: 1.8 },
    { day: "Wed", kg: 3.2 },
    { day: "Thu", kg: 2.1 },
    { day: "Fri", kg: 2.9 },
    { day: "Sat", kg: 1.5 },
    { day: "Sun", kg: 2.3 },
  ];

  const categoryData = [
    { name: "Plastic", value: 35, color: "#10b981" },
    { name: "Paper", value: 28, color: "#3b82f6" },
    { name: "Glass", value: 22, color: "#8b5cf6" },
    { name: "Metal", value: 15, color: "#f59e0b" },
  ];

  const ecoTips = [
    "Wash and dry recyclables before disposal to avoid contamination",
    "Compress cardboard boxes to save space in recycling bins",
    "Separate different types of plastics (PET, HDPE, etc.) for better recycling",
    "Remove labels and lids from glass containers before recycling",
    "Start composting kitchen scraps — reduces methane emissions!",
  ];

  const [totalCredits, setTotalCredits] = useState(48.5); // 1 kg = 1 credit
  const [creditPriceUSD, setCreditPriceUSD] = useState(0.07); // KLIMA default
  const [usdToInr, setUsdToInr] = useState(84); // Default rate
  const [creditValueINR, setCreditValueINR] = useState(0);
  const [loadingPrice, setLoadingPrice] = useState(true);

  useEffect(() => {
    // Load recycled kg from localStorage (from pickup history)
    const history = JSON.parse(localStorage.getItem("pickupHistory") || "[]");
    const totalKg = history.reduce((sum: number, req: any) => {
      return sum + req.wasteItems.reduce((s: number, item: any) => s + item.weight, 0);
    }, 0);
    setTotalCredits(totalKg || 48.5);

    // Fetch real KLIMA price
    const fetchPrice = async () => {
      try {
        const res = await fetch("https://api.coingecko.com/api/v3/simple/price?ids=klima-dao&vs_currencies=usd");
        const data = await res.json();
        const price = data["klima-dao"]?.usd || 0.07;
        setCreditPriceUSD(price);
      } catch (err) {
        console.error("Price fetch failed");
      }
    };

    // Fetch USD to INR rate
    const fetchRate = async () => {
      try {
        const res = await fetch("https://api.exchangerate.host/latest?base=USD&symbols=INR");
        const data = await res.json();
        setUsdToInr(data.rates.INR || 84);
      } catch (err) {
        console.error("Rate fetch failed");
      }
    };

    Promise.all([fetchPrice(), fetchRate()]).finally(() => setLoadingPrice(false));
  }, []);

  // Calculate INR value when prices load
  useEffect(() => {
    if (!loadingPrice) {
      const value = totalCredits * creditPriceUSD * usdToInr;
      setCreditValueINR(value);
    }
  }, [totalCredits, creditPriceUSD, usdToInr, loadingPrice]);

  return (
    <div className="min-h-screen bg-gradient-to-b from-green-50/50 to-white">
      <Navigation />

      <div className="container mx-auto px-4 py-12 max-w-7xl">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-4 bg-green-100 text-green-800 px-8 py-4 rounded-full text-lg font-semibold mb-6">
            <Leaf className="w-7 h-7" />
            Your Personal Eco Impact
          </div>
          <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
            You're Making a Real Difference 🌍
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Track your recycling habits, carbon savings, and environmental contributions — all in one place.
          </p>
        </motion.div>

        {/* Key Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-16">
          {[
            { icon: Leaf, label: "Total Recycled", value: `${totalCredits.toFixed(1)} kg`, color: "from-green-600 to-emerald-600" },
            { icon: TrendingDown, label: "CO₂ Saved", value: "125 kg", color: "from-blue-600 to-cyan-600" },
            { icon: Award, label: "Eco Points Earned", value: "425", color: "from-purple-600 to-pink-600" },
            { icon: Trees, label: "Trees Saved", value: "12", color: "from-amber-600 to-orange-600" },
          ].map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: index * 0.1 }}
              whileHover={{ y: -8 }}
            >
              <Card className={`p-8 text-center bg-gradient-to-br ${stat.color} text-white shadow-2xl rounded-3xl`}>
                <stat.icon className="w-12 h-12 mx-auto mb-4" />
                <p className="text-lg font-medium opacity-90">{stat.label}</p>
                <p className="text-4xl font-bold mt-3">{stat.value}</p>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Carbon Credits Value Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mb-16"
        >
          <Card className="p-10 md:p-16 bg-gradient-to-br from-green-600 to-emerald-600 text-white shadow-2xl rounded-3xl">
            <div className="flex flex-col md:flex-row items-center gap-12">
              <div className="flex-1 text-center md:text-left">
                <h3 className="text-4xl md:text-5xl font-bold mb-6">
                  Your Carbon Credits Are Worth Money!
                </h3>
                <p className="text-xl md:text-2xl mb-8 opacity-90">
                  Your {totalCredits.toFixed(1)} kg of recycled waste = <strong>{totalCredits.toFixed(0)} Carbon Credits</strong>
                </p>

                <div className="space-y-4">
                  <p className="text-2xl">
                    Current KLIMA Price: <strong>${creditPriceUSD.toFixed(3)}</strong>
                  </p>
                  <p className="text-2xl">
                    1 USD = <strong>₹{usdToInr.toFixed(1)}</strong>
                  </p>
                </div>

                <div className="mt-10">
                  <p className="text-6xl md:text-7xl font-bold mb-4">
                    ₹{creditValueINR.toFixed(0)}
                  </p>
                  <p className="text-2xl opacity-90">Total Credit Value in INR</p>
                </div>

                <div className="flex flex-col sm:flex-row gap-6 mt-10">
                  <Button className="bg-white text-green-700 hover:bg-gray-100 font-bold text-xl px-10 py-6 shadow-xl">
                    Sell Credits Now
                  </Button>
                  <Button variant="outline" className="border-white text-white hover:bg-white/20 font-bold text-xl px-10 py-6">
                    How It Works
                  </Button>
                </div>
              </div>

              <div className="w-64 h-64 relative">
                <div className="absolute inset-0 bg-white/20 rounded-full animate-ping" />
                <div className="absolute inset-8 bg-white/30 rounded-full" />
                <div className="absolute inset-16 bg-white/40 rounded-full" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center">
                    <Leaf className="w-20 h-20 text-white mx-auto mb-3" />
                    <p className="text-5xl font-bold">{totalCredits.toFixed(0)}</p>
                    <p className="text-xl">Credits</p>
                  </div>
                </div>
              </div>
            </div>
          </Card>
        </motion.div>
        {/* Add this section after the Key Stats grid and before the Carbon Credits card */}

        {/* How We Calculate Section */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mb-20"
        >
          <Card className="p-10 md:p-16 bg-gradient-to-br from-indigo-50 to-purple-50 shadow-2xl rounded-3xl border border-indigo-200">
            <h2 className="text-4xl md:text-5xl font-bold text-center text-indigo-900 mb-12">
              How Your Waste Becomes Money 💰
            </h2>

            <div className="grid md:grid-cols-4 gap-8 text-center">
              {/* Step 1: Waste Recycled */}
              <div className="space-y-4">
                <div className="w-24 h-24 bg-indigo-100 rounded-full flex items-center justify-center mx-auto shadow-lg">
                  <Package className="w-12 h-12 text-indigo-600" />
                </div>
                <h3 className="text-2xl font-bold text-indigo-900">1. You Recycle</h3>
                <p className="text-lg text-gray-700 leading-relaxed">
                  Every kg of waste you recycle (plastic, paper, metal, glass) avoids new production.
                </p>
                <p className="text-3xl font-bold text-indigo-600 mt-4">
                  {totalCredits.toFixed(1)} kg
                </p>
              </div>

              {/* Step 2: CO₂ Saved */}
              <div className="space-y-4">
                <div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center mx-auto shadow-lg">
                  <TrendingDown className="w-12 h-12 text-green-600" />
                </div>
                <h3 className="text-2xl font-bold text-green-900">2. CO₂ Avoided</h3>
                <p className="text-lg text-gray-700 leading-relaxed">
                  On average, recycling 1 kg saves <strong>~2 kg CO₂</strong> emissions.
                </p>
                <p className="text-3xl font-bold text-green-600 mt-4">
                  {(totalCredits * 2).toFixed(0)} kg CO₂
                </p>
              </div>

              {/* Step 3: Carbon Credits */}
              <div className="space-y-4">
                <div className="w-24 h-24 bg-emerald-100 rounded-full flex items-center justify-center mx-auto shadow-lg">
                  <Award className="w-12 h-12 text-emerald-600" />
                </div>
                <h3 className="text-2xl font-bold text-emerald-900">3. Earn Credits</h3>
                <p className="text-lg text-gray-700 leading-relaxed">
                  1,000 kg CO₂ saved = <strong>1 Carbon Credit</strong>
                </p>
                <p className="text-3xl font-bold text-emerald-600 mt-4">
                  {(totalCredits * 2 / 1000).toFixed(2)} Credits
                </p>
              </div>

              {/* Step 4: ₹ Value */}
              <div className="space-y-4">
                <div className="w-24 h-24 bg-purple-100 rounded-full flex items-center justify-center mx-auto shadow-lg">
                  <IndianRupee className="w-12 h-12 text-purple-600" />
                </div>
                <h3 className="text-2xl font-bold text-purple-900">4. Get Paid</h3>
                <p className="text-lg text-gray-700 leading-relaxed">
                  Current market: ~₹6–7 per credit<br />
                  (based on KLIMA token price)
                </p>
                <p className="text-4xl font-bold text-purple-600 mt-4">
                  ₹{creditValueINR.toFixed(0)}
                </p>
              </div>
            </div>

            <div className="mt-12 text-center">
              <p className="text-lg text-gray-600 italic">
                *Estimate based on global averages and real-time carbon market prices.<br />
                Future updates may allow you to sell credits for real money!
              </p>
            </div>
          </Card>
        </motion.div>

        {/* Rest of your existing charts and sections */}
        {/* ... (Weekly Activity, Category Pie, Progress, Tips) ... */}
      </div>
    </div>
  );
};

export default EcoDashboard;