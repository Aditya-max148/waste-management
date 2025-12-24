// src/pages/PartnerDashboard.tsx
import { Truck, MapPin, IndianRupee, Calendar } from "lucide-react";

const PartnerDashboard = () => {
  const requests = [
    { name: "रमेश शर्मा", location: "कोथरूड", amount: "₹450", time: "11:30 AM" },
    { name: "प्रिया पटेल", location: "हिंजेवाडी", amount: "₹320", time: "2:00 PM" },
    { name: "अजय मेहता", location: "विमाननगर", amount: "₹680", time: "4:30 PM" },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-orange-50 to-amber-100">
      <div className="container mx-auto px-6 py-12 max-w-5xl">
        <h1 className="text-5xl font-bold text-center text-orange-800 mb-12">
          रद्दीवाला डॅशबोर्ड 🚛
        </h1>

        <div className="grid grid-cols-3 gap-8 mb-12">
          <div className="bg-white rounded-3xl p-8 shadow-2xl text-center">
            <Truck className="w-16 h-16 text-orange-600 mx-auto mb-4" />
            <p className="text-4xl font-bold text-orange-700">12</p>
            <p className="text-xl">आजचे पिकअप</p>
          </div>
          <div className="bg-white rounded-3xl p-8 shadow-2xl text-center">
            <IndianRupee className="w-16 h-16 text-green-600 mx-auto mb-4" />
            <p className="text-4xl font-bold text-green-700">₹8,400</p>
            <p className="text-xl">या महिन्याची कमाई</p>
          </div>
          <div className="bg-white rounded-3xl p-8 shadow-2xl text-center">
            <MapPin className="w-16 h-16 text-blue-600 mx-auto mb-4" />
            <p className="text-4xl font-bold text-blue-700">48 km</p>
            <p className="text-xl">आजचा रूट</p>
          </div>
        </div>

        <h2 className="text-3xl font-bold mb-8">जवळचे रिक्वेस्ट</h2>
        <div className="space-y-6">
          {requests.map((req, i) => (
            <div key={i} className="bg-white rounded-3xl p-8 shadow-xl flex justify-between items-center">
              <div>
                <h3 className="text-2xl font-bold">{req.name}</h3>
                <p className="text-lg text-gray-600 flex items-center gap-2 mt-2">
                  <MapPin className="w-5 h-5" /> {req.location}
                </p>
                <p className="text-lg text-gray-600 flex items-center gap-2 mt-1">
                  <Calendar className="w-5 h-5" /> {req.time}
                </p>
              </div>
              <div className="text-right">
                <p className="text-3xl font-bold text-green-700">{req.amount}</p>
                <button className="mt-4 bg-green-600 hover:bg-green-700 text-white text-lg px-8">
                  Accept
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default PartnerDashboard;