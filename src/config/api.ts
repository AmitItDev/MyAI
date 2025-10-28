// API Configuration from localStorage
export const getApiConfig = () => {
  const savedSettings = localStorage.getItem("appSettings");
  
  if (savedSettings) {
    const settings = JSON.parse(savedSettings);
    return {
      OPENAI_API_KEY: settings.apiKey || '',
      OPENAI_API_URL: settings.apiUrl || 'https://api.openai.com/v1/chat/completions',
      OPENAI_MODEL: settings.model || 'gpt-3.5-turbo',
      MAX_TOKENS: 1000,
      TEMPERATURE: 0.7,
    };
  }
  
  return {
    OPENAI_API_KEY: '',
    OPENAI_API_URL: 'https://api.openai.com/v1/chat/completions',
    OPENAI_MODEL: 'gpt-3.5-turbo',
    MAX_TOKENS: 1000,
    TEMPERATURE: 0.7,
  };
};

// Helper function to check if API is configured
export const isApiConfigured = () => {
  const config = getApiConfig();
  return config.OPENAI_API_KEY !== '';
};
