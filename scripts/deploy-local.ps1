# Deploy DecentWork canisters to Internet Computer (Windows PowerShell)
# Usage: .\deploy-local.ps1 or .\deploy-local.ps1 -Network ic

param(
    [string]$Network = "local"
)

Write-Host "🚀 Deploying DecentWork canisters to $Network network..." -ForegroundColor Green

# Check if dfx is installed
if (-not (Get-Command dfx -ErrorAction SilentlyContinue)) {
    Write-Host "❌ dfx is not installed. Please install the Internet Computer SDK:" -ForegroundColor Red
    Write-Host "   Run in PowerShell as Admin: iex ((New-Object System.Net.WebClient).DownloadString('https://sdk.dfinity.org/install.ps1'))"
    exit 1
}

# Start local replica if deploying locally
if ($Network -eq "local") {
    Write-Host "🔄 Starting local Internet Computer replica..." -ForegroundColor Yellow
    dfx start --background --clean
    
    # Wait for replica to be ready
    Write-Host "⏳ Waiting for replica to be ready..." -ForegroundColor Yellow
    Start-Sleep -Seconds 5
}

# Deploy all canisters
Write-Host "📦 Deploying canisters..." -ForegroundColor Yellow

try {
    if ($Network -eq "local") {
        dfx deploy --network local
    } else {
        Write-Host "🌐 Deploying to IC mainnet..." -ForegroundColor Blue
        dfx deploy --network ic --with-cycles 1000000000000
    }
} catch {
    Write-Host "❌ Deployment failed: $($_.Exception.Message)" -ForegroundColor Red
    exit 1
}

# Get canister IDs
Write-Host ""
Write-Host "📋 Deployed Canister Information:" -ForegroundColor Green
Write-Host "==================================" -ForegroundColor Green

$CANDIDATE_PROFILE_ID = dfx canister --network $Network id candidate_profile
$JOB_LISTING_ID = dfx canister --network $Network id job_listing
$MATCH_ENGINE_ID = dfx canister --network $Network id match_engine

Write-Host "CandidateProfile: $CANDIDATE_PROFILE_ID"
Write-Host "JobListing: $JOB_LISTING_ID"
Write-Host "MatchEngine: $MATCH_ENGINE_ID"

# Update .env file with canister IDs
Write-Host ""
Write-Host "📝 Updating environment variables..." -ForegroundColor Yellow

$ENV_FILE = "uagent\.env"
if (-not (Test-Path $ENV_FILE)) {
    Copy-Item "uagent\.env.template" $ENV_FILE
}

# Read the current content
$content = Get-Content $ENV_FILE
$content = $content -replace "CANISTER_ID_CANDIDATE_PROFILE=.*", "CANISTER_ID_CANDIDATE_PROFILE=$CANDIDATE_PROFILE_ID"
$content = $content -replace "CANISTER_ID_JOB_LISTING=.*", "CANISTER_ID_JOB_LISTING=$JOB_LISTING_ID"
$content = $content -replace "CANISTER_ID_MATCH_ENGINE=.*", "CANISTER_ID_MATCH_ENGINE=$MATCH_ENGINE_ID"
$content = $content -replace "ICP_NETWORK=.*", "ICP_NETWORK=$Network"

# Write back to file
$content | Set-Content $ENV_FILE

Write-Host "✅ Environment variables updated in $ENV_FILE" -ForegroundColor Green

# Test canisters
Write-Host ""
Write-Host "🧪 Testing canister deployment..." -ForegroundColor Yellow

Write-Host "Testing CandidateProfile canister..."
dfx canister --network $Network call candidate_profile getStats

Write-Host "Testing JobListing canister..."
dfx canister --network $Network call job_listing getStats

Write-Host "Testing MatchEngine canister..."
dfx canister --network $Network call match_engine getStats

# Show frontend URLs
if ($Network -eq "local") {
    $FRONTEND_ID = $null
    try {
        $FRONTEND_ID = dfx canister --network local id decentwork_frontend 2>$null
    } catch {
        # Frontend canister not deployed, that's okay
    }
    
    if ($FRONTEND_ID) {
        Write-Host ""
        Write-Host "🌐 Frontend URL: http://localhost:4943/?canisterId=$FRONTEND_ID" -ForegroundColor Blue
    }
    
    Write-Host ""
    Write-Host "🔗 Local Network URLs:" -ForegroundColor Blue
    $CANDID_UI_ID = dfx canister --network local id __Candid_UI
    Write-Host "Candid UI: http://localhost:4943/?canisterId=$CANDID_UI_ID"
    Write-Host "CandidateProfile: http://localhost:4943/?canisterId=$CANDIDATE_PROFILE_ID"
    Write-Host "JobListing: http://localhost:4943/?canisterId=$JOB_LISTING_ID"
    Write-Host "MatchEngine: http://localhost:4943/?canisterId=$MATCH_ENGINE_ID"
}

Write-Host ""
Write-Host "🎉 Deployment completed successfully!" -ForegroundColor Green
Write-Host ""
Write-Host "📋 Next Steps:" -ForegroundColor Yellow
Write-Host "1. Start the uAgent: cd uagent && python main.py"
Write-Host "2. Test the system via Candid UI"
Write-Host "3. Register agent on Agentverse: python scripts/register-agents.py"

if ($Network -eq "local") {
    Write-Host ""
    Write-Host "💡 To stop the local replica later:" -ForegroundColor Yellow
    Write-Host "   dfx stop"
}
