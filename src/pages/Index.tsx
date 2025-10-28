import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { MessageSquare, Sparkles, Zap, Shield } from "lucide-react";
import Navbar from "@/components/Navbar";
import heroAnime from "@/assets/hero-anime.png";
import { useState, useEffect } from "react";

const Index = () => {
  const [appTitle, setAppTitle] = useState("MyAI-Space");
  const [heroImage, setHeroImage] = useState(heroAnime);

  useEffect(() => {
    const savedSettings = localStorage.getItem("appSettings");
    if (savedSettings) {
      const settings = JSON.parse(savedSettings);
      setAppTitle(settings.appTitle || "MyAI-Space");
      if (settings.heroImage) setHeroImage(settings.heroImage);
    }

    const handleSettingsUpdate = () => {
      const updatedSettings = localStorage.getItem("appSettings");
      if (updatedSettings) {
        const settings = JSON.parse(updatedSettings);
        setAppTitle(settings.appTitle || "MyAI-Space");
        if (settings.heroImage) setHeroImage(settings.heroImage);
      }
    };

    window.addEventListener("settingsUpdated", handleSettingsUpdate);
    return () => window.removeEventListener("settingsUpdated", handleSettingsUpdate);
  }, []);
  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-card">
      <Navbar />
      
      {/* Hero Section */}
      <section className="container mx-auto px-4 pt-32 pb-16">
        <div className="text-center max-w-4xl mx-auto">
          <div className="mb-8 animate-in fade-in slide-in-from-bottom-2 duration-1000">
            <img 
              src={heroImage} 
              alt="Anime Chat Mascot" 
              className="w-full max-w-md mx-auto rounded-3xl shadow-2xl"
            />
          </div>
          
          <h1 className="text-6xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-primary via-accent to-secondary bg-clip-text text-transparent animate-in fade-in slide-in-from-bottom-4 duration-1000">
            Welcome to {appTitle}
          </h1>
          
          <p className="text-xl md:text-2xl text-muted-foreground mb-8 animate-in fade-in slide-in-from-bottom-5 duration-1000 delay-200">
            Experience the future of conversation with our AI-powered chatbot
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center animate-in fade-in slide-in-from-bottom-6 duration-1000 delay-300">
            <Link to="/chat">
              <Button variant="anime" size="lg" className="text-lg rounded-2xl">
                <Sparkles className="w-5 h-5 mr-2" />
                Start Chatting
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="container mx-auto px-4 py-16">
        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          <div className="bg-card/50 backdrop-blur-sm rounded-3xl border-2 border-primary/30 p-8 hover:shadow-[0_0_50px_rgba(168,85,247,0.3)] transition-all duration-300">
            <div className="p-4 rounded-2xl bg-gradient-to-br from-primary to-accent inline-block mb-4">
              <Zap className="w-8 h-8 text-primary-foreground" />
            </div>
            <h3 className="text-2xl font-bold text-foreground mb-3">Lightning Fast</h3>
            <p className="text-muted-foreground">
              Get instant responses powered by advanced AI technology
            </p>
          </div>

          <div className="bg-card/50 backdrop-blur-sm rounded-3xl border-2 border-accent/30 p-8 hover:shadow-[0_0_50px_rgba(236,72,153,0.3)] transition-all duration-300">
            <div className="p-4 rounded-2xl bg-gradient-to-br from-accent to-secondary inline-block mb-4">
              <Sparkles className="w-8 h-8 text-primary-foreground" />
            </div>
            <h3 className="text-2xl font-bold text-foreground mb-3">Smart & Intuitive</h3>
            <p className="text-muted-foreground">
              Experience conversations that feel natural and engaging
            </p>
          </div>

          <div className="bg-card/50 backdrop-blur-sm rounded-3xl border-2 border-secondary/30 p-8 hover:shadow-[0_0_50px_rgba(34,211,238,0.3)] transition-all duration-300">
            <div className="p-4 rounded-2xl bg-gradient-to-br from-secondary to-primary inline-block mb-4">
              <Shield className="w-8 h-8 text-primary-foreground" />
            </div>
            <h3 className="text-2xl font-bold text-foreground mb-3">Secure & Private</h3>
            <p className="text-muted-foreground">
              Your conversations are protected with top-tier security
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Index;
