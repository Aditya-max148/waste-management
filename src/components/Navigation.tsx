import { NavLink } from "react-router-dom";
import {
  Home,
  Camera,
  Lightbulb,
  ShoppingBag,
  Leaf as LeafIcon,
  MessageCircle,
  Award,
  Menu,
  X,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { motion, AnimatePresence } from "framer-motion";
import { SignedIn, UserButton } from "@clerk/clerk-react";
import { useState } from "react";
import GoogleTranslate from "@/components/GoogleTranslate";

const Navigation: React.FC = () => {
  const [open, setOpen] = useState(false);

  const navItems = [
    { to: "/dashboard", icon: Home, label: "Home" },
    { to: "/scanner", icon: Camera, label: "Scan" },
    { to: "/creativity", icon: Lightbulb, label: "Ideas" },
    { to: "/marketplace", icon: ShoppingBag, label: "Market" },
    { to: "/eco", icon: LeafIcon, label: "Eco" },
    { to: "/chat", icon: MessageCircle, label: "Chat" },
    { to: "/rewards", icon: Award, label: "Rewards" },
  ];

  return (
    <nav className="bg-white/80 backdrop-blur-lg border-b border-green-100 sticky top-0 z-50">
      <div className="container mx-auto px-4">
        {/* Top Bar */}
        <div className="flex items-center justify-between py-4">
          {/* Logo */}
          <NavLink to="/" className="flex items-center gap-3">
            <div className="w-11 h-11 bg-gradient-to-br from-green-600 to-emerald-600 rounded-2xl flex items-center justify-center">
              <LeafIcon className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-gray-900">
                Trash2Treasure
              </h1>
              <p className="text-xs text-green-700">
                Your Waste Has Worth
              </p>
            </div>
          </NavLink>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-3">
            {navItems.map((item) => (
              <NavLink key={item.to} to={item.to}>
                {({ isActive }) => (
                  <Button
                    variant={isActive ? "default" : "ghost"}
                    size="sm"
                    className={
                      isActive
                        ? "bg-green-600 text-white"
                        : "text-gray-700 hover:bg-green-50"
                    }
                  >
                    <item.icon className="w-4 h-4 mr-2" />
                    {item.label}
                  </Button>

                )}

              </NavLink>

            ))}

            <div className="ml-3 flex items-center">
              <GoogleTranslate />
            </div>




            {/* Profile */}
            <SignedIn>
              <UserButton afterSignOutUrl="/" />
            </SignedIn>
          </div>

          {/* Mobile Right */}
          <div className="md:hidden flex items-center gap-2">
            <SignedIn>
              <UserButton afterSignOutUrl="/" />
            </SignedIn>

            <Button
              variant="ghost"
              size="icon"
              onClick={() => setOpen(!open)}
            >
              {open ? <X /> : <Menu />}
            </Button>
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {open && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="md:hidden border-t border-green-100 pb-4"
            >
              <div className="flex flex-col gap-2 mt-4">
                {navItems.map((item) => (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    onClick={() => setOpen(false)}
                  >
                    <Button variant="ghost" className="w-full justify-start">
                      <item.icon className="w-4 h-4 mr-3" />
                      {item.label}
                    </Button>
                  </NavLink>
                ))}

                {/* Mobile Translate */}
                <div className="mt-4 px-2">
                  <GoogleTranslate />
                </div>

              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </nav>
  );
};

export default Navigation;
