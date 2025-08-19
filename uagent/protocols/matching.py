"""
Matching Protocol - Handles job-candidate matching communication
"""

from uagents import Protocol
from pydantic import BaseModel
from typing import List, Optional

# Data models for matching protocol
class SkillMatchRequest(BaseModel):
    skills: List[str]
    location: Optional[str] = None
    min_score: Optional[float] = 0.5

class JobMatchResponse(BaseModel):
    job_id: str
    title: str
    company: str
    match_score: float
    matched_skills: List[str]
    budget: float
    location: str
    is_remote: bool

class CandidateMatchResponse(BaseModel):
    candidate_id: str
    name: str
    match_score: float
    matched_skills: List[str]
    hourly_rate: float
    reputation_score: float
    location: str

class MatchNotification(BaseModel):
    match_id: str
    recipient_id: str
    message: str
    match_type: str  # "job" or "candidate"
    urgency: str  # "low", "medium", "high"

# Create the matching protocol
matching_protocol = Protocol("JobCandidateMatching", version="1.0")

@matching_protocol.on_message(model=SkillMatchRequest, replies=JobMatchResponse)
async def handle_skill_match_request(ctx, sender: str, msg: SkillMatchRequest):
    """Handle skill-based matching requests from candidates"""
    # Implementation would call ICP canisters for matching
    pass

@matching_protocol.on_message(model=MatchNotification)
async def handle_match_notification(ctx, sender: str, msg: MatchNotification):
    """Handle match notifications for broadcasting"""
    # Implementation would trigger n8n workflows
    pass