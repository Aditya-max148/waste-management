import Navigation from "@/components/Navigation";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { MessageCircle, Send, Bot, Loader2, Image as ImageIcon, X } from "lucide-react";
import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import OpenAI from "openai";

const openai = new OpenAI({
  apiKey: import.meta.env.VITE_XAI_API_KEY,
  baseURL: "https://api.x.ai/v1",
  dangerouslyAllowBrowser: true, // Demo only — use backend in production
});

const SYSTEM_PROMPT = `You are Trash2Treasure AI — a friendly, expert assistant that helps users turn household waste into valuable crafts.

When a user uploads a photo:
- Identify the waste type(s) accurately
- Suggest 2–3 creative upcycling ideas
- Include simple steps, materials needed, estimated time, and potential selling price
- Mention eco-impact (e.g., CO₂ saved, plastic diverted)
- Be encouraging and fun 🌿✨

Always respond clearly and actionably.`;

const QUICK_QUESTIONS = [
  "What can I make from plastic bottles?",
  "Ideas for old cardboard boxes?",
  "How to upcycle glass jars?",
  "Best crafts for beginners?",
  "How much can I earn from recycled crafts?",
];

const Chat = () => {
  const [messages, setMessages] = useState<{ role: "user" | "assistant"; content: string; image?: string }[]>([
    {
      role: "assistant",
      content: "Hello! I'm Trash2Treasure AI, powered by Grok from xAI.\n\nUpload a photo of your waste, or ask me anything about recycling and crafts! 📸🌿",
    },
  ]);
  const [input, setInput] = useState("");
  const [uploadedImage, setUploadedImage] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });

  useEffect(() => {
    if (messages.length > 1) scrollToBottom();
  }, [messages]);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onloadend = () => {
      const base64 = reader.result as string;
      setUploadedImage(base64);
      setMessages(prev => [...prev, { role: "user", content: "Here's a photo of my waste:", image: base64 }]);
      analyzeImage(base64);
    };
    reader.readAsDataURL(file);
  };

  const analyzeImage = async (base64Image: string) => {
    setIsLoading(true);

    try {
      const stream = await openai.chat.completions.create({
        model: "grok-beta",
        messages: [
          { role: "system", content: SYSTEM_PROMPT },
          ...messages.map(m => ({ role: m.role, content: m.content })),
          {
            role: "user",
            content: [
              { type: "text", text: "Analyze this waste photo and give me creative upcycling ideas." },
              { type: "image_url", image_url: { url: base64Image } },
            ],
          },
        ],
        stream: true,
        temperature: 0.8,
        max_tokens: 1000,
      });

      setMessages(prev => [...prev, { role: "assistant", content: "" }]);

      let assistantContent = "";
      for await (const chunk of stream) {
        const text = chunk.choices[0]?.delta?.content || "";
        if (text) {
          assistantContent += text;
          setMessages(prev => {
            const updated = [...prev];
            updated[updated.length - 1].content = assistantContent;
            return updated;
          });
        }
      }
    } catch (error) {
      console.error("Vision API error:", error);
      setMessages(prev => [
        ...prev,
        { role: "assistant", content: "I couldn't analyze the image right now. Please try again or describe the waste! 🌱" },
      ]);
    } finally {
      setIsLoading(false);
      setUploadedImage(null);
    }
  };

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMsg = input.trim();
    setMessages(prev => [...prev, { role: "user", content: userMsg }]);
    setInput("");
    setIsLoading(true);

    try {
      const stream = await openai.chat.completions.create({
        model: "grok-beta",
        messages: [
          { role: "system", content: SYSTEM_PROMPT },
          ...messages.map(m => ({ role: m.role, content: m.content })),
          { role: "user", content: userMsg },
        ],
        stream: true,
        temperature: 0.8,
        max_tokens: 1000,
      });

      setMessages(prev => [...prev, { role: "assistant", content: "" }]);

      let assistantContent = "";
      for await (const chunk of stream) {
        const text = chunk.choices[0]?.delta?.content || "";
        if (text) {
          assistantContent += text;
          setMessages(prev => {
            const updated = [...prev];
            updated[updated.length - 1].content = assistantContent;
            return updated;
          });
        }
      }
    } catch (error) {
      setMessages(prev => [
        ...prev,
        { role: "assistant", content: "Oops! Connection issue. Try again in a moment. 🌿" },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-green-50/50 to-white">
      <Navigation />

      <div className="container mx-auto px-4 py-12 max-w-5xl">
        {/* Header */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-12">
          <div className="inline-flex items-center gap-4 bg-green-100 text-green-800 px-8 py-4 rounded-full text-lg font-semibold mb-6">
            <MessageCircle className="w-7 h-7" />
            Powered by Grok (xAI)
          </div>
          <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
            Chat with Trash2Treasure AI
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Upload a photo of your waste or ask questions — get instant craft ideas!
          </p>
        </motion.div>

        {/* Chat Card */}
        <Card className="bg-white shadow-2xl rounded-3xl border border-green-100 overflow-hidden">
          <div className="h-96 md:h-[600px] overflow-y-auto p-6 md:p-8 space-y-6">
            <AnimatePresence>
              {messages.map((msg, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
                >
                  <div
                    className={`max-w-md md:max-w-lg rounded-3xl shadow-lg overflow-hidden ${
                      msg.role === "user"
                        ? "bg-gradient-to-r from-green-600 to-emerald-600 text-white"
                        : "bg-gray-50 border border-green-100 text-gray-800"
                    }`}
                  >
                    {msg.image && (
                      <div className="relative">
                        <img src={msg.image} alt="Uploaded waste" className="w-full h-64 object-cover" />
                        <button
                          onClick={() => setMessages(prev => prev.filter((_, idx) => idx !== i))}
                          className="absolute top-2 right-2 bg-black/50 hover:bg-black/70 text-white rounded-full p-1"
                        >
                          <X className="w-4 h-4" />
                        </button>
                      </div>
                    )}
                    <div className={msg.image ? "px-6 py-4" : "px-6 py-4"}>
                      {msg.role === "assistant" && (
                        <div className="flex items-center gap-3 mb-3">
                          <div className="w-10 h-10 bg-gradient-to-br from-green-600 to-emerald-600 rounded-2xl flex items-center justify-center">
                            <Bot className="w-6 h-6 text-white" />
                          </div>
                          <span className="font-bold text-green-700">Trash2Treasure AI</span>
                        </div>
                      )}
                      <p className="text-lg leading-relaxed whitespace-pre-wrap">{msg.content}</p>
                    </div>
                  </div>
                </motion.div>
              ))}

              {isLoading && (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex justify-start">
                  <div className="bg-gray-50 border border-green-100 px-6 py-4 rounded-3xl shadow-lg flex items-center gap-3">
                    <div className="w-10 h-10 bg-gradient-to-br from-green-600 to-emerald-600 rounded-2xl flex items-center justify-center">
                      <Bot className="w-6 h-6 text-white" />
                    </div>
                    <div className="flex items-center gap-2">
                      <Loader2 className="w-5 h-5 text-green-600 animate-spin" />
                      <span className="text-gray-600">Analyzing...</span>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
            <div ref={messagesEndRef} />
          </div>

          {/* Input + Upload */}
          <div className="border-t-2 border-green-100 p-6 md:p-8 bg-white">
            <div className="flex flex-col gap-4">
              {/* Upload Button */}
              <div className="flex justify-center">
                <Button
                  variant="outline"
                  size="lg"
                  onClick={() => fileInputRef.current?.click()}
                  disabled={isLoading}
                  className="gap-3 border-2 border-green-300 hover:bg-green-50"
                >
                  <ImageIcon className="w-6 h-6 text-green-600" />
                  Upload Waste Photo
                </Button>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  onChange={handleImageUpload}
                  className="hidden"
                />
              </div>

              {/* Text Input */}
              <div className="flex gap-4">
                <Input
                  value={input}
                  onChange={e => setInput(e.target.value)}
                  onKeyDown={e => e.key === "Enter" && !e.shiftKey && handleSend()}
                  placeholder="Or type your question..."
                  className="flex-1 h-14 text-lg rounded-2xl border-green-200 focus:border-green-500"
                  disabled={isLoading}
                />
                <Button
                  onClick={handleSend}
                  size="lg"
                  disabled={!input.trim() || isLoading}
                  className="bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 text-white font-bold px-8 py-4 text-lg shadow-xl rounded-2xl gap-3"
                >
                  <Send className="w-6 h-6" />
                  Send
                </Button>
              </div>
            </div>
          </div>
        </Card>

        {/* Quick Questions */}
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} className="mt-10">
          <Card className="p-8 bg-gradient-to-r from-green-50 to-emerald-50 border-2 border-green-200 rounded-3xl">
            <p className="text-2xl font-bold text-gray-900 mb-6">Popular questions</p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {QUICK_QUESTIONS.map((q, i) => (
                <Button
                  key={i}
                  variant="outline"
                  className="justify-start text-left py-4 px-6 text-lg border-green-300 hover:bg-green-100"
                  onClick={() => setInput(q)}
                  disabled={isLoading}
                >
                  {q}
                </Button>
              ))}
            </div>
          </Card>
        </motion.div>

        <div className="text-center mt-12 text-gray-600 text-lg">
          Powered by <strong>Grok</strong> from xAI • Built for Trash2Treasure 🌍
        </div>
      </div>
    </div>
  );
};

export default Chat;