// src/pages/PickupHistory.tsx
import { useState, useEffect } from "react";
import { Calendar, IndianRupee, Truck, Clock, Package, CheckCircle, XCircle } from "lucide-react";
import Header from "@/components/Header";

interface WasteItem {
  type: string;
  customType?: string;
  weight: number;
  rate: number;
  photo?: string;
}

interface PickupRequest {
  wasteItems: WasteItem[];
  date: string;
  timeSlot: string;
  totalEarnings: number;
  status: "pending" | "confirmed" | "completed" | "cancelled";
  confirmedAt?: string;
  timestamp: string;
}

const PickupHistory = () => {
  const [history, setHistory] = useState<PickupRequest[]>([]);

  useEffect(() => {
    const saved = localStorage.getItem("pickupHistory");
    if (saved) {
      const parsed = JSON.parse(saved);
      // Sort by newest first
      const sorted = parsed.sort((a: any, b: any) => 
        new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime()
      );
      setHistory(sorted);
    }
  }, []);

  const getStatusInfo = (status: string) => {
    switch (status) {
      case "confirmed":
        return { label: "कन्फर्म", color: "bg-green-100 text-green-800", icon: <CheckCircle className="w-6 h-6" /> };
      case "completed":
        return { label: "पूर्ण झाले", color: "bg-blue-100 text-blue-800", icon: <CheckCircle className="w-6 h-6" /> };
      case "cancelled":
        return { label: "रद्द झाले", color: "bg-red-100 text-red-800", icon: <XCircle className="w-6 h-6" /> };
      default:
        return { label: "प्रलंबित", color: "bg-yellow-100 text-yellow-800", icon: <Clock className="w-6 h-6" /> };
    }
  };

  if (history.length === 0) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-green-50 to-emerald-50">
        <div className="container mx-auto px-6 py-12 max-w-5xl">
          <h1 className="text-5xl font-bold text-center text-green-800 mb-12">
            पिकअप हिस्ट्री 📋
          </h1>
          <div className="text-center py-20">
            <Truck className="w-32 h-32 text-gray-300 mx-auto mb-8" />
            <p className="text-3xl text-gray-600 font-medium">अजून कोणताही पिकअप नाही</p>
            <p className="text-xl text-gray-500 mt-4">तुम्ही पहिला पिकअप बुक करा!</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-green-50 to-emerald-50">
        <Header/>
      <div className="container mx-auto px-6 pt-40 py-12 max-w-6xl">
        <h1 className="text-5xl font-bold text-center text-green-800 mb-12">
          पिकअप हिस्ट्री 📋
        </h1>

        <div className="space-y-8">
          {history.map((request, index) => {
            const statusInfo = getStatusInfo(request.status);

            return (
              <div
                key={index}
                className="bg-white rounded-3xl shadow-2xl overflow-hidden border border-green-100"
              >
                <div className="bg-gradient-to-r from-green-600 to-emerald-600 p-8 text-white">
                  <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
                    <div>
                      <div className="flex items-center gap-4 mb-4">
                        <Calendar className="w-10 h-10" />
                        <p className="text-3xl font-bold">{request.date}</p>
                      </div>
                      <div className="flex items-center gap-4">
                        <Clock className="w-8 h-8" />
                        <p className="text-2xl">{request.timeSlot}</p>
                      </div>
                    </div>

                    <div className="text-right">
                      <p className="text-6xl font-bold mb-2">₹{request.totalEarnings}</p>
                      <p className="text-2xl opacity-90">कमाई</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-4 mt-8">
                    {statusInfo.icon}
                    <span className={`px-6 py-3 rounded-full text-xl font-bold ${statusInfo.color}`}>
                      {statusInfo.label}
                    </span>
                  </div>
                </div>

                <div className="p-8">
                  <h3 className="text-2xl font-bold text-gray-800 mb-6">
                    कचरा तपशील ({request.wasteItems.length} प्रकार)
                  </h3>

                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {request.wasteItems.map((item, i) => (
                      <div
                        key={i}
                        className="bg-gradient-to-br from-gray-50 to-gray-100 rounded-2xl p-6 shadow-lg border border-gray-200"
                      >
                        <div className="flex items-center gap-4 mb-4">
                          <Package className="w-12 h-12 text-green-600" />
                          <div>
                            <p className="text-xl font-bold text-gray-800">
                              {item.customType || 
                                {paper: "कागद", plastic: "प्लास्टिक", metal: "धातू", ewaste: "ई-कचरा", cloth: "कपडे"}[item.type] ||
                                item.type}
                            </p>
                          </div>
                        </div>

                        <div className="space-y-3 mt-4">
                          <p className="text-lg">
                            <span className="font-medium">वजन:</span>{" "}
                            <span className="font-bold text-green-700">{item.weight} kg</span>
                          </p>
                          <p className="text-lg">
                            <span className="font-medium">दर:</span>{" "}
                            <span className="font-bold text-green-700">₹{item.rate}/kg</span>
                          </p>
                          <p className="text-xl font-bold text-emerald-700">
                            एकूण: ₹{(item.weight * item.rate).toFixed(0)}
                          </p>
                        </div>

                        {item.photo && (
                          <img
                            src={item.photo}
                            alt="Waste"
                            className="mt-6 w-full h-48 object-cover rounded-xl shadow-md"
                          />
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default PickupHistory;