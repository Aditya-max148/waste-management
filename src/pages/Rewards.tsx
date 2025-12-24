import Navigation from "@/components/Navigation";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Award, Gift, TrendingUp, Star, Trophy, Zap } from "lucide-react";
import { Progress } from "@/components/ui/progress";
import { motion } from "framer-motion";

const Rewards = () => {
  const currentPoints = 425;
  const nextLevelPoints = 500;
  const progress = (currentPoints / nextLevelPoints) * 100;

  const achievements = [
    { icon: "🎯", title: "First Scan", desc: "Complete your first garbage scan", points: 10, unlocked: true },
    { icon: "🎨", title: "Creative Mind", desc: "Create your first craft idea", points: 25, unlocked: true },
    { icon: "💰", title: "First Sale", desc: "Sell your first upcycled item", points: 50, unlocked: true },
    { icon: "🌿", title: "Eco Warrior", desc: "Recycle 50kg of waste", points: 100, unlocked: false },
    { icon: "👥", title: "Community Star", desc: "Help 10 other users", points: 75, unlocked: false },
    { icon: "🏆", title: "Master Crafter", desc: "Create 20 different crafts", points: 150, unlocked: false },
  ];

  const rewards = [
    { name: "Eco Tote Bag", points: 100, available: true },
    { name: "Plant Seeds Kit", points: 150, available: true },
    { name: "₹50 Marketplace Credit", points: 200, available: true },
    { name: "Premium Craft Tools Set", points: 300, available: true },
    { name: "₹100 Amazon Gift Voucher", points: 500, available: false },
    { name: "Exclusive Trash2Treasure T-Shirt", points: 800, available: false },
  ];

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
            <Trophy className="w-7 h-7" />
            Rewards & Achievements
          </div>
          <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
            Get Rewarded for Saving the Planet
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Earn Eco Points by recycling, creating, and selling — then redeem them for amazing rewards!
          </p>
        </motion.div>

        {/* Points Overview */}
        <div className="grid md:grid-cols-3 gap-10 mb-16">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="md:col-span-2"
          >
            <Card className="p-10 bg-gradient-to-br from-green-600 to-emerald-600 text-white shadow-2xl rounded-3xl">
              <div className="flex items-center justify-between mb-8">
                <div>
                  <p className="text-lg opacity-90 mb-2">Your Total Eco Points</p>
                  <p className="text-6xl font-bold">{currentPoints}</p>
                  <p className="text-xl mt-2 opacity-90">Just {nextLevelPoints - currentPoints} away from Platinum!</p>
                </div>
                <div className="w-24 h-24 bg-white/20 rounded-3xl flex items-center justify-center">
                  <Award className="w-14 h-14" />
                </div>
              </div>

              <div className="space-y-3">
                <div className="flex justify-between text-lg">
                  <span>Progress to Platinum Level</span>
                  <span className="font-bold">{Math.round(progress)}%</span>
                </div>
                <Progress value={progress} className="h-8 bg-white/20">
                  <div className="h-full bg-white rounded-full shadow-lg" />
                </Progress>
              </div>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <Card className="p-10 text-center bg-gradient-to-br from-amber-400 to-orange-500 text-white shadow-2xl rounded-3xl h-full flex flex-col justify-center">
              <Star className="w-16 h-16 mx-auto mb-4" />
              <p className="text-2xl mb-2">Current Level</p>
              <p className="text-5xl font-bold">Gold</p>
              <p className="text-xl mt-4 opacity-90">Next: Platinum</p>
            </Card>
          </motion.div>
        </div>

        {/* Achievements */}
        <section className="mb-20">
          <h2 className="text-4xl font-bold text-center text-gray-900 mb-12 flex items-center justify-center gap-4">
            <Trophy className="w-10 h-10 text-yellow-500" />
            Your Achievements
          </h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {achievements.map((ach, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ y: -10 }}
              >
                <Card
                  className={`p-8 h-full text-center shadow-xl rounded-3xl border-2 transition-all ${
                    ach.unlocked
                      ? "bg-white border-green-200 shadow-green-100/50"
                      : "bg-gray-50 border-gray-200 opacity-70"
                  }`}
                >
                  <div className="text-6xl mb-6">{ach.icon}</div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-3">{ach.title}</h3>
                  <p className="text-gray-600 mb-6">{ach.desc}</p>

                  {ach.unlocked ? (
                    <div className="inline-flex items-center gap-2 bg-green-100 text-green-800 px-5 py-3 rounded-full text-lg font-bold">
                      <Zap className="w-5 h-5" />
                      +{ach.points} Points Earned
                    </div>
                  ) : (
                    <div className="inline-flex items-center gap-2 bg-gray-200 text-gray-600 px-5 py-3 rounded-full text-lg font-medium">
                      Locked
                    </div>
                  )}
                </Card>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Redeem Rewards */}
        <section className="mb-20">
          <h2 className="text-4xl font-bold text-center text-gray-900 mb-12 flex items-center justify-center gap-4">
            <Gift className="w-10 h-10 text-purple-600" />
            Redeem Your Points
          </h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {rewards.map((reward, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.05 }}
              >
                <Card
                  className={`p-8 h-full text-center shadow-xl rounded-3xl border-2 transition-all ${
                    reward.available && reward.points <= currentPoints
                      ? "bg-white border-green-300 shadow-green-100"
                      : "bg-gray-50 border-gray-200 opacity-60"
                  }`}
                >
                  <div className="w-20 h-20 bg-gradient-to-br from-purple-500 to-pink-500 rounded-3xl mx-auto mb-6 flex items-center justify-center text-4xl">
                    🎁
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-4">{reward.name}</h3>
                  <div className="flex items-center justify-center gap-2 text-xl font-semibold text-green-600 mb-8">
                    <Award className="w-6 h-6" />
                    {reward.points} Points
                  </div>

                  <Button
                    size="lg"
                    className="w-full py-6 text-lg font-bold"
                    disabled={reward.points > currentPoints}
                    variant={reward.points <= currentPoints ? "default" : "outline"}
                  >
                    {reward.points <= currentPoints ? "Redeem Now" : `Need ${reward.points - currentPoints} more points`}
                  </Button>
                </Card>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Earn More CTA */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <Card className="p-12 bg-gradient-to-r from-emerald-600 to-green-600 text-white shadow-2xl rounded-3xl">
            <TrendingUp className="w-16 h-16 mx-auto mb-6" />
            <h3 className="text-4xl font-bold mb-6">Keep Earning More Points!</h3>
            <p className="text-xl mb-10 max-w-2xl mx-auto text-white/90">
              Scan waste, generate craft ideas, sell on the marketplace, and help others — every action earns you points!
            </p>
            <div className="flex flex-col sm:flex-row gap-6 justify-center">
              <Button size="lg" variant="secondary" className="px-10 py-7 text-xl font-bold shadow-xl">
                Start Scanning Now
              </Button>
              <Button size="lg" variant="outline" className="px-10 py-7 text-xl font-bold border-white text-white hover:bg-white/20">
                View Daily Challenges
              </Button>
            </div>
          </Card>
        </motion.div>

        {/* Footer */}
        <div className="text-center mt-20 py-10 text-gray-600">
          <p className="text-lg">
            Every point you earn helps build a greener future. Thank you for being part of the change! 🌍
          </p>
        </div>
      </div>
    </div>
  );
};

export default Rewards;