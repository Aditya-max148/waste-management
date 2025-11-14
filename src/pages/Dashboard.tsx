import Navigation from "@/components/Navigation";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Camera, TrendingUp, Award, Leaf, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { Progress } from "@/components/ui/progress";

const Dashboard = () => {
  return (
    <div className="min-h-screen">
      <Navigation />
      
      <div className="container mx-auto px-4 py-8">
        {/* Welcome Section */}
        <div className="mb-8">
          <h2 className="text-4xl font-bold mb-2">Welcome Back! 👋</h2>
          <p className="text-xl text-muted-foreground">Let's see how valuable your waste is today!</p>
        </div>

        {/* Stats Grid */}
        <div className="grid md:grid-cols-3 gap-6 mb-8">
          <Card className="p-6 brutalist-border-thick brutalist-shadow bg-primary text-primary-foreground">
            <div className="flex items-center justify-between mb-4">
              <Award className="w-8 h-8" />
              <span className="text-3xl font-bold">425</span>
            </div>
            <p className="text-lg font-bold">Eco Points</p>
            <p className="text-sm opacity-90">+25 this week</p>
          </Card>

          <Card className="p-6 brutalist-border-thick brutalist-shadow">
            <div className="flex items-center justify-between mb-4">
              <TrendingUp className="w-8 h-8 text-accent" />
              <span className="text-3xl font-bold">₹1,240</span>
            </div>
            <p className="text-lg font-bold">Total Earnings</p>
            <p className="text-sm text-muted-foreground">+₹180 this month</p>
          </Card>

          <Card className="p-6 brutalist-border-thick brutalist-shadow">
            <div className="flex items-center justify-between mb-4">
              <Leaf className="w-8 h-8 text-eco-green" />
              <span className="text-3xl font-bold">12kg</span>
            </div>
            <p className="text-lg font-bold">Waste Recycled</p>
            <p className="text-sm text-muted-foreground">3kg this week</p>
          </Card>
        </div>

        {/* Quick Actions */}
        <div className="mb-8">
          <h3 className="text-2xl font-bold mb-4">Quick Actions</h3>
          <div className="grid md:grid-cols-2 gap-6">
            <Link to="/scanner">
              <Card className="p-8 brutalist-border-thick brutalist-shadow hover:translate-x-1 hover:translate-y-1 transition-transform cursor-pointer bg-accent text-accent-foreground">
                <Camera className="w-12 h-12 mb-4" />
                <h4 className="text-2xl font-bold mb-2">Scan Garbage</h4>
                <p className="mb-4">Take a photo to discover its worth</p>
                <ArrowRight className="w-6 h-6" />
              </Card>
            </Link>

            <Link to="/creativity">
              <Card className="p-8 brutalist-border-thick brutalist-shadow hover:translate-x-1 hover:translate-y-1 transition-transform cursor-pointer">
                <div className="w-12 h-12 bg-primary flex items-center justify-center brutalist-border mb-4">
                  <span className="text-2xl">✨</span>
                </div>
                <h4 className="text-2xl font-bold mb-2">Get AI Ideas</h4>
                <p className="mb-4 text-muted-foreground">See creative ways to upcycle</p>
                <ArrowRight className="w-6 h-6" />
              </Card>
            </Link>
          </div>
        </div>

        {/* Recent Activity */}
        <div className="mb-8">
          <h3 className="text-2xl font-bold mb-4">Recent Scans</h3>
          <div className="space-y-4">
            {[
              { type: "Plastic Bottles", weight: "2kg", value: "₹30", date: "2 hours ago", status: "processed" },
              { type: "Cardboard", weight: "5kg", value: "₹45", date: "Yesterday", status: "crafted" },
              { type: "Glass Jars", weight: "1kg", value: "₹20", date: "2 days ago", status: "sold" },
            ].map((scan, index) => (
              <Card key={index} className="p-4 brutalist-border flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-muted brutalist-border flex items-center justify-center">
                    <span className="text-2xl">📦</span>
                  </div>
                  <div>
                    <p className="font-bold">{scan.type}</p>
                    <p className="text-sm text-muted-foreground">{scan.weight} • {scan.date}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-bold text-lg">{scan.value}</p>
                  <span className={`text-xs px-2 py-1 brutalist-border ${
                    scan.status === 'sold' ? 'bg-primary text-primary-foreground' : 'bg-secondary'
                  }`}>
                    {scan.status}
                  </span>
                </div>
              </Card>
            ))}
          </div>
        </div>

        {/* Weekly Goal */}
        <Card className="p-6 brutalist-border-thick brutalist-shadow bg-secondary">
          <h3 className="text-xl font-bold mb-4">Weekly Recycling Goal</h3>
          <div className="mb-4">
            <div className="flex justify-between mb-2">
              <span className="text-sm font-bold">3kg / 10kg</span>
              <span className="text-sm text-muted-foreground">30% Complete</span>
            </div>
            <Progress value={30} className="h-4 brutalist-border" />
          </div>
          <p className="text-sm text-muted-foreground">
            You're doing great! 7kg more to reach your weekly goal and earn bonus points.
          </p>
        </Card>
      </div>
    </div>
  );
};

export default Dashboard;
