#!/usr/bin/env node
/**
 * Demo Data Generator for DecentWork Platform
 * Creates sample jobs, candidates, and matches for testing
 */

const fs = require('fs');
const path = require('path');

// Sample job data
const sampleJobs = [
  {
    id: "job_001",
    title: "Senior React Developer",
    company: "CryptoCorp",
    description: "Build the next generation of decentralized applications on Internet Computer. We're looking for an experienced React developer with Web3 knowledge.",
    skills: ["React", "TypeScript", "Web3", "Motoko"],
    requirements: [
      "5+ years React experience",
      "TypeScript proficiency", 
      "Web3/blockchain knowledge",
      "Portfolio of dApps"
    ],
    budget: 8.5,
    budgetCurrency: "ICP",
    location: "Remote",
    isRemote: true,
    jobType: "full-time",
    status: "open"
  },
  {
    id: "job_002", 
    title: "Frontend Engineer",
    company: "DeFi Solutions",
    description: "Join our team building innovative DeFi protocols. Experience with Vue.js and blockchain technologies required.",
    skills: ["Vue.js", "JavaScript", "DeFi", "Web3"],
    requirements: [
      "3+ years frontend experience",
      "Vue.js expertise",
      "DeFi protocol knowledge",
      "Smart contract integration"
    ],
    budget: 0.8,
    budgetCurrency: "ICP",
    location: "San Francisco, CA",
    isRemote: false,
    jobType: "contract",
    status: "open"
  },
  {
    id: "job_003",
    title: "Motoko Developer", 
    company: "ICP Labs",
    description: "Join the Internet Computer ecosystem as a Motoko developer. Build next-generation smart contracts and dApps.",
    skills: ["Motoko", "Rust", "Internet Computer", "Smart Contracts"],
    requirements: [
      "Motoko programming experience",
      "IC canister development",
      "Rust knowledge preferred",
      "Distributed systems understanding"
    ],
    budget: 12.0,
    budgetCurrency: "ICP", 
    location: "Remote",
    isRemote: true,
    jobType: "full-time",
    status: "open"
  },
  {
    id: "job_004",
    title: "Full-stack Developer",
    company: "TechStart Inc",
    description: "Help us build scalable web applications. Perfect for someone looking to work part-time on exciting projects.",
    skills: ["React", "Node.js", "MongoDB", "AWS"],
    requirements: [
      "Full-stack development experience",
      "React and Node.js proficiency",
      "Database design skills",
      "Cloud deployment experience"
    ],
    budget: 6.2,
    budgetCurrency: "ICP",
    location: "New York, NY", 
    isRemote: false,
    jobType: "part-time",
    status: "open"
  }
];

// Sample candidate profiles
const sampleCandidates = [
  {
    id: "candidate_001",
    name: "Alex Thompson",
    title: "Senior React Developer",
    bio: "Passionate full-stack developer with 5+ years of experience building scalable web applications. Specialized in React, TypeScript, and Web3 technologies.",
    skills: ["React", "TypeScript", "Node.js", "Motoko", "Web3", "GraphQL"],
    hourlyRate: 0.8,
    availability: "Available",
    location: "San Francisco, CA",
    portfolioUrl: "https://alexthompson.dev",
    reputationScore: 4.8,
    totalJobs: 23
  },
  {
    id: "candidate_002", 
    name: "Sarah Chen",
    title: "Frontend Specialist",
    bio: "Creative frontend developer with expertise in modern JavaScript frameworks and user experience design.",
    skills: ["Vue.js", "JavaScript", "UI/UX", "CSS", "Figma"],
    hourlyRate: 0.7,
    availability: "Available",
    location: "New York, NY",
    portfolioUrl: "https://sarahchen.design",
    reputationScore: 4.6,
    totalJobs: 18
  },
  {
    id: "candidate_003",
    name: "David Kim", 
    title: "Full-stack Engineer",
    bio: "Experienced engineer with strong background in both frontend and backend development, specializing in scalable architectures.",
    skills: ["React", "Node.js", "Python", "PostgreSQL", "Docker"],
    hourlyRate: 0.9,
    availability: "Available",
    location: "Remote",
    portfolioUrl: "https://davidkim.tech",
    reputationScore: 4.7,
    totalJobs: 31
  },
  {
    id: "candidate_004",
    name: "Maria Rodriguez",
    title: "Motoko Developer",
    bio: "Blockchain developer specializing in Internet Computer ecosystem. Expert in Motoko and decentralized application development.",
    skills: ["Motoko", "Rust", "Internet Computer", "Smart Contracts", "Web3"],
    hourlyRate: 1.2,
    availability: "Available", 
    location: "Remote",
    portfolioUrl: "https://mariarodriguez.icp",
    reputationScore: 4.9,
    totalJobs: 15
  }
];

// Sample matches
const sampleMatches = [
  {
    id: "match_001",
    jobId: "job_001",
    candidateId: "candidate_001", 
    score: 0.95,
    matchedSkills: ["React", "TypeScript", "Web3"],
    status: "pending"
  },
  {
    id: "match_002",
    jobId: "job_001",
    candidateId: "candidate_004",
    score: 0.87,
    matchedSkills: ["Web3", "Motoko"],
    status: "pending"
  },
  {
    id: "match_003", 
    jobId: "job_002",
    candidateId: "candidate_002",
    score: 0.91,
    matchedSkills: ["Vue.js", "JavaScript"],
    status: "applied"
  },
  {
    id: "match_004",
    jobId: "job_003", 
    candidateId: "candidate_004",
    score: 0.98,
    matchedSkills: ["Motoko", "Internet Computer", "Smart Contracts"],
    status: "hired"
  }
];

// Generate demo data files
function generateDemoData() {
  const outputDir = path.join(__dirname, '..', 'demo-data');
  
  // Create output directory if it doesn't exist
  if (!fs.existsSync(outputDir)) {
    fs.mkdirSync(outputDir, { recursive: true });
  }

  // Write data files
  fs.writeFileSync(
    path.join(outputDir, 'jobs.json'),
    JSON.stringify(sampleJobs, null, 2)
  );

  fs.writeFileSync(
    path.join(outputDir, 'candidates.json'), 
    JSON.stringify(sampleCandidates, null, 2)
  );

  fs.writeFileSync(
    path.join(outputDir, 'matches.json'),
    JSON.stringify(sampleMatches, null, 2)
  );

  console.log('✅ Demo data generated successfully!');
  console.log(`📁 Files created in: ${outputDir}`);
  console.log(`📊 Generated: ${sampleJobs.length} jobs, ${sampleCandidates.length} candidates, ${sampleMatches.length} matches`);
}

// CLI interface
if (require.main === module) {
  console.log('🚀 Generating DecentWork demo data...');
  generateDemoData();
}

module.exports = {
  sampleJobs,
  sampleCandidates, 
  sampleMatches,
  generateDemoData
};