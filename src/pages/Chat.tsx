import { useState, useRef, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Send, Bot, User } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { getApiConfig, isApiConfigured } from "@/config/api";
import Navbar from "@/components/Navbar";
import chatMascot from "@/assets/chat-mascot.png";

interface Message {
  role: "user" | "assistant";
  content: string;
}

const Chat = () => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [mascotImage, setMascotImage] = useState(chatMascot);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const { toast } = useToast();
  const [chatTitle, setChatTitle] = useState("Chat Assistant");
  useEffect(() => {
    const savedSettings = localStorage.getItem("appSettings");
    if (savedSettings) {
      const settings = JSON.parse(savedSettings);
      if (settings.chatMascotImage) setMascotImage(settings.chatMascotImage);
      if (settings.appTitle) setChatTitle(settings.appTitle + " Assistant");
    }

    const handleSettingsUpdate = () => {
      const updatedSettings = localStorage.getItem("appSettings");
      if (updatedSettings) {
        const settings = JSON.parse(updatedSettings);
        if (settings.chatMascotImage) setMascotImage(settings.chatMascotImage);
      }
    };

    window.addEventListener("settingsUpdated", handleSettingsUpdate);
    return () => window.removeEventListener("settingsUpdated", handleSettingsUpdate);
  }, []);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const sendMessage = async () => {
    if (!input.trim()) return;

    if (!isApiConfigured()) {
      toast({
        title: "API Key Required",
        description: "Please configure your API key in Settings",
        variant: "destructive",
      });
      return;
    }

    const API_CONFIG = getApiConfig();

    const userMessage: Message = { role: "user", content: input };
    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setIsLoading(true);

    try {
      const response = await fetch(API_CONFIG.OPENAI_API_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${API_CONFIG.OPENAI_API_KEY}`,
        },
        body: JSON.stringify({
          model: API_CONFIG.OPENAI_MODEL,
          messages: [...messages, userMessage],
        }),
      });

      if (!response.ok) {
        throw new Error("Failed to get response from ChatGPT");
      }

      const data = await response.json();
      const assistantMessage: Message = {
        role: "assistant",
        content: data.choices[0].message.content,
      };

      setMessages((prev) => [...prev, assistantMessage]);
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to send message. Please check your API configuration.",
        variant: "destructive",
      });
      console.error("Error:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-card">
      <Navbar />
      <div className="container mx-auto px-4 pt-24 pb-8">
        <div className="max-w-4xl mx-auto">
          <div className="bg-card/50 backdrop-blur-sm rounded-3xl border-2 border-primary/30 shadow-[0_0_50px_rgba(168,85,247,0.3)] overflow-hidden">
            {/* Chat Header */}
            <div className="bg-gradient-to-r from-primary via-accent to-secondary p-6">
              <div className="flex items-center gap-3">
                <div className="p-3 rounded-full bg-background/20 backdrop-blur-sm">
                  <Bot className="w-6 h-6 text-primary-foreground" />
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-primary-foreground">{chatTitle}</h2>
                  <p className="text-primary-foreground/80 text-sm">Powered by ChatGPT</p>
                </div>
              </div>
            </div>

            {/* Messages Area */}
            <div className="h-[500px] overflow-y-auto p-6 space-y-4">
              {messages.length === 0 && (
                <div className="text-center text-muted-foreground py-12">
                  <img 
                    src={mascotImage} 
                    alt="Chat Mascot" 
                    className="w-32 h-32 mx-auto mb-4 animate-bounce"
                  />
                  <p className="text-xl font-semibold text-foreground">Start your adventure!</p>
                  <p className="text-sm mt-2">Send a message to begin chatting</p>
                </div>
              )}
              
              {messages.map((message, index) => (
                <div
                  key={index}
                  className={`flex items-start gap-3 ${
                    message.role === "assistant" ? "flex-row" : "flex-row-reverse"
                  }`}
                >
                  <div
                    className={`p-2 rounded-full ${
                      message.role === "assistant"
                        ? "bg-gradient-to-br from-primary to-accent"
                        : "bg-gradient-to-br from-secondary to-accent"
                    }`}
                  >
                    {message.role === "assistant" ? (
                      <Bot className="w-5 h-5 text-primary-foreground" />
                    ) : (
                      <User className="w-5 h-5 text-primary-foreground" />
                    )}
                  </div>
                  <div
                    className={`flex-1 p-4 rounded-2xl ${
                      message.role === "assistant"
                        ? "bg-gradient-to-br from-primary/20 to-accent/20 border border-primary/30"
                        : "bg-gradient-to-br from-secondary/20 to-accent/20 border border-secondary/30"
                    }`}
                  >
                    <p className="text-foreground leading-relaxed">{message.content}</p>
                  </div>
                </div>
              ))}
              
              {isLoading && (
                <div className="flex items-start gap-3">
                  <div className="p-2 rounded-full bg-gradient-to-br from-primary to-accent animate-pulse">
                    <Bot className="w-5 h-5 text-primary-foreground" />
                  </div>
                  <div className="flex-1 p-4 rounded-2xl bg-gradient-to-br from-primary/20 to-accent/20 border border-primary/30">
                    <div className="flex gap-2">
                      <div className="w-2 h-2 rounded-full bg-primary animate-bounce" />
                      <div className="w-2 h-2 rounded-full bg-accent animate-bounce delay-100" />
                      <div className="w-2 h-2 rounded-full bg-secondary animate-bounce delay-200" />
                    </div>
                  </div>
                </div>
              )}
              
              <div ref={messagesEndRef} />
            </div>

            {/* Input Area */}
            <div className="p-6 border-t border-border/50">
              <div className="flex gap-3">
                <Input
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyPress={handleKeyPress}
                  placeholder="Type your message..."
                  className="flex-1 bg-input/50 border-primary/30 focus:border-primary rounded-2xl text-foreground placeholder:text-muted-foreground"
                  disabled={isLoading}
                />
                <Button
                  onClick={sendMessage}
                  disabled={isLoading || !input.trim()}
                  variant="anime"
                  size="icon"
                  className="rounded-2xl"
                >
                  <Send className="w-5 h-5" />
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Chat;
