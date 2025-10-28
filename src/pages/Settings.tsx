import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { useNavigate } from "react-router-dom";
import Navbar from "@/components/Navbar";
import { Settings as SettingsIcon, Save, Upload, Image as ImageIcon } from "lucide-react";

interface AppSettings {
  apiKey: string;
  apiUrl: string;
  model: string;
  appTitle: string;
  primaryColor: string;
  accentColor: string;
  secondaryColor: string;
  heroImage: string;
  chatMascotImage: string;
}

const DEFAULT_SETTINGS: AppSettings = {
  apiKey: "",
  apiUrl: "https://api.openai.com/v1/chat/completions",
  model: "gpt-3.5-turbo",
  appTitle: "MyAI-Space",
  primaryColor: "350 70% 75%",
  accentColor: "280 65% 75%",
  secondaryColor: "200 60% 75%",
  heroImage: "",
  chatMascotImage: "",
};

const Settings = () => {
  const [settings, setSettings] = useState<AppSettings>(DEFAULT_SETTINGS);
  const [heroImagePreview, setHeroImagePreview] = useState<string>("");
  const [mascotImagePreview, setMascotImagePreview] = useState<string>("");
  const { toast } = useToast();
  const navigate = useNavigate();

  useEffect(() => {
    const savedSettings = localStorage.getItem("appSettings");
    if (savedSettings) {
      const loadedSettings = { ...DEFAULT_SETTINGS, ...JSON.parse(savedSettings) };
      setSettings(loadedSettings);
      setHeroImagePreview(loadedSettings.heroImage);
      setMascotImagePreview(loadedSettings.chatMascotImage);
      
      // Apply saved theme colors immediately on load
      const root = document.documentElement;
      root.style.setProperty("--primary", loadedSettings.primaryColor);
      root.style.setProperty("--accent", loadedSettings.accentColor);
      root.style.setProperty("--secondary", loadedSettings.secondaryColor);
      document.title = loadedSettings.appTitle;
    }
  }, []);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>, type: 'hero' | 'mascot') => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      toast({
        title: "Invalid file",
        description: "Please upload an image file",
        variant: "destructive",
      });
      return;
    }

    const reader = new FileReader();
    reader.onloadend = () => {
      const base64String = reader.result as string;
      if (type === 'hero') {
        setSettings({ ...settings, heroImage: base64String });
        setHeroImagePreview(base64String);
      } else {
        setSettings({ ...settings, chatMascotImage: base64String });
        setMascotImagePreview(base64String);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleSave = () => {
    localStorage.setItem("appSettings", JSON.stringify(settings));
    
    // Apply theme colors dynamically
    const root = document.documentElement;
    root.style.setProperty("--primary", settings.primaryColor);
    root.style.setProperty("--accent", settings.accentColor);
    root.style.setProperty("--secondary", settings.secondaryColor);
    
    // Update page title
    document.title = settings.appTitle;

    toast({
      title: "Settings Saved",
      description: "Your settings have been applied successfully!",
    });

    // Dispatch custom event to notify other components
    window.dispatchEvent(new Event("settingsUpdated"));
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-card">
      <Navbar />
      <div className="container mx-auto px-4 pt-24 pb-8">
        <div className="max-w-3xl mx-auto">
          <div className="bg-card/50 backdrop-blur-sm rounded-3xl border-2 border-primary/30 shadow-[0_0_50px_rgba(255,182,193,0.2)] p-8">
            <div className="flex items-center gap-3 mb-8">
              <div className="p-3 rounded-full bg-gradient-to-br from-primary to-accent">
                <SettingsIcon className="w-6 h-6 text-primary-foreground" />
              </div>
              <h1 className="text-3xl font-bold bg-gradient-to-r from-primary via-accent to-secondary bg-clip-text text-transparent">
                Settings
              </h1>
            </div>

            <div className="space-y-6">
              {/* App Configuration */}
              <div className="space-y-4">
                <h2 className="text-xl font-semibold text-foreground">App Configuration</h2>
                
                <div className="space-y-2">
                  <Label htmlFor="appTitle">App Title</Label>
                  <Input
                    id="appTitle"
                    value={settings.appTitle}
                    onChange={(e) => setSettings({ ...settings, appTitle: e.target.value })}
                    className="bg-input/50 border-primary/30"
                  />
                </div>
              </div>

              {/* AI Configuration */}
              <div className="space-y-4">
                <h2 className="text-xl font-semibold text-foreground">AI Configuration</h2>
                
                <div className="space-y-2">
                  <Label htmlFor="apiKey">API Key</Label>
                  <Input
                    id="apiKey"
                    type="password"
                    value={settings.apiKey}
                    onChange={(e) => setSettings({ ...settings, apiKey: e.target.value })}
                    placeholder="sk-..."
                    className="bg-input/50 border-primary/30"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="apiUrl">API URL</Label>
                  <Input
                    id="apiUrl"
                    value={settings.apiUrl}
                    onChange={(e) => setSettings({ ...settings, apiUrl: e.target.value })}
                    className="bg-input/50 border-primary/30"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="model">Model</Label>
                  <Input
                    id="model"
                    value={settings.model}
                    onChange={(e) => setSettings({ ...settings, model: e.target.value })}
                    placeholder="gpt-3.5-turbo"
                    className="bg-input/50 border-primary/30"
                  />
                </div>
              </div>

              {/* Theme Configuration */}
              <div className="space-y-4">
                <h2 className="text-xl font-semibold text-foreground">Theme Colors (HSL)</h2>
                <p className="text-sm text-muted-foreground">Format: hue saturation% lightness% (e.g., 350 70% 75%)</p>
                
                <div className="space-y-2">
                  <Label htmlFor="primaryColor">Primary Color</Label>
                  <Input
                    id="primaryColor"
                    value={settings.primaryColor}
                    onChange={(e) => setSettings({ ...settings, primaryColor: e.target.value })}
                    placeholder="350 70% 75%"
                    className="bg-input/50 border-primary/30"
                  />
                  <div 
                    className="h-12 rounded-lg border-2 border-border" 
                    style={{ backgroundColor: `hsl(${settings.primaryColor})` }}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="accentColor">Accent Color</Label>
                  <Input
                    id="accentColor"
                    value={settings.accentColor}
                    onChange={(e) => setSettings({ ...settings, accentColor: e.target.value })}
                    placeholder="280 65% 75%"
                    className="bg-input/50 border-primary/30"
                  />
                  <div 
                    className="h-12 rounded-lg border-2 border-border" 
                    style={{ backgroundColor: `hsl(${settings.accentColor})` }}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="secondaryColor">Secondary Color</Label>
                  <Input
                    id="secondaryColor"
                    value={settings.secondaryColor}
                    onChange={(e) => setSettings({ ...settings, secondaryColor: e.target.value })}
                    placeholder="200 60% 75%"
                    className="bg-input/50 border-primary/30"
                  />
                  <div 
                    className="h-12 rounded-lg border-2 border-border" 
                    style={{ backgroundColor: `hsl(${settings.secondaryColor})` }}
                  />
                </div>
              </div>

              {/* Image Configuration */}
              <div className="space-y-4">
                <h2 className="text-xl font-semibold text-foreground">Images</h2>
                <p className="text-sm text-muted-foreground">Upload images or provide URLs</p>
                
                <div className="space-y-2">
                  <Label htmlFor="heroImage">Hero Image (Home Page)</Label>
                  <div className="space-y-2">
                    <Input
                      id="heroImage"
                      value={settings.heroImage}
                      onChange={(e) => {
                        setSettings({ ...settings, heroImage: e.target.value });
                        setHeroImagePreview(e.target.value);
                      }}
                      placeholder="Image URL or base64"
                      className="bg-input/50 border-primary/30"
                    />
                    <div className="flex gap-2">
                      <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        className="border-primary/30"
                        onClick={() => document.getElementById('heroImageUpload')?.click()}
                      >
                        <Upload className="w-4 h-4 mr-2" />
                        Upload Image
                      </Button>
                      <input
                        id="heroImageUpload"
                        type="file"
                        accept="image/*"
                        className="hidden"
                        onChange={(e) => handleImageUpload(e, 'hero')}
                      />
                    </div>
                    {heroImagePreview && (
                      <div className="border-2 border-border rounded-lg p-2">
                        <img 
                          src={heroImagePreview} 
                          alt="Hero preview" 
                          className="w-full h-48 object-cover rounded"
                        />
                      </div>
                    )}
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="chatMascotImage">Chat Mascot Image</Label>
                  <div className="space-y-2">
                    <Input
                      id="chatMascotImage"
                      value={settings.chatMascotImage}
                      onChange={(e) => {
                        setSettings({ ...settings, chatMascotImage: e.target.value });
                        setMascotImagePreview(e.target.value);
                      }}
                      placeholder="Image URL or base64"
                      className="bg-input/50 border-primary/30"
                    />
                    <div className="flex gap-2">
                      <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        className="border-primary/30"
                        onClick={() => document.getElementById('mascotImageUpload')?.click()}
                      >
                        <Upload className="w-4 h-4 mr-2" />
                        Upload Image
                      </Button>
                      <input
                        id="mascotImageUpload"
                        type="file"
                        accept="image/*"
                        className="hidden"
                        onChange={(e) => handleImageUpload(e, 'mascot')}
                      />
                    </div>
                    {mascotImagePreview && (
                      <div className="border-2 border-border rounded-lg p-2">
                        <img 
                          src={mascotImagePreview} 
                          alt="Mascot preview" 
                          className="w-32 h-32 object-cover rounded mx-auto"
                        />
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-4 pt-4">
                <Button
                  onClick={handleSave}
                  variant="anime"
                  className="flex-1"
                >
                  <Save className="w-4 h-4 mr-2" />
                  Apply Settings
                </Button>
                <Button
                  onClick={() => navigate("/")}
                  variant="outline"
                  className="flex-1"
                >
                  Cancel
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Settings;
