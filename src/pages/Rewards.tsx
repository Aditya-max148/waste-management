import Navigation from "@/components/Navigation";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Award, Gift, TrendingUp, Star } from "lucide-react";
import { Progress } from "@/components/ui/progress";

const Rewards = () => {
  const achievements = [
    { icon: "🎯", title: "First Scan", desc: "Complete your first garbage scan", points: 10, unlocked: true },
    { icon: "🎨", title: "Creative Mind", desc: "Create your first craft", points: 25, unlocked: true },
    { icon: "💰", title: "First Sale", desc: "Sell your first item", points: 50, unlocked: true },
    { icon: "🌟", title: "Eco Warrior", desc: "Recycle 50kg of waste", points: 100, unlocked: false },
    { icon: "👥", title: "Community Star", desc: "Help 10 other users", points: 75, unlocked: false },
    { icon: "🏆", title: "Master Crafter", desc: "Create 20 different crafts", points: 150, unlocked: false },
  ];

  const rewards = [
    { name: "Eco Tote Bag", points: 100, available: true },
    { name: "Plant Seeds Kit", points: 150, available: true },
    { name: "₹50 Marketplace Credit", points: 200, available: true },
    { name: "Premium Craft Tools", points: 300, available: false },
    { name: "₹100 Gift Voucher", points: 500, available: false },
  ];

  return (
    <div className="min-h-screen">
      <Navigation />
      
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-primary flex items-center justify-center brutalist-border">
              <Award className="w-6 h-6 text-primary-foreground" />
            </div>
            <div>
              <h2 className="text-4xl font-bold">Rewards & Achievements</h2>
              <p className="text-xl text-muted-foreground">Earn points and unlock rewards</p>
            </div>
          </div>
        </div>

        {/* Points Overview */}
        <div className="grid md:grid-cols-3 gap-6 mb-8">
          <Card className="p-6 brutalist-border-thick brutalist-shadow bg-accent text-accent-foreground col-span-2">
            <div className="flex items-center justify-between mb-4">
              <div>
                <p className="text-sm opacity-90 mb-1">Your Eco Points</p>
                <p className="text-5xl font-bold">425</p>
              </div>
              <div className="w-20 h-20 bg-accent-foreground/10 brutalist-border flex items-center justify-center">
                <Award className="w-10 h-10" />
              </div>
            </div>
            <div className="mb-2">
              <div className="flex justify-between text-sm mb-2">
                <span className="opacity-90">Next Level: 500 points</span>
                <span className="font-bold">85%</span>
              </div>
              <Progress value={85} className="h-3 brutalist-border bg-accent-foreground/10" />
            </div>
          </Card>

          <Card className="p-6 brutalist-border-thick brutalist-shadow">
            <Star className="w-8 h-8 text-eco-yellow mb-3" />
            <p className="text-sm text-muted-foreground mb-1">Current Level</p>
            <p className="text-3xl font-bold mb-2">Gold</p>
            <p className="text-xs text-muted-foreground">Next: Platinum</p>
          </Card>
        </div>

        {/* Achievements */}
        <div className="mb-8">
          <h3 className="text-2xl font-bold mb-4">🏆 Achievements</h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {achievements.map((achievement, index) => (
              <Card
                key={index}
                className={`p-6 brutalist-border-thick ${
                  achievement.unlocked
                    ? "brutalist-shadow bg-card"
                    : "opacity-50 bg-muted"
                }`}
              >
                <div className="flex items-start justify-between mb-3">
                  <div className="text-4xl">{achievement.icon}</div>
                  {achievement.unlocked ? (
                    <div className="bg-primary text-primary-foreground px-2 py-1 brutalist-border text-xs font-bold">
                      +{achievement.points}
                    </div>
                  ) : (
                    <div className="bg-muted-foreground/20 px-2 py-1 brutalist-border text-xs font-bold">
                      Locked
                    </div>
                  )}
                </div>
                <h4 className="font-bold mb-1">{achievement.title}</h4>
                <p className="text-sm text-muted-foreground">{achievement.desc}</p>
              </Card>
            ))}
          </div>
        </div>

        {/* Redeem Rewards */}
        <div>
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-2xl font-bold flex items-center gap-2">
              <Gift className="w-6 h-6" />
              Redeem Rewards
            </h3>
          </div>
          <div className="space-y-4">
            {rewards.map((reward, index) => (
              <Card
                key={index}
                className={`p-6 brutalist-border-thick brutalist-shadow flex items-center justify-between ${
                  !reward.available ? "opacity-50" : ""
                }`}
              >
                <div>
                  <h4 className="text-xl font-bold mb-1">{reward.name}</h4>
                  <p className="text-sm text-muted-foreground flex items-center gap-2">
                    <Award className="w-4 h-4" />
                    {reward.points} Eco Points
                  </p>
                </div>
                <Button
                  className="brutalist-border"
                  disabled={!reward.available}
                  variant={reward.available ? "default" : "outline"}
                >
                  {reward.available ? "Redeem" : "Not Enough Points"}
                </Button>
              </Card>
            ))}
          </div>
        </div>

        {/* Earn More Section */}
        <Card className="mt-8 p-8 brutalist-border-thick brutalist-shadow bg-primary text-primary-foreground text-center">
          <TrendingUp className="w-12 h-12 mx-auto mb-4" />
          <h3 className="text-2xl font-bold mb-4">Want to Earn More Points?</h3>
          <p className="mb-6 opacity-90">
            Scan garbage, create crafts, sell items, and help the community to earn Eco Points!
          </p>
          <div className="flex gap-4 justify-center">
            <Button variant="secondary" className="brutalist-border">
              Start Scanning
            </Button>
            <Button variant="outline" className="brutalist-border border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary">
              View Challenges
            </Button>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default Rewards;
