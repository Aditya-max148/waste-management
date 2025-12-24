import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ArrowRight, Sparkles, TrendingUp, Users, Leaf } from "lucide-react";
import { Link } from "react-router-dom";
import heroImage from "@/assets/hero-image.jpg";
import { motion, easeOut } from "framer-motion";  // ← Added easeOut
import SuccessStories from "./SuccessStories";

const Index = () => {
  const features = [
    {
      icon: Sparkles,
      title: "AI-Powered Detection",
      description: "Snap a photo of your garbage and let AI identify its type and value instantly.",
    },
    {
      icon: TrendingUp,
      title: "Maximize Your Profit",
      description: "Turn ₹30 worth of plastic into ₹150 crafted products. See real value comparisons.",
    },
    {
      icon: Users,
      title: "Community Marketplace",
      description: "Buy, sell, and trade crafts and materials with a community of eco-creators.",
    },
    {
      icon: Leaf,
      title: "Track Your Impact",
      description: "Monitor your carbon footprint and earn Eco Points for sustainable actions.",
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.6, ease: easeOut },  // ← Fixed here
    },
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-green-50/30 to-white">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-md border-b border-green-100 sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="flex items-center gap-3"
            >
              <div className="w-12 h-12 bg-green-600 rounded-2xl flex items-center justify-center shadow-md">
                <Leaf className="w-7 h-7 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-gray-900">Trash2Treasure</h1>
                <p className="text-sm text-green-700">Your Waste Has Worth</p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <Link to="/auth">
                <Button className="bg-green-600 hover:bg-green-700 text-white shadow-lg hover:shadow-xl transition-all duration-300">
                  Get Started
                </Button>
              </Link>
            </motion.div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="container mx-auto px-4 py-16 md:py-28">
        <div className="grid md:grid-cols-2 gap-12 items-center max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-block bg-green-100 text-green-800 px-5 py-2 rounded-full text-sm font-semibold mb-6">
              AI HELPING HOMES RECYCLE, CREATE & EARN
            </div>
            <h2 className="text-5xl md:text-6xl font-bold mb-6 leading-tight text-gray-900">
              Turn Your Trash Into{" "}
              <span className="text-green-600">Treasure</span>
            </h2>
            <p className="text-xl mb-10 text-gray-600 leading-relaxed">
              Discover the hidden value in your household garbage. Our AI shows you how to transform waste into profit — sustainably and effortlessly.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link to="/auth">
                <Button
                  size="lg"
                  className="bg-green-600 hover:bg-green-700 text-white shadow-lg hover:shadow-xl px-8 py-6 text-lg gap-3 group"
                >
                  Start Scanning
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
              <Button
                size="lg"
                variant="outline"
                className="border-green-600 text-green-700 hover:bg-green-50 px-8 py-6 text-lg"
              >
                Learn More
              </Button>
            </div>
          </motion.div>

          
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            <div className="rounded-3xl overflow-hidden shadow-2xl border border-green-100">
              <img
                src={heroImage}
                alt="Community recycling together"
                className="w-full h-auto object-cover hover:scale-105 transition-transform duration-700"
              />
            </div>
            <div className="absolute inset-0 rounded-3xl bg-gradient-to-t from-green-900/20 to-transparent pointer-events-none" />
          </motion.div>
        </div>
      </section>

      <SuccessStories/>

      {/* Features Grid */}
      <section className="bg-green-50/50 py-20">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h3 className="text-4xl md:text-5xl font-bold mb-4 text-gray-900">How It Works</h3>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Simple steps to start earning from your waste
            </p>
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid md:grid-cols-2 lg:grid-cols-4 gap-8"
          >
            {features.map((feature, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                whileHover={{ y: -8, transition: { duration: 0.3 } }}
              >
                <Card className="p-8 h-full bg-white border border-green-100 shadow-lg hover:shadow-2xl transition-all duration-500 rounded-2xl">
                  <div className="w-14 h-14 bg-green-100 rounded-2xl flex items-center justify-center mb-6">
                    <feature.icon className="w-8 h-8 text-green-600" />
                  </div>
                  <h4 className="text-2xl font-bold mb-4 text-gray-900">{feature.title}</h4>
                  <p className="text-gray-600 leading-relaxed">{feature.description}</p>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="container mx-auto px-4 py-20">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="bg-gradient-to-r from-green-600 to-emerald-600 rounded-3xl shadow-2xl p-12 md:p-16 text-center overflow-hidden relative"
        >
          <div className="absolute inset-0 bg-white/5 backdrop-blur-xl" />
          <div className="relative z-10">
            <h3 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Ready to Start Your Eco Journey?
            </h3>
            <p className="text-xl text-white/90 mb-10 max-w-2xl mx-auto">
              Join thousands of users turning waste into wealth — one sustainable step at a time.
            </p>
            <Link to="/auth">
              <Button
                size="lg"
                variant="secondary"
                className="bg-white text-green-700 hover:bg-gray-100 shadow-xl hover:shadow-2xl px-10 py-7 text-lg font-semibold gap-3 group"
              >
                Get Started Now
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
          </div>
        </motion.div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-10">
        <div className="container mx-auto px-4 text-center">
          <p className="text-gray-400">
            © 2025 Trash2Treasure. Turning trash into treasure, one scan at a time.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Index;