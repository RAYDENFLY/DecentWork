import React, { useState, useRef, useEffect } from 'react';
import { Send, Bot, User, Sparkles, Cpu } from 'lucide-react';

interface Message {
  id: string;
  type: 'user' | 'ai';
  content: string;
  timestamp: Date;
}

export function Chat() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      type: 'ai',
      content: 'Hello! I\'m your AI-powered job matching assistant, powered by the Internet Computer and Fetch.ai agents. I can help you find jobs, post positions, or answer questions about the decentralized work ecosystem. How can I assist you today?',
      timestamp: new Date(),
    },
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(scrollToBottom, [messages]);

  const handleSend = async () => {
    if (!input.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      type: 'user',
      content: input,
      timestamp: new Date(),
    };

    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsTyping(true);

    // Simulate AI response
    setTimeout(() => {
      const aiMessage: Message = {
        id: (Date.now() + 1).toString(),
        type: 'ai',
        content: generateAIResponse(input),
        timestamp: new Date(),
      };
      setMessages(prev => [...prev, aiMessage]);
      setIsTyping(false);
    }, 1500);
  };

  const generateAIResponse = (userInput: string): string => {
    const lowerInput = userInput.toLowerCase();
    
    if (lowerInput.includes('job') || lowerInput.includes('work') || lowerInput.includes('position')) {
      return 'I found several relevant job opportunities for you! Based on your profile analysis, here are the top matches:\n\n🎯 **Senior React Developer** at CryptoCorp (95% match)\n• Remote position, 8.5 ICP/month\n• Skills: React, TypeScript, Web3\n\n🎯 **Frontend Engineer** at DeFi Solutions (87% match)\n• San Francisco, 0.8 ICP/hour\n• Skills: Vue.js, JavaScript, DeFi\n\nWould you like me to help you apply to any of these positions?';
    }
    
    if (lowerInput.includes('profile') || lowerInput.includes('skill')) {
      return 'Your profile looks great! Here\'s what I can see:\n\n✅ **Current Skills**: React, TypeScript, Node.js, Motoko\n✅ **Reputation Score**: 4.8/5 (47 reviews)\n✅ **Completion Rate**: 98%\n\nTo improve your matching score, consider adding these trending skills:\n• Web3 development\n• Smart contract integration\n• Decentralized storage (IPFS)\n\nWould you like me to recommend some learning resources?';
    }
    
    if (lowerInput.includes('pay') || lowerInput.includes('salary') || lowerInput.includes('icp') || lowerInput.includes('money')) {
      return 'Great question about compensation! Here\'s the current market data:\n\n💰 **Average Rates (ICP)**:\n• Junior Developer: 3-5 ICP/month\n• Mid-level: 5-8 ICP/month\n• Senior: 8-15 ICP/month\n• Specialist/Lead: 12-20+ ICP/month\n\n📊 **Payment Security**:\n• All payments are secured by smart contracts\n• Escrow system protects both parties\n• Automatic release upon milestone completion\n\nCurrent ICP price makes these rates very competitive with traditional markets!';
    }
    
    if (lowerInput.includes('how') || lowerInput.includes('start') || lowerInput.includes('begin')) {
      return 'Welcome to decentralized work! Here\'s how to get started:\n\n🚀 **For Workers**:\n1. Complete your profile with skills & portfolio\n2. Verify your identity using ICP\n3. Build reputation through small projects\n4. Apply to matched opportunities\n\n🏢 **For Employers**:\n1. Set up company profile\n2. Post detailed job requirements\n3. Review AI-matched candidates\n4. Use smart contracts for secure payments\n\n🎯 **Pro Tip**: The AI learns from your preferences to improve matches over time!';
    }
    
    return 'I understand you\'re interested in decentralized work opportunities! Our platform uses advanced AI agents running on Internet Computer to match talent with opportunities. The system analyzes skills, preferences, and reputation to create perfect matches.\n\nKey features:\n• 🤖 AI-powered matching\n• 🔒 Blockchain-secured payments\n• ⭐ Decentralized reputation system\n• 🌍 Global talent pool\n\nWhat specific aspect would you like to explore? Jobs, payments, or profile optimization?';
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 h-[calc(100vh-8rem)]">
      <div className="bg-gray-800 rounded-xl border border-gray-700 h-full flex flex-col">
        {/* Header */}
        <div className="flex items-center space-x-3 p-6 border-b border-gray-700">
          <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full flex items-center justify-center">
            <Sparkles className="w-5 h-5 text-white" />
          </div>
          <div>
            <h2 className="text-xl font-semibold text-white">AI Job Assistant</h2>
            <p className="text-gray-400 text-sm flex items-center space-x-1">
              <Cpu className="w-3 h-3" />
              <span>Powered by ICP + Fetch.ai</span>
            </p>
          </div>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-6 space-y-4">
          {messages.map((message) => (
            <div
              key={message.id}
              className={`flex items-start space-x-3 ${
                message.type === 'user' ? 'justify-end' : 'justify-start'
              }`}
            >
              {message.type === 'ai' && (
                <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full flex items-center justify-center flex-shrink-0">
                  <Bot className="w-4 h-4 text-white" />
                </div>
              )}
              <div
                className={`max-w-xs lg:max-w-md px-4 py-3 rounded-lg ${
                  message.type === 'user'
                    ? 'bg-blue-600 text-white'
                    : 'bg-gray-700 text-gray-300'
                }`}
              >
                <p className="whitespace-pre-line">{message.content}</p>
                <span className="text-xs opacity-70 mt-2 block">
                  {message.timestamp.toLocaleTimeString()}
                </span>
              </div>
              {message.type === 'user' && (
                <div className="w-8 h-8 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center flex-shrink-0">
                  <User className="w-4 h-4 text-white" />
                </div>
              )}
            </div>
          ))}
          
          {isTyping && (
            <div className="flex items-start space-x-3">
              <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full flex items-center justify-center">
                <Bot className="w-4 h-4 text-white" />
              </div>
              <div className="bg-gray-700 text-gray-300 px-4 py-3 rounded-lg">
                <div className="flex space-x-1">
                  <div className="w-2 h-2 bg-gray-400 rounded-full animate-pulse"></div>
                  <div className="w-2 h-2 bg-gray-400 rounded-full animate-pulse" style={{ animationDelay: '0.2s' }}></div>
                  <div className="w-2 h-2 bg-gray-400 rounded-full animate-pulse" style={{ animationDelay: '0.4s' }}></div>
                </div>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Input */}
        <div className="p-6 border-t border-gray-700">
          <div className="flex space-x-3">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSend()}
              placeholder="Ask about jobs, skills, payments, or anything else..."
              className="flex-1 px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:border-blue-500 focus:outline-none"
            />
            <button
              onClick={handleSend}
              disabled={!input.trim() || isTyping}
              className="px-6 py-3 bg-blue-600 hover:bg-blue-700 disabled:bg-gray-600 text-white rounded-lg transition-colors duration-200 flex items-center space-x-2"
            >
              <Send className="w-4 h-4" />
              <span>Send</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}