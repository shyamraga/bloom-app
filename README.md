# Bloom by Purple Aura

A premium, AI-powered pregnancy tracker app for iOS and Android.

## 🌸 Features

- **Pregnancy Dashboard**: Track your week-by-week progress with beautiful visualizations
- **AI Companion**: Chat with Bloom AI for pregnancy advice and tips
- **Tracking Tools**: Kick counter, contraction timer, weight tracker, and more
- **Purple Aura Design**: Stunning gradient UI with glassmorphism effects
- **Cross-Platform**: Built with React Native (Expo) for iOS and Android

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

```bash
cd bloom-app
npm install
```

### Running the App

#### Web Preview
```bash
npm run web
```

#### iOS (macOS only)
```bash
npm run ios
```

#### Android
```bash
npm run android
```

#### Using Expo Go
```bash
npx expo start
```
Scan the QR code with:
- **iOS**: Camera app
- **Android**: Expo Go app

## 📱 Screens

- **Welcome**: Onboarding with gradient background
- **Home**: Pregnancy week tracker, baby size, AI tips
- **Tools**: Kick counter, contraction timer, weight tracker, etc.
- **AI Chat**: Conversational AI for pregnancy questions
- **Profile**: User settings and information

## 🎨 Design System

**Purple Aura** theme with:
- Deep violets (#9333ea, #7e22ce)
- Soft lilacs (#c084fc, #e9d5ff)
- Glassmorphism cards
- Gradient backgrounds
- Dark mode (#0f0a1a base)

## 🛠️ Tech Stack

- **Framework**: React Native (Expo SDK 54)
- **Language**: TypeScript
- **Styling**: NativeWind (Tailwind CSS)
- **Navigation**: Expo Router
- **State**: Zustand (ready)
- **Icons**: Lucide React Native

## 📦 Project Structure

```
bloom-app/
├── app/
│   ├── _layout.tsx          # Root layout
│   ├── index.tsx            # Welcome screen
│   └── (tabs)/              # Tab navigation
│       ├── index.tsx        # Home dashboard
│       ├── tools.tsx        # Tools listing
│       ├── ai.tsx           # AI chat
│       └── profile.tsx      # User profile
├── global.css               # Tailwind directives
├── tailwind.config.js       # Purple Aura theme
└── app.json                 # Expo config
```

## 🔮 AI Integration

Currently uses mock responses. To integrate real AI:

1. Get API key from OpenAI/Gemini
2. Replace `mockAIResponse` in `app/(tabs)/ai.tsx`
3. Add environment variables for API keys

Example:
```typescript
const response = await fetch('https://api.openai.com/v1/chat/completions', {
  headers: { 'Authorization': `Bearer ${API_KEY}` },
  body: JSON.stringify({
    model: 'gpt-4',
    messages: [{ role: 'user', content: userMessage }],
  }),
});
```

## 📋 Next Steps

- [ ] Complete individual tool screens
- [ ] Add state management with Zustand
- [ ] Implement data persistence (AsyncStorage)
- [ ] Integrate real AI API
- [ ] Add animations with Reanimated
- [ ] Create app store assets
- [ ] Submit to App Store & Google Play

## 🏪 App Store Compliance

### Required for Submission
- Privacy policy
- Terms of service
- Medical disclaimer
- App icon (1024x1024 iOS, 512x512 Android)
- Screenshots (multiple sizes)
- App description

### Bundle Identifiers
- **iOS**: `com.purpleaura.bloom`
- **Android**: `com.purpleaura.bloom`

## 📄 License

© 2026 Purple Aura. All rights reserved.

## 🤝 Support

For questions or issues, contact Purple Aura support.

---

**Built with 💜 by Purple Aura**
