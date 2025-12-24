// src/pages/Profile.tsx
import { User, MapPin, Phone, Mail, Trophy, Leaf, Calendar, Edit2, Truck } from "lucide-react";
import { Button } from "@/components/ui/button";
import Header from "@/components/Header";

const Profile = () => {
  // Mock user data - in real app, this would come from auth/state
  const user = {
    name: "राहुल शर्मा",
    phone: "+91 98765 43210",
    email: "rahul@example.com",
    address: "कोथरूड, पुणे, महाराष्ट्र",
    joinedDate: "जानेवारी 2024",
    totalPickups: 28,
    totalEarnings: "₹18,450",
    greenPoints: 1850,
    rank: "Gold Recycler",
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-green-50 to-emerald-50">
        <Header/>
      <div className="container mx-auto px-6 pt-40 py-12 max-w-5xl">
        <h1 className="text-5xl font-bold text-center text-green-800 mb-12">
          माझे प्रोफाइल 👤
        </h1>

        {/* Profile Card */}
        <div className="bg-white rounded-3xl shadow-2xl p-10 mb-10">
          <div className="flex flex-col md:flex-row items-center gap-8">
            <div className="relative">
              <div className="w-40 h-40 bg-gradient-to-br from-green-400 to-emerald-600 rounded-full flex items-center justify-center text-white text-6xl font-bold shadow-xl">
                {user.name.charAt(0)}
              </div>
              <Button
                size="icon"
                className="absolute bottom-0 right-0 bg-white text-green-600 shadow-lg rounded-full"
              >
                <Edit2 className="w-6 h-6" />
              </Button>
            </div>

            <div className="text-center md:text-left flex-1">
              <h2 className="text-4xl font-bold text-gray-800 mb-2">{user.name}</h2>
              <div className="flex items-center justify-center md:justify-start gap-2 text-green-600 font-semibold mb-4">
                <Trophy className="w-8 h-8" />
                <span className="text-2xl">{user.rank}</span>
              </div>
              <p className="text-lg text-gray-600 flex items-center justify-center md:justify-start gap-2">
                <Calendar className="w-5 h-5" />
                जोडले गेले: {user.joinedDate}
              </p>
            </div>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12">
          <div className="bg-gradient-to-br from-green-100 to-emerald-100 rounded-3xl p-8 text-center shadow-xl">
            <Leaf className="w-16 h-16 text-green-600 mx-auto mb-4" />
            <p className="text-4xl font-bold text-green-800">{user.greenPoints}</p>
            <p className="text-lg text-gray-700">ग्रीन पॉइंट्स</p>
          </div>

          <div className="bg-gradient-to-br from-blue-100 to-cyan-100 rounded-3xl p-8 text-center shadow-xl">
            <Truck className="w-16 h-16 text-blue-600 mx-auto mb-4" />
            <p className="text-4xl font-bold text-blue-800">{user.totalPickups}</p>
            <p className="text-lg text-gray-700">एकूण पिकअप</p>
          </div>

          <div className="bg-gradient-to-br from-yellow-100 to-amber-100 rounded-3xl p-8 text-center shadow-xl">
            <div className="text-6xl mb-4">₹</div>
            <p className="text-4xl font-bold text-amber-800">{user.totalEarnings}</p>
            <p className="text-lg text-gray-700">एकूण कमाई</p>
          </div>

          <div className="bg-gradient-to-br from-purple-100 to-pink-100 rounded-3xl p-8 text-center shadow-xl">
            <Trophy className="w-16 h-16 text-purple-600 mx-auto mb-4" />
            <p className="text-4xl font-bold text-purple-800">#4</p>
            <p className="text-lg text-gray-700">तुमचा रँक</p>
          </div>
        </div>

        {/* Personal Info */}
        <div className="bg-white rounded-3xl shadow-2xl p-10 mb-8">
          <h2 className="text-3xl font-bold text-gray-800 mb-8">वैयक्तिक माहिती</h2>
          <div className="space-y-6">
            <div className="flex items-center gap-6">
              <Phone className="w-10 h-10 text-green-600" />
              <div>
                <p className="text-gray-600">मोबाईल नंबर</p>
                <p className="text-2xl font-semibold">{user.phone}</p>
              </div>
            </div>

            <div className="flex items-center gap-6">
              <Mail className="w-10 h-10 text-green-600" />
              <div>
                <p className="text-gray-600">ईमेल</p>
                <p className="text-2xl font-semibold">{user.email}</p>
              </div>
            </div>

            <div className="flex items-center gap-6">
              <MapPin className="w-10 h-10 text-green-600" />
              <div>
                <p className="text-gray-600">पत्ता</p>
                <p className="text-2xl font-semibold">{user.address}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="grid md:grid-cols-2 gap-6">
          <Button className="bg-green-600 hover:bg-green-700 text-white text-xl py-8 rounded-3xl shadow-xl gap-4">
            <Edit2 className="w-8 h-8" />
            प्रोफाइल संपादित करा
          </Button>

          <Button variant="outline" className="border-4 border-green-600 text-green-700 hover:bg-green-50 text-xl py-8 rounded-3xl shadow-xl gap-4">
            <Calendar className="w-8 h-8" />
            पिकअप हिस्ट्री पहा
          </Button>
        </div>
      </div>
    </div>
  );
};

export default Profile;