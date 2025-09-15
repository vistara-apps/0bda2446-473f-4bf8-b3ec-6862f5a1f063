# FairDraw 🎲

**Thematic Blockchain-Verified Lotteries, Crafted by You**

FairDraw is a decentralized platform that allows users to create and participate in themed lotteries with blockchain-verified randomness and transparent prize distribution. Built on Base network using Next.js, TypeScript, and smart contracts.

## 🌟 Features

### Core Functionality
- **🎨 Theme Generator**: Create custom lotteries with unique themes and descriptions
- **🔐 Blockchain Verification**: Smart contract-powered lottery draws with provable randomness
- **⚡ Smart Contract Automation**: Automated prize distribution and lifecycle management
- **🎭 Personalized Participation**: Discover lotteries based on interests and communities
- **💰 Micro-transactions**: Low-friction entry fees with small platform fees

### Technical Features
- **Base L2 Integration**: Optimized for Base network with low gas fees
- **Chainlink VRF**: Provably fair random number generation
- **Multi-wallet Support**: Coinbase Wallet, MetaMask, and other Web3 wallets
- **Real-time Updates**: Live lottery status and participant tracking
- **NFT Prize Support**: Accept both ETH and NFT prizes
- **Social Integration**: Farcaster integration for community features

## 🚀 Quick Start

### Prerequisites
- Node.js 18+
- npm or yarn
- A Web3 wallet (MetaMask, Coinbase Wallet, etc.)
- Base network testnet ETH (for testing)

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/vistara-apps/0bda2446-473f-4bf8-b3ec-6862f5a1f063.git
   cd 0bda2446-473f-4bf8-b3ec-6862f5a1f063
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   ```bash
   cp .env.example .env.local
   ```

   Edit `.env.local` with your configuration:
   ```env
   # Blockchain Configuration
   NEXT_PUBLIC_NETWORK=base
   NEXT_PUBLIC_LOTTERY_FACTORY_ADDRESS=your_deployed_contract_address

   # API Keys
   NEXT_PUBLIC_MINIKIT_API_KEY=your_minikit_api_key
   NEXT_PUBLIC_ONCHAINKIT_API_KEY=your_onchainkit_api_key

   # Database (for production)
   DATABASE_URL=your_database_url
   ```

4. **Start the development server**
   ```bash
   npm run dev
   ```

5. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 🏗️ Architecture

### Frontend (Next.js)
- **Framework**: Next.js 15 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS with custom design system
- **State Management**: React hooks with custom providers
- **Web3 Integration**: Coinbase OnchainKit and MiniKit

### Backend (API Routes)
- **Framework**: Next.js API routes
- **Database**: PostgreSQL with Prisma (production) / In-memory (development)
- **Authentication**: Signature-based authentication
- **Validation**: Server-side validation with error handling

### Smart Contracts (Solidity)
- **Framework**: Hardhat
- **Network**: Base L2
- **Randomness**: Chainlink VRF v2
- **Standards**: OpenZeppelin contracts
- **Testing**: Hardhat testing framework

### Key Components

#### Smart Contracts
- `FairDrawLottery.sol`: Main lottery contract with VRF integration
- `LotteryFactory.sol`: Factory contract for deploying lottery instances

#### Frontend Components
- `AppShell`: Main application layout
- `LotteryCard`: Individual lottery display component
- `CreateLotteryModal`: Lottery creation interface
- `UserProfile`: User profile and wallet management
- `AuthModal`: Wallet connection and authentication

#### Hooks
- `useWallet`: Wallet connection and management
- `useAuth`: User authentication
- `useLottery`: Lottery operations (create, join, claim)
- `useWinnerSelection`: Winner selection and prize claiming

## 🎯 User Flows

### Creating a Lottery
1. Connect wallet and authenticate
2. Choose/Create a theme
3. Set lottery rules (entry fee, duration, max participants)
4. Configure prize (ETH or NFT)
5. Deploy smart contract
6. Share lottery with community

### Participating in a Lottery
1. Browse available lotteries
2. Select lottery of interest
3. Review rules and prize
4. Pay entry fee via wallet
5. Wait for draw or claim prize if won

### Winner Selection
1. Smart contract triggers VRF request at lottery end
2. Chainlink provides random number
3. Contract selects winner and distributes prize
4. Winner can claim prize automatically

## 🔧 Development

### Smart Contract Development
```bash
# Compile contracts
npm run compile

# Run tests
npm run test

# Deploy to testnet
npm run deploy:baseGoerli

# Deploy to mainnet
npm run deploy:base
```

### Frontend Development
```bash
# Start development server
npm run dev

# Build for production
npm run build

# Run linting
npm run lint

# Run tests
npm run test
```

### Database Setup (Production)
```bash
# Generate Prisma client
npx prisma generate

# Run migrations
npx prisma migrate dev

# View database
npx prisma studio
```

## 📊 API Documentation

### Authentication Endpoints
- `POST /api/users` - Create/authenticate user
- `GET /api/users?address=<address>` - Get user profile

### Lottery Endpoints
- `GET /api/lotteries` - List lotteries with filters
- `POST /api/lotteries` - Create new lottery
- `GET /api/lotteries/[id]` - Get lottery details
- `PUT /api/lotteries/[id]` - Update lottery
- `DELETE /api/lotteries/[id]` - Delete lottery
- `POST /api/lotteries/[id]` - Join lottery or start drawing

### Entry Endpoints
- `GET /api/entries` - List entries with filters
- `POST /api/entries` - Create new entry

## 🔒 Security

### Smart Contract Security
- OpenZeppelin contracts for battle-tested security
- Chainlink VRF for provable randomness
- Reentrancy protection
- Access control and ownership management

### Frontend Security
- Input validation and sanitization
- Signature-based authentication
- Secure wallet connections
- Error boundary protection

### API Security
- Rate limiting
- Request validation
- CORS configuration
- Secure headers

## 🧪 Testing

### Unit Tests
```bash
# Run all tests
npm run test

# Run with coverage
npm run test:coverage

# Run specific test file
npm run test -- components/LotteryCard.test.tsx
```

### Smart Contract Tests
```bash
# Run contract tests
npm run test:contracts

# Run with gas reporting
npm run test:contracts:gas
```

### Integration Tests
```bash
# Run E2E tests
npm run test:e2e
```

## 🚀 Deployment

### Smart Contracts
1. Deploy to Base testnet first
2. Test all functionality
3. Deploy to Base mainnet
4. Update contract addresses in environment

### Frontend
```bash
# Build for production
npm run build

# Deploy to Vercel
vercel --prod

# Or deploy to your preferred hosting platform
```

### Environment Setup
- Set production environment variables
- Configure database connection
- Set up monitoring and logging
- Configure domain and SSL

## 📈 Performance

### Optimizations
- **Code Splitting**: Dynamic imports for large components
- **Image Optimization**: Next.js Image component
- **Caching**: API response caching
- **Bundle Analysis**: Webpack bundle analyzer

### Monitoring
- **Error Tracking**: Sentry integration
- **Performance Monitoring**: Vercel Analytics
- **Blockchain Monitoring**: Contract event monitoring

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

### Code Style
- Use TypeScript for all new code
- Follow ESLint configuration
- Use Prettier for code formatting
- Write comprehensive tests
- Add JSDoc comments for complex functions

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- **Base**: For providing the L2 infrastructure
- **Coinbase**: For OnchainKit and MiniKit
- **Chainlink**: For VRF randomness
- **OpenZeppelin**: For secure smart contract libraries
- **Farcaster**: For social integration

## 📞 Support

- **Documentation**: [docs.fairdraw.xyz](https://docs.fairdraw.xyz)
- **Discord**: [discord.gg/fairdraw](https://discord.gg/fairdraw)
- **Twitter**: [@FairDraw_xyz](https://twitter.com/FairDraw_xyz)
- **Email**: support@fairdraw.xyz

---

**Built with ❤️ on Base**

