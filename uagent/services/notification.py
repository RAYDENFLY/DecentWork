"""
Notification Service - Handles various notification channels for DecentWork platform
Integrates with n8n workflows, Slack, email, and other communication channels
"""

import asyncio
import logging
import json
from typing import Dict, List, Optional, Any
from datetime import datetime
from enum import Enum
import aiohttp
from pydantic import BaseModel

logger = logging.getLogger(__name__)

class NotificationType(Enum):
    JOB_MATCH = "job_match"
    APPLICATION_RECEIVED = "application_received"
    JOB_POSTED = "job_posted"
    PAYMENT_RECEIVED = "payment_received"
    REPUTATION_UPDATE = "reputation_update"
    SYSTEM_ALERT = "system_alert"

class NotificationChannel(Enum):
    SLACK = "slack"
    EMAIL = "email"
    SMS = "sms"
    WEBHOOK = "webhook"
    IN_APP = "in_app"

class NotificationPriority(Enum):
    LOW = "low"
    MEDIUM = "medium"
    HIGH = "high"
    URGENT = "urgent"

class NotificationRequest(BaseModel):
    recipient_id: str
    recipient_type: str  # "candidate" or "employer"
    notification_type: NotificationType
    title: str
    message: str
    priority: NotificationPriority = NotificationPriority.MEDIUM
    channels: List[NotificationChannel] = [NotificationChannel.IN_APP]
    metadata: Optional[Dict[str, Any]] = None
    scheduled_at: Optional[datetime] = None

class NotificationResponse(BaseModel):
    notification_id: str
    status: str
    sent_at: datetime
    channels_sent: List[str]
    errors: Optional[List[str]] = None

class NotificationService:
    """Main notification service that handles all communication channels"""
    
    def __init__(self, config: Dict[str, Any]):
        self.config = config
        self.n8n_webhook_url = config.get("n8n_webhook_url", "http://localhost:5678/webhook/decentwork")
        self.slack_webhook_url = config.get("slack_webhook_url")
        self.email_service_url = config.get("email_service_url")
        self.sms_service_url = config.get("sms_service_url")
        
        # Notification queue for batch processing
        self.notification_queue: List[NotificationRequest] = []
        self.processing = False
    
    async def send_notification(self, request: NotificationRequest) -> NotificationResponse:
        """Send a notification through specified channels"""
        notification_id = f"notif_{int(datetime.now().timestamp())}"
        sent_channels = []
        errors = []
        
        logger.info(f"Sending notification {notification_id} to {request.recipient_id}")
        
        # Process each channel
        for channel in request.channels:
            try:
                if channel == NotificationChannel.SLACK:
                    await self._send_slack_notification(request)
                    sent_channels.append("slack")
                    
                elif channel == NotificationChannel.EMAIL:
                    await self._send_email_notification(request)
                    sent_channels.append("email")
                    
                elif channel == NotificationChannel.SMS:
                    await self._send_sms_notification(request)
                    sent_channels.append("sms")
                    
                elif channel == NotificationChannel.WEBHOOK:
                    await self._send_webhook_notification(request)
                    sent_channels.append("webhook")
                    
                elif channel == NotificationChannel.IN_APP:
                    await self._send_in_app_notification(request)
                    sent_channels.append("in_app")
                    
            except Exception as e:
                error_msg = f"Failed to send via {channel.value}: {str(e)}"
                logger.error(error_msg)
                errors.append(error_msg)
        
        return NotificationResponse(
            notification_id=notification_id,
            status="sent" if sent_channels else "failed",
            sent_at=datetime.now(),
            channels_sent=sent_channels,
            errors=errors if errors else None
        )
    
    async def _send_slack_notification(self, request: NotificationRequest):
        """Send notification via Slack webhook"""
        if not self.slack_webhook_url:
            raise ValueError("Slack webhook URL not configured")
        
        # Format message for Slack
        slack_message = self._format_slack_message(request)
        
        async with aiohttp.ClientSession() as session:
            async with session.post(self.slack_webhook_url, json=slack_message) as response:
                if response.status != 200:
                    raise Exception(f"Slack API error: {response.status}")
                
        logger.info(f"Slack notification sent to {request.recipient_id}")
    
    async def _send_email_notification(self, request: NotificationRequest):
        """Send notification via email service"""
        if not self.email_service_url:
            raise ValueError("Email service URL not configured")
        
        email_data = {
            "to": request.recipient_id,  # Assuming recipient_id is email
            "subject": request.title,
            "body": request.message,
            "priority": request.priority.value,
            "metadata": request.metadata
        }
        
        async with aiohttp.ClientSession() as session:
            async with session.post(self.email_service_url, json=email_data) as response:
                if response.status != 200:
                    raise Exception(f"Email service error: {response.status}")
                
        logger.info(f"Email notification sent to {request.recipient_id}")
    
    async def _send_sms_notification(self, request: NotificationRequest):
        """Send notification via SMS service"""
        if not self.sms_service_url:
            raise ValueError("SMS service URL not configured")
        
        # Only send SMS for high priority notifications
        if request.priority not in [NotificationPriority.HIGH, NotificationPriority.URGENT]:
            logger.info(f"Skipping SMS for {request.priority.value} priority notification")
            return
        
        sms_data = {
            "to": request.recipient_id,  # Assuming recipient_id is phone number
            "message": f"{request.title}: {request.message}",
            "priority": request.priority.value
        }
        
        async with aiohttp.ClientSession() as session:
            async with session.post(self.sms_service_url, json=sms_data) as response:
                if response.status != 200:
                    raise Exception(f"SMS service error: {response.status}")
                
        logger.info(f"SMS notification sent to {request.recipient_id}")
    
    async def _send_webhook_notification(self, request: NotificationRequest):
        """Send notification via n8n webhook"""
        webhook_data = {
            "recipient_id": request.recipient_id,
            "recipient_type": request.recipient_type,
            "notification_type": request.notification_type.value,
            "title": request.title,
            "message": request.message,
            "priority": request.priority.value,
            "timestamp": datetime.now().isoformat(),
            "metadata": request.metadata or {}
        }
        
        async with aiohttp.ClientSession() as session:
            async with session.post(self.n8n_webhook_url, json=webhook_data) as response:
                if response.status != 200:
                    raise Exception(f"n8n webhook error: {response.status}")
                
        logger.info(f"Webhook notification sent to n8n for {request.recipient_id}")
    
    async def _send_in_app_notification(self, request: NotificationRequest):
        """Store in-app notification (would typically save to database)"""
        # In production, this would save to a database or cache
        notification_data = {
            "recipient_id": request.recipient_id,
            "title": request.title,
            "message": request.message,
            "type": request.notification_type.value,
            "priority": request.priority.value,
            "created_at": datetime.now().isoformat(),
            "read": False,
            "metadata": request.metadata
        }
        
        # Mock storage - in production, save to database
        logger.info(f"In-app notification stored for {request.recipient_id}: {notification_data}")
    
    def _format_slack_message(self, request: NotificationRequest) -> Dict[str, Any]:
        """Format notification for Slack"""
        
        # Choose emoji based on notification type
        emoji_map = {
            NotificationType.JOB_MATCH: "🎯",
            NotificationType.APPLICATION_RECEIVED: "📝",
            NotificationType.JOB_POSTED: "💼",
            NotificationType.PAYMENT_RECEIVED: "💰",
            NotificationType.REPUTATION_UPDATE: "⭐",
            NotificationType.SYSTEM_ALERT: "🚨"
        }
        
        emoji = emoji_map.get(request.notification_type, "📢")
        
        # Choose color based on priority
        color_map = {
            NotificationPriority.LOW: "#36a64f",      # Green
            NotificationPriority.MEDIUM: "#ff9500",   # Orange  
            NotificationPriority.HIGH: "#ff0000",     # Red
            NotificationPriority.URGENT: "#8b0000"    # Dark Red
        }
        
        color = color_map.get(request.priority, "#36a64f")
        
        slack_message = {
            "text": f"{emoji} {request.title}",
            "attachments": [
                {
                    "color": color,
                    "fields": [
                        {
                            "title": "Recipient",
                            "value": f"{request.recipient_type.title()}: {request.recipient_id}",
                            "short": True
                        },
                        {
                            "title": "Priority", 
                            "value": request.priority.value.title(),
                            "short": True
                        },
                        {
                            "title": "Message",
                            "value": request.message,
                            "short": False
                        }
                    ],
                    "footer": "DecentWork Platform",
                    "ts": int(datetime.now().timestamp())
                }
            ]
        }
        
        # Add metadata fields if present
        if request.metadata:
            for key, value in request.metadata.items():
                slack_message["attachments"][0]["fields"].append({
                    "title": key.replace("_", " ").title(),
                    "value": str(value),
                    "short": True
                })
        
        return slack_message
    
    async def queue_notification(self, request: NotificationRequest):
        """Add notification to queue for batch processing"""
        self.notification_queue.append(request)
        logger.info(f"Notification queued for {request.recipient_id}")
    
    async def process_notification_queue(self):
        """Process all queued notifications"""
        if self.processing or not self.notification_queue:
            return
        
        self.processing = True
        logger.info(f"Processing {len(self.notification_queue)} queued notifications")
        
        try:
            # Process notifications in batches
            batch_size = 10
            while self.notification_queue:
                batch = self.notification_queue[:batch_size]
                self.notification_queue = self.notification_queue[batch_size:]
                
                # Process batch concurrently
                tasks = [self.send_notification(request) for request in batch]
                results = await asyncio.gather(*tasks, return_exceptions=True)
                
                # Log results
                for i, result in enumerate(results):
                    if isinstance(result, Exception):
                        logger.error(f"Failed to process notification {i}: {result}")
                    else:
                        logger.info(f"Notification {result.notification_id} processed successfully")
                
                # Small delay between batches
                await asyncio.sleep(0.1)
                
        finally:
            self.processing = False
    
    async def send_job_match_notification(self, candidate_id: str, job_id: str, 
                                        match_score: float, job_title: str):
        """Convenience method for job match notifications"""
        request = NotificationRequest(
            recipient_id=candidate_id,
            recipient_type="candidate",
            notification_type=NotificationType.JOB_MATCH,
            title="New Job Match Found!",
            message=f"You have a {match_score*100:.1f}% match with '{job_title}'. Check it out!",
            priority=NotificationPriority.MEDIUM,
            channels=[NotificationChannel.SLACK, NotificationChannel.IN_APP],
            metadata={
                "job_id": job_id,
                "match_score": match_score,
                "job_title": job_title
            }
        )
        
        return await self.send_notification(request)
    
    async def send_application_notification(self, employer_id: str, job_id: str, 
                                          candidate_name: str):
        """Convenience method for application notifications"""
        request = NotificationRequest(
            recipient_id=employer_id,
            recipient_type="employer", 
            notification_type=NotificationType.APPLICATION_RECEIVED,
            title="New Job Application",
            message=f"{candidate_name} has applied for your job posting.",
            priority=NotificationPriority.MEDIUM,
            channels=[NotificationChannel.SLACK, NotificationChannel.EMAIL, NotificationChannel.IN_APP],
            metadata={
                "job_id": job_id,
                "candidate_name": candidate_name
            }
        )
        
        return await self.send_notification(request)

# Factory function for creating notification service
def create_notification_service(config: Dict[str, Any] = None) -> NotificationService:
    """Create and configure notification service"""
    default_config = {
        "n8n_webhook_url": "http://localhost:5678/webhook/decentwork",
        "slack_webhook_url": None,  # Set via environment variable
        "email_service_url": None,  # Set via environment variable  
        "sms_service_url": None     # Set via environment variable
    }
    
    if config:
        default_config.update(config)
    
    return NotificationService(default_config)