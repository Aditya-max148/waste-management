import { useState, useRef, useEffect } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Sparkles, Lightbulb, Upload, Camera, Loader2, ScanLine, Volume2, VolumeX, X, Heart } from "lucide-react";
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
  { value: "plastic", label: "Plastic (bottles, bags, containers)" },
  { value: "glass", label: "Glass (bottles, jars)" },
  { value: "paper", label: "Paper / Cardboard" },
  { value: "kitchen", label: "Kitchen Waste (peels, eggshells)" },
  { value: "metal", label: "Metal (cans, tins)" },
  { value: "ewaste", label: "E-Waste (batteries, circuits)" },
  { value: "cloth", label: "Old Clothes / Fabric" },
];

const TYPE_DISPLAY_NAMES: Record<string, string> = {
  plastic: "Plastic Waste",
  glass: "Glass / Wine Bottle",
  paper: "Paper Waste",
  kitchen: "Kitchen Waste",
  metal: "Metal Waste",
  ewaste: "Electronic Waste",
  cloth: "Old Clothes / Fabric",
};

const WasteIdeaGenerator = () => {
  const [activeTab, setActiveTab] = useState("upload");
  const [uploadedImage, setUploadedImage] = useState<string | null>(null);
  const [uploadedFileName, setUploadedFileName] = useState<string>("");
  const [scannedImage, setScannedImage] = useState<string | null>(null);
  const [selectedWasteType, setSelectedWasteType] = useState<string>("");
  const [ideas, setIdeas] = useState<CraftIdea[]>([]);
  const [detectedType, setDetectedType] = useState("");
  const [isGenerating, setIsGenerating] = useState(false);
  const [showScannerSelector, setShowScannerSelector] = useState(false);
  const [selectedIdea, setSelectedIdea] = useState<CraftIdea | null>(null);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [voicesLoaded, setVoicesLoaded] = useState(false);
  const [favorites, setFavorites] = useState<string[]>([]);

  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const resultsRef = useRef<HTMLDivElement>(null);
  const synth = window.speechSynthesis;

  // Load favorites from localStorage
  useEffect(() => {
    const saved = localStorage.getItem("favoriteIdeas");
    if (saved) {
      const parsed = JSON.parse(saved);
      setFavorites(parsed.map((idea: CraftIdea) => idea.title));
    }
  }, []);

  // Load voices properly
  useEffect(() => {
    const loadVoices = () => {
      const voices = synth.getVoices();
      if (voices.length > 0) {
        setVoicesLoaded(true);
      }
    };

    loadVoices();
    synth.onvoiceschanged = loadVoices;

    return () => {
      synth.onvoiceschanged = null;
    };
  }, []);

  const detectWasteTypeFromName = (name: string): string => {
    const lower = name.toLowerCase();
    if (lower.includes("plastic")) return "plastic";
    if (lower.includes("glass") || lower.includes("bottle") || lower.includes("wine")) return "glass";
    if (lower.includes("paper") || lower.includes("cardboard")) return "paper";
    if (lower.includes("kitchen") || lower.includes("organic") || lower.includes("food")) return "kitchen";
    if (lower.includes("metal") || lower.includes("tin") || lower.includes("aluminium")) return "metal";
    if (lower.includes("ewaste") || lower.includes("battery") || lower.includes("circuit")) return "ewaste";
    if (lower.includes("cloth") || lower.includes("fabric") || lower.includes("jeans")) return "cloth";
    return "unknown";
  };

  const startCamera = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: "environment" } });
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        videoRef.current.play();
      }
    } catch (err) {
      alert("Camera access denied. Please allow permission.");
    }
  };

  const capturePhoto = () => {
    if (videoRef.current && canvasRef.current) {
      const ctx = canvasRef.current.getContext("2d");
      if (ctx) {
        canvasRef.current.width = videoRef.current.videoWidth;
        canvasRef.current.height = videoRef.current.videoHeight;
        ctx.drawImage(videoRef.current, 0, 0);
        const dataUrl = canvasRef.current.toDataURL("image/jpeg");
        setScannedImage(dataUrl);
        setShowScannerSelector(true);

        const stream = videoRef.current.srcObject as MediaStream;
        stream?.getTracks().forEach(t => t.stop());
        videoRef.current.srcObject = null;
      }
    }
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setUploadedFileName(file.name);
      const reader = new FileReader();
      reader.onloadend = () => setUploadedImage(reader.result as string);
      reader.readAsDataURL(file);
    }
  };

  const generateIdeas = (typeKey: string) => {
    setIsGenerating(true);
    setIdeas([]);

    setTimeout(() => {
      const availableIdeas = wasteIdeasData[typeKey] || [];

      let selectedIdeas: CraftIdea[] = [];
      let displayType = TYPE_DISPLAY_NAMES[typeKey] || "Mixed Waste";

      if (availableIdeas.length > 0) {
        const shuffled = shuffleArray(availableIdeas);
        selectedIdeas = shuffled.slice(0, Math.min(3, shuffled.length));
      } else {
        selectedIdeas = [{
          title: "DIY Creative Wall Art",
          steps: ["Sort pieces", "Glue shapes", "Frame"],
          details: "A simple and fun project to turn waste into beautiful art for your home.",
          price: "₹120–₹250",
          img: "https://cdn.pixabay.com/photo/2022/03/05/14/16/craft-7049336_1280.jpg",
          video: "https://www.youtube.com/watch?v=o9X5E9OQnJE",
        }];
      }

      setDetectedType(displayType);
      setIdeas(selectedIdeas);
      setIsGenerating(false);
    }, 2000);
  };

  const generateFromUpload = () => {
    const type = detectWasteTypeFromName(uploadedFileName);
    generateIdeas(type);
  };

  const generateFromScanner = () => {
    if (!selectedWasteType) {
      alert("Please select the waste type!");
      return;
    }
    generateIdeas(selectedWasteType);
  };

  const resetScanner = () => {
    setScannedImage(null);
    setShowScannerSelector(false);
    setSelectedWasteType("");
    setIdeas([]);
  };

  // Fixed Voice Narration with Play/Stop + Indian Female Voice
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

    const applyVoice = () => {
      const voices = synth.getVoices();
      let selectedVoice = null;

      selectedVoice = voices.find(v => 
        v.lang === "en-IN" && 
        v.name.toLowerCase().includes("female")
      );

      if (!selectedVoice) {
        selectedVoice = voices.find(v => v.lang === "en-IN" && v.name.includes("Google"));
      }

      if (!selectedVoice) {
        selectedVoice = voices.find(v => v.lang === "en-IN");
      }

      if (!selectedVoice) {
        selectedVoice = voices.find(v => 
          v.lang.startsWith("en") && 
          v.name.toLowerCase().includes("female")
        );
      }

      if (selectedVoice) {
        utterance.voice = selectedVoice;
      }
    };

    if (voicesLoaded) {
      applyVoice();
      synth.speak(utterance);
    } else {
      // Wait for voices to load
      const interval = setInterval(() => {
        if (synth.getVoices().length > 0) {
          clearInterval(interval);
          setVoicesLoaded(true);
          applyVoice();
          synth.speak(utterance);
        }
      }, 100);
    }

    utterance.onstart = () => setIsSpeaking(true);
    utterance.onend = () => setIsSpeaking(false);
    utterance.onerror = () => setIsSpeaking(false);
  };

  // Favorites with Glow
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
      resultsRef.current.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, [ideas]);

  return (
    <div className="min-h-screen bg-gradient-to-b from-green-50/50 to-white">
      <Navigation />

      <div className="container mx-auto px-4 py-12 max-w-6xl">
        {/* Header */}
        <motion.div className="text-center mb-12">
          <div className="inline-flex items-center gap-3 bg-green-100 text-green-800 px-6 py-3 rounded-full text-lg font-semibold mb-6">
            <Sparkles className="w-6 h-6" />
            AI-Powered Craft Ideas
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Turn Waste into Wonderful Creations
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Upload quickly or use Smart Scanner for precise results!
          </p>
        </motion.div>

        {/* Tabs */}
        <motion.div>
          <Card className="p-10 bg-white shadow-2xl rounded-3xl border border-green-100">
            <div className="max-w-4xl mx-auto">
              <Tabs value={activeTab} onValueChange={setActiveTab}>
                <TabsList className="grid w-full grid-cols-2 mb-10">
                  <TabsTrigger value="upload">Quick Upload</TabsTrigger>
                  <TabsTrigger value="scanner">
                    <ScanLine className="w-5 h-5 mr-2" />
                    Smart Scanner
                  </TabsTrigger>
                </TabsList>

                {/* Quick Upload Tab */}
                <TabsContent value="upload" className="space-y-8">
                  {!uploadedImage ? (
                    <label className="cursor-pointer block">
                      <div className="border-4 border-dashed border-green-200 rounded-3xl p-16 hover:border-green-400 hover:bg-green-50 text-center transition-all">
                        <Upload className="w-20 h-20 text-green-600 mx-auto mb-4" />
                        <p className="text-2xl font-semibold text-gray-800 mb-2">Click to Upload Image</p>
                        <p className="text-gray-600">JPG, PNG or GIF • Max 10MB</p>
                      </div>
                      <input type="file" accept="image/*" className="hidden" onChange={handleImageUpload} />
                    </label>
                  ) : (
                    <div className="space-y-6">
                      <img
                        src={uploadedImage}
                        alt="Uploaded waste"
                        className="w-full max-h-96 object-contain rounded-2xl shadow-lg border-4 border-green-300"
                      />
                      <div className="flex gap-4">
                        <Button variant="outline" onClick={() => { setUploadedImage(null); setUploadedFileName(""); }} className="flex-1">
                          Change Photo
                        </Button>
                        <Button
                          onClick={generateFromUpload}
                          className="flex-1 bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 text-white font-bold py-6 text-xl shadow-xl rounded-2xl gap-4"
                        >
                          <Lightbulb className="w-8 h-8" />
                          Generate Ideas
                        </Button>
                      </div>
                    </div>
                  )}
                </TabsContent>

                {/* Smart Scanner Tab */}
                <TabsContent value="scanner" className="space-y-8">
                  {!scannedImage && !showScannerSelector ? (
                    <>
                      <video
                        ref={videoRef}
                        autoPlay
                        playsInline
                        muted
                        className="w-full max-h-96 rounded-2xl border-4 border-green-300 bg-black shadow-2xl"
                      />
                      <div className="flex gap-6 justify-center">
                        <Button size="lg" onClick={startCamera} className="gap-3">
                          <Camera className="w-6 h-6" />
                          Open Camera
                        </Button>
                        <Button
                          size="lg"
                          onClick={capturePhoto}
                          className="bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 gap-3"
                        >
                          <ScanLine className="w-6 h-6" />
                          Scan Waste
                        </Button>
                      </div>
                      <canvas ref={canvasRef} className="hidden" />
                    </>
                  ) : showScannerSelector ? (
                    <div className="space-y-8">
                      <div className="text-center">
                        <h3 className="text-2xl font-bold text-gray-900 mb-4">
                          Great scan! Now select the waste type:
                        </h3>
                        <p className="text-lg text-gray-600 mb-8">
                          This ensures the most accurate and relevant craft ideas.
                        </p>
                      </div>

                      <img
                        src={scannedImage}
                        alt="Scanned waste"
                        className="w-full max-h-96 object-contain rounded-2xl shadow-lg border-4 border-green-300"
                      />

                      <Select value={selectedWasteType} onValueChange={setSelectedWasteType}>
                        <SelectTrigger className="w-full h-16 text-lg">
                          <SelectValue placeholder="Choose waste type" />
                        </SelectTrigger>
                        <SelectContent>
                          {WASTE_TYPES.map(type => (
                            <SelectItem key={type.value} value={type.value}>
                              {type.label}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>

                      <div className="flex gap-4">
                        <Button variant="outline" onClick={resetScanner} className="flex-1">
                          Rescan
                        </Button>
                        <Button
                          onClick={generateFromScanner}
                          disabled={!selectedWasteType || isGenerating}
                          className="flex-1 bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 text-white font-bold py-6 text-xl shadow-xl rounded-2xl gap-4"
                        >
                          {isGenerating ? (
                            <Loader2 className="w-8 h-8 animate-spin" />
                          ) : (
                            <Lightbulb className="w-8 h-8" />
                          )}
                          Generate Ideas
                        </Button>
                      </div>
                    </div>
                  ) : null}
                </TabsContent>
              </Tabs>
            </div>
          </Card>
        </motion.div>

        {/* Loading */}
        {isGenerating && (
          <motion.div className="text-center my-20">
            <Loader2 className="w-16 h-16 text-green-600 animate-spin mx-auto mb-6" />
            <p className="text-2xl text-gray-700">Crafting brilliant upcycling ideas for you...</p>
          </motion.div>
        )}

        {/* Results */}
        {ideas.length > 0 && (
          <motion.div ref={resultsRef} className="mt-20">
            <div className="text-center mb-12">
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
                Creative Ideas for Your <span className="text-green-600">{detectedType}</span>
              </h2>
              <p className="text-xl text-gray-600">Click any idea to view full details!</p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
              {ideas.map((idea, index) => (
                <motion.div
                  key={index}
                  whileHover={{ y: -12 }}
                  className="cursor-pointer relative"
                  onClick={() => setSelectedIdea(idea)}
                >
                  <Card className="h-full bg-white shadow-2xl hover:shadow-3xl rounded-3xl overflow-hidden border border-green-100 transition-all">
                    {idea.img && (
                      <div className="relative h-64 overflow-hidden">
                        <img
                          src={idea.img}
                          alt={idea.title}
                          className="w-full h-full object-cover hover:scale-110 transition-transform duration-700"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
                      </div>
                    )}

                    <div className="p-6">
                      <h3 className="text-2xl font-bold text-gray-900 mb-3">{idea.title}</h3>

                      {idea.price && (
                        <div className="inline-flex items-center gap-2 bg-green-100 text-green-800 px-4 py-2 rounded-full text-lg font-semibold mb-4">
                          💰 {idea.price}
                        </div>
                      )}

                      <ol className="space-y-2 text-gray-700 text-sm">
                        {idea.steps.slice(0, 3).map((step, i) => (
                          <li key={i} className="flex items-center gap-3">
                            <span className="w-6 h-6 bg-green-600 text-white rounded-full flex items-center justify-center text-xs font-bold">
                              {i + 1}
                            </span>
                            <span>{step}</span>
                          </li>
                        ))}
                        {idea.steps.length > 3 && (
                          <li className="text-green-700 font-medium ml-9">...and more</li>
                        )}
                      </ol>
                    </div>

                    {/* Favorite Heart on Card */}
                    <div className="absolute top-4 right-4">
                      <Button
                        size="icon"
                        variant="ghost"
                        className={`rounded-full bg-white/80 backdrop-blur-sm shadow-lg transition-all ${
                          isFavorite(idea)
                            ? "text-pink-600 shadow-pink-300/50"
                            : "text-gray-400"
                        } hover:scale-110`}
                        onClick={(e) => {
                          e.stopPropagation();
                          toggleFavorite(idea);
                        }}
                      >
                        <Heart
                          className={`w-6 h-6 transition-all ${
                            isFavorite(idea) ? "fill-current animate-pulse" : ""
                          }`}
                        />
                      </Button>
                    </div>
                  </Card>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}

        {/* Full Idea Modal */}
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
                className="bg-white rounded-3xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto"
                onClick={(e) => e.stopPropagation()}
              >
                <div className="sticky top-0 bg-white border-b border-green-100 p-6 flex items-center justify-between">
                  <h2 className="text-3xl font-bold text-gray-900">{selectedIdea.title}</h2>
                  <Button
                    size="icon"
                    variant="ghost"
                    onClick={() => setSelectedIdea(null)}
                    className="rounded-full"
                  >
                    <X className="w-6 h-6" />
                  </Button>
                </div>

                <div className="p-8">
                  {selectedIdea.img && (
                    <img
                      src={selectedIdea.img}
                      alt={selectedIdea.title}
                      className="w-full rounded-2xl shadow-lg mb-8 max-h-96 object-contain mx-auto"
                    />
                  )}

                  {selectedIdea.price && (
                    <div className="inline-flex items-center gap-3 bg-green-100 text-green-800 px-6 py-3 rounded-full text-2xl font-bold mb-8">
                      💰 {selectedIdea.price}
                    </div>
                  )}

                  {/* Detailed Instructions */}
                  <div className="mb-12">
                    <h3 className="text-2xl font-bold text-gray-900 mb-6">How to Make It</h3>
                    <div className="prose prose-lg max-w-none text-gray-700 leading-relaxed">
                      {selectedIdea.details}
                    </div>
                  </div>

                  <h3 className="text-2xl font-bold text-gray-900 mb-6">Step-by-Step Guide</h3>
                  <ol className="space-y-6">
                    {selectedIdea.steps.map((step, i) => (
                      <li key={i} className="flex items-start gap-6">
                        <span className="flex-shrink-0 w-12 h-12 bg-green-600 text-white rounded-full flex items-center justify-center text-xl font-bold">
                          {i + 1}
                        </span>
                        <p className="text-lg text-gray-700 pt-2">{step}</p>
                      </li>
                    ))}
                  </ol>

                  <div className="flex gap-4 mt-12">
                    <Button
                      size="lg"
                      variant={isFavorite(selectedIdea) ? "default" : "outline"}
                      className={`flex-1 gap-3 font-bold transition-all ${
                        isFavorite(selectedIdea)
                          ? "bg-pink-600 hover:bg-pink-700 text-white shadow-lg shadow-pink-300/50 animate-pulse"
                          : "border-pink-400 text-pink-700 hover:bg-pink-50"
                      }`}
                      onClick={() => toggleFavorite(selectedIdea)}
                    >
                      <Heart
                        className={`w-6 h-6 transition-all ${
                          isFavorite(selectedIdea) ? "fill-current" : ""
                        }`}
                      />
                      {isFavorite(selectedIdea) ? "Saved to Favorites ❤️" : "Save to Favorites"}
                    </Button>

                    <Button
                      size="lg"
                      className="flex-1 gap-3 bg-green-600 hover:bg-green-700 font-bold"
                      onClick={() => speakIdea(selectedIdea)}
                      disabled={!voicesLoaded}
                    >
                      {isSpeaking ? (
                        <>
                          <VolumeX className="w-6 h-6" />
                          Stop Listening
                        </>
                      ) : (
                        <>
                          <Volume2 className="w-6 h-6" />
                          Listen (Indian Female Voice)
                        </>
                      )}
                    </Button>

                    {selectedIdea.video && (
                      <Button
                        size="lg"
                        variant="outline"
                        className="flex-1 border-green-400 text-green-700 hover:bg-green-50 font-bold"
                        onClick={() => window.open(selectedIdea.video, "_blank")}
                      >
                        ▶️ Watch Video Tutorial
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