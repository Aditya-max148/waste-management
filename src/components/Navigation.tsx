import { NavLink } from "react-router-dom";
import { Home, Camera, Lightbulb, ShoppingBag, Leaf as LeafIcon, MessageCircle, Award, LogOut, Globe } from "lucide-react";
import { Button } from "@/components/ui/button";
import { supabase } from "@/integrations/supabase/client";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { motion } from "framer-motion";

const Navigation = () => {
  const navigate = useNavigate();
  const [username, setUsername] = useState<string>("User");
  const { t, i18n } = useTranslation();

  useEffect(() => {
    const fetchProfile = async () => {
      const { data: { user } } = await supabase.auth.getUser();
      if (user) {
        const { data: profile } = await supabase
          .from("profiles")
          .select("username")
          .eq("id", user.id)
          .single();

        if (profile?.username) {
          setUsername(profile.username);
        } else if (user.email) {
          setUsername(user.email.split("@")[0]);
        }
      }
    };

    fetchProfile();
  }, []);

  const handleLogout = async () => {
    await supabase.auth.signOut();
    toast.success(t("logoutSuccess") || "Logged out successfully");
    navigate("/");
  };

  const changeLanguage = (lang: string) => {
    i18n.changeLanguage(lang);
    toast.success(`Language changed to ${lang.toUpperCase()}`);
  };

  const navItems = [
    { to: "/dashboard", icon: Home, label: t("home") || "Home" },
    { to: "/scanner", icon: Camera, label: t("scan") || "Scan" },
    { to: "/creativity", icon: Lightbulb, label: t("ideas") || "Ideas" },
    { to: "/marketplace", icon: ShoppingBag, label: t("market") || "Market" },
    { to: "/eco", icon: LeafIcon, label: t("eco") || "Eco" },
    { to: "/chat", icon: MessageCircle, label: t("chat") || "Chat" },
    { to: "/rewards", icon: Award, label: t("rewards") || "Rewards" },
  ];

  return (
    <nav className="bg-white/80 backdrop-blur-lg border-b border-green-100 sticky top-0 z-50 shadow-sm">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between py-4">
          {/* Logo */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <NavLink to="/" className="flex items-center gap-3 group">
              <div className="w-12 h-12 bg-gradient-to-br from-green-600 to-emerald-600 rounded-2xl flex items-center justify-center shadow-lg group-hover:shadow-xl transition-shadow">
                <LeafIcon className="w-7 h-7 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-gray-900">Trash2Treasure</h1>
                <p className="text-xs text-green-700 font-medium">{t("slogan") || "Your Waste Has Worth"}</p>
              </div>
            </NavLink>
          </motion.div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-3">
            {navItems.map((item) => (
              <NavLink key={item.to} to={item.to}>
                {({ isActive }) => (
                  <Button
                    variant={isActive ? "default" : "ghost"}
                    size="sm"
                    className={`gap-2 font-medium transition-all ${
                      isActive
                        ? "bg-green-600 hover:bg-green-700 text-white shadow-md"
                        : "text-gray-700 hover:text-green-700 hover:bg-green-50"
                    }`}
                  >
                    <item.icon className="w-4 h-4" />
                    {item.label}
                  </Button>
                )}
              </NavLink>
            ))}

            {/* Language Selector */}
            <div className="flex items-center gap-2 ml-4 pl-4 border-l border-green-200">
              <Globe className="w-4 h-4 text-gray-600" />
              <select
                value={i18n.language}
                onChange={(e) => changeLanguage(e.target.value)}
                className="text-sm bg-transparent border border-green-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-500 cursor-pointer"
              >
                <option value="en">English</option>
                <option value="hi">हिंदी</option>
                <option value="mr">मराठी</option>
              </select>
            </div>

            {/* User Section */}
            <div className="ml-6 pl-6 border-l border-green-200 flex items-center gap-4">
              <div className="text-right">
                <p className="font-bold text-gray-900">{username}</p>
              </div>
              <Button
                variant="outline"
                size="sm"
                onClick={handleLogout}
                className="border-green-300 text-green-700 hover:bg-green-50 gap-2"
              >
                <LogOut className="w-4 h-4" />
                {t("logout") || "Logout"}
              </Button>
            </div>
          </div>

          {/* Mobile Actions */}
          <div className="md:hidden flex items-center gap-3">
            <select
              value={i18n.language}
              onChange={(e) => changeLanguage(e.target.value)}
              className="text-sm bg-green-50 border border-green-300 rounded-lg px-3 py-2"
            >
              <option value="en">EN</option>
              <option value="hi">HI</option>
              <option value="mr">MR</option>
            </select>

            <Button
              variant="outline"
              size="sm"
              onClick={handleLogout}
              className="border-green-300 text-green-700"
            >
              <LogOut className="w-5 h-5" />
            </Button>
          </div>
        </div>

        {/* Mobile Bottom Navigation */}
        <div className="md:hidden py-3 border-t border-green-100 -mx-4 px-4 overflow-x-auto">
          <div className="flex gap-2 min-w-max">
            {navItems.map((item) => (
              <NavLink key={item.to} to={item.to} className="flex-shrink-0">
                {({ isActive }) => (
                  <Button
                    variant={isActive ? "default" : "outline"}
                    size="sm"
                    className={`gap-1.5 whitespace-nowrap ${
                      isActive
                        ? "bg-green-600 hover:bg-green-700 text-white"
                        : "border-green-200 text-gray-700 hover:bg-green-50"
                    }`}
                  >
                    <item.icon className="w-4 h-4" />
                    <span className="text-xs">{item.label}</span>
                  </Button>
                )}
              </NavLink>
            ))}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navigation;