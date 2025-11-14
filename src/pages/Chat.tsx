import Navigation from "@/components/Navigation";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { MessageCircle, Send } from "lucide-react";
import { useState } from "react";

const Chat = () => {
  const [messages, setMessages] = useState([
    {
      role: "assistant",
      content: "👋 Hi! I'm your AI Eco Assistant. I can help you find creative ways to recycle, suggest eco-friendly activities, or answer questions about waste management. How can I help you today?",
    },
  ]);
  const [input, setInput] = useState("");

  const handleSend = () => {
    if (!input.trim()) return;
    
    setMessages([...messages, { role: "user", content: input }]);
    setInput("");
    
    // Simulate AI response
    setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content: "That's a great question! Based on your recent scans, I recommend turning those plastic bottles into a vertical garden. It's eco-friendly and adds greenery to your home! Would you like step-by-step instructions?",
        },
      ]);
    }, 1000);
  };

  return (
    <div className="min-h-screen">
      <Navigation />
      
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          <div className="mb-8">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-primary flex items-center justify-center brutalist-border">
                <MessageCircle className="w-6 h-6 text-primary-foreground" />
              </div>
              <div>
                <h2 className="text-4xl font-bold">AI Chat Assistant</h2>
                <p className="text-xl text-muted-foreground">Ask me anything about eco-friendly living</p>
              </div>
            </div>
          </div>

          {/* Chat Container */}
          <Card className="brutalist-border-thick brutalist-shadow mb-4">
            {/* Messages Area */}
            <div className="h-[500px] overflow-y-auto p-6 space-y-4">
              {messages.map((message, index) => (
                <div
                  key={index}
                  className={`flex ${message.role === "user" ? "justify-end" : "justify-start"}`}
                >
                  <div
                    className={`max-w-[80%] p-4 brutalist-border ${
                      message.role === "user"
                        ? "bg-primary text-primary-foreground"
                        : "bg-card"
                    }`}
                  >
                    {message.role === "assistant" && (
                      <div className="flex items-center gap-2 mb-2">
                        <span className="text-xl">🤖</span>
                        <span className="font-bold text-sm">AI Assistant</span>
                      </div>
                    )}
                    <p>{message.content}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Input Area */}
            <div className="border-t-[3px] border-border p-4">
              <div className="flex gap-3">
                <Input
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyPress={(e) => e.key === "Enter" && handleSend()}
                  placeholder="Ask me anything about recycling, crafts, or eco-tips..."
                  className="brutalist-border flex-1"
                />
                <Button onClick={handleSend} className="brutalist-border gap-2">
                  <Send className="w-4 h-4" />
                  Send
                </Button>
              </div>
            </div>
          </Card>

          {/* Quick Questions */}
          <Card className="p-6 brutalist-border bg-secondary">
            <p className="font-bold mb-3">💡 Quick Questions:</p>
            <div className="flex flex-wrap gap-2">
              {[
                "What can I make from glass bottles?",
                "How to reduce plastic waste?",
                "Best crafts for beginners?",
                "Eco-friendly activities for kids?",
              ].map((question, index) => (
                <Button
                  key={index}
                  variant="outline"
                  size="sm"
                  className="brutalist-border"
                  onClick={() => setInput(question)}
                >
                  {question}
                </Button>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Chat;
