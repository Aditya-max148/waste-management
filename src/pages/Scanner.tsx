import { useState, useRef, useEffect } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Sparkles, Lightbulb, Upload, Camera, Loader2, ScanLine, Volume2, VolumeX, X, Heart, Brain, Truck } from "lucide-react";
import { Link as RouterLink } from "react-router-dom";
import Navigation from "@/components/Navigation";
import { motion, AnimatePresence } from "framer-motion";
import { wasteIdeasData, CraftIdea } from "@/data/ideasData";

const shuffleArray = <T,>(array: T[]): T[] => {
  const newArray = [...array];
  for (let i = newArray.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [newArray[i], newArray[j]] = [newArray[j], newArray[i]];
  }
  return newArray;
};

const WASTE_TYPES = [
  { value: "plastic", label: "Plastic (bottles, bags)" },
  { value: "glass", label: "Glass (bottles, jars)" },
  { value: "paper", label: "Paper / Cardboard" },
  { value: "kitchen", label: "Kitchen Waste" },
  { value: "metal", label: "Metal (cans)" },
  { value: "ewaste", label: "E-Waste" },
  { value: "cloth", label: "Clothes / Fabric" },
];

const TYPE_DISPLAY_NAMES: Record<string, string> = {
  plastic: "Plastic Waste",
  glass: "Glass Waste",
  paper: "Paper Waste",
  kitchen: "Kitchen Waste",
  metal: "Metal Waste",
  ewaste: "Electronic Waste",
  cloth: "Cloth Waste",
};

const WasteIdeaGenerator = () => {
  const [activeTab, setActiveTab] = useState("upload");
  const [uploadedImage, setUploadedImage] = useState<string | null>(null);
  const [scannedImage, setScannedImage] = useState<string | null>(null);
  const [ideas, setIdeas] = useState<CraftIdea[]>([]);
  const [detectedType, setDetectedType] = useState("");
  const [isGenerating, setIsGenerating] = useState(false);
  const [selectedIdea, setSelectedIdea] = useState<CraftIdea | null>(null);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [favorites, setFavorites] = useState<string[]>([]);
  const [aiResult, setAiResult] = useState<{ waste_type: string; confidence: number } | null>(null);

  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const resultsRef = useRef<HTMLDivElement>(null);
  const synth = window.speechSynthesis;

  // Load favorites
  useEffect(() => {
    const saved = localStorage.getItem("favoriteIdeas");
    if (saved) {
      const parsed = JSON.parse(saved);
      setFavorites(parsed.map((idea: CraftIdea) => idea.title));
    }
  }, []);

  // AI Prediction
  const predictWasteWithAI = async (imageBase64: string) => {
    try {
      const blob = await fetch(imageBase64).then(r => r.blob());
      const formData = new FormData();
      formData.append("image", blob, "waste.jpg");

      const res = await fetch("http://127.0.0.1:5000/predict", {
        method: "POST",
        body: formData,
      });

      const data = await res.json();
      setAiResult(data);

      const key = mapAIToKey(data.waste_type);
      generateIdeas(key);
    } catch (err) {
      console.error(err);
      alert("AI prediction failed. Using fallback.");
      generateIdeas("plastic");
    }
  };

  const mapAIToKey = (label: string): string => {
    const l = label.toLowerCase();

    // Plastic types
    if (l.includes("plasticbottle") || l.includes("plastic bottle")) return "plasticBottles";
    if (l.includes("plasticbag") || l.includes("plastic bag")) return "plasticBags";
    if (l.includes("plastic")) return "plastic";

    // Paper / cardboard
    if (l.includes("cardboard")) return "cardboard";
    if (l.includes("paper")) return "paper";

    // Metal
    if (l.includes("can")) return "Can";
    if (l.includes("metal")) return "metal";

    // Glass / ceramic
    if (l.includes("glass")) return "glass";
    if (l.includes("ceramic")) return "ceramic";

    // Kitchen / organic
    if (
      l.includes("kitchen") ||
      l.includes("food") ||
      l.includes("banana")
    ) return "kitchen";

    // Clothes / shoes
    if (l.includes("clothes") || l.includes("cloth")) return "clothes";
    if (l.includes("shoes") || l.includes("shoe")) return "shoes";

    // E-waste / battery
    if (l.includes("battery")) return "battery";
    if (l.includes("ewaste") || l.includes("electronic")) return "ewaste";

    // Trash / others
    if (l.includes("trash") || l.includes("garbage")) return "trash";

    // Default fallback
    return "plastic";
  };


  const generateIdeas = (typeKey: string) => {
    setIsGenerating(true);
    setIdeas([]);

    setTimeout(() => {
      const availableIdeas = wasteIdeasData[typeKey] || [];
      const selected = shuffleArray(availableIdeas).slice(0, 3);

      setDetectedType(TYPE_DISPLAY_NAMES[typeKey] || "Waste");
      setIdeas(selected);
      setIsGenerating(false);
    }, 1500);
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onloadend = () => setUploadedImage(reader.result as string);
    reader.readAsDataURL(file);
  };

  const generateFromUpload = () => {
    if (!uploadedImage) return;
    setIsGenerating(true);
    setAiResult(null);
    predictWasteWithAI(uploadedImage);
  };

  const startCamera = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: "environment" } });
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        videoRef.current.play();
      }
    } catch (err) {
      alert("Camera access denied.");
    }
  };

  const capturePhoto = () => {
    if (!videoRef.current || !canvasRef.current) return;
    const ctx = canvasRef.current.getContext("2d")!;
    canvasRef.current.width = videoRef.current.videoWidth;
    canvasRef.current.height = videoRef.current.videoHeight;
    ctx.drawImage(videoRef.current, 0, 0);
    const img = canvasRef.current.toDataURL("image/jpeg");
    setScannedImage(img);

    const stream = videoRef.current.srcObject as MediaStream;
    stream.getTracks().forEach(t => t.stop());

    setIsGenerating(true);
    setAiResult(null);
    predictWasteWithAI(img);
  };

  // Voice Narration with Indian Female Voice
  const speakIdea = (idea: CraftIdea) => {
    if (isSpeaking) {
      synth.cancel();
      setIsSpeaking(false);
      return;
    }

    const text = `
      ${idea.title}.
      ${idea.details || ""}
      Steps:
      ${idea.steps.map((step, i) => `${i + 1}. ${step}`).join(". ")}.
      ${idea.price ? `You can sell this for around ${idea.price}.` : ""}
      Happy crafting!
    `.trim();

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.rate = 0.9;
    utterance.pitch = 1.15;

    const voices = synth.getVoices();
    let voice = voices.find(v => v.lang === "en-IN" && v.name.toLowerCase().includes("female"));
    if (!voice) voice = voices.find(v => v.lang === "en-IN");
    if (!voice) voice = voices.find(v => v.lang.startsWith("en") && v.name.toLowerCase().includes("female"));
    if (voice) utterance.voice = voice;

    utterance.onstart = () => setIsSpeaking(true);
    utterance.onend = () => setIsSpeaking(false);
    utterance.onerror = () => setIsSpeaking(false);

    synth.speak(utterance);
  };

  // Favorites
  const toggleFavorite = (idea: CraftIdea) => {
    const saved = JSON.parse(localStorage.getItem("favoriteIdeas") || "[]");
    const exists = saved.find((i: CraftIdea) => i.title === idea.title);

    if (exists) {
      const filtered = saved.filter((i: CraftIdea) => i.title !== idea.title);
      localStorage.setItem("favoriteIdeas", JSON.stringify(filtered));
      setFavorites(filtered.map((i: CraftIdea) => i.title));
    } else {
      saved.push(idea);
      localStorage.setItem("favoriteIdeas", JSON.stringify(saved));
      setFavorites([...favorites, idea.title]);
    }
  };

  const isFavorite = (idea: CraftIdea) => favorites.includes(idea.title);

  useEffect(() => {
    if (ideas.length > 0 && resultsRef.current) {
      resultsRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [ideas]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-emerald-50 to-teal-50">
      <Navigation />

      <div className="container mx-auto px-4 py-12 max-w-7xl">
        {/* Hero Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center gap-3 bg-green-100 text-green-800 px-8 py-4 rounded-full text-xl font-bold mb-6 shadow-lg">
            <Sparkles className="w-8 h-8" />
            AI-Powered Upcycling Ideas
          </div>
          <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
            Turn Waste into <span className="text-green-600">Treasure</span>
          </h1>
          <p className="text-xl text-gray-700 max-w-3xl mx-auto">
            Upload or scan your waste — our AI detects it and gives you creative, profitable craft ideas!
          </p>
        </motion.div>

        {/* AI Detection Result */}
        {aiResult && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-center mb-8"
          >
            <div className="inline-flex items-center gap-4 bg-white rounded-2xl px-8 py-5 shadow-xl border-2 border-green-200">
              <Brain className="w-10 h-10 text-green-600" />
              <div>
                <p className="text-2xl font-bold text-gray-800">AI Detected:</p>
                <p className="text-3xl font-bold text-green-600">
                  {aiResult.waste_type} ({aiResult.confidence.toFixed(1)}% confidence)
                </p>
              </div>
            </div>
          </motion.div>
        )}

        {/* Input Card */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <Card className="p-10 bg-white/90 backdrop-blur shadow-2xl rounded-3xl border border-green-100">
            <Tabs value={activeTab} onValueChange={setActiveTab}>
              <TabsList className="grid w-full grid-cols-2 mb-10 h-16 text-lg font-semibold">
                <TabsTrigger value="upload" className="rounded-xl">Upload Photo</TabsTrigger>
                <TabsTrigger value="scanner" className="rounded-xl">
                  <ScanLine className="w-5 h-5 mr-2" />
                  AI Scanner
                </TabsTrigger>
              </TabsList>

              {/* Upload Tab */}
              <TabsContent value="upload" className="space-y-8">
                {!uploadedImage ? (
                  <label className="cursor-pointer block">
                    <div className="border-4 border-dashed border-green-300 rounded-3xl p-20 hover:border-green-500 hover:bg-green-50 transition-all text-center">
                      <Upload className="w-24 h-24 text-green-600 mx-auto mb-6" />
                      <p className="text-3xl font-bold text-gray-800 mb-2">Click to Upload</p>
                      <p className="text-lg text-gray-600">JPG, PNG • Max 10MB</p>
                    </div>
                    <input type="file" accept="image/*" className="hidden" onChange={handleImageUpload} />
                  </label>
                ) : (
                  <div className="space-y-8">
                    <img
                      src={uploadedImage}
                      alt="Your waste"
                      className="w-full max-h-96 object-contain rounded-3xl shadow-2xl border-4 border-green-300"
                    />
                    <div className="flex gap-6">
                      <Button
                        variant="outline"
                        size="lg"
                        onClick={() => setUploadedImage(null)}
                        className="flex-1 text-lg font-semibold"
                      >
                        Change Photo
                      </Button>
                      <Button
                        size="lg"
                        onClick={generateFromUpload}
                        disabled={isGenerating}
                        className="flex-1 bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 text-white font-bold text-xl shadow-xl gap-4"
                      >
                        {isGenerating ? (
                          <>
                            <Loader2 className="w-8 h-8 animate-spin" />
                            Analyzing...
                          </>
                        ) : (
                          <>
                            <Lightbulb className="w-8 h-8" />
                            Generate Ideas
                          </>
                        )}
                      </Button>
                    </div>
                  </div>
                )}
              </TabsContent>

              {/* Scanner Tab */}
              <TabsContent value="scanner" className="space-y-8">
                <video
                  ref={videoRef}
                  autoPlay
                  playsInline
                  muted
                  className="w-full max-h-96 rounded-3xl border-4 border-green-300 bg-black shadow-2xl object-cover"
                />
                <canvas ref={canvasRef} className="hidden" />
                <div className="flex gap-6 justify-center">
                  <Button size="lg" onClick={startCamera} className="gap-4 text-lg font-semibold">
                    <Camera className="w-7 h-7" />
                    Open Camera
                  </Button>
                  <Button
                    size="lg"
                    onClick={capturePhoto}
                    disabled={isGenerating}
                    className="gap-4 bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 text-white font-bold text-xl shadow-xl"
                  >
                    <ScanLine className="w-7 h-7" />
                    Scan Waste
                  </Button>
                </div>
              </TabsContent>
            </Tabs>
          </Card>
          <div className="my-16 px-4">
            <div className="max-w-4xl mx-auto text-center">
              <p className="text-lg sm:text-xl md:text-2xl text-gray-700 leading-relaxed mb-6">
                Don&apos;t want to turn your waste into recycled products yourself?
              </p>

              <p className="text-xl sm:text-2xl md:text-3xl font-semibold text-green-700 mb-10">
                Just want to sell it quickly?
              </p>

              <RouterLink to="/home" className="inline-block">
                <button
                  className="
          flex items-center justify-center gap-3
          bg-gradient-to-r from-orange-500 to-red-600
          hover:from-orange-600 hover:to-red-700
          text-white font-semibold
          text-base sm:text-lg md:text-xl
          py-4 sm:py-5
          px-6 sm:px-10
          rounded-full
          shadow-lg hover:shadow-xl
          transition-all duration-300
          focus:outline-none focus:ring-2 focus:ring-orange-300
        "
                >
                  <Truck className="w-5 h-5 sm:w-6 sm:h-6" />
                  <span>Sell to Kabadiwala – Get Instant Cash</span>
                </button>
              </RouterLink>
            </div>
          </div>
        </motion.div>

        {/* Loading */}
        {isGenerating && (
          <motion.div className="text-center my-20">
            <Loader2 className="w-20 h-20 text-green-600 animate-spin mx-auto mb-8" />
            <p className="text-3xl font-bold text-gray-800">AI is thinking...</p>
            <p className="text-xl text-gray-600 mt-4">Detecting waste & generating creative ideas</p>
          </motion.div>
        )}

        {/* Results */}
        {ideas.length > 0 && (
          <motion.div
            ref={resultsRef}
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-20"
          >
            <div className="text-center mb-12">
              <h2 className="text-5xl font-bold text-gray-900 mb-4">
                Creative Ideas for Your <span className="text-green-600">{detectedType}</span>
              </h2>
              <p className="text-xl text-gray-600">Click any idea to see full details</p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
              {ideas.map((idea, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.2 }}
                  whileHover={{ y: -15, scale: 1.03 }}
                  className="cursor-pointer relative group"
                  onClick={() => setSelectedIdea(idea)}
                >
                  <Card className="h-full bg-white shadow-2xl hover:shadow-3xl rounded-3xl overflow-hidden border-2 border-green-100 transition-all duration-300">
                    {idea.img && (
                      <div className="relative h-72 overflow-hidden">
                        <img
                          src={idea.img}
                          alt={idea.title}
                          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                        <div className="absolute bottom-4 left-4 text-white">
                          <h3 className="text-2xl font-bold drop-shadow-lg">{idea.title}</h3>
                          {idea.price && (
                            <p className="text-xl font-semibold drop-shadow">💰 {idea.price}</p>
                          )}
                        </div>
                      </div>
                    )}

                    <div className="p-8">
                      <ol className="space-y-4 text-gray-700">
                        {idea.steps.slice(0, 3).map((step, i) => (
                          <li key={i} className="flex items-start gap-4">
                            <span className="flex-shrink-0 w-10 h-10 bg-green-600 text-white rounded-full flex items-center justify-center font-bold text-lg">
                              {i + 1}
                            </span>
                            <span className="text-lg">{step}</span>
                          </li>
                        ))}
                        {idea.steps.length > 3 && (
                          <li className="text-green-600 font-bold ml-14">...and more steps</li>
                        )}
                      </ol>
                    </div>

                    {/* Quick Favorite Button */}
                    <Button
                      size="icon"
                      variant="ghost"
                      className="absolute top-4 right-4 bg-white/90 backdrop-blur rounded-full shadow-lg"
                      onClick={(e) => {
                        e.stopPropagation();
                        toggleFavorite(idea);
                      }}
                    >
                      <Heart
                        className={`w-7 h-7 transition-all ${isFavorite(idea) ? "fill-pink-600 text-pink-600 animate-pulse" : "text-gray-600"
                          }`}
                      />
                    </Button>
                  </Card>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}

        {/* Full Detail Modal */}
        <AnimatePresence>
          {selectedIdea && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/70 z-50 flex items-center justify-center p-4"
              onClick={() => setSelectedIdea(null)}
            >
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.9, opacity: 0 }}
                className="bg-white rounded-3xl shadow-3xl max-w-5xl w-full max-h-[95vh] overflow-y-auto"
                onClick={(e) => e.stopPropagation()}
              >
                <div className="sticky top-0 bg-white border-b border-green-100 p-6 flex items-center justify-between">
                  <h2 className="text-4xl font-bold text-gray-900">{selectedIdea.title}</h2>
                  <Button size="icon" variant="ghost" onClick={() => setSelectedIdea(null)} className="rounded-full">
                    <X className="w-8 h-8" />
                  </Button>
                </div>

                <div className="p-10">
                  {selectedIdea.img && (
                    <img
                      src={selectedIdea.img}
                      alt={selectedIdea.title}
                      className="w-full rounded-3xl shadow-2xl mb-10 max-h-96 object-contain mx-auto"
                    />
                  )}

                  {selectedIdea.price && (
                    <div className="inline-flex items-center gap-4 bg-green-100 text-green-800 px-8 py-4 rounded-full text-3xl font-bold mb-10 shadow-lg">
                      💰 {selectedIdea.price}
                    </div>
                  )}

                  {/* Detailed Instructions */}
                  <div className="mb-12 bg-green-50 rounded-3xl p-8 border-2 border-green-200">
                    <h3 className="text-3xl font-bold text-gray-900 mb-6 flex items-center gap-4">
                      <Lightbulb className="w-10 h-10 text-yellow-500" />
                      How to Make It
                    </h3>
                    <div className="text-lg text-gray-800 leading-relaxed space-y-4">
                      {selectedIdea.details.split('\n\n').map((para, i) => (
                        <p key={i}>{para}</p>
                      ))}
                    </div>
                  </div>

                  <h3 className="text-3xl font-bold text-gray-900 mb-8">Step-by-Step Guide</h3>
                  <ol className="space-y-8">
                    {selectedIdea.steps.map((step, i) => (
                      <li key={i} className="flex items-start gap-8">
                        <span className="flex-shrink-0 w-14 h-14 bg-green-600 text-white rounded-full flex items-center justify-center text-2xl font-bold shadow-lg">
                          {i + 1}
                        </span>
                        <p className="text-xl text-gray-800 pt-2 flex-1">{step}</p>
                      </li>
                    ))}
                  </ol>

                  <div className="flex flex-col sm:flex-row gap-6 mt-12">
                    <Button
                      size="lg"
                      variant={isFavorite(selectedIdea) ? "default" : "outline"}
                      className={`flex-1 gap-4 text-xl font-bold h-16 transition-all ${isFavorite(selectedIdea)
                        ? "bg-pink-600 hover:bg-pink-700 text-white shadow-xl shadow-pink-400/50 animate-pulse"
                        : "border-pink-400 text-pink-700 hover:bg-pink-50"
                        }`}
                      onClick={() => toggleFavorite(selectedIdea)}
                    >
                      <Heart className={`w-8 h-8 ${isFavorite(selectedIdea) ? "fill-current" : ""}`} />
                      {isFavorite(selectedIdea) ? "Saved to Favorites ❤️" : "Save to Favorites"}
                    </Button>

                    <Button
                      size="lg"
                      className="flex-1 gap-4 bg-green-600 hover:bg-green-700 text-white font-bold text-xl h-16 shadow-xl"
                      onClick={() => speakIdea(selectedIdea)}
                    >
                      {isSpeaking ? (
                        <>
                          <VolumeX className="w-8 h-8" />
                          Stop Listening
                        </>
                      ) : (
                        <>
                          <Volume2 className="w-8 h-8" />
                          Listen
                        </>
                      )}
                    </Button>

                    {selectedIdea.video && (
                      <Button
                        size="lg"
                        variant="outline"
                        className="flex-1 border-green-500 text-green-700 hover:bg-green-50 font-bold text-xl h-16"
                        onClick={() => window.open(selectedIdea.video, "_blank")}
                      >
                        ▶️ Watch Tutorial
                      </Button>
                    )}
                  </div>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default WasteIdeaGenerator;