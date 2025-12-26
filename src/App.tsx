import "./App.css";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { SignedIn, SignedOut, SignInButton, UserButton } from "@clerk/clerk-react";
import { I18nextProvider } from "react-i18next";
import i18n from "./i18n";

// Pages
import Index from "./pages/Index";
import Auth from "./pages/Auth";
import Dashboard from "./pages/Dashboard";
import Scanner from "./pages/Scanner";
import Creativity from "./pages/Creativity";
import Marketplace from "./pages/Marketplace";
import EcoDashboard from "./pages/EcoDashboard";
import Chat from "./pages/Chat";
import Rewards from "./pages/Rewards";
import NotFound from "./pages/NotFound";
import SuccessStories from "./pages/SuccessStories";

// Pickup pages
import Home from "./pickup/Home";
import RequestPickup from "./pickup/RequestPickup";
import RewardsPage from "./pickup/RewardsPage";
import PartnerDashboard from "./pickup/PartnerDashboard";
import Profile from "./pickup/Profile";
import PickupHistory from "./pickup/PickupHistory";

// Components
import ProtectedRoute from "./components/ProtectedRoute";

const queryClient = new QueryClient();

const App: React.FC = () => {
  return (
    <I18nextProvider i18n={i18n}>
      <QueryClientProvider client={queryClient}>
        <TooltipProvider>
          <Toaster />
          <Sonner />
          
          <BrowserRouter>
            {/* 🔐 AUTH HEADER 
            <header className="flex justify-end items-center p-4 border-b">
              <SignedOut>
                <SignInButton mode="modal" />
              </SignedOut>
              <SignedIn>
                <UserButton afterSignOutUrl="/" />
              </SignedIn>
            </header>*/}

            <Routes>
              <Route path="/" element={<Index />} />
              <Route path="/auth" element={<Auth />} />
              <Route path="/stories" element={<SuccessStories />} />

              <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
              <Route path="/scanner" element={<ProtectedRoute><Scanner /></ProtectedRoute>} />
              <Route path="/creativity" element={<ProtectedRoute><Creativity /></ProtectedRoute>} />
              <Route path="/marketplace" element={<ProtectedRoute><Marketplace /></ProtectedRoute>} />
              <Route path="/eco" element={<ProtectedRoute><EcoDashboard /></ProtectedRoute>} />
              <Route path="/chat" element={<ProtectedRoute><Chat /></ProtectedRoute>} />
              <Route path="/rewards" element={<ProtectedRoute><Rewards /></ProtectedRoute>} />

              <Route path="/home" element={<ProtectedRoute><Home /></ProtectedRoute>} />
              <Route path="/pickup" element={<ProtectedRoute><RequestPickup /></ProtectedRoute>} />
              <Route path="/reward" element={<ProtectedRoute><RewardsPage /></ProtectedRoute>} />
              <Route path="/profile" element={<ProtectedRoute><Profile /></ProtectedRoute>} />
              <Route path="/partner" element={<ProtectedRoute><PartnerDashboard /></ProtectedRoute>} />
              <Route path="/history" element={<ProtectedRoute><PickupHistory /></ProtectedRoute>} />

              <Route path="*" element={<NotFound />} />
            </Routes>
          </BrowserRouter>
        </TooltipProvider>
      </QueryClientProvider>
    </I18nextProvider>
  );
};

export default App;
