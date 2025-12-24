// src/pages/SuccessStories.tsx
import { useState } from "react";
import { 
  Play, Quote, MapPin, IndianRupee, Leaf, Calendar, Package, X, ArrowLeft, Upload, Share2,
  Link2
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

interface Story {
  id: number;
  name: string;
  location: string;
  earnings: string;
  recycled: string;
  date: string;
  quote: string;
  photo: string;
  video: string;
  items: string[];
}

const stories: Story[] = [
  {
    id: 1,
    name: "Mahila Bachat Gat",
    location: "Washim, Maharashtra",
    earnings: "₹4,500",
    recycled: "38 kg",
    date: "October 2025",
    quote: "Trash-to-Treasure मुळे आमच्या महिला बचत गटाला कचऱ्यातून उपयुक्त वस्तू तयार करण्याचं नवं काम मिळालं. आज आम्ही आत्मविश्वासाने स्वावलंबी होऊन नियमित कमाई करत आहोत.",
    photo: "Video/WhatsApp Image 2025-12-23 at 8.50.19 PM.jpeg",
    video: "Video/WhatsApp Video 2025-12-23 at 8.22.34 PM.mp4",
    items: ["Plastic Bottles", "Old Newspapers", "Metal Cans", "E-Waste"]
  },
  {
    id: 2,
    name: "Rajesh Patel",
    location: "Ahmedabad, Gujarat",
    earnings: "₹62,000",
    recycled: "520 kg",
    date: "November 2025",
    quote: "I run a small business. I schedule weekly pickups with KachraMitra. Instead of throwing waste, I'm now earning from it!",
    photo: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop&crop=face",
    video: "/videos/rajesh-story.mp4",
    items: ["Cardboard Boxes", "Plastic Packaging", "Old Clothes", "Glass Bottles"]
  },
  {
    id: 3,
    name: "Anita Kumari",
    location: "Delhi",
    earnings: "₹28,000",
    recycled: "250 kg",
    date: "December 2025",
    quote: "Old stuff was piling up at home. KachraMitra cleared everything and even paid me! Now I book a pickup every month.",
    photo: "https://images.unsplash.com/photo-1573496359142-b8ad3c485eb5?w=400&h=400&fit=crop&crop=face",
    video: "/videos/anita-story.mp4",
    items: ["Newspapers", "Plastic Containers", "Metal Scrap", "Old Electronics"]
  }
];

const SuccessStories = () => {
  const [selectedStory, setSelectedStory] = useState<Story | null>(null);
  const [selectedVideo, setSelectedVideo] = useState<string | null>(null);
  const [showSubmitForm, setShowSubmitForm] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    location: "",
    earnings: "",
    recycled: "",
    quote: "",
    photo: null as File | null,
    video: null as File | null
  });

  const handleFileChange = (type: "photo" | "video", file: File | null) => {
    setFormData(prev => ({ ...prev, [type]: file }));
  };

  const handleSubmitStory = () => {
    if (!formData.name || !formData.quote || !formData.photo) {
      alert("Please fill name, quote, and upload a photo!");
      return;
    }

    alert("Thank you! Your story has been submitted for review. We'll feature it soon! 🌟");
    setShowSubmitForm(false);
    setFormData({
      name: "",
      location: "",
      earnings: "",
      recycled: "",
      quote: "",
      photo: null,
      video: null
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-green-50 to-teal-50">
      <div className="container mx-auto px-6 py-12 max-w-6xl">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-green-800 mb-4">
            Success Stories 🌟
          </h1>
          <p className="text-xl text-gray-700 max-w-3xl mx-auto">
            Real people earning real money while saving the planet!
          </p>
        </div>

        {/* Small Preview Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
          {stories.map((story) => (
            <div
              key={story.id}
              onClick={() => setSelectedStory(story)}
              className="bg-white rounded-2xl shadow-xl overflow-hidden border border-green-100 hover:shadow-2xl hover:scale-105 transition-all duration-300 cursor-pointer"
            >
              <div className="relative h-48 bg-gradient-to-br from-green-100 to-emerald-100">
                <img
                  src={story.photo}
                  alt={story.name}
                  className="absolute bottom-0 left-1/2 -translate-x-1/2 w-32 h-32 rounded-full border-6 border-white shadow-xl object-cover"
                />
                <div className="absolute top-4 right-4 bg-white/90 rounded-full p-3 shadow-lg">
                  <Play className="w-8 h-8 text-green-700" />
                </div>
              </div>

              <div className="p-6">
                <h2 className="text-2xl font-bold text-gray-800 mb-1 text-center">{story.name}</h2>
                <p className="text-base text-gray-600 mb-4 text-center flex items-center justify-center gap-2">
                  <MapPin className="w-5 h-5 text-green-600" />
                  {story.location}
                </p>

                <div className="grid grid-cols-2 gap-4 mb-4">
                  <div className="bg-green-50 rounded-xl p-3 text-center">
                    <IndianRupee className="w-7 h-7 text-green-700 mx-auto mb-1" />
                    <p className="text-xl font-bold text-green-800">{story.earnings}</p>
                  </div>
                  <div className="bg-emerald-50 rounded-xl p-3 text-center">
                    <Leaf className="w-7 h-7 text-emerald-700 mx-auto mb-1" />
                    <p className="text-xl font-bold text-emerald-800">{story.recycled}</p>
                  </div>
                </div>

                <p className="text-sm text-gray-600 text-center italic line-clamp-2">
                  "{story.quote}"
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Submit Your Story CTA */}
        <div className="text-center mb-20">
          <h2 className="text-4xl font-bold text-green-800 mb-8">
            Have Your Own Success Story?
          </h2>
          <Button
            onClick={() => setShowSubmitForm(true)}
            className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white font-bold text-2xl py-8 px-16 rounded-full shadow-2xl gap-6"
          >
            <Upload className="w-10 h-10" />
            Submit Your Story
          </Button>
        </div>
      </div>

      {/* Full Detail Modal */}
      {selectedStory && (
        <div
          className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4 overflow-y-auto"
          onClick={() => setSelectedStory(null)}
        >
          <div
            className="bg-white rounded-3xl shadow-3xl max-w-5xl w-full my-8 max-h-[95vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Large Header */}
            <div className="relative h-96 md:h-[32rem] bg-gradient-to-br from-green-100 to-emerald-100 rounded-t-3xl overflow-hidden">
              <img
                src={selectedStory.photo}
                alt={selectedStory.name}
                className="absolute bottom-0 left-1/2 -translate-x-1/2 w-72 h-72 md:w-96 md:h-96 rounded-full border-12 border-white shadow-2xl object-cover"
              />
              <Button
                size="icon"
                variant="ghost"
                onClick={() => setSelectedStory(null)}
                className="absolute top-8 left-8 bg-white/90 hover:bg-white rounded-full shadow-lg p-4"
              >
                <ArrowLeft className="w-10 h-10 text-green-700" />
              </Button>
              <Button
                onClick={() => setSelectedVideo(selectedStory.video)}
                className="absolute top-8 right-8 bg-white/90 hover:bg-white text-green-700 rounded-full shadow-lg p-8"
              >
                <Play className="w-16 h-16" />
              </Button>
            </div>

            {/* Content */}
            <div className="p-10 md:p-16">
              <h2 className="text-5xl md:text-6xl font-bold text-gray-800 text-center mb-6">
                {selectedStory.name}
              </h2>
              <p className="text-2xl text-gray-600 text-center mb-12 flex items-center justify-center gap-4">
                <MapPin className="w-10 h-10 text-green-600" />
                {selectedStory.location}
              </p>

              {/* Stats */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-16">
                <div className="bg-green-50 rounded-3xl p-12 text-center shadow-xl">
                  <IndianRupee className="w-24 h-24 text-green-700 mx-auto mb-6" />
                  <p className="text-7xl font-bold text-green-800 mb-3">{selectedStory.earnings}</p>
                  <p className="text-2xl text-gray-700">Total Earnings</p>
                </div>
                <div className="bg-emerald-50 rounded-3xl p-12 text-center shadow-xl">
                  <Leaf className="w-24 h-24 text-emerald-700 mx-auto mb-6" />
                  <p className="text-7xl font-bold text-emerald-800 mb-3">{selectedStory.recycled}</p>
                  <p className="text-2xl text-gray-700">Waste Recycled</p>
                </div>
              </div>

              {/* Quote */}
              <div className="bg-gray-50 rounded-3xl p-12 relative mb-16 shadow-lg">
                <Quote className="absolute top-8 left-8 w-16 h-16 text-gray-300" />
                <p className="text-2xl md:text-3xl italic text-gray-800 pl-24 pr-12 leading-relaxed">
                  "{selectedStory.quote}"
                </p>
              </div>

              {/* Items */}
              <div className="mb-16">
                <h3 className="text-3xl font-bold text-gray-800 mb-8 flex items-center justify-center gap-6">
                  <Package className="w-12 h-12 text-green-600" />
                  Items Recycled
                </h3>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                  {selectedStory.items.map((item, i) => (
                    <div
                      key={i}
                      className="bg-green-100 text-green-800 rounded-2xl px-8 py-6 text-center font-bold text-xl shadow-md"
                    >
                      {item}
                    </div>
                  ))}
                </div>
              </div>

              {/* Share Buttons */}
              <div className="mt-16 mb-12">
                <h3 className="text-3xl font-bold text-gray-800 text-center mb-10 flex items-center justify-center gap-4">
                  <Share2 className="w-10 h-10 text-green-600" />
                  Share This Story!
                </h3>

                <div className="flex flex-wrap justify-center gap-6">
                  {/* WhatsApp */}
                  <Button
                    onClick={() => {
                      const text = encodeURIComponent(
                        `🌟 Amazing success story from KachraMitra!\n\n"${selectedStory.quote}"\n\n- ${selectedStory.name} from ${selectedStory.location}\nEarned ${selectedStory.earnings} by recycling ${selectedStory.recycled} of waste!\n\nJoin the movement: https://trash2treasure.netlify.app`
                      );
                      window.open(`https://wa.me/?text=${text}`, "_blank");
                    }}
                    className="bg-green-600 hover:bg-green-700 text-white font-bold text-xl px-8 py-6 rounded-2xl shadow-xl gap-4"
                  >
                    <svg className="w-8 h-8" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.198.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.297-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.884 3.088"/>
                    </svg>
                    WhatsApp
                  </Button>

                  {/* Facebook */}
                  <Button
                    onClick={() => {
                      const url = encodeURIComponent(window.location.href);
                      window.open(`https://www.facebook.com/sharer/sharer.php?u=${url}`, "_blank");
                    }}
                    className="bg-blue-600 hover:bg-blue-700 text-white font-bold text-xl px-8 py-6 rounded-2xl shadow-xl gap-4"
                  >
                    <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                    </svg>
                    Facebook
                  </Button>

                  {/* X (Twitter) */}
                  <Button
                    onClick={() => {
                      const text = encodeURIComponent(`Inspiring story from KachraMitra! ${selectedStory.name} earned ${selectedStory.earnings} by recycling waste ♻️`);
                      const url = encodeURIComponent(window.location.href);
                      window.open(`https://twitter.com/intent/tweet?text=${text}&url=${url}`, "_blank");
                    }}
                    className="bg-black hover:bg-gray-800 text-white font-bold text-xl px-8 py-6 rounded-2xl shadow-xl gap-4"
                  >
                    <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
                    </svg>
                    X (Twitter)
                  </Button>

                  {/* Copy Link */}
                  <Button
                    onClick={() => {
                      navigator.clipboard.writeText(window.location.href);
                      alert("Story link copied! Share anywhere 📋");
                    }}
                    variant="outline"
                    className="border-4 border-green-600 text-green-700 hover:bg-green-50 font-bold text-xl px-8 py-6 rounded-2xl shadow-xl gap-4"
                  >
                    <Link2 className="w-8 h-8" />
                    Copy Link
                  </Button>
                </div>
              </div>

              <p className="text-center text-gray-600 text-xl pb-8 flex items-center justify-center gap-4">
                <Calendar className="w-8 h-8" />
                {selectedStory.date}
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Submit Story Form Modal */}
      {showSubmitForm && (
        <div
          className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4 overflow-y-auto"
          onClick={() => setShowSubmitForm(false)}
        >
          <div
            className="bg-white rounded-3xl shadow-3xl max-w-4xl w-full my-8 p-10"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex justify-between items-center mb-8">
              <h2 className="text-4xl font-bold text-green-800">
                Submit Your Success Story 🌟
              </h2>
              <Button
                size="icon"
                variant="ghost"
                onClick={() => setShowSubmitForm(false)}
                className="rounded-full"
              >
                <X className="w-8 h-8" />
              </Button>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <label className="block text-lg font-medium text-gray-700 mb-3">Your Name *</label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
                  className="w-full p-4 border-2 border-gray-300 rounded-xl focus:border-green-500 focus:outline-none text-lg"
                  placeholder="Enter your name"
                />
              </div>

              <div>
                <label className="block text-lg font-medium text-gray-700 mb-3">Location</label>
                <input
                  type="text"
                  value={formData.location}
                  onChange={(e) => setFormData(prev => ({ ...prev, location: e.target.value }))}
                  className="w-full p-4 border-2 border-gray-300 rounded-xl focus:border-green-500 focus:outline-none text-lg"
                  placeholder="City, State"
                />
              </div>

              <div>
                <label className="block text-lg font-medium text-gray-700 mb-3">Total Earnings</label>
                <input
                  type="text"
                  value={formData.earnings}
                  onChange={(e) => setFormData(prev => ({ ...prev, earnings: e.target.value }))}
                  className="w-full p-4 border-2 border-gray-300 rounded-xl focus:border-green-500 focus:outline-none text-lg"
                  placeholder="e.g. ₹25,000"
                />
              </div>

              <div>
                <label className="block text-lg font-medium text-gray-700 mb-3">Waste Recycled (kg)</label>
                <input
                  type="text"
                  value={formData.recycled}
                  onChange={(e) => setFormData(prev => ({ ...prev, recycled: e.target.value }))}
                  className="w-full p-4 border-2 border-gray-300 rounded-xl focus:border-green-500 focus:outline-none text-lg"
                  placeholder="e.g. 300 kg"
                />
              </div>
            </div>

            <div className="mt-8">
              <label className="block text-lg font-medium text-gray-700 mb-3">Your Story / Quote *</label>
              <textarea
                value={formData.quote}
                onChange={(e) => setFormData(prev => ({ ...prev, quote: e.target.value }))}
                rows={6}
                className="w-full p-6 border-2 border-gray-300 rounded-xl focus:border-green-500 focus:outline-none text-lg"
                placeholder="Share your inspiring journey with KachraMitra..."
              />
            </div>

            <div className="grid md:grid-cols-2 gap-8 mt-8">
              <div>
                <label className="block text-lg font-medium text-gray-700 mb-3">Your Photo *</label>
                <label className="block cursor-pointer">
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => handleFileChange("photo", e.target.files?.[0] || null)}
                    className="hidden"
                  />
                  <div className="border-4 border-dashed border-green-200 rounded-2xl p-12 text-center hover:border-green-400 transition-all">
                    <Upload className="w-16 h-16 text-green-500 mx-auto mb-4" />
                    <p className="text-xl font-semibold">Click to upload photo</p>
                    {formData.photo && <p className="text-green-700 mt-2">{formData.photo.name}</p>}
                  </div>
                </label>
              </div>

              <div>
                <label className="block text-lg font-medium text-gray-700 mb-3">Video Testimonial (Optional)</label>
                <label className="block cursor-pointer">
                  <input
                    type="file"
                    accept="video/*"
                    onChange={(e) => handleFileChange("video", e.target.files?.[0] || null)}
                    className="hidden"
                  />
                  <div className="border-4 border-dashed border-green-200 rounded-2xl p-12 text-center hover:border-green-400 transition-all">
                    <Play className="w-16 h-16 text-green-500 mx-auto mb-4" />
                    <p className="text-xl font-semibold">Click to upload video</p>
                    {formData.video && <p className="text-green-700 mt-2">{formData.video.name}</p>}
                  </div>
                </label>
              </div>
            </div>

            <div className="flex justify-center gap-8 mt-12">
              <Button
                onClick={handleSubmitStory}
                className="bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 text-white font-bold text-2xl px-16 py-8 rounded-full shadow-2xl"
              >
                Submit Story
              </Button>
              <Button
                variant="outline"
                onClick={() => setShowSubmitForm(false)}
                className="text-xl px-12 py-8 rounded-full border-2"
              >
                Cancel
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* Video Modal */}
      {selectedVideo && (
        <div
          className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4"
          onClick={() => setSelectedVideo(null)}
        >
          <div className="relative max-w-5xl w-full">
            <Button
              size="icon"
              variant="ghost"
              className="absolute -top-16 right-0 text-white hover:bg-white/20 rounded-full z-10"
              onClick={() => setSelectedVideo(null)}
            >
              <X className="w-12 h-12" />
            </Button>

            <div className="relative pt-[56.25%] bg-black rounded-3xl overflow-hidden shadow-3xl">
              <video
                src={selectedVideo}
                controls
                autoPlay
                className="absolute inset-0 w-full h-full object-contain"
              >
                Your browser does not support the video tag.
              </video>
            </div>

            <p className="text-center text-white text-2xl mt-8">
              Enjoy the success story! 🎥
            </p>
          </div>
        </div>
      )}
    </div>
  );
};

export default SuccessStories;