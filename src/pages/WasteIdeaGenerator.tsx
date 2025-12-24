import { useState, useRef, useEffect } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Sparkles, Lightbulb, Upload, Loader2 } from "lucide-react";
import Navigation from "@/components/Navigation";
import { motion } from "framer-motion";
import { wasteIdeasData, CraftIdea } from "@/data/ideasData";

// Utility shuffle
const shuffleArray = <T,>(array: T[]): T[] => {
    const newArray = [...array];
    for (let i = newArray.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [newArray[i], newArray[j]] = [newArray[j], newArray[i]];
    }
    return newArray;
};

const WasteIdeaGenerator = () => {
    const [image, setImage] = useState<string | null>(null);
    const [fileName, setFileName] = useState("");
    const [ideas, setIdeas] = useState<CraftIdea[]>([]);
    const [detectedType, setDetectedType] = useState("");
    const [isGenerating, setIsGenerating] = useState(false);

    const resultsRef = useRef<HTMLDivElement>(null);

    const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            setFileName(file.name.toLowerCase());
            const reader = new FileReader();
            reader.onloadend = () => setImage(reader.result as string);
            reader.readAsDataURL(file);
        }
    };

    const detectWasteType = (name: string): string => {
        if (!name) return "unknown";
        if (name.includes("plastic")) return "plastic";
        if (name.includes("glass") || name.includes("bottle") || name.includes("wine")) return "glass";
        if (name.includes("paper") || name.includes("cardboard")) return "paper";
        if (name.includes("kitchen") || name.includes("organic") || name.includes("food")) return "kitchen";
        if (name.includes("metal") || name.includes("tin") || name.includes("aluminium")) return "metal";
        if (name.includes("ewaste") || name.includes("battery") || name.includes("circuit")) return "ewaste";
        if (name.includes("cloth") || name.includes("fabric") || name.includes("jeans")) return "cloth";
        return "unknown";
    };

    const generateIdeas = () => {
        if (!image) return;

        setIsGenerating(true);
        setIdeas([]);

        setTimeout(() => {
            const typeKey = detectWasteType(fileName);
            const availableIdeas = wasteIdeasData[typeKey] || [];

            let selectedIdeas: CraftIdea[] = [];
            let displayType = "Mixed Waste";

            if (availableIdeas.length > 0) {
                const shuffled = shuffleArray(availableIdeas);
                selectedIdeas = shuffled.slice(0, Math.min(3, shuffled.length));
                displayType =
                    typeKey === "plastic" ? "Plastic Waste" :
                        typeKey === "glass" ? "Glass / Wine Bottle" :
                            typeKey === "paper" ? "Paper Waste" :
                                typeKey === "kitchen" ? "Kitchen Waste" :
                                    typeKey === "metal" ? "Metal Waste" :
                                        typeKey === "ewaste" ? "Electronic Waste" :
                                            typeKey === "cloth" ? "Old Clothes / Fabric" : "Mixed Waste";
            } else {
                selectedIdeas = [{
                    title: "DIY Creative Wall Art",
                    steps: ["Sort pieces", "Glue shapes", "Frame"],
                    price: "₹120–₹250",
                    details: `Take your plastic bottle and give it a gentle squeeze to create a unique shape - you can make it straight, curved, or even a bit squished for artistic effect. The more creative the shape, the more beautiful your lamp will be! Clean it thoroughly inside and out, then let it dry completely.

      Now for the magical part - the lights! You'll need a string of fairy LED lights (battery-operated ones work best for beginners). Carefully feed the string through the bottle, starting from the bottom and working your way up. Let the battery pack sit outside or tuck it inside if you prefer a cleaner look. Arrange the lights so they spread out nicely inside your bottle.

      Time to make it sparkle! Use paint, glitter, or colored tape to decorate the outside. Try painting patterns, wrapping with twine, or even adding small stickers for a personal touch. When you're happy with your creation, simply turn on the lights and watch your room transform. This lamp not only looks amazing but also uses very little electricity - perfect for sustainable lighting that lasts all night long.`,
                    img: "https://cdn.pixabay.com/photo/2022/03/05/14/16/craft-7049336_1280.jpg",
                    video: "https://www.youtube.com/watch?v=o9X5E9OQnJE",
                }];
            }

            setDetectedType(displayType);
            setIdeas(selectedIdeas);
            setIsGenerating(false);
        }, 2000);
    };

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
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    className="text-center mb-12"
                >
                    <div className="inline-flex items-center gap-3 bg-green-100 text-green-800 px-6 py-3 rounded-full text-lg font-semibold mb-6">
                        <Sparkles className="w-6 h-6" />
                        AI-Powered Craft Ideas
                    </div>
                    <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
                        Turn Waste into Wonderful Creations
                    </h1>
                    <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                        Upload a photo of your waste and discover creative, profitable upcycling ideas instantly!
                    </p>
                </motion.div>

                {/* Upload Section */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                >
                    <Card className="p-10 bg-white shadow-2xl rounded-3xl border border-green-100">
                        <div className="max-w-md mx-auto text-center">
                            {!image ? (
                                <label className="cursor-pointer block">
                                    <div className="border-4 border-dashed border-green-200 rounded-3xl p-12 hover:border-green-400 hover:bg-green-50 transition-all duration-300">
                                        <Upload className="w-16 h-16 text-green-600 mx-auto mb-4" />
                                        <p className="text-xl font-semibold text-gray-800 mb-2">Click to Upload Image</p>
                                        <p className="text-gray-600">JPG, PNG or GIF • Max 10MB</p>
                                    </div>
                                    <input type="file" accept="image/*" className="hidden" onChange={handleImageUpload} />
                                </label>
                            ) : (
                                <div className="space-y-6">
                                    <div className="relative">
                                        <img
                                            src={image}
                                            alt="Your uploaded waste"
                                            className="w-full max-h-96 object-contain rounded-2xl shadow-lg border-2 border-green-200"
                                        />
                                    </div>

                                    <Button
                                        onClick={generateIdeas}
                                        size="lg"
                                        disabled={isGenerating}
                                        className="w-full bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 text-white font-bold py-7 text-xl shadow-xl hover:shadow-2xl rounded-2xl gap-3 group disabled:opacity-80"
                                    >
                                        {isGenerating ? (
                                            <>
                                                <Loader2 className="w-6 h-6 animate-spin" />
                                                Generating Ideas...
                                            </>
                                        ) : (
                                            <>
                                                <Lightbulb className="w-6 h-6 group-hover:rotate-12 transition-transform" />
                                                Generate Creative Ideas
                                            </>
                                        )}
                                    </Button>
                                </div>
                            )}
                        </div>
                    </Card>
                </motion.div>

                {/* Loading */}
                {isGenerating && (
                    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center my-16">
                        <Loader2 className="w-12 h-12 text-green-600 animate-spin mx-auto mb-4" />
                        <p className="text-xl text-gray-700">Analyzing your waste and crafting brilliant ideas...</p>
                    </motion.div>
                )}

                {/* Results */}
                {ideas.length > 0 && (
                    <motion.div
                        ref={resultsRef}
                        initial={{ opacity: 0, y: 40 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                        className="mt-20"
                    >
                        <div className="text-center mb-10">
                            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">
                                Creative Ideas for Your <span className="text-green-600">{detectedType}</span>
                            </h2>
                            <p className="text-xl text-gray-600">Here are 3 inspiring ways to upcycle it!</p>
                        </div>

                        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                            {ideas.map((idea, index) => (
                                <motion.div
                                    key={index}
                                    initial={{ opacity: 0, y: 30 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ duration: 0.6, delay: index * 0.2 }}
                                    whileHover={{ y: -10 }}
                                >
                                    <Card className="h-full bg-white shadow-xl hover:shadow-2xl rounded-3xl overflow-hidden border border-green-100 flex flex-col">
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

                                        <div className="p-6 flex-1 flex flex-col justify-between">
                                            <div>
                                                <h3 className="text-2xl font-bold text-gray-900 mb-3">{idea.title}</h3>

                                                {idea.price && (
                                                    <div className="inline-flex items-center gap-2 bg-green-100 text-green-800 px-4 py-2 rounded-full text-lg font-semibold mb-4">
                                                        Money {idea.price}
                                                    </div>
                                                )}

                                                <ol className="space-y-3 text-gray-700">
                                                    {idea.steps.map((step, i) => (
                                                        <li key={i} className="flex items-start gap-3">
                                                            <span className="flex-shrink-0 w-7 h-7 bg-green-600 text-white rounded-full flex items-center justify-center text-sm font-bold">
                                                                {i + 1}
                                                            </span>
                                                            <span>{step}</span>
                                                        </li>
                                                    ))}
                                                </ol>
                                            </div>

                                            {idea.video && (
                                                <Button
                                                    variant="outline"
                                                    className="mt-6 w-full border-green-300 text-green-700 hover:bg-green-50"
                                                    onClick={() => window.open(idea.video, "_blank")}
                                                >
                                                    Play Watch Tutorial Video
                                                </Button>
                                            )}
                                        </div>
                                    </Card>
                                </motion.div>
                            ))}
                        </div>
                    </motion.div>
                )}
            </div>
        </div>
    );
};

export default WasteIdeaGenerator;