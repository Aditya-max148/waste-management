// src/pages/RequestPickup.tsx
import { useState, useEffect } from "react";
import { MapPin, Calendar, Clock, IndianRupee, Plus, X, Camera, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import Header from "@/components/Header";

interface WasteItem {
  id: string;
  type: string;
  customType?: string;
  weight: number; // in kg only
  photo?: string;
  rate: number;
}

const predefinedTypes = [
  { type: "paper", name: "कागद / कार्डबोर्ड", rate: 10, icon: "📄" },
  { type: "plastic", name: "प्लास्टिक", rate: 12, icon: "🧴" },
  { type: "metal", name: "लोखंड / अॅल्युमिनियम", rate: 50, icon: "🔩" },
  { type: "ewaste", name: "ई-कचरा", rate: 75, icon: "💻" },
  { type: "cloth", name: "जुने कपडे", rate: 8, icon: "👕" },
];

const RequestPickup = () => {
  const [selectedPredefined, setSelectedPredefined] = useState<string[]>([]);
  const [wasteItems, setWasteItems] = useState<WasteItem[]>([]);
  const [date, setDate] = useState("");
  const [timeSlot, setTimeSlot] = useState("");
  const [showCustomForm, setShowCustomForm] = useState(false);
  const [customType, setCustomType] = useState("");
  const [customWeight, setCustomWeight] = useState("");
  const [customPhoto, setCustomPhoto] = useState<string | null>(null);

  // Load from localStorage
  useEffect(() => {
    const saved = localStorage.getItem("currentPickupRequest");
    if (saved) {
      const data = JSON.parse(saved);
      setWasteItems(data.wasteItems || []);
      setDate(data.date || "");
      setTimeSlot(data.timeSlot || "");
      setSelectedPredefined(data.selectedPredefined || []);
    }
  }, []);

  // Save to localStorage
  useEffect(() => {
    const requestData = {
      wasteItems,
      date,
      timeSlot,
      selectedPredefined,
      timestamp: new Date().toISOString(),
      status: "pending"
    };
    localStorage.setItem("currentPickupRequest", JSON.stringify(requestData));
  }, [wasteItems, date, timeSlot, selectedPredefined]);

  const togglePredefined = (type: string) => {
    const isSelected = selectedPredefined.includes(type);
    setSelectedPredefined(prev =>
      isSelected ? prev.filter(t => t !== type) : [...prev, type]
    );

    if (!isSelected) {
      const waste = predefinedTypes.find(w => w.type === type);
      if (waste) {
        const newItem: WasteItem = {
          id: Date.now().toString(),
          type: waste.type,
          weight: 1, // default 1kg
          rate: waste.rate
        };
        setWasteItems(prev => [...prev, newItem]);
      }
    } else {
      setWasteItems(prev => prev.filter(item => item.type !== type));
    }
  };

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => setCustomPhoto(reader.result as string);
      reader.readAsDataURL(file);
    }
  };

  const addCustomWaste = () => {
    if (!customType.trim() || !customWeight || Number(customWeight) <= 0) {
      alert("कृपया वैध नाव आणि वजन टाका");
      return;
    }

    const newItem: WasteItem = {
      id: Date.now().toString(),
      type: "custom",
      customType: customType.trim(),
      weight: Number(customWeight),
      rate: 15, // default rate
      photo: customPhoto || undefined
    };

    setWasteItems(prev => [...prev, newItem]);
    setShowCustomForm(false);
    setCustomType("");
    setCustomWeight("");
    setCustomPhoto(null);
  };

  const updateWeight = (id: string, value: string) => {
    const num = Number(value);
    if (isNaN(num) || num < 0) return;
    setWasteItems(prev =>
      prev.map(item => (item.id === id ? { ...item, weight: num } : item))
    );
  };

  const removeItem = (id: string) => {
    setWasteItems(prev => prev.filter(item => item.id !== id));
  };

  const totalEarnings = wasteItems.reduce((sum, item) => sum + item.weight * item.rate, 0);

  const handleConfirm = () => {
    if (wasteItems.length === 0 || !date || !timeSlot) {
      alert("कृपया कचरा, तारीख आणि वेळ निवडा");
      return;
    }

    const finalRequest = {
      wasteItems,
      date,
      timeSlot,
      totalEarnings,
      status: "confirmed",
      confirmedAt: new Date().toISOString()
    };

    // Save to history
    const history = JSON.parse(localStorage.getItem("pickupHistory") || "[]");
    history.unshift(finalRequest);
    localStorage.setItem("pickupHistory", JSON.stringify(history));

    alert(`🎉 पिकअप यशस्वी! अंदाजे कमाई: ₹${totalEarnings.toFixed(0)}`);
    localStorage.removeItem("currentPickupRequest");
    setWasteItems([]);
    setDate("");
    setTimeSlot("");
    setSelectedPredefined([]);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-green-50 to-emerald-50">
         <Header/>
      <div className="container mx-auto px-6 pt-40 py-12 max-w-5xl">
        <h1 className="text-5xl font-bold text-center text-green-800  mb-12">
          पिकअप बुक करा 🚛
        </h1>

        {/* Location Card */}
        <div className="bg-white rounded-3xl shadow-xl p-8 mb-10 flex items-center gap-6 border border-green-100">
          <MapPin className="w-14 h-14 text-green-600" />
          <div>
            <p className="text-2xl font-bold text-gray-800">तुमचे ठिकाण</p>
            <p className="text-xl text-gray-600">पुणे, महाराष्ट्र (ऑटो डिटेक्टेड)</p>
          </div>
        </div>

        {/* Quick Waste Selection */}
        <h2 className="text-3xl font-bold text-gray-800 mb-8">कचरा प्रकार निवडा</h2>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6 mb-12">
          {predefinedTypes.map(w => (
            <button
              key={w.type}
              onClick={() => togglePredefined(w.type)}
              className={`relative rounded-3xl p-8 shadow-xl transition-all duration-300 border-4 ${
                selectedPredefined.includes(w.type)
                  ? "border-green-500 bg-green-50 scale-105 shadow-2xl"
                  : "border-gray-200 bg-white hover:border-green-300 hover:shadow-lg"
              }`}
            >
              <span className="text-6xl block mb-4">{w.icon}</span>
              <h3 className="font-bold text-lg mb-1">{w.name}</h3>
              <p className="text-green-700 font-semibold">₹{w.rate}/kg</p>
            </button>
          ))}
        </div>

        {/* Add Custom Waste */}
        <div className="text-center mb-12">
          <Button
            onClick={() => setShowCustomForm(true)}
            size="lg"
            className="bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white font-bold text-xl py-6 px-12 rounded-full shadow-2xl gap-4"
          >
            <Plus className="w-8 h-8" />
            इतर कचरा टाका (फोटो + वजन)
          </Button>
        </div>

        {/* Selected Waste List */}
        {wasteItems.length > 0 && (
          <div className="mb-12">
            <h2 className="text-3xl font-bold text-gray-800 mb-8">
              निवडलेला कचरा ({wasteItems.length} प्रकार)
            </h2>
            <div className="space-y-6">
              {wasteItems.map(item => (
                <div
                  key={item.id}
                  className="bg-white rounded-3xl shadow-xl p-8 flex items-center gap-8 border border-green-100"
                >
                  {item.photo ? (
                    <img
                      src={item.photo}
                      alt="Waste"
                      className="w-32 h-32 object-cover rounded-2xl shadow-md"
                    />
                  ) : (
                    <div className="w-32 h-32 bg-gray-100 rounded-2xl flex items-center justify-center">
                      <div className="text-6xl">
                        {predefinedTypes.find(p => p.type === item.type)?.icon || "🗑️"}
                      </div>
                    </div>
                  )}

                  <div className="flex-1">
                    <h3 className="text-2xl font-bold text-gray-800 mb-3">
                      {item.customType || predefinedTypes.find(p => p.type === item.type)?.name}
                    </h3>
                    <div className="flex items-center gap-8">
                      <div className="flex items-center gap-4">
                        <span className="text-lg font-medium text-gray-600">वजन:</span>
                        <input
                          type="number"
                          step="0.1"
                          min="0.1"
                          value={item.weight}
                          onChange={e => updateWeight(item.id, e.target.value)}
                          className="w-32 px-4 py-3 text-xl font-semibold border-2 border-green-200 rounded-xl focus:border-green-500 focus:outline-none"
                        />
                        <span className="text-xl font-medium">kg</span>
                      </div>
                      <p className="text-2xl font-bold text-green-700">
                        ₹{(item.weight * item.rate).toFixed(0)}
                      </p>
                    </div>
                  </div>

                  <Button
                    size="icon"
                    variant="ghost"
                    onClick={() => removeItem(item.id)}
                    className="text-red-600 hover:bg-red-50 rounded-full"
                  >
                    <Trash2 className="w-7 h-7" />
                  </Button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Date & Time */}
        <h2 className="text-3xl font-bold text-gray-800 mb-8">पिकअप वेळ</h2>
        <div className="grid md:grid-cols-2 gap-8 mb-12">
          <div className="bg-white rounded-3xl shadow-xl p-8 border border-green-100">
            <div className="flex items-center gap-4 mb-6">
              <Calendar className="w-10 h-10 text-green-600" />
              <h3 className="text-2xl font-bold">तारीख निवडा</h3>
            </div>
            <input
              type="date"
              value={date}
              onChange={e => setDate(e.target.value)}
              min={new Date().toISOString().split("T")[0]}
              className="w-full p-5 text-xl border-2 border-gray-200 rounded-2xl focus:border-green-500 focus:outline-none"
            />
          </div>

          <div className="bg-white rounded-3xl shadow-xl p-8 border border-green-100">
            <div className="flex items-center gap-4 mb-6">
              <Clock className="w-10 h-10 text-green-600" />
              <h3 className="text-2xl font-bold">वेळ निवडा</h3>
            </div>
            <select
              value={timeSlot}
              onChange={e => setTimeSlot(e.target.value)}
              className="w-full p-5 text-xl border-2 border-gray-200 rounded-2xl focus:border-green-500 focus:outline-none"
            >
              <option value="">वेळ निवडा</option>
              <option>सकाळी ८ ते १२</option>
              <option>दुपारी १२ ते ४</option>
              <option>संध्याकाळी ४ ते ८</option>
              <option>प्रिमियम - तात्काळ</option>
            </select>
          </div>
        </div>

        {/* Total Earnings */}
        {wasteItems.length > 0 && (
          <div className="bg-gradient-to-r from-green-600 to-emerald-600 rounded-3xl p-12 text-center text-white shadow-2xl mb-12">
            <IndianRupee className="w-24 h-24 mx-auto mb-6" />
            <p className="text-7xl font-bold mb-4">₹{totalEarnings.toFixed(0)}</p>
            <p className="text-3xl opacity-90">अंदाजे कमाई</p>
            <p className="text-xl mt-4 opacity-80">UPI द्वारे त्वरित पेमेंट</p>
          </div>
        )}

        {/* Confirm Button */}
        <Button
          onClick={handleConfirm}
          disabled={wasteItems.length === 0 || !date || !timeSlot}
          className="w-full bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 disabled:opacity-50 text-white font-bold text-3xl py-10 rounded-3xl shadow-2xl"
        >
          {wasteItems.length === 0 || !date || !timeSlot
            ? "सर्व माहिती भरा"
            : "पिकअप कन्फर्म करा 🎉"}
        </Button>
      </div>

      {/* Custom Waste Modal */}
      {showCustomForm && (
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50 p-6">
          <div className="bg-white rounded-3xl shadow-2xl p-10 max-w-2xl w-full">
            <h3 className="text-3xl font-bold text-center mb-8">इतर कचरा टाका</h3>

            <input
              type="text"
              placeholder="कचऱ्याचे नाव (उदा. जुने बाटल्या, प्लास्टिक डबे)"
              value={customType}
              onChange={e => setCustomType(e.target.value)}
              className="w-full p-5 text-xl border-2 border-gray-300 rounded-2xl mb-6 focus:border-green-500 focus:outline-none"
            />

            <div className="flex items-center gap-6 mb-8">
              <span className="text-xl font-medium">अंदाजे वजन:</span>
              <input
                type="number"
                step="0.1"
                min="0.1"
                placeholder="kg"
                value={customWeight}
                onChange={e => setCustomWeight(e.target.value)}
                className="w-48 p-5 text-2xl font-bold text-center border-2 border-green-200 rounded-2xl focus:border-green-500"
              />
              <span className="text-2xl font-bold">kg</span>
            </div>

            <label className="block mb-8 cursor-pointer">
              <input type="file" accept="image/*" onChange={handlePhotoUpload} className="hidden" />
              <div className="border-4 border-dashed border-green-200 rounded-3xl p-12 text-center hover:border-green-400 transition-all">
                <Camera className="w-16 h-16 text-green-500 mx-auto mb-4" />
                <p className="text-xl font-semibold text-gray-700">कचऱ्याचा फोटो अपलोड करा</p>
                <p className="text-gray-500 mt-2">अचूक वजन समजण्यासाठी मदत होईल</p>
                {customPhoto && (
                  <img src={customPhoto} className="mt-6 mx-auto max-h-64 rounded-2xl shadow-lg" />
                )}
              </div>
            </label>

            <div className="flex gap-6">
              <Button
                onClick={addCustomWaste}
                className="flex-1 bg-green-600 hover:bg-green-700 text-white font-bold text-xl py-6 rounded-2xl shadow-xl"
              >
                टाका
              </Button>
              <Button
                variant="outline"
                onClick={() => {
                  setShowCustomForm(false);
                  setCustomType("");
                  setCustomWeight("");
                  setCustomPhoto(null);
                }}
                className="flex-1 border-2 border-gray-400 text-xl py-6 rounded-2xl"
              >
                रद्द करा
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default RequestPickup;