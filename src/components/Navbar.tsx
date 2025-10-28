import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { MessageSquare, Settings } from "lucide-react";
import { useState, useEffect } from "react";

const Navbar = () => {
  const [appTitle, setAppTitle] = useState("MyAI-Space");

  useEffect(() => {
    // Load app title from settings
    const savedSettings = localStorage.getItem("appSettings");
    if (savedSettings) {
      const settings = JSON.parse(savedSettings);
      setAppTitle(settings.appTitle || "MyAI-Space");
      document.title = settings.appTitle || "MyAI-Space";
    }

    // Listen for settings updates
    const handleSettingsUpdate = () => {
      const updatedSettings = localStorage.getItem("appSettings");
      if (updatedSettings) {
        const settings = JSON.parse(updatedSettings);
        setAppTitle(settings.appTitle || "MyAI-Space");
      }
    };

    window.addEventListener("settingsUpdated", handleSettingsUpdate);
    return () => window.removeEventListener("settingsUpdated", handleSettingsUpdate);
  }, []);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-card/80 backdrop-blur-lg border-b border-border">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2 group">
            <div className="p-2 rounded-lg bg-gradient-to-br from-primary to-accent animate-pulse">
              <MessageSquare className="w-6 h-6 text-primary-foreground" />
            </div>
            <span className="text-2xl font-bold bg-gradient-to-r from-primary via-accent to-secondary bg-clip-text text-transparent">
              {appTitle}
            </span>
          </Link>

          <div className="flex items-center gap-3">
            <Link to="/chat">
              <Button variant="anime" size="sm">
                <MessageSquare className="w-4 h-4 mr-2" />
                Chat
              </Button>
            </Link>
            <Link to="/settings">
              <Button 
                variant="outline" 
                size="sm"
                className="border-primary/30 hover:bg-primary/10"
              >
                <Settings className="w-4 h-4 mr-2" />
                Settings
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
