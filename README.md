# KnowYourRights Cards - Base Mini App

A mobile-first application empowering individuals with immediate legal information and documentation tools during interactions with law enforcement.

## Features

### 🔍 On-Demand Legal Guides
- Mobile-optimized, one-page guides detailing user rights
- "What not to say" advice and basic legal information
- Covers common scenarios: traffic stops, searches, arrests, questioning

### 🤖 Interactive Scripts & AI Generation
- Pre-written scripts for specific interactions
- AI-powered dynamic script generation based on context
- Location-based legal guidance
- State-specific law information

### 📱 Real-Time Interaction Recording & Alerting
- Quick-access recording functionality
- Emergency alert system for trusted contacts
- Location-based notifications
- Integration with Farcaster for decentralized alerts

### 📋 Shareable Knowledge Cards
- AI-generated summaries of rights and legal points
- Easily shareable digital cards
- Social media optimized content
- Educational advocacy tools

## Tech Stack

- **Framework**: Next.js 15 with App Router
- **Blockchain**: Base (via OnchainKit & MiniKit)
- **Styling**: Tailwind CSS with custom design system
- **AI**: OpenAI API for script generation
- **Wallet**: MiniKit Provider for Base wallet integration
- **TypeScript**: Full type safety throughout

## Getting Started

1. **Clone and Install**
   ```bash
   git clone <repository-url>
   cd knowyourrights-cards
   npm install
   ```

2. **Environment Setup**
   Copy `.env.local` and add your API keys:
   ```bash
   cp .env.local .env.local
   # Edit .env.local with your API keys
   ```

3. **Development**
   ```bash
   npm run dev
   ```

4. **Build for Production**
   ```bash
   npm run build
   npm start
   ```

## API Keys Required

- **OnchainKit API Key**: For Base blockchain integration
- **OpenAI API Key**: For AI script generation (optional)
- **Supabase**: For backend storage (optional)
- **Neynar API**: For Farcaster integration (optional)

## Design System

The app uses a purple gradient theme with glassmorphism effects:

- **Colors**: Purple to pink gradients with glass card effects
- **Typography**: Inter font with clear hierarchy
- **Layout**: Mobile-first responsive design
- **Components**: Modular, reusable component architecture

## Core Components

- **AppShell**: Main navigation and layout wrapper
- **GuideCard**: Legal guide display with expand/share functionality
- **ActionButtons**: Emergency recording and alert buttons
- **ChatInterface**: AI-powered script generation interface

## Legal Disclaimer

This app provides general legal information and should not be considered legal advice. Users should consult with qualified attorneys for specific legal situations.

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

MIT License - see LICENSE file for details.

## Support

For support, please open an issue on GitHub or contact the development team.
