import { NavLink } from "react-router-dom";
import { Home, Camera, Lightbulb, ShoppingBag, LeafIcon, MessageCircle, Award, LogOut } from "lucide-react";
import { Button } from "@/components/ui/button";
import { supabase } from "@/integrations/supabase/client";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { useEffect, useState } from "react";

const Navigation = () => {
  const navigate = useNavigate();
  const [username, setUsername] = useState<string>("");

  useEffect(() => {
    const fetchProfile = async () => {
      const { data: { user } } = await supabase.auth.getUser();
      if (user) {
        const { data: profile } = await supabase
          .from('profiles')
          .select('username')
          .eq('id', user.id)
          .single();
        
        if (profile) {
          setUsername(profile.username || user.email?.split('@')[0] || 'User');
        }
      }
    };
    
    fetchProfile();
  }, []);

  const handleLogout = async () => {
    await supabase.auth.signOut();
    toast.success("Logged out successfully");
    navigate("/");
  };

  const navItems = [
    { to: "/dashboard", icon: Home, label: "Home" },
    { to: "/scanner", icon: Camera, label: "Scan" },
    { to: "/creativity", icon: Lightbulb, label: "Ideas" },
    { to: "/marketplace", icon: ShoppingBag, label: "Market" },
    { to: "/eco", icon: LeafIcon, label: "Eco" },
    { to: "/chat", icon: MessageCircle, label: "AI Chat" },
    { to: "/rewards", icon: Award, label: "Rewards" },
  ];

  return (
    <nav className="brutalist-border-thick bg-card p-4 sticky top-0 z-50">
      <div className="container mx-auto">
        <div className="flex items-center justify-between">
          <NavLink to="/" className="flex items-center gap-2">
            <div className="w-10 h-10 bg-primary flex items-center justify-center brutalist-border">
              <LeafIcon className="w-6 h-6 text-primary-foreground" />
            </div>
            <div>
              <h1 className="text-2xl font-bold tracking-tight">Trash2Treasure</h1>
              <p className="text-xs text-muted-foreground">Your Waste Has Worth</p>
            </div>
          </NavLink>

          <div className="hidden md:flex gap-2 items-center">
            {navItems.map((item) => (
              <NavLink key={item.to} to={item.to}>
                {({ isActive }) => (
                  <Button
                    variant={isActive ? "default" : "outline"}
                    size="sm"
                    className="brutalist-border gap-2"
                  >
                    <item.icon className="w-4 h-4" />
                    {item.label}
                  </Button>
                )}
              </NavLink>
            ))}
            <div className="ml-4 flex items-center gap-2">
              <span className="text-sm font-bold">{username}</span>
              <Button 
                variant="outline" 
                size="sm" 
                onClick={handleLogout}
                className="brutalist-border gap-2"
              >
                <LogOut className="w-4 h-4" />
                Logout
              </Button>
            </div>
          </div>

          <div className="md:hidden">
            <Button size="sm" variant="outline" className="brutalist-border" onClick={handleLogout}>
              Logout
            </Button>
          </div>
        </div>

        {/* Mobile navigation */}
        <div className="md:hidden mt-4 flex gap-2 overflow-x-auto pb-2">
          {navItems.map((item) => (
            <NavLink key={item.to} to={item.to}>
              {({ isActive }) => (
                <Button
                  variant={isActive ? "default" : "outline"}
                  size="sm"
                  className="brutalist-border gap-1 flex-shrink-0"
                >
                  <item.icon className="w-4 h-4" />
                  {item.label}
                </Button>
              )}
            </NavLink>
          ))}
        </div>
      </div>
    </nav>
  );
};

export default Navigation;
