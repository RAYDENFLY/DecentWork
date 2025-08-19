// CandidateProfile.mo - Internet Computer canister for managing worker profiles
import HashMap "mo:base/HashMap";
import Text "mo:base/Text";
import Array "mo:base/Array";
import Time "mo:base/Time";
import Result "mo:base/Result";
import Principal "mo:base/Principal";
import Iter "mo:base/Iter";
import Float "mo:base/Float";

persistent actor CandidateProfile {
    
    // Data types
    public type ProfileId = Principal;
    
    public type Profile = {
        id: ProfileId;
        name: Text;
        title: Text;
        bio: Text;
        skills: [Text];
        hourlyRate: Float;
        availability: Text;
        location: Text;
        portfolioUrl: ?Text;
        reputationScore: Float;
        totalJobs: Nat;
        createdAt: Int;
        updatedAt: Int;
    };
    
    public type CreateProfileRequest = {
        name: Text;
        title: Text;
        bio: Text;
        skills: [Text];
        hourlyRate: Float;
        availability: Text;
        location: Text;
        portfolioUrl: ?Text;
    };
    
    public type UpdateProfileRequest = {
        name: ?Text;
        title: ?Text;
        bio: ?Text;
        skills: ?[Text];
        hourlyRate: ?Float;
        availability: ?Text;
        location: ?Text;
        portfolioUrl: ?Text;
    };
    
    // Storage
    private var profileEntries: [(ProfileId, Profile)] = [];
    private transient var profiles = HashMap.fromIter<ProfileId, Profile>(
        profileEntries.vals(), 
        10, 
        Principal.equal, 
        Principal.hash
    );
    
    // System upgrade hooks
    system func preupgrade() {
        profileEntries := profiles.entries() |> Iter.toArray(_);
    };
    
    system func postupgrade() {
        profileEntries := [];
    };
    
    // Public functions
    
    /// Create a new candidate profile
    public shared(msg) func createProfile(request: CreateProfileRequest) : async Result.Result<Profile, Text> {
        let profileId = msg.caller;
        
        // Check if profile already exists
        switch (profiles.get(profileId)) {
            case (?_existingProfile) {
                return #err("Profile already exists for this principal");
            };
            case null {};
        };
        
        let now = Time.now();
        let profile: Profile = {
            id = profileId;
            name = request.name;
            title = request.title;
            bio = request.bio;
            skills = request.skills;
            hourlyRate = request.hourlyRate;
            availability = request.availability;
            location = request.location;
            portfolioUrl = request.portfolioUrl;
            reputationScore = 5.0; // Default reputation
            totalJobs = 0;
            createdAt = now;
            updatedAt = now;
        };
        
        profiles.put(profileId, profile);
        #ok(profile)
    };
    
    /// Update an existing profile
    public shared(msg) func updateProfile(request: UpdateProfileRequest) : async Result.Result<Profile, Text> {
        let profileId = msg.caller;
        
        switch (profiles.get(profileId)) {
            case null {
                return #err("Profile not found");
            };
            case (?existingProfile) {
                let updatedProfile: Profile = {
                    id = existingProfile.id;
                    name = switch (request.name) { case (?name) name; case null existingProfile.name; };
                    title = switch (request.title) { case (?title) title; case null existingProfile.title; };
                    bio = switch (request.bio) { case (?bio) bio; case null existingProfile.bio; };
                    skills = switch (request.skills) { case (?skills) skills; case null existingProfile.skills; };
                    hourlyRate = switch (request.hourlyRate) { case (?rate) rate; case null existingProfile.hourlyRate; };
                    availability = switch (request.availability) { case (?avail) avail; case null existingProfile.availability; };
                    location = switch (request.location) { case (?loc) loc; case null existingProfile.location; };
                    portfolioUrl = switch (request.portfolioUrl) { case (?url) ?url; case null existingProfile.portfolioUrl; };
                    reputationScore = existingProfile.reputationScore;
                    totalJobs = existingProfile.totalJobs;
                    createdAt = existingProfile.createdAt;
                    updatedAt = Time.now();
                };
                
                profiles.put(profileId, updatedProfile);
                #ok(updatedProfile)
            };
        };
    };
    
    /// Get a profile by ID
    public query func getProfile(profileId: ProfileId) : async ?Profile {
        profiles.get(profileId)
    };
    
    /// Get all profiles (for matching purposes)
    public query func getAllProfiles() : async [Profile] {
        profiles.vals() |> Iter.toArray(_)
    };
    
    /// Search profiles by skills
    public query func searchBySkills(skills: [Text]) : async [Profile] {
        let allProfiles = profiles.vals() |> Iter.toArray(_);
        Array.filter<Profile>(allProfiles, func(profile) {
            Array.find<Text>(skills, func(skill) {
                Array.find<Text>(profile.skills, func(profileSkill) {
                    Text.contains(Text.toLowercase(profileSkill), #text(Text.toLowercase(skill)))
                }) != null
            }) != null
        })
    };
    
    /// Update reputation score (called by job completion)
    public shared(_msg) func updateReputation(profileId: ProfileId, newRating: Float) : async Result.Result<(), Text> {
        // Only allow MatchEngine canister to update reputation
        // In production, you would verify the caller is the MatchEngine canister
        
        switch (profiles.get(profileId)) {
            case null {
                return #err("Profile not found");
            };
            case (?profile) {
                let totalRatings = profile.totalJobs + 1;
                let newReputationScore = ((profile.reputationScore * Float.fromInt(profile.totalJobs)) + newRating) / Float.fromInt(totalRatings);
                
                let updatedProfile: Profile = {
                    profile with 
                    reputationScore = newReputationScore;
                    totalJobs = totalRatings;
                    updatedAt = Time.now();
                };
                
                profiles.put(profileId, updatedProfile);
                #ok(())
            };
        };
    };
    
    /// Get profile statistics
    public query func getStats() : async {totalProfiles: Nat; averageReputation: Float} {
        let allProfiles = profiles.vals() |> Iter.toArray(_);
        let totalProfiles = allProfiles.size();
        
        if (totalProfiles == 0) {
            return {totalProfiles = 0; averageReputation = 0.0};
        };
        
        var totalReputation: Float = 0.0;
        for (profile in allProfiles.vals()) {
            totalReputation += profile.reputationScore;
        };
        
        {
            totalProfiles = totalProfiles;
            averageReputation = totalReputation / Float.fromInt(totalProfiles);
        }
    };
}