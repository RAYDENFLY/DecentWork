# Decentralized Work & Job Matching Agent

A decentralized AI agent for talent-job matching built on Internet Computer (ICP) using Motoko canisters as backend, and Fetch.ai uAgents on Agentverse as frontend interface.

## 🎯 Vision
Create a worker-owned decentralized LinkedIn/Upwork alternative where jobs, identities, and reputations are self-sovereign and not controlled by corporations.

## 🏗️ Architecture

### Backend (Internet Computer - Motoko)
- **CandidateProfile.mo**: Manages worker profiles, skills, availability, and reputation
- **JobListing.mo**: Handles job postings, requirements, and budget management
- **MatchEngine.mo**: Implements rule-based and semantic matching algorithms

### Agents (Fetch.ai uAgents)
- **MatchingAgent**: Connects to ICP canisters, performs matching logic
- **NotificationAgent**: Triggers n8n workflows for communications
- **ReputationAgent**: Manages on-chain professional reputation

### Workflows (n8n)
- Automated notifications (Slack, email, SMS)
- Payment processing and escrow
- Reputation updates and verification

### Interface (ASI:One)
- Natural language job posting and profile creation
- Conversational matching and negotiation
- Voice-enabled interactions

## 🚀 Quick Start

### Prerequisites
- Node.js 18+
- dfx (Internet Computer SDK)
- Python 3.9+ (for Fetch.ai agents)
- n8n instance (local or cloud)

### Development Setup
```bash
# Install dependencies
npm install

# Start local ICP replica
dfx start --background

# Deploy canisters
dfx deploy

# Start the frontend
npm run dev

# Run Fetch.ai agents
cd uagent && python main.py
```

## 📁 Project Structure

```
├── README.md
├── src/                          # React frontend
│   ├── components/               # UI components
│   ├── pages/                    # Page components
│   ├── hooks/                    # React hooks
│   ├── services/                 # API services
│   └── utils/                    # Utility functions
├── icp_backend/                  # Motoko canisters
│   ├── CandidateProfile.mo       # Worker profile management
│   ├── JobListing.mo             # Job posting management
│   └── MatchEngine.mo            # Matching algorithms
├── uagent/                       # Fetch.ai agents
│   ├── main.py                   # Main agent entry point
│   ├── protocols/                # Communication protocols
│   └── services/                 # Agent services
├── workflows/                    # n8n workflows
│   ├── notification-flow.json    # Notification automation
│   └── payment-flow.json         # Payment processing
└── scripts/                      # Deployment scripts
    ├── deploy-canisters.sh       # ICP deployment
    └── register-agents.py        # Agentverse registration
```

## 🔄 MVP Demo Flow

1. **Job Posting**: Employer posts "React Developer, $1000" job
2. **Storage**: Job saved in JobListing canister (ICP)
3. **Matching**: Agent fetches candidates from CandidateProfile canister
4. **Algorithm**: MatchEngine returns best candidates (rule-based)
5. **Notification**: Agent triggers n8n workflow → sends notification
6. **Response**: Candidate receives "You are matched with React Developer job"
7. **Demo**: Live interaction via ASI:One chat interface

## 💰 Monetization

- **Micro-fees**: Small fee per successful match (paid in ICP/ckBTC)
- **Subscriptions**: Basic vs AI-powered matching tiers
- **API Access**: Reputation verification for third-party marketplaces

## 🛠️ Technology Stack

- **Frontend**: React + TypeScript + Tailwind CSS
- **Backend**: Motoko canisters (Internet Computer)
- **Agents**: Fetch.ai uAgents (Python/TypeScript)
- **Workflows**: n8n automation
- **Interface**: ASI:One natural language processing
- **Payments**: ICP, ckBTC, stablecoins

## 📊 Data Strategy

### Job Data Sources
- RemoteOK API
- GitHub Jobs
- Kaggle job datasets
- Open skill taxonomies

### Agent Alignment
- Specialized data-fetching uAgent for HTTP scraping
- API querying and data normalization
- Real-time job market analysis

## 🔒 Security & Trust

- **Decentralized Identity**: Self-sovereign worker profiles
- **On-chain Reputation**: Immutable professional history
- **Escrow Payments**: Smart contract-based settlements
- **Privacy-first**: Zero-knowledge credential verification

## 🌟 Future Enhancements

- **AI Matching**: Embedding-based semantic job matching
- **Multi-chain**: Support for Ethereum, Polygon, Solana
- **DAO Governance**: Community-owned platform decisions
- **Mobile App**: React Native implementation

## 📝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🤝 Support

- Documentation: [docs.example.com](https://docs.example.com)
- Discord: [discord.gg/decentwork](https://discord.gg/decentwork)
- Twitter: [@DecentWork](https://twitter.com/DecentWork)