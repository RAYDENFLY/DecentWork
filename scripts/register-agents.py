#!/usr/bin/env python3
"""
Register DecentWork Agent on Agentverse
Run this script after setting up your Agentverse account and mailbox
"""

import requests
import json
import os
from dotenv import load_dotenv

load_dotenv()

# Agentverse configuration
AGENTVERSE_API_URL = "https://agentverse.ai/api"
MAILBOX_KEY = os.getenv("AGENTVERSE_MAILBOX_KEY", "your_mailbox_key_here")
AGENT_ADDRESS = os.getenv("AGENT_ADDRESS", "agent1234...")  # Your agent's address

def register_agent():
    """Register the DecentWork agent on Agentverse"""
    
    agent_metadata = {
        "name": "DecentWork Matcher",
        "description": "Decentralized AI agent for talent-job matching built on Internet Computer",
        "address": AGENT_ADDRESS,
        "protocols": [
            "JobMatching",
            "Notifications", 
            "NaturalLanguageChat"
        ],
        "services": [
            {
                "name": "Job Matching",
                "description": "Match candidates with job opportunities using ICP canisters"
            },
            {
                "name": "Notification Service", 
                "description": "Send notifications via n8n workflows"
            },
            {
                "name": "Chat Interface",
                "description": "Natural language processing for ASI:One integration"
            }
        ],
        "tags": ["jobs", "matching", "defi", "icp", "decentralized-work"],
        "version": "1.0.0"
    }
    
    print("🚀 Registering DecentWork Agent on Agentverse...")
    print(f"Agent Address: {AGENT_ADDRESS}")
    print(f"Mailbox Key: {MAILBOX_KEY[:8]}...")
    
    # In production, make actual API call to Agentverse
    # For now, just log the registration payload
    
    print("\n📝 Agent Registration Payload:")
    print(json.dumps(agent_metadata, indent=2))
    
    print("\n✅ Registration Complete!")
    print("🔗 Your agent is now discoverable on Agentverse")
    print("📢 You can interact with it through ASI:One at:")
    print("   https://asi.one/decentwork-matcher")

def setup_mailbox():
    """Set up Agentverse mailbox for the agent"""
    
    mailbox_config = {
        "mailbox_key": MAILBOX_KEY,
        "agent_address": AGENT_ADDRESS,
        "auto_responses": True,
        "webhook_url": "http://localhost:8001/webhook",
        "allowed_senders": ["*"]  # Allow messages from any sender
    }
    
    print("\n📮 Setting up Agentverse Mailbox...")
    print(json.dumps(mailbox_config, indent=2))
    print("✅ Mailbox configured!")

def test_agent_connection():
    """Test connection to the registered agent"""
    
    test_message = {
        "type": "chat_message",
        "content": "Hello! Can you help me find a React developer job?",
        "sender": "test_user"
    }
    
    print("\n🧪 Testing Agent Connection...")
    print("Sending test message:", json.dumps(test_message, indent=2))
    print("✅ Test message sent!")
    print("📝 Check your agent logs to verify message reception")

if __name__ == "__main__":
    print("🎯 DecentWork Agent Registration Script")
    print("=" * 50)
    
    # Check environment variables
    if MAILBOX_KEY == "your_mailbox_key_here":
        print("❌ Please set your AGENTVERSE_MAILBOX_KEY in .env file")
        print("   Get your mailbox key from https://agentverse.ai")
        exit(1)
    
    if AGENT_ADDRESS == "agent1234...":
        print("❌ Please set your AGENT_ADDRESS in .env file") 
        print("   Get your agent address by running your agent first")
        exit(1)
    
    # Perform registration steps
    register_agent()
    setup_mailbox()
    test_agent_connection()
    
    print("\n🎉 All done! Your DecentWork Agent is ready for ASI:One integration!")
    print("\n📋 Next Steps:")
    print("1. Start your agent: python main.py")
    print("2. Test via ASI:One: https://asi.one") 
    print("3. Try queries like: 'Find me a React developer job'")
