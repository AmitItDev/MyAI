# MyAI-Space - AI Chatbot

A beautiful anime-themed chatbot powered by ChatGPT API with React and Tailwind CSS.

## Features

- 🎨 **Stunning Anime Design** - Vibrant gradients, glowing effects, and smooth animations
- 🤖 **ChatGPT Integration** - Powered by OpenAI's ChatGPT API
- 🔐 **Authentication** - Login and Register functionality
- ⚙️ **Easy Configuration** - Simple config file for API keys and settings
- 📱 **Responsive Design** - Works beautifully on all devices
- ✨ **Modern UI** - Built with React, TypeScript, and Tailwind CSS

## Getting Started

### 1. Install Dependencies

```bash
npm install
```

### 2. Configure API Key

Open `src/config/api.ts` and update your OpenAI API key:

```typescript
export const API_CONFIG = {
  OPENAI_API_KEY: 'your-openai-api-key-here',
  OPENAI_API_URL: 'https://api.openai.com/v1/chat/completions',
  OPENAI_MODEL: 'gpt-3.5-turbo',
  MAX_TOKENS: 1000,
  TEMPERATURE: 0.7,
};
```

### 3. Run the Development Server

```bash
npm run dev
```

Visit `http://localhost:8080` to see your app!

## Configuration

All API settings can be customized in `src/config/api.ts`:

- **OPENAI_API_KEY** - Your OpenAI API key
- **OPENAI_API_URL** - API endpoint (default: OpenAI's chat completions)
- **OPENAI_MODEL** - GPT model to use (e.g., gpt-3.5-turbo, gpt-4)
- **MAX_TOKENS** - Maximum response length
- **TEMPERATURE** - Response creativity (0.0 to 1.0)

## Usage

1. **Register** - Create an account using the Register button
2. **Login** - Sign in with your credentials
3. **Chat** - Start conversing with the AI assistant!

## Design Theme

MyAI-Space features an anime-inspired aesthetic with:
- Deep purple, magenta, and cyan color palette
- Glowing gradients and neon effects
- Smooth animations and transitions
- Bold typography with colorful shadows
- Playful, futuristic UI elements

## Tech Stack

- **React** - UI framework
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling
- **Vite** - Build tool
- **Shadcn/ui** - UI components
- **React Router** - Navigation

## Project Structure

```
src/
├── components/       # Reusable components
│   ├── Navbar.tsx   # Navigation bar
│   └── ui/          # UI components
├── config/          # Configuration files
│   └── api.ts       # API settings
├── pages/           # Page components
│   ├── Index.tsx    # Landing page
│   ├── Chat.tsx     # Chat interface
│   ├── Login.tsx    # Login page
│   └── Register.tsx # Registration page
└── index.css        # Global styles & design system
```

## License

