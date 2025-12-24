// src/components/Header.tsx
import { Link, useLocation, useNavigate } from "react-router-dom";
import { 
  Home, Truck, Gift, User, History, LogOut 
} from "lucide-react";
import { Button } from "@/components/ui/button";
// import { useAuth } from "@/context/AuthContext"; // Uncomment when you add auth

const Header = () => {
  const location = useLocation();
  const navigate = useNavigate();
  // const { logOut } = useAuth(); // Uncomment when auth is ready

  const isActive = (path: string) => location.pathname === path;

  const handleLogout = async () => {
    // await logOut(); // Uncomment when Firebase auth is added
    navigate("/"); // Redirect to home or login page
  };

  const navItems = [
    { path: "/home", icon: Home, label: "होम" },
    { path: "/pickup", icon: Truck, label: "पिकअप" },
    { path: "/reward", icon: Gift, label: "रिवॉर्ड्स" },
    { path: "/history", icon: History, label: "हिस्ट्री" },
    { path: "/profile", icon: User, label: "प्रोफाइल" },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 bg-white shadow-xl z-50 border-b-4 border-green-600">
      <div className="container mx-auto px-6">
        <div className="flex items-center justify-between py-4">
          {/* Logo & App Name */}
          <Link to="/" className="flex items-center gap-4">
            <div className="w-14 h-14 bg-gradient-to-br from-green-600 to-emerald-600 rounded-2xl flex items-center justify-center text-white text-3xl font-bold shadow-2xl">
              K
            </div>
            <div>
              <h1 className="text-3xl font-bold text-green-800">KachraMitra</h1>
              <p className="text-sm text-green-600 font-medium">♻️ पर्यावरणासाठी एक पाऊल</p>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1">
            {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={`flex items-center gap-3 px-6 py-4 rounded-xl font-semibold text-lg transition-all ${
                  isActive(item.path)
                    ? "bg-green-100 text-green-700 shadow-md"
                    : "text-gray-700 hover:bg-green-50"
                }`}
              >
                <item.icon className="w-6 h-6" />
                {item.label}
              </Link>
            ))}

            {/* Logout Button */}
            <Button
              onClick={handleLogout}
              variant="ghost"
              className="flex items-center gap-3 ml-4 text-red-600 hover:bg-red-50 font-semibold text-lg px-6 py-4 rounded-xl"
            >
              <LogOut className="w-6 h-6" />
              लॉगआउट
            </Button>
          </nav>

          {/* Mobile Profile */}
          <Link to="/profile" className="lg:hidden">
            <Button size="icon" className="rounded-full bg-green-100 shadow-lg">
              <User className="w-7 h-7 text-green-700" />
            </Button>
          </Link>
        </div>

        {/* Mobile Bottom Navigation */}
        <div className="lg:hidden fixed bottom-0 left-0 right-0 bg-white border-t-4 border-green-600 shadow-2xl">
          <div className="grid grid-cols-5 py-3">
            {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className="flex flex-col items-center gap-1"
              >
                <item.icon className={`w-7 h-7 ${isActive(item.path) ? "text-green-600" : "text-gray-500"}`} />
                <span className={`text-xs font-semibold ${isActive(item.path) ? "text-green-600" : "text-gray-600"}`}>
                  {item.label}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;