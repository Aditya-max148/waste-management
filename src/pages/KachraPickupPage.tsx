import { useEffect, useState } from "react";

type WasteType = "Newspaper" | "Plastic" | "Metal" | "Glass";

const rates: Record<WasteType, number> = {
  Newspaper: 15,
  Plastic: 25,
  Metal: 40,
  Glass: 2,
};

export default function KachraPickupPage() {
  const [location, setLocation] = useState<string>("Detecting...");
  const [waste, setWaste] = useState<WasteType>("Newspaper");
  const [weight, setWeight] = useState<number>(1);
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [points, setPoints] = useState(80);
  const [partnerRate, setPartnerRate] = useState(rates);

  const price = weight * partnerRate[waste];
  const commission = price * 0.1;

  useEffect(() => {
    navigator.geolocation.getCurrentPosition(
      () => setLocation("📍 Location Detected"),
      () => setLocation("❌ Location Permission Denied")
    );
  }, []);

  return (
    <div className="min-h-screen bg-gray-100 p-4">
      <h1 className="text-2xl font-bold text-green-700 mb-4">
        ♻️ KachraMitra – Pickup Dashboard
      </h1>

      {/* USER SECTION */}
      <div className="bg-white p-4 rounded-xl shadow mb-4">
        <h2 className="font-semibold text-lg mb-2">👤 User Pickup</h2>
        <p className="text-sm mb-2">{location}</p>

        <select
          className="border p-2 w-full mb-2"
          value={waste}
          onChange={(e) => setWaste(e.target.value as WasteType)}
        >
          {Object.keys(rates).map((w) => (
            <option key={w}>{w}</option>
          ))}
        </select>

        <input
          type="number"
          placeholder="Weight (kg)"
          className="border p-2 w-full mb-2"
          value={weight}
          onChange={(e) => setWeight(Number(e.target.value))}
        />

        <input
          type="date"
          className="border p-2 w-full mb-2"
          onChange={(e) => setDate(e.target.value)}
        />

        <input
          type="time"
          className="border p-2 w-full mb-2"
          onChange={(e) => setTime(e.target.value)}
        />

        <p className="font-semibold">💰 Estimated Price: ₹{price}</p>

        <button
          onClick={() => setPoints(points + Math.floor(price / 10))}
          className="mt-3 bg-green-600 text-white w-full py-2 rounded"
        >
          📲 Pay via UPI & Book Pickup
        </button>
      </div>

      {/* REWARDS */}
      <div className="bg-emerald-50 p-4 rounded-xl mb-4">
        <h2 className="font-semibold">🏆 Green Rewards</h2>
        <p>Points: {points}</p>
        <button className="mt-2 bg-emerald-600 text-white px-3 py-1 rounded">
          🎁 Redeem Coupons
        </button>
      </div>

      {/* MONTHLY REPORT */}
      <div className="bg-white p-4 rounded-xl shadow mb-4">
        <h2 className="font-semibold">📊 Monthly Recycling Report</h2>
        <ul className="text-sm mt-2">
          <li>📰 Newspaper: 12kg</li>
          <li>🧴 Plastic: 6kg</li>
          <li>🔩 Metal: 3kg</li>
        </ul>
      </div>

      {/* PARTNER DASHBOARD */}
      <div className="bg-blue-50 p-4 rounded-xl mb-4">
        <h2 className="font-semibold">🚛 Partner Dashboard</h2>
        <p>Today Earnings: ₹{price - commission}</p>
        <p>Platform Commission (10%): ₹{commission}</p>

        <h3 className="mt-2 font-medium">Update Rates</h3>
        {Object.keys(partnerRate).map((w) => (
          <input
            key={w}
            type="number"
            className="border p-1 w-full mb-1"
            value={partnerRate[w as WasteType]}
            onChange={(e) =>
              setPartnerRate({
                ...partnerRate,
                [w]: Number(e.target.value),
              })
            }
          />
        ))}
      </div>

      {/* MONETIZATION */}
      <div className="bg-yellow-50 p-4 rounded-xl">
        <h2 className="font-semibold">🧠 Monetization</h2>
        <ul className="text-sm">
          <li>✔ 10% commission per pickup</li>
          <li>✔ Same-day premium pickup</li>
          <li>✔ Eco-product ads</li>
        </ul>
      </div>
    </div>
  );
}
