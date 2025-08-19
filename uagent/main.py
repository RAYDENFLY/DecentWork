#!/usr/bin/env python3
"""
DecentWork Agent - Main entry point for Fetch.ai uAgent
Connects to Internet Computer canisters and manages job matching workflow
"""

import asyncio
import logging
from typing import Dict, List, Optional
from datetime import datetime

from uagents import Agent, Context, Protocol, Model
from uagents.setup import fund_agent_if_low
from pydantic import BaseModel

# Configure logging
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

# Agent configuration
AGENT_NAME = "decent_work_matcher"
AGENT_SEED = "decent_work_secret_seed_phrase_2024"
AGENT_PORT = 8001
AGENT_ENDPOINT = f"http://localhost:{AGENT_PORT}/submit"

# Agentverse configuration
AGENTVERSE_MAILBOX_KEY = "your_agentverse_mailbox_key_here"  # Replace with actual key
AGENTVERSE_ENDPOINT = "https://agentverse.ai"

# Internet Computer configuration
ICP_NETWORK = "local"  # Change to "ic" for mainnet
CANISTER_IDS = {
    "candidate_profile": "rdmx6-jaaaa-aaaah-qcaiq-cai",
    "job_listing": "rrkah-fqaaa-aaaah-qcaiq-cai", 
    "match_engine": "ryjl3-tyaaa-aaaah-qcaiq-cai"
}

# Create the main agent
agent = Agent(
    name=AGENT_NAME,
    seed=AGENT_SEED,
    port=AGENT_PORT,
    endpoint=[AGENT_ENDPOINT],
    mailbox=f"{AGENTVERSE_MAILBOX_KEY}@https://agentverse.ai"
)

# Fund agent if needed (testnet only)
fund_agent_if_low(agent.wallet.address())

# Data models
class JobMatchRequest(Model):
    job_id: str
    max_results: Optional[int] = 10
    min_score: Optional[float] = 0.5

class CandidateMatchRequest(Model):
    candidate_id: str
    skills: List[str]
    location: str
    max_results: Optional[int] = 10

class MatchResult(Model):
    match_id: str
    job_id: str
    candidate_id: str
    score: float
    matched_skills: List[str]
    created_at: str

class JobPosting(Model):
    job_id: str
    title: str
    description: str
    skills: List[str]
    budget: float
    location: str
    is_remote: bool

class NotificationRequest(Model):
    recipient_type: str  # "candidate" or "employer"
    recipient_id: str
    message: str
    job_id: Optional[str] = None
    match_id: Optional[str] = None

# Import protocols
from protocols.chat import chat_protocol
from protocols.matching import matching_protocol as external_matching_protocol

# Protocols
matching_protocol = Protocol("JobMatching")
notification_protocol = Protocol("Notifications")

# Agent state
agent_state = {
    "active_matches": {},
    "processed_jobs": set(),
    "notification_queue": []
}

class ICPClient:
    """Client for interacting with Internet Computer canisters"""
    
    def __init__(self, network: str = "local"):
        self.network = network
        self.canister_ids = CANISTER_IDS
    
    async def call_canister(self, canister_name: str, method: str, args: Dict = None):
        """Call a canister method via HTTP gateway"""
        try:
            # In production, this would use the IC agent SDK
            # For demo, we'll simulate the responses
            if canister_name == "match_engine" and method == "findCandidatesForJob":
                return await self._mock_find_candidates(args)
            elif canister_name == "job_listing" and method == "getOpenJobs":
                return await self._mock_get_jobs()
            elif canister_name == "candidate_profile" and method == "getAllProfiles":
                return await self._mock_get_profiles()
            
            return {"success": False, "error": "Method not implemented"}
            
        except Exception as e:
            logger.error(f"Error calling canister {canister_name}.{method}: {e}")
            return {"success": False, "error": str(e)}
    
    async def _mock_find_candidates(self, args: Dict):
        """Mock response for candidate matching"""
        return {
            "success": True,
            "data": [
                {
                    "match_id": "match_001",
                    "job_id": args.get("job_id", "job_1"),
                    "candidate_id": "candidate_001",
                    "score": 0.95,
                    "matched_skills": ["React", "TypeScript", "Web3"],
                    "created_at": datetime.now().isoformat()
                },
                {
                    "match_id": "match_002", 
                    "job_id": args.get("job_id", "job_1"),
                    "candidate_id": "candidate_002",
                    "score": 0.87,
                    "matched_skills": ["React", "JavaScript"],
                    "created_at": datetime.now().isoformat()
                }
            ]
        }
    
    async def _mock_get_jobs(self):
        """Mock response for open jobs"""
        return {
            "success": True,
            "data": [
                {
                    "job_id": "job_001",
                    "title": "Senior React Developer",
                    "description": "Build the next generation of dApps",
                    "skills": ["React", "TypeScript", "Web3", "Motoko"],
                    "budget": 8.5,
                    "location": "Remote",
                    "is_remote": True
                }
            ]
        }
    
    async def _mock_get_profiles(self):
        """Mock response for candidate profiles"""
        return {
            "success": True,
            "data": [
                {
                    "candidate_id": "candidate_001",
                    "name": "Alex Thompson",
                    "skills": ["React", "TypeScript", "Web3", "Motoko"],
                    "hourly_rate": 0.8,
                    "location": "San Francisco",
                    "reputation_score": 4.8
                }
            ]
        }

# Initialize ICP client
icp_client = ICPClient(ICP_NETWORK)

@matching_protocol.on_message(model=JobMatchRequest, replies={MatchResult})
async def handle_job_match_request(ctx: Context, sender: str, msg: JobMatchRequest):
    """Handle incoming job matching requests"""
    logger.info(f"Received job match request for job {msg.job_id} from {sender}")
    
    try:
        # Call the MatchEngine canister
        result = await icp_client.call_canister(
            "match_engine",
            "findCandidatesForJob", 
            {
                "job_id": msg.job_id,
                "max_results": msg.max_results,
                "min_score": msg.min_score
            }
        )
        
        if result["success"]:
            matches = result["data"]
            logger.info(f"Found {len(matches)} matches for job {msg.job_id}")
            
            # Store matches in agent state
            agent_state["active_matches"][msg.job_id] = matches
            
            # Send first match back as response
            if matches:
                first_match = matches[0]
                match_response = MatchResult(**first_match)
                await ctx.send(sender, match_response)
                
                # Queue notifications for other matches
                for match in matches[1:]:
                    notification = NotificationRequest(
                        recipient_type="candidate",
                        recipient_id=match["candidate_id"],
                        message=f"New job match found! {msg.job_id} - {match['score']*100:.1f}% match",
                        job_id=msg.job_id,
                        match_id=match["match_id"]
                    )
                    agent_state["notification_queue"].append(notification)
            else:
                logger.warning(f"No matches found for job {msg.job_id}")
        else:
            logger.error(f"Failed to find matches: {result['error']}")
            
    except Exception as e:
        logger.error(f"Error processing match request: {e}")

@notification_protocol.on_message(model=NotificationRequest)
async def handle_notification_request(ctx: Context, sender: str, msg: NotificationRequest):
    """Handle notification requests"""
    logger.info(f"Processing notification for {msg.recipient_type} {msg.recipient_id}")
    
    try:
        # In production, this would trigger n8n workflows
        await send_notification(msg)
        logger.info(f"Notification sent successfully to {msg.recipient_id}")
        
    except Exception as e:
        logger.error(f"Error sending notification: {e}")

async def send_notification(notification: NotificationRequest):
    """Send notification via n8n webhook or direct integration"""
    # Mock n8n webhook call
    webhook_data = {
        "recipient_type": notification.recipient_type,
        "recipient_id": notification.recipient_id,
        "message": notification.message,
        "job_id": notification.job_id,
        "match_id": notification.match_id,
        "timestamp": datetime.now().isoformat()
    }
    
    # In production, this would be an actual HTTP call to n8n
    logger.info(f"Sending webhook to n8n: {webhook_data}")
    
    # Simulate successful notification
    await asyncio.sleep(0.1)

@agent.on_interval(period=30.0)
async def check_new_jobs(ctx: Context):
    """Periodically check for new job postings"""
    logger.info("Checking for new job postings...")
    
    try:
        # Get open jobs from JobListing canister
        result = await icp_client.call_canister("job_listing", "getOpenJobs")
        
        if result["success"]:
            jobs = result["data"]
            
            for job in jobs:
                job_id = job["job_id"]
                
                # Skip if we've already processed this job
                if job_id not in agent_state["processed_jobs"]:
                    logger.info(f"Processing new job: {job_id}")
                    
                    # Trigger automatic matching
                    match_request = JobMatchRequest(
                        job_id=job_id,
                        max_results=5,
                        min_score=0.7
                    )
                    
                    # Process the match request
                    await handle_job_match_request(ctx, agent.address, match_request)
                    
                    # Mark job as processed
                    agent_state["processed_jobs"].add(job_id)
                    
    except Exception as e:
        logger.error(f"Error checking for new jobs: {e}")

@agent.on_interval(period=10.0)
async def process_notification_queue(ctx: Context):
    """Process queued notifications"""
    if agent_state["notification_queue"]:
        logger.info(f"Processing {len(agent_state['notification_queue'])} queued notifications")
        
        # Process up to 5 notifications at a time
        for _ in range(min(5, len(agent_state["notification_queue"]))):
            notification = agent_state["notification_queue"].pop(0)
            await handle_notification_request(ctx, agent.address, notification)

@agent.on_event("startup")
async def initialize_agent(ctx: Context):
    """Initialize agent on startup"""
    logger.info(f"DecentWork Agent {agent.name} starting up...")
    logger.info(f"Agent address: {agent.address}")
    logger.info(f"Connecting to ICP network: {ICP_NETWORK}")
    
    # Register protocols
    agent.include(matching_protocol)
    agent.include(notification_protocol) 
    agent.include(chat_protocol)  # For ASI:One integration
    
    logger.info("Agent initialization complete!")

@agent.on_event("shutdown")
async def cleanup_agent(ctx: Context):
    """Cleanup on shutdown"""
    logger.info("DecentWork Agent shutting down...")
    
    # Save any persistent state here
    logger.info(f"Processed {len(agent_state['processed_jobs'])} jobs")
    logger.info(f"Active matches: {len(agent_state['active_matches'])}")

if __name__ == "__main__":
    logger.info("Starting DecentWork Agent...")
    agent.run()