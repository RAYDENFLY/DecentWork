// MatchEngine.mo - Internet Computer canister for job-candidate matching
import HashMap "mo:base/HashMap";
import Text "mo:base/Text";
import Array "mo:base/Array";
import Time "mo:base/Time";
import Result "mo:base/Result";
import Principal "mo:base/Principal";
import Float "mo:base/Float";
import Int "mo:base/Int";
import Iter "mo:base/Iter";

// Import other canisters (in production, these would be actual canister imports)
// import CandidateProfile "canister:candidate_profile";
// import JobListing "canister:job_listing";

persistent actor MatchEngine {
    
    // Data types
    public type MatchId = Text;
    public type ProfileId = Principal;
    public type JobId = Text;
    
    public type MatchScore = Float; // 0.0 to 1.0
    
    public type Match = {
        id: MatchId;
        jobId: JobId;
        candidateId: ProfileId;
        score: MatchScore;
        skillsMatched: [Text];
        createdAt: Int;
        status: MatchStatus;
    };
    
    public type MatchStatus = {
        #pending;
        #applied;
        #rejected;
        #hired;
        #completed;
    };
    
    public type MatchRequest = {
        jobId: JobId;
        maxResults: ?Nat;
        minScore: ?Float;
    };
    
    public type Job = {
        id: JobId;
        title: Text;
        skills: [Text];
        requirements: [Text];
        budget: Float;
        isRemote: Bool;
        location: Text;
    };
    
    public type Profile = {
        id: ProfileId;
        name: Text;
        skills: [Text];
        hourlyRate: Float;
        location: Text;
        reputationScore: Float;
        availability: Text;
    };
    
    // Storage
    private var matchEntries: [(MatchId, Match)] = [];
    private var matchIdCounter: Nat = 0;
    
    private transient var matches = HashMap.fromIter<MatchId, Match>(
        matchEntries.vals(), 
        10, 
        Text.equal, 
        Text.hash
    );
    
    // System upgrade hooks
    system func preupgrade() {
        matchEntries := matches.entries() |> Iter.toArray(_);
    };
    
    system func postupgrade() {
        matchEntries := [];
    };
    
    // Private functions
    private func generateMatchId() : MatchId {
        matchIdCounter += 1;
        "match_" # Int.toText(matchIdCounter)
    };
    
    /// Calculate skill match score between job and candidate
    private func calculateSkillScore(jobSkills: [Text], candidateSkills: [Text]) : Float {
        if (jobSkills.size() == 0) return 0.0;
        
        var matchedSkills: Nat = 0;
        
        for (jobSkill in jobSkills.vals()) {
            let jobSkillLower = Text.toLowercase(jobSkill);
            for (candidateSkill in candidateSkills.vals()) {
                let candidateSkillLower = Text.toLowercase(candidateSkill);
                if (Text.contains(candidateSkillLower, #text(jobSkillLower)) or 
                    Text.contains(jobSkillLower, #text(candidateSkillLower))) {
                    matchedSkills += 1;
                };
            };
        };
        
        Float.fromInt(matchedSkills) / Float.fromInt(jobSkills.size())
    };
    
    /// Calculate location match score
    private func calculateLocationScore(jobLocation: Text, isRemote: Bool, candidateLocation: Text) : Float {
        if (isRemote) return 1.0;
        
        let jobLoc = Text.toLowercase(jobLocation);
        let candidateLoc = Text.toLowercase(candidateLocation);
        
        if (Text.equal(jobLoc, candidateLoc)) return 1.0;
        if (Text.contains(jobLoc, #text(candidateLoc)) or Text.contains(candidateLoc, #text(jobLoc))) return 0.8;
        
        0.0
    };
    
    /// Calculate budget compatibility score
    private func calculateBudgetScore(jobBudget: Float, candidateRate: Float) : Float {
        let ratio = jobBudget / candidateRate;
        if (ratio >= 1.0) return 1.0;
        if (ratio >= 0.8) return ratio;
        0.0
    };
    
    /// Calculate overall match score
    private func calculateMatchScore(job: Job, candidate: Profile) : {score: Float; matchedSkills: [Text]} {
        let skillScore = calculateSkillScore(job.skills, candidate.skills);
        let locationScore = calculateLocationScore(job.location, job.isRemote, candidate.location);
        let budgetScore = calculateBudgetScore(job.budget, candidate.hourlyRate);
        let reputationBonus = if (candidate.reputationScore >= 4.5) 0.1 else 0.0;
        
        // Find matched skills for reporting
        var matchedSkills: [Text] = [];
        for (jobSkill in job.skills.vals()) {
            let jobSkillLower = Text.toLowercase(jobSkill);
            for (candidateSkill in candidate.skills.vals()) {
                let candidateSkillLower = Text.toLowercase(candidateSkill);
                if (Text.contains(candidateSkillLower, #text(jobSkillLower))) {
                    matchedSkills := Array.append<Text>(matchedSkills, [jobSkill]);
                };
            };
        };
        
        // Weighted scoring: Skills 50%, Location 20%, Budget 20%, Reputation 10%
        let overallScore = (skillScore * 0.5) + (locationScore * 0.2) + (budgetScore * 0.2) + reputationBonus;
        
        {
            score = Float.min(overallScore, 1.0);
            matchedSkills = matchedSkills;
        }
    };
    
    // Public functions
    
    /// Find candidate matches for a job
    public func findCandidatesForJob(request: MatchRequest) : async Result.Result<[Match], Text> {
        // In production, this would call the actual JobListing canister
        // let jobResult = await JobListing.getJob(request.jobId);
        
        // Mock job data for demo
        let mockJob: Job = {
            id = request.jobId;
            title = "Senior React Developer";
            skills = ["React", "TypeScript", "Node.js", "Web3"];
            requirements = ["3+ years experience", "Portfolio required"];
            budget = 8.5;
            isRemote = true;
            location = "Remote";
        };
        
        // Mock candidate data for demo
        let mockCandidates: [Profile] = [
            {
                id = Principal.fromText("rdmx6-jaaaa-aaaah-qcaiq-cai");
                name = "Alex Thompson";
                skills = ["React", "TypeScript", "Web3", "Motoko"];
                hourlyRate = 0.8;
                location = "San Francisco";
                reputationScore = 4.8;
                availability = "Available";
            },
            {
                id = Principal.fromText("rrkah-fqaaa-aaaah-qcaiq-cai");
                name = "Sarah Chen";
                skills = ["Vue.js", "JavaScript", "UI/UX"];
                hourlyRate = 0.7;
                location = "New York";
                reputationScore = 4.6;
                availability = "Available";
            },
        ];
        
        let maxResults = switch (request.maxResults) { case (?max) max; case null 10; };
        let minScore = switch (request.minScore) { case (?min) min; case null 0.5; };
        
        var candidateMatches: [Match] = [];
        
        for (candidate in mockCandidates.vals()) {
            let matchResult = calculateMatchScore(mockJob, candidate);
            
            if (matchResult.score >= minScore) {
                let matchId = generateMatchId();
                let match: Match = {
                    id = matchId;
                    jobId = request.jobId;
                    candidateId = candidate.id;
                    score = matchResult.score;
                    skillsMatched = matchResult.matchedSkills;
                    createdAt = Time.now();
                    status = #pending;
                };
                
                matches.put(matchId, match);
                candidateMatches := Array.append<Match>(candidateMatches, [match]);
            };
        };
        
        // Sort by score (descending) and limit results
        let sortedMatches = Array.sort<Match>(candidateMatches, func(a, b) {
            if (a.score > b.score) #less
            else if (a.score < b.score) #greater
            else #equal
        });
        
        let limitedResults = if (sortedMatches.size() > maxResults) {
            Array.take<Match>(sortedMatches, maxResults)
        } else {
            sortedMatches
        };
        
        #ok(limitedResults)
    };
    
    /// Find job matches for a candidate
    public func findJobsForCandidate(candidateId: ProfileId) : async Result.Result<[Match], Text> {
        // In production, this would call actual canisters
        // Similar implementation to findCandidatesForJob but reversed
        
        // Mock implementation
        let mockMatches: [Match] = [
            {
                id = generateMatchId();
                jobId = "job_1";
                candidateId = candidateId;
                score = 0.95;
                skillsMatched = ["React", "TypeScript"];
                createdAt = Time.now();
                status = #pending;
            }
        ];
        
        #ok(mockMatches)
    };
    
    /// Get match by ID
    public query func getMatch(matchId: MatchId) : async ?Match {
        matches.get(matchId)
    };
    
    /// Update match status
    public func updateMatchStatus(matchId: MatchId, status: MatchStatus) : async Result.Result<Match, Text> {
        switch (matches.get(matchId)) {
            case null {
                return #err("Match not found");
            };
            case (?existingMatch) {
                let updatedMatch: Match = {
                    existingMatch with 
                    status = status;
                };
                
                matches.put(matchId, updatedMatch);
                #ok(updatedMatch)
            };
        };
    };
    
    /// Get matches for a job
    public query func getMatchesForJob(jobId: JobId) : async [Match] {
        let allMatches = matches.vals() |> Iter.toArray(_);
        Array.filter<Match>(allMatches, func(match) {
            match.jobId == jobId
        })
    };
    
    /// Get matches for a candidate
    public query func getMatchesForCandidate(candidateId: ProfileId) : async [Match] {
        let allMatches = matches.vals() |> Iter.toArray(_);
        Array.filter<Match>(allMatches, func(match) {
            match.candidateId == candidateId
        })
    };
    
    /// Get matching statistics
    public query func getStats() : async {
        totalMatches: Nat;
        averageScore: Float;
        successfulMatches: Nat;
    } {
        let allMatches = matches.vals() |> Iter.toArray(_);
        let totalMatches = allMatches.size();
        
        if (totalMatches == 0) {
            return {
                totalMatches = 0;
                averageScore = 0.0;
                successfulMatches = 0;
            };
        };
        
        var totalScore: Float = 0.0;
        var successfulMatches: Nat = 0;
        
        for (match in allMatches.vals()) {
            totalScore += match.score;
            if (match.status == #hired or match.status == #completed) {
                successfulMatches += 1;
            };
        };
        
        {
            totalMatches = totalMatches;
            averageScore = totalScore / Float.fromInt(totalMatches);
            successfulMatches = successfulMatches;
        }
    };
}