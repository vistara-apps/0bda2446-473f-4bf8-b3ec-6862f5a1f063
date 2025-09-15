# FairDraw - Thematic Blockchain-Verified Lotteries

FairDraw is a Base Mini App that allows users to create and participate in themed lotteries securely verified on the blockchain, offering a personalized and transparent gaming experience.

## Features

- **Theme Generator**: Create custom lotteries with thematic elements, rules, and prize structures
- **Blockchain-Verified Draws**: Leverages Base L2 for secure and transparent lottery draws with provable randomness
- **Smart Contract Automation**: Automates the entire lottery lifecycle from entry to prize distribution
- **Personalized Participation**: Discover and join lotteries based on themes and interests

## Tech Stack

- **Framework**: Next.js 15 with App Router
- **Blockchain**: Base L2 network
- **Wallet Integration**: MiniKit + OnchainKit
- **Styling**: Tailwind CSS
- **Language**: TypeScript

## Getting Started

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```

3. Set up environment variables in `.env.local`:
   ```
   NEXT_PUBLIC_ONCHAINKIT_API_KEY=your_onchainkit_api_key_here
   NEXT_PUBLIC_MINIKIT_API_KEY=your_minikit_api_key_here
   ```

4. Run the development server:
   ```bash
   npm run dev
   ```

5. Open [http://localhost:3000](http://localhost:3000) in your browser

## Project Structure

```
├── app/                    # Next.js App Router pages
├── components/            # React components
├── lib/                   # Utilities and types
├── public/               # Static assets
└── README.md
```

## Key Components

- **AppShell**: Main app wrapper with MiniKit integration
- **LotteryCard**: Display lottery information and entry options
- **CreateLotteryModal**: Multi-step lottery creation flow
- **Sidebar**: Navigation and quick stats
- **ThemeCard**: Display available lottery themes

## Business Model

- **Type**: Micro-transactions
- **Pricing**: Free to create themes and join lotteries
- **Revenue**: Small transaction fee (0.5% of prize pool) on winning draws

## License

MIT License - see LICENSE file for details
