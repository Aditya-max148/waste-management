import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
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
import ProtectedRoute from "./components/ProtectedRoute";
import "./i18n";
import { I18nextProvider } from "react-i18next";
import i18n from "./i18n";
import Home from "./pickup/Home";
import RequestPickup from "./pickup/RequestPickup";
import RewardsPage from "./pickup/RewardsPage";
import PartnerDashboard from "./pickup/PartnerDashboard";
import Profile from "./pickup/Profile";
import PickupHistory from "./pickup/PickupHistory";
import SuccessStories from "./pages/SuccessStories";


const queryClient = new QueryClient();

const App = () => (
  <I18nextProvider i18n={i18n}>
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Index />} />
            <Route path="/auth" element={<Auth />} />
            <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
            <Route path="/scanner" element={<ProtectedRoute><Scanner /></ProtectedRoute>} />
            <Route path="/creativity" element={<ProtectedRoute><Creativity /></ProtectedRoute>} />
            <Route path="/marketplace" element={<ProtectedRoute><Marketplace /></ProtectedRoute>} />
            <Route path="/eco" element={<ProtectedRoute><EcoDashboard /></ProtectedRoute>} />
            <Route path="/chat" element={<ProtectedRoute><Chat /></ProtectedRoute>} />
            <Route path="/rewards" element={<ProtectedRoute><Rewards /></ProtectedRoute>} />
            <Route path="/stories" element={<SuccessStories />} />
            {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}

            {/*pickup */}
            <Route path="/home" element={<Home />} />
            <Route path="/pickup" element={<RequestPickup />} />
            <Route path="/reward" element={<RewardsPage />} />
            <Route path="/profile" element={<Profile />} />
            <Route path="/partner" element={<PartnerDashboard />} />
            <Route path="/history" element={<PickupHistory />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </TooltipProvider>
    </QueryClientProvider>
  </I18nextProvider>
);

export default App;
