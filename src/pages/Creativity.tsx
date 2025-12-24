import Navigation from "@/components/Navigation";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Sparkles, ArrowRight, Clock, TrendingUp, Camera, LightbulbIcon } from "lucide-react";
import { motion } from "framer-motion";
import craftLamp from "@/assets/craft-lamp.jpg";
import craftOrganizer from "@/assets/craft-organizer.jpg";
import craftFlowerpot from "@/assets/craft-flowerpot.jpg";

const Creativity = () => {
  const ideas = [
    {
      image: craftLamp,
      title: "Plastic Bottle Lamp",
      material: "Plastic Bottles",
      difficulty: "Medium",
      time: "2 hours",
      rawCost: "₹30",
      craftValue: "₹150",
      profit: "₹120",
      steps: ["Cut bottles", "Paint design", "Add LED light", "Wire assembly"],
    },
    {
      image: craftOrganizer,
      title: "Cardboard Desk Organizer",
      material: "Cardboard Boxes",
      difficulty: "Easy",
      time: "1.5 hours",
      rawCost: "₹20",
      craftValue: "₹100",
      profit: "₹80",
      steps: ["Cut boxes", "Paint & decorate", "Assemble drawers", "Add handles"],
    },
    {
      image: craftFlowerpot,
      title: "Glass Bottle Flower Pot",
      material: "Glass Bottles",
      difficulty: "Easy",
      time: "1 hour",
      rawCost: "₹25",
      craftValue: "₹120",
      profit: "₹95",
      steps: ["Clean bottles", "Paint patterns", "Add drainage", "Decorate"],
    },
  ];

  const videos = [
    {
      title: "DIY Plastic Bottle Planters",
      desc: "Transform plastic bottles into beautiful home garden planters and reduce plastic waste.",
      src: "https://www.youtube.com/embed/PFUyftHMmhg",
    },
    {
      title: "Paper Recycling at Home",
      desc: "Learn how to recycle old papers into eco-friendly handmade paper sheets.",
      src: "https://www.youtube.com/embed/9QqXzyllnS4",
    },
    {
      title: "DIY Glass Bottle Lamps",
      desc: "Repurpose glass bottles into creative lamps for your home décor.",
      src: "https://www.youtube.com/embed/vM4RwoHzdpM",
    },
    {
      title: "Organic Compost from Kitchen Waste",
      desc: "Turn daily kitchen waste into nutritious compost for your plants.",
      src: "https://www.youtube.com/embed/eFlhYS-_tpY",
    },
    {
      title: "Creative Metal Reuse Ideas",
      desc: "Discover how to reuse metal items to create functional and aesthetic home pieces.",
      src: "https://www.youtube.com/embed/7gAQzBSqNkA",
    },
    {
      title: "Upcycling Tips for Beginners",
      desc: "Get started with simple yet effective upcycling projects to minimize waste at home.",
      src: "https://www.youtube.com/embed/dyHWeg9wgYM",
    },
  ];

  const photoTips = [
    { icon: Camera, title: "Use Clean Background", desc: "Plain white wall or wooden table — no clutter!" },
    { icon: LightbulbIcon, title: "Natural Lighting", desc: "Shoot near a window during daytime for soft, premium look." },
    { icon: Camera, title: "Show Close-up Details", desc: "Highlight texture, paint, and craftsmanship." },
    { icon: Camera, title: "Show Size & Scale", desc: "Place a coin or hand next to your craft." },
    { icon: Camera, title: "Add Simple Props", desc: "Plants or books — keep it minimal and elegant." },
    { icon: Camera, title: "Multiple Angles", desc: "Front, side, top, and 45° shots for trust." },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-green-50/50 to-white">
      <Navigation />

      <div className="container mx-auto px-4 py-12 max-w-7xl">
        {/* Hero Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-4 bg-green-100 text-green-800 px-8 py-4 rounded-full text-lg font-semibold mb-6">
            <Sparkles className="w-7 h-7" />
            AI-Powered Creativity Hub
          </div>
          <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
            Turn Waste Into Wonderful Crafts
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Discover inspiring upcycling ideas, profit estimates, step-by-step guides, and pro tips to sell your creations!
          </p>
        </motion.div>

        {/* AI Assistant Message */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="mb-16"
        >
          <Card className="p-8 bg-gradient-to-r from-green-600 to-emerald-600 text-white shadow-2xl rounded-3xl">
            <div className="flex items-start gap-6">
              <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center flex-shrink-0">
                <span className="text-4xl">AI</span>
              </div>
              <div>
                <h3 className="text-2xl font-bold mb-3">Your AI Creativity Assistant Says:</h3>
                <p className="text-lg text-white/90 leading-relaxed">
                  "I've analyzed your recent scans and curated these high-profit craft ideas just for you! 
                  Each project is beginner-friendly, uses common household waste, and can earn you real money. 
                  Let's create something beautiful and sustainable together!"
                </p>
              </div>
            </div>
          </Card>
        </motion.div>

        {/* Featured Craft Ideas */}
        <section className="mb-20">
          <h2 className="text-4xl font-bold text-center text-gray-900 mb-12">
            Featured Upcycling Ideas
          </h2>

          <div className="grid lg:grid-cols-3 gap-10">
            {ideas.map((idea, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: index * 0.15 }}
                viewport={{ once: true }}
                whileHover={{ y: -12, transition: { duration: 0.4 } }}
              >
                <Card className="h-full bg-white shadow-xl hover:shadow-2xl rounded-3xl overflow-hidden border border-green-100 flex flex-col">
                  <div className="relative h-80 overflow-hidden">
                    <img
                      src={idea.image}
                      alt={idea.title}
                      className="w-full h-full object-cover hover:scale-110 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                    <div className="absolute bottom-4 left-4 text-white">
                      <p className="text-sm font-medium bg-green-600/80 px-3 py-1 rounded-full inline-block">
                        {idea.difficulty}
                      </p>
                    </div>
                  </div>

                  <div className="p-8 flex-1 flex flex-col justify-between">
                    <div>
                      <h3 className="text-3xl font-bold text-gray-900 mb-4">{idea.title}</h3>
                      <div className="space-y-3 mb-6 text-gray-700">
                        <p className="flex justify-between">
                          <span className="font-medium">Material:</span>
                          <span className="font-semibold">{idea.material}</span>
                        </p>
                        <p className="flex justify-between items-center">
                          <span className="font-medium">Time:</span>
                          <span className="font-semibold flex items-center gap-2">
                            <Clock className="w-5 h-5 text-green-600" />
                            {idea.time}
                          </span>
                        </p>
                      </div>

                      {/* Profit Highlight */}
                      <div className="bg-gradient-to-r from-green-50 to-emerald-50 border-2 border-green-200 rounded-2xl p-5 mb-6">
                        <div className="grid grid-cols-3 text-center">
                          <div>
                            <p className="text-sm text-gray-600">Raw Cost</p>
                            <p className="text-xl font-bold text-gray-800">{idea.rawCost}</p>
                          </div>
                          <div>
                            <p className="text-sm text-gray-600">Craft Value</p>
                            <p className="text-xl font-bold text-green-700">{idea.craftValue}</p>
                          </div>
                          <div>
                            <p className="text-sm text-gray-600 flex items-center justify-center gap-1">
                              <TrendingUp className="w-4 h-4 text-green-600" /> Profit
                            </p>
                            <p className="text-2xl font-bold text-green-600">{idea.profit}</p>
                          </div>
                        </div>
                      </div>

                      <div className="mb-6">
                        <p className="font-bold text-gray-900 mb-3">Quick Steps:</p>
                        <ol className="space-y-2">
                          {idea.steps.map((step, i) => (
                            <li key={i} className="flex items-center gap-3 text-gray-700">
                              <span className="w-8 h-8 bg-green-100 text-green-700 rounded-full flex items-center justify-center text-sm font-bold">
                                {i + 1}
                              </span>
                              {step}
                            </li>
                          ))}
                        </ol>
                      </div>
                    </div>

                    <Button
                      size="lg"
                      className="w-full bg-green-600 hover:bg-green-700 text-white font-semibold gap-3 group"
                    >
                      View Full Guide
                      <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                    </Button>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Marketing Photo Tips */}
        <section className="mb-20">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Pro Marketing Photo Tips 📸
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Great photos can <strong>double your selling price</strong>! Here’s how to make your crafts look premium.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {photoTips.map((tip, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.05 }}
              >
                <Card className="p-8 text-center bg-white shadow-xl hover:shadow-2xl rounded-3xl border border-green-100 h-full">
                  <div className="w-16 h-16 bg-green-100 rounded-2xl flex items-center justify-center mx-auto mb-5">
                    <tip.icon className="w-8 h-8 text-green-600" />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-3">{tip.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{tip.desc}</p>
                </Card>
              </motion.div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Button size="lg" className="bg-purple-600 hover:bg-purple-700 text-white font-bold px-10 py-7 text-xl gap-3">
              <Sparkles className="w-6 h-6" />
              Generate AI Photo Ideas
            </Button>
          </div>
        </section>

        {/* Custom Ideas CTA */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="mb-20"
        >
          <Card className="p-12 bg-gradient-to-r from-emerald-600 to-green-600 text-white text-center shadow-2xl rounded-3xl">
            <h3 className="text-4xl font-bold mb-6">Want Personalized Ideas?</h3>
            <p className="text-xl mb-8 text-white/90 max-w-2xl mx-auto">
              Upload a photo of your waste and our AI will instantly generate custom craft ideas with profit estimates!
            </p>
            <Button
              size="lg"
              variant="secondary"
              className="bg-white text-green-700 hover:bg-gray-100 font-bold px-10 py-7 text-xl gap-3 shadow-xl"
            >
              <Sparkles className="w-6 h-6" />
              Generate Custom Ideas Now
            </Button>
          </Card>
        </motion.div>

        {/* Video Tutorials */}
        <section>
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Learn From Expert Tutorials
            </h2>
            <p className="text-xl text-gray-600">
              Watch step-by-step guides to master upcycling techniques
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
            {videos.map((video, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-white rounded-3xl shadow-xl hover:shadow-2xl overflow-hidden transition-all"
              >
                <div className="aspect-video relative">
                  <iframe
                    className="absolute inset-0 w-full h-full"
                    src={video.src}
                    title={video.title}
                    allowFullScreen
                    loading="lazy"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{video.title}</h3>
                  <p className="text-gray-600">{video.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Footer */}
        <footer className="mt-20 py-10 text-center text-gray-500 border-t border-green-100">
          <p>© 2025 Trash2Treasure • Turning waste into wealth, one craft at a time 🌿</p>
        </footer>
      </div>
    </div>
  );
};

export default Creativity;