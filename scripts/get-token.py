import requests
import os

AGENTVERSE_TOKEN = os.getenv("AGENTVERSE_TOKEN")

# Ambil info agent
response = requests.get(
    "https://agentverse.ai/api/v1/agents/me",
    headers={"Authorization": f"Bearer {AGENTVERSE_TOKEN}"}
)

data = response.json()
print("Mailbox URL:", data.get("mailbox_url"))
