"""
Chat Protocol - Handles ASI:One integration and natural language processing
"""

from uagents import Protocol
from pydantic import BaseModel
from typing import List, Optional, Dict, Any
import re
import sys
sys.path.append('..')
from main import icp_client

# Data models for chat protocol
class ChatMessage(BaseModel):
    message_id: str
    user_id: str
    content: str
    timestamp: str
    intent: Optional[str] = None

class ChatResponse(BaseModel):
    message_id: str
    response: str
    actions: Optional[List[Dict[str, Any]]] = None
    suggestions: Optional[List[str]] = None

class JobQuery(BaseModel):
    query: str
    user_id: str
    filters: Optional[Dict[str, Any]] = None

class ProfileUpdateRequest(BaseModel):
    user_id: str
    updates: Dict[str, Any]

# Create the chat protocol  
chat_protocol = Protocol("NaturalLanguageChat", version="1.0")

@chat_protocol.on_message(model=ChatMessage, replies=ChatResponse)
async def handle_chat_message(ctx, sender: str, msg: ChatMessage):
    """Process natural language messages from ASI:One interface"""
    
    # Simple intent detection (in production, use NLP models)
    intent = detect_intent(msg.content)
    
    response = ChatResponse(
        message_id=f"resp_{msg.message_id}",
        response="",
        actions=[],
        suggestions=[]
    )
    
    if intent == "job_search":
        # Extract skills/keywords from user message
        skills = extract_skills_from_message(msg.content)
        job_result = await icp_client.call_canister("job_listing", "searchBySkills", {"skills": skills})
        if job_result["success"] and job_result["data"]:
            jobs = job_result["data"]
            job_list = []
            for job in jobs:
                job_list.append(f"{job['title']} ({job['location']}) - Skills: {', '.join(job['skills'])}")
            response.response = "Berikut pekerjaan yang cocok untukmu:\n" + "\n".join(job_list)
        else:
            response.response = "Maaf, tidak ditemukan pekerjaan yang cocok untuk skill: " + ", ".join(skills)
def extract_skills_from_message(message: str) -> List[str]:
    # Simple skill extraction: split by space, filter known keywords
    known_skills = [
        "react", "typescript", "javascript", "node.js", "motoko", "fullstack", "backend", "frontend", "python", "solidity", "web3", "devops", "blockchain"
    ]
    message_lower = message.lower()
    found = []
    for skill in known_skills:
        if skill in message_lower:
            found.append(skill)
    # If no skill found, fallback to all words
    if not found:
        found = re.findall(r"\w+", message_lower)
    return found
        
    elif intent == "post_job":
        response.response = "I can help you post a new job. What position are you looking to fill?"
        response.suggestions = ["React Developer", "Full-stack Engineer", "Motoko Developer"]
        
    elif intent == "profile_update":
        response.response = "I can help you update your profile. What would you like to change?"
        response.suggestions = ["Add skills", "Update availability", "Change rates"]
        
    else:
        response.response = generate_general_response(msg.content)
    
    await ctx.send(sender, response)

def detect_intent(message: str) -> str:
    """Simple intent detection based on keywords"""
    message_lower = message.lower()
    
    job_search_keywords = ["find job", "looking for", "job search", "opportunities"]
    post_job_keywords = ["post job", "hire", "looking for developer", "need help"]
    profile_keywords = ["update profile", "add skill", "change rate", "availability"]
    
    if any(keyword in message_lower for keyword in job_search_keywords):
        return "job_search"
    elif any(keyword in message_lower for keyword in post_job_keywords):
        return "post_job"  
    elif any(keyword in message_lower for keyword in profile_keywords):
        return "profile_update"
    
    return "general"

def generate_general_response(message: str) -> str:
    """Generate general responses for unrecognized intents"""
    responses = [
        "I can help you with job searching, posting jobs, or updating your profile. What would you like to do?",
        "As your decentralized work assistant, I can match you with opportunities or help manage your career. How can I assist?",
        "I'm here to help with your decentralized career! I can find jobs, post positions, or optimize your profile.",
    ]
    
    # Simple response selection based on message content
    return responses[len(message) % len(responses)]

@chat_protocol.on_message(model=JobQuery)
async def handle_job_query(ctx, sender: str, msg: JobQuery):
    """Handle specific job queries from chat interface"""
    # Implementation would process natural language job queries
    # and return structured search results
    pass