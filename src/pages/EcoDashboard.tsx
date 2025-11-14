import Navigation from "@/components/Navigation";
import { Card } from "@/components/ui/card";
import { Leaf, TrendingDown, Award, Lightbulb } from "lucide-react";
import { Progress } from "@/components/ui/progress";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, ResponsiveContainer, PieChart, Pie, Cell } from "recharts";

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
    { name: "Plastic", value: 35, color: "hsl(var(--chart-1))" },
    { name: "Paper", value: 28, color: "hsl(var(--chart-2))" },
    { name: "Glass", value: 22, color: "hsl(var(--chart-3))" },
    { name: "Metal", value: 15, color: "hsl(var(--chart-4))" },
  ];

  const ecoTips = [
    "Wash and dry recyclables before disposal",
    "Compress cardboard boxes to save space",
    "Separate different types of plastics",
    "Remove labels from glass containers",
    "Start composting organic waste",
  ];

  return (
    <div className="min-h-screen">
      <Navigation />
      
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 bg-primary flex items-center justify-center brutalist-border">
              <Leaf className="w-6 h-6 text-primary-foreground" />
            </div>
            <div>
              <h2 className="text-4xl font-bold">Eco Dashboard</h2>
              <p className="text-xl text-muted-foreground">Track your environmental impact</p>
            </div>
          </div>
        </div>

        {/* Key Stats */}
        <div className="grid md:grid-cols-4 gap-6 mb-8">
          <Card className="p-6 brutalist-border-thick brutalist-shadow bg-primary text-primary-foreground">
            <Leaf className="w-8 h-8 mb-3" />
            <p className="text-sm opacity-90 mb-1">Total Recycled</p>
            <p className="text-3xl font-bold">48.5 kg</p>
          </Card>

          <Card className="p-6 brutalist-border-thick brutalist-shadow">
            <TrendingDown className="w-8 h-8 text-eco-green mb-3" />
            <p className="text-sm text-muted-foreground mb-1">CO₂ Saved</p>
            <p className="text-3xl font-bold">125 kg</p>
          </Card>

          <Card className="p-6 brutalist-border-thick brutalist-shadow">
            <Award className="w-8 h-8 text-accent mb-3" />
            <p className="text-sm text-muted-foreground mb-1">Eco Points</p>
            <p className="text-3xl font-bold">425</p>
          </Card>

          <Card className="p-6 brutalist-border-thick brutalist-shadow">
            <div className="text-3xl mb-3">🌳</div>
            <p className="text-sm text-muted-foreground mb-1">Trees Saved</p>
            <p className="text-3xl font-bold">12</p>
          </Card>
        </div>

        {/* Charts Row */}
        <div className="grid md:grid-cols-2 gap-6 mb-8">
          {/* Weekly Activity */}
          <Card className="p-6 brutalist-border-thick brutalist-shadow">
            <h3 className="text-2xl font-bold mb-6">Weekly Recycling Activity</h3>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={weeklyData}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis dataKey="day" stroke="hsl(var(--foreground))" />
                <YAxis stroke="hsl(var(--foreground))" />
                <Bar dataKey="kg" fill="hsl(var(--primary))" />
              </BarChart>
            </ResponsiveContainer>
            <p className="text-sm text-muted-foreground mt-4">
              Your weekly average: <span className="font-bold text-foreground">2.3 kg/day</span>
            </p>
          </Card>

          {/* Category Distribution */}
          <Card className="p-6 brutalist-border-thick brutalist-shadow">
            <h3 className="text-2xl font-bold mb-6">Material Categories</h3>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={categoryData}
                  cx="50%"
                  cy="50%"
                  outerRadius={100}
                  fill="#8884d8"
                  dataKey="value"
                  label={({ name, value }) => `${name} ${value}%`}
                >
                  {categoryData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} stroke="hsl(var(--border))" strokeWidth={3} />
                  ))}
                </Pie>
              </PieChart>
            </ResponsiveContainer>
          </Card>
        </div>

        {/* Carbon Footprint Progress */}
        <Card className="p-6 brutalist-border-thick brutalist-shadow mb-8 bg-accent text-accent-foreground">
          <div className="flex items-start gap-4 mb-6">
            <div className="w-12 h-12 bg-accent-foreground/10 brutalist-border flex items-center justify-center flex-shrink-0">
              <TrendingDown className="w-6 h-6" />
            </div>
            <div className="flex-1">
              <h3 className="text-2xl font-bold mb-2">Monthly Carbon Reduction Goal</h3>
              <p className="opacity-90 mb-4">
                You're on track to reduce 200kg of CO₂ emissions this month!
              </p>
              <div className="mb-2">
                <div className="flex justify-between mb-2">
                  <span className="font-bold">125kg / 200kg</span>
                  <span className="opacity-90">62.5% Complete</span>
                </div>
                <Progress value={62.5} className="h-4 brutalist-border bg-accent-foreground/10" />
              </div>
            </div>
          </div>
        </Card>

        {/* AI Eco Tips */}
        <Card className="p-6 brutalist-border-thick brutalist-shadow">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 bg-primary flex items-center justify-center brutalist-border">
              <Lightbulb className="w-5 h-5 text-primary-foreground" />
            </div>
            <h3 className="text-2xl font-bold">AI Eco Tips for You</h3>
          </div>
          <div className="space-y-3">
            {ecoTips.map((tip, index) => (
              <div key={index} className="flex items-start gap-3 p-4 brutalist-border bg-secondary">
                <span className="text-primary font-bold flex-shrink-0">{index + 1}.</span>
                <p className="text-foreground">{tip}</p>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
};

export default EcoDashboard;
