import Navigation from "@/components/Navigation";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Sparkles, ArrowRight, Clock, TrendingUp } from "lucide-react";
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
      src: "https://www.youtube.com/embed/PFUyftHMmhg?si",
    },
    {
      title: "Paper Recycling at Home",
      desc: "Learn how to recycle old papers into eco-friendly handmade paper sheets.",
      src: "https://www.youtube.com/embed/9QqXzyllnS4?si",
    },
    {
      title: "DIY Glass Bottle Lamps",
      desc: "Repurpose glass bottles into creative lamps for your home décor.",
      src: "https://www.youtube.com/embed/vM4RwoHzdpM?si",
    },
    {
      title: "Organic Compost from Kitchen Waste",
      desc: "Turn daily kitchen waste into nutritious compost for your plants.",
      src: "https://www.youtube.com/embed/eFlhYS-_tpY?si",
    },
    {
      title: "Creative Metal Reuse Ideas",
      desc: "Discover how to reuse metal items to create functional and aesthetic home pieces.",
      src: "https://www.youtube.com/embed/7gAQzBSqNkA?si",
    },
    {
      title: "Upcycling Tips for Beginners",
      desc: "Get started with simple yet effective upcycling projects to minimize waste at home.",
      src: "https://www.youtube.com/embed/dyHWeg9wgYM?si",
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation />

      {/* Creative Ideas Section */}
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 bg-primary flex items-center justify-center brutalist-border">
              <Sparkles className="w-6 h-6 text-primary-foreground" />
            </div>
            <div>
              <h2 className="text-4xl font-bold">AI Creative Ideas</h2>
              <p className="text-xl text-muted-foreground">
                Turn your waste into wonderful crafts
              </p>
            </div>
          </div>
        </div>

        {/* AI Assistant Message */}
        <Card className="p-6 brutalist-border-thick bg-accent text-accent-foreground mb-8">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 bg-accent-foreground/10 brutalist-border flex items-center justify-center flex-shrink-0">
              <span className="text-2xl">🤖</span>
            </div>
            <div>
              <p className="text-lg font-bold mb-2">AI Assistant Says:</p>
              <p className="opacity-90">
                "I've analyzed your recent scans and generated these creative
                ideas! Each project includes step-by-step instructions and profit
                estimates. Let's turn your waste into something amazing!"
              </p>
            </div>
          </div>
        </Card>

        {/* Ideas Grid */}
        <div className="grid lg:grid-cols-3 gap-6 mb-8">
          {ideas.map((idea, index) => (
            <Card
              key={index}
              className="brutalist-border-thick brutalist-shadow overflow-hidden hover:translate-x-1 hover:translate-y-1 transition-transform"
            >
              <div className="h-64 overflow-hidden brutalist-border">
                <img
                  src={idea.image}
                  alt={idea.title}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-6">
                <h3 className="text-2xl font-bold mb-3">{idea.title}</h3>
                <div className="space-y-2 mb-4">
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Material:</span>
                    <span className="font-bold">{idea.material}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Difficulty:</span>
                    <span className="font-bold">{idea.difficulty}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Time:</span>
                    <span className="font-bold flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      {idea.time}
                    </span>
                  </div>
                </div>

                {/* Profit Card */}
                <div className="brutalist-border bg-primary text-primary-foreground p-4 mb-4">
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-sm opacity-90">Raw Cost</span>
                    <span className="font-bold">{idea.rawCost}</span>
                  </div>
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-sm opacity-90">Craft Value</span>
                    <span className="font-bold">{idea.craftValue}</span>
                  </div>
                  <div className="border-t border-primary-foreground/20 my-2"></div>
                  <div className="flex justify-between items-center">
                    <span className="font-bold flex items-center gap-1">
                      <TrendingUp className="w-4 h-4" />
                      Profit
                    </span>
                    <span className="text-2xl font-bold">{idea.profit}</span>
                  </div>
                </div>

                {/* Steps */}
                <div className="mb-4">
                  <p className="font-bold mb-2 text-sm">Steps:</p>
                  <ol className="text-sm space-y-1">
                    {idea.steps.map((step, i) => (
                      <li key={i} className="text-muted-foreground">
                        {i + 1}. {step}
                      </li>
                    ))}
                  </ol>
                </div>

                <Button className="w-full brutalist-border gap-2">
                  View Full Guide
                  <ArrowRight className="w-4 h-4" />
                </Button>
              </div>
            </Card>
          ))}
        </div>

        {/* Generate More Section */}
        <Card className="p-8 brutalist-border-thick brutalist-shadow text-center mb-12">
          <h3 className="text-2xl font-bold mb-4">Want More Ideas?</h3>
          <p className="text-muted-foreground mb-6">
            Upload a photo of your garbage and our AI will generate personalized
            craft ideas just for you!
          </p>
          <Button size="lg" className="brutalist-border gap-2">
            <Sparkles className="w-5 h-5" />
            Generate Custom Ideas
          </Button>
        </Card>

        {/* Recycling Tutorials Section */}
        <section className="max-w-6xl mx-auto mt-12 p-6">
          <h2 className="text-3xl font-bold text-center text-green-700 mb-8">
            Recycling & DIY Tutorials
          </h2>
          <p className="text-center text-gray-600 mb-10">
            Learn how to turn waste into useful, creative, and sustainable
            products. Watch these tutorials and get inspired to recycle smartly!
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {videos.map((v, i) => (
              <div
                key={i}
                className="bg-white rounded-xl shadow hover:shadow-lg transition overflow-hidden"
              >
                <iframe
                  className="w-full h-56"
                  src={v.src}
                  title={v.title}
                  allowFullScreen
                ></iframe>
                <div className="p-4">
                  <h3 className="font-semibold text-lg mb-2">{v.title}</h3>
                  <p className="text-gray-600 text-sm">{v.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Footer */}
        <footer className="bg-gray-900 text-gray-400 py-6 text-center mt-12 rounded-t-xl">
          <p>&copy; 2025 EcoCycle | Designed for Smart City Sustainability</p>
        </footer>
      </div>
    </div>
  );
};

export default Creativity;
