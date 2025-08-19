#!/bin/bash
# Deploy DecentWork canisters to Internet Computer
# Usage: ./deploy-local.sh or ./deploy-local.sh --network ic

set -e

NETWORK=${1:-local}
if [ "$NETWORK" = "--network" ]; then
    NETWORK=$2
fi

echo "🚀 Deploying DecentWork canisters to $NETWORK network..."

# Check if dfx is installed
if ! command -v dfx &> /dev/null; then
    echo "❌ dfx is not installed. Please install the Internet Computer SDK:"
    echo "   sh -ci \"\$(curl -fsSL https://sdk.dfinity.org/install.sh)\""
    exit 1
fi

# Start local replica if deploying locally
if [ "$NETWORK" = "local" ]; then
    echo "🔄 Starting local Internet Computer replica..."
    dfx start --background --clean
    
    # Wait for replica to be ready
    echo "⏳ Waiting for replica to be ready..."
    sleep 5
fi

# Deploy all canisters
echo "📦 Deploying canisters..."

if [ "$NETWORK" = "local" ]; then
    dfx deploy --network local
else
    echo "🌐 Deploying to IC mainnet..."
    dfx deploy --network ic --with-cycles 1000000000000
fi

# Get canister IDs
echo ""
echo "📋 Deployed Canister Information:"
echo "=================================="

CANDIDATE_PROFILE_ID=$(dfx canister --network $NETWORK id candidate_profile)
JOB_LISTING_ID=$(dfx canister --network $NETWORK id job_listing)
MATCH_ENGINE_ID=$(dfx canister --network $NETWORK id match_engine)

echo "CandidateProfile: $CANDIDATE_PROFILE_ID"
echo "JobListing: $JOB_LISTING_ID"
echo "MatchEngine: $MATCH_ENGINE_ID"

# Update .env file with canister IDs
echo ""
echo "📝 Updating environment variables..."

ENV_FILE="uagent/.env"
if [ ! -f "$ENV_FILE" ]; then
    cp uagent/.env.template "$ENV_FILE"
fi

# Update canister IDs in .env file (cross-platform compatible)
if [[ "$OSTYPE" == "darwin"* ]]; then
    # macOS
    sed -i '' "s/CANISTER_ID_CANDIDATE_PROFILE=.*/CANISTER_ID_CANDIDATE_PROFILE=$CANDIDATE_PROFILE_ID/" "$ENV_FILE"
    sed -i '' "s/CANISTER_ID_JOB_LISTING=.*/CANISTER_ID_JOB_LISTING=$JOB_LISTING_ID/" "$ENV_FILE"
    sed -i '' "s/CANISTER_ID_MATCH_ENGINE=.*/CANISTER_ID_MATCH_ENGINE=$MATCH_ENGINE_ID/" "$ENV_FILE"
    sed -i '' "s/ICP_NETWORK=.*/ICP_NETWORK=$NETWORK/" "$ENV_FILE"
else
    # Linux/WSL
    sed -i "s/CANISTER_ID_CANDIDATE_PROFILE=.*/CANISTER_ID_CANDIDATE_PROFILE=$CANDIDATE_PROFILE_ID/" "$ENV_FILE"
    sed -i "s/CANISTER_ID_JOB_LISTING=.*/CANISTER_ID_JOB_LISTING=$JOB_LISTING_ID/" "$ENV_FILE"
    sed -i "s/CANISTER_ID_MATCH_ENGINE=.*/CANISTER_ID_MATCH_ENGINE=$MATCH_ENGINE_ID/" "$ENV_FILE"
    sed -i "s/ICP_NETWORK=.*/ICP_NETWORK=$NETWORK/" "$ENV_FILE"
fi

echo "✅ Environment variables updated in $ENV_FILE"

# Test canisters
echo ""
echo "🧪 Testing canister deployment..."

echo "Testing CandidateProfile canister..."
dfx canister --network $NETWORK call candidate_profile getStats

echo "Testing JobListing canister..."
dfx canister --network $NETWORK call job_listing getStats

echo "Testing MatchEngine canister..."
dfx canister --network $NETWORK call match_engine getStats

# Show frontend URLs
if [ "$NETWORK" = "local" ]; then
    FRONTEND_ID=$(dfx canister --network local id decentwork_frontend 2>/dev/null || echo "")
    if [ -n "$FRONTEND_ID" ]; then
        echo ""
        echo "🌐 Frontend URL: http://localhost:4943/?canisterId=$FRONTEND_ID"
    fi
    
    echo ""
    echo "🔗 Local Network URLs:"
    echo "Candid UI: http://localhost:4943/?canisterId=$(dfx canister --network local id __Candid_UI)"
    echo "CandidateProfile: http://localhost:4943/?canisterId=$CANDIDATE_PROFILE_ID"
    echo "JobListing: http://localhost:4943/?canisterId=$JOB_LISTING_ID"
    echo "MatchEngine: http://localhost:4943/?canisterId=$MATCH_ENGINE_ID"
fi

echo ""
echo "🎉 Deployment completed successfully!"
echo ""
echo "📋 Next Steps:"
echo "1. Start the uAgent: cd uagent && python main.py"
echo "2. Test the system via Candid UI"
echo "3. Register agent on Agentverse: python scripts/register-agents.py"

if [ "$NETWORK" = "local" ]; then
    echo ""
    echo "💡 To stop the local replica later:"
    echo "   dfx stop"
fi