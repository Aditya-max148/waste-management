// src/pages/KabadiwalaDashboard.tsx
import { useState, useEffect } from "react";
import { MapPin, Calendar, IndianRupee, Truck, Phone, CheckCircle, XCircle, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";

interface PickupRequest {
  id: string;
  wasteItems: Array<{
    type: string;
    customType?: string;
    weight: number;
    rate: number;
    photo?: string;
  }>;
  date: string;
  timeSlot: string;
  totalEarnings: number;
  status: "pending" | "confirmed" | "completed" | "cancelled";
  confirmedAt?: string;
  timestamp: string;
}

const KabadiwalaDashboard = () => {
  const [requests, setRequests] = useState<PickupRequest[]>([]);
  const [currentRequest, setCurrentRequest] = useState<PickupRequest | null>(null);
  const [stats, setStats] = useState({
    todayPickups: 0,
    todayEarnings: 0,
    pendingRequests: 0,
    totalEarningsMonth: 0
  });

  // Load data from localStorage
  useEffect(() => {
    // Current active request
    const current = localStorage.getItem("currentPickupRequest");
    if (current) {
      setCurrentRequest(JSON.parse(current));
    }

    // All history
    const history = JSON.parse(localStorage.getItem("pickupHistory") || "[]");
    const sorted = history.sort((a: any, b: any) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());
    setRequests(sorted);

    // Calculate stats
    const today = new Date().toISOString().split("T")[0];
    const todayPickups = sorted.filter((r: PickupRequest) => r.date === today && r.status === "confirmed");
    const pending = sorted.filter((r: PickupRequest) => r.status === "pending").length;

    setStats({
      todayPickups: todayPickups.length,
      todayEarnings: todayPickups.reduce((sum: number, r: PickupRequest) => sum + r.totalEarnings, 0),
      pendingRequests: pending + (current ? 1 : 0),
      totalEarningsMonth: sorted
        .filter((r: PickupRequest) => {
          const reqDate = new Date(r.timestamp);
          const now = new Date();
          return reqDate.getMonth() === now.getMonth() && reqDate.getFullYear() === now.getFullYear();
        })
        .reduce((sum: number, r: PickupRequest) => sum + r.totalEarnings, 0)
    });
  }, []);

  const acceptRequest = () => {
    if (!currentRequest) return;

    const updated = { ...currentRequest, status: "confirmed" as const, confirmedAt: new Date().toISOString() };
    const history = JSON.parse(localStorage.getItem("pickupHistory") || "[]");
    history.unshift(updated);
    localStorage.setItem("pickupHistory", JSON.stringify(history));
    localStorage.removeItem("currentPickupRequest");
    setCurrentRequest(null);
    alert("पिकअप स्वीकारले! ग्राहकाला सूचना पाठवली.");
    window.location.reload(); // Refresh to update stats
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "confirmed": return "text-green-600 bg-green-100";
      case "completed": return "text-blue-600 bg-blue-100";
      case "cancelled": return "text-red-600 bg-red-100";
      default: return "text-yellow-600 bg-yellow-100";
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "confirmed": return <CheckCircle className="w-5 h-5" />;
      case "completed": return <CheckCircle className="w-5 h-5" />;
      case "cancelled": return <XCircle className="w-5 h-5" />;
      default: return <Clock className="w-5 h-5" />;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-orange-50 to-amber-100">
      <div className="container mx-auto px-6 py-12 max-w-7xl">
        <h1 className="text-5xl font-bold text-center text-orange-800 mb-12">
          रद्दीवाला डॅशबोर्ड 🚛
        </h1>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-12">
          <div className="bg-white rounded-3xl p-8 shadow-2xl text-center border border-orange-200">
            <Truck className="w-16 h-16 text-orange-600 mx-auto mb-4" />
            <p className="text-5xl font-bold text-orange-700">{stats.todayPickups}</p>
            <p className="text-xl text-gray-700 mt-2">आजचे पिकअप</p>
          </div>

          <div className="bg-white rounded-3xl p-8 shadow-2xl text-center border border-green-200">
            <IndianRupee className="w-16 h-16 text-green-600 mx-auto mb-4" />
            <p className="text-5xl font-bold text-green-700">₹{stats.todayEarnings}</p>
            <p className="text-xl text-gray-700 mt-2">आजची कमाई</p>
          </div>

          <div className="bg-white rounded-3xl p-8 shadow-2xl text-center border border-yellow-200">
            <Clock className="w-16 h-16 text-yellow-600 mx-auto mb-4" />
            <p className="text-5xl font-bold text-yellow-700">{stats.pendingRequests}</p>
            <p className="text-xl text-gray-700 mt-2">प्रलंबित रिक्वेस्ट</p>
          </div>

          <div className="bg-white rounded-3xl p-8 shadow-2xl text-center border border-purple-200">
            <IndianRupee className="w-16 h-16 text-purple-600 mx-auto mb-4" />
            <p className="text-5xl font-bold text-purple-700">₹{stats.totalEarningsMonth}</p>
            <p className="text-xl text-gray-700 mt-2">महिन्याची कमाई</p>
          </div>
        </div>

        {/* Current Active Request */}
        {currentRequest && (
          <div className="bg-gradient-to-r from-red-500 to-pink-500 rounded-3xl p-10 text-white shadow-2xl mb-12">
            <h2 className="text-4xl font-bold mb-6 text-center">🚨 नवीन पिकअप रिक्वेस्ट!</h2>
            <div className="grid md:grid-cols-2 gap-8 mb-8">
              <div>
                <p className="text-2xl mb-4">📍 ठिकाण: पुणे, महाराष्ट्र</p>
                <p className="text-2xl mb-4">📅 तारीख: {currentRequest.date}</p>
                <p className="text-2xl mb-4">🕒 वेळ: {currentRequest.timeSlot}</p>
              </div>
              <div className="text-right">
                <p className="text-6xl font-bold mb-4">₹{currentRequest.totalEarnings}</p>
                <p className="text-2xl">अंदाजे कमाई</p>
              </div>
            </div>
            <div className="flex justify-center gap-8">
              <Button
                onClick={acceptRequest}
                className="bg-green-600 hover:bg-green-700 text-white text-2xl px-12 py-6 rounded-full shadow-xl gap-4"
              >
                <CheckCircle className="w-10 h-10" />
                स्वीकारा
              </Button>
              <Button
                variant="outline"
                className="border-white text-white hover:bg-white/20 text-2xl px-12 py-6 rounded-full"
              >
                <XCircle className="w-10 h-10" />
                नाकारा
              </Button>
            </div>
          </div>
        )}

        {/* Recent Requests */}
        <h2 className="text-4xl font-bold text-orange-800 mb-8">अलीकडील रिक्वेस्ट</h2>
        {requests.length === 0 ? (
          <div className="text-center py-20">
            <Truck className="w-32 h-32 text-gray-300 mx-auto mb-6" />
            <p className="text-3xl text-gray-600">अजून कोणतीही रिक्वेस्ट नाही</p>
          </div>
        ) : (
          <div className="space-y-8">
            {requests.map((req, index) => (
              <div
                key={index}
                className="bg-white rounded-3xl shadow-2xl p-8 border border-orange-100"
              >
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
                  <div className="flex-1">
                    <div className="flex items-center gap-4 mb-4">
                      <MapPin className="w-8 h-8 text-orange-600" />
                      <p className="text-2xl font-bold">पुणे, महाराष्ट्र</p>
                      <span className={`ml-4 px-4 py-2 rounded-full text-lg font-semibold ${getStatusColor(req.status)} flex items-center gap-2`}>
                        {getStatusIcon(req.status)}
                        {req.status === "pending" ? "प्रलंबित" :
                         req.status === "confirmed" ? "स्वीकारले" :
                         req.status === "completed" ? "पूर्ण" : "रद्द"}
                      </span>
                    </div>

                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
                      <div className="flex items-center gap-3">
                        <Calendar className="w-6 h-6 text-gray-600" />
                        <span className="text-lg">{req.date}</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <Clock className="w-6 h-6 text-gray-600" />
                        <span className="text-lg">{req.timeSlot}</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <Phone className="w-6 h-6 text-green-600" />
                        <span className="text-lg">संपर्क लवकरच</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <IndianRupee className="w-6 h-6 text-green-600" />
                        <span className="text-2xl font-bold text-green-700">₹{req.totalEarnings}</span>
                      </div>
                    </div>

                    <details className="mt-4">
                      <summary className="cursor-pointer text-lg font-semibold text-orange-700 hover:underline">
                        कचरा तपशील पहा ({req.wasteItems.length} प्रकार)
                      </summary>
                      <div className="mt-4 grid grid-cols-2 md:grid-cols-3 gap-4 pl-6">
                        {req.wasteItems.map((item, i) => (
                          <div key={i} className="bg-gray-50 rounded-xl p-4">
                            <p className="font-semibold">
                              {item.customType || ["paper", "plastic", "metal", "ewaste", "cloth"].includes(item.type)
                                ? {paper: "कागद", plastic: "प्लास्टिक", metal: "धातू", ewaste: "ई-कचरा", cloth: "कपडे"}[item.type]
                                : item.type}
                            </p>
                            <p className="text-green-700 font-bold">{item.weight} kg × ₹{item.rate} = ₹{item.weight * item.rate}</p>
                          </div>
                        ))}
                      </div>
                    </details>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default KabadiwalaDashboard;