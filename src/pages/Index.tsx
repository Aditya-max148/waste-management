import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ArrowRight, Sparkles, TrendingUp, Users, Leaf } from "lucide-react";
import { Link } from "react-router-dom";
import heroImage from "@/assets/hero-image.jpg";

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

  return (
    <div className="min-h-screen">
      {/* Header */}
      <header className="brutalist-border-thick bg-card p-4">
        <div className="container mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-primary flex items-center justify-center brutalist-border">
              <Leaf className="w-6 h-6 text-primary-foreground" />
            </div>
            <div>
              <h1 className="text-2xl font-bold tracking-tight">Trash2Treasure</h1>
              <p className="text-xs text-muted-foreground">Your Waste Has Worth</p>
            </div>
          </div>
          <Link to="/auth">
            <Button className="brutalist-border">Get Started</Button>
          </Link>
        </div>
      </header>

      {/* Hero Section */}
      <section className="container mx-auto px-4 py-12 md:py-20">
        <div className="grid md:grid-cols-2 gap-8 items-center">
          <div>
            <div className="inline-block brutalist-border bg-accent/10 px-4 py-2 mb-6">
              <p className="text-sm font-bold text-accent">AI HELPING HOMES RECYCLE, CREATE & EARN</p>
            </div>
            <h2 className="text-5xl md:text-6xl font-bold mb-6 leading-tight">
              Turn Your Trash Into <span className="text-primary">Treasure</span>
            </h2>
            <p className="text-xl mb-8 text-muted-foreground">
              Discover the hidden value in your household garbage. Our AI shows you how to transform waste into profit.
            </p>
            <div className="flex gap-4">
              <Link to="/auth">
                <Button size="lg" className="brutalist-border-thick brutalist-shadow gap-2">
                  Start Scanning
                  <ArrowRight className="w-5 h-5" />
                </Button>
              </Link>
              <Button size="lg" variant="outline" className="brutalist-border-thick">
                Learn More
              </Button>
            </div>
          </div>
          <div className="relative">
            <div className="brutalist-border-thick brutalist-shadow-lg overflow-hidden">
              <img 
                src={heroImage} 
                alt="Community recycling together" 
                className="w-full h-auto object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="bg-secondary py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h3 className="text-4xl font-bold mb-4">How It Works</h3>
            <p className="text-xl text-muted-foreground">Simple steps to start earning from your waste</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => (
              <Card key={index} className="p-6 brutalist-border-thick brutalist-shadow bg-card hover:translate-x-1 hover:translate-y-1 transition-transform">
                <div className="w-12 h-12 bg-primary flex items-center justify-center brutalist-border mb-4">
                  <feature.icon className="w-6 h-6 text-primary-foreground" />
                </div>
                <h4 className="text-xl font-bold mb-3">{feature.title}</h4>
                <p className="text-muted-foreground">{feature.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="container mx-auto px-4 py-16">
        <div className="bg-primary brutalist-border-thick brutalist-shadow-lg p-12 text-center">
          <h3 className="text-4xl font-bold text-primary-foreground mb-4">
            Ready to Start Your Eco Journey?
          </h3>
          <p className="text-xl text-primary-foreground/90 mb-8">
            Join thousands of users turning waste into wealth
          </p>
          <Link to="/auth">
            <Button size="lg" variant="secondary" className="brutalist-border-thick gap-2">
              Get Started Now
              <ArrowRight className="w-5 h-5" />
            </Button>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="brutalist-border-thick bg-card py-8">
        <div className="container mx-auto px-4 text-center">
          <p className="text-sm text-muted-foreground">
            © 2025 EcoWorth AI. Turning trash into treasure, one scan at a time.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Index;
