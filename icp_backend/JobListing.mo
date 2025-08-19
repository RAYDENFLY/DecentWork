// JobListing.mo - Internet Computer canister for managing job postings
import HashMap "mo:base/HashMap";
import Text "mo:base/Text";
import Array "mo:base/Array";
import Time "mo:base/Time";
import Result "mo:base/Result";
import Principal "mo:base/Principal";
import Int "mo:base/Int";
import Iter "mo:base/Iter";
import Float "mo:base/Float";

persistent actor JobListing {
    
    // Data types
    public type JobId = Text;
    public type EmployerId = Principal;
    
    public type JobStatus = {
        #open;
        #filled;
        #cancelled;
        #completed;
    };
    
    public type JobType = {
        #fullTime;
        #partTime;
        #contract;
        #freelance;
    };
    
    public type Job = {
        id: JobId;
        employerId: EmployerId;
        title: Text;
        description: Text;
        requirements: [Text];
        skills: [Text];
        jobType: JobType;
        location: Text;
        isRemote: Bool;
        budget: Float;
        budgetCurrency: Text; // "ICP", "ckBTC", etc.
        status: JobStatus;
        applications: Nat;
        createdAt: Int;
        updatedAt: Int;
        deadline: ?Int;
    };
    
    public type CreateJobRequest = {
        title: Text;
        description: Text;
        requirements: [Text];
        skills: [Text];
        jobType: JobType;
        location: Text;
        isRemote: Bool;
        budget: Float;
        budgetCurrency: Text;
        deadline: ?Int;
    };
    
    public type UpdateJobRequest = {
        title: ?Text;
        description: ?Text;
        requirements: ?[Text];
        skills: ?[Text];
        jobType: ?JobType;
        location: ?Text;
        isRemote: ?Bool;
        budget: ?Float;
        budgetCurrency: ?Text;
        deadline: ?Int;
        status: ?JobStatus;
    };
    
    // Storage
    private var jobEntries: [(JobId, Job)] = [];
    private var jobIdCounter: Nat = 0;
    
    private transient var jobs = HashMap.fromIter<JobId, Job>(
        jobEntries.vals(), 
        10, 
        Text.equal, 
        Text.hash
    );
    
    // System upgrade hooks
    system func preupgrade() {
        jobEntries := jobs.entries() |> Iter.toArray(_);
    };
    
    system func postupgrade() {
        jobEntries := [];
    };
    
    // Private functions
    private func generateJobId() : JobId {
        jobIdCounter += 1;
        "job_" # Int.toText(jobIdCounter)
    };
    
    // Public functions
    
    /// Create a new job listing
    public shared(msg) func createJob(request: CreateJobRequest) : async Result.Result<Job, Text> {
        let employerId = msg.caller;
        let jobId = generateJobId();
        let now = Time.now();
        
        let job: Job = {
            id = jobId;
            employerId = employerId;
            title = request.title;
            description = request.description;
            requirements = request.requirements;
            skills = request.skills;
            jobType = request.jobType;
            location = request.location;
            isRemote = request.isRemote;
            budget = request.budget;
            budgetCurrency = request.budgetCurrency;
            status = #open;
            applications = 0;
            createdAt = now;
            updatedAt = now;
            deadline = request.deadline;
        };
        
        jobs.put(jobId, job);
        #ok(job)
    };
    
    /// Update an existing job
    public shared(msg) func updateJob(jobId: JobId, request: UpdateJobRequest) : async Result.Result<Job, Text> {
        let employerId = msg.caller;
        
        switch (jobs.get(jobId)) {
            case null {
                return #err("Job not found");
            };
            case (?existingJob) {
                // Verify the caller owns this job
                if (existingJob.employerId != employerId) {
                    return #err("Unauthorized: You don't own this job");
                };
                
                let updatedJob: Job = {
                    id = existingJob.id;
                    employerId = existingJob.employerId;
                    title = switch (request.title) { case (?title) title; case null existingJob.title; };
                    description = switch (request.description) { case (?desc) desc; case null existingJob.description; };
                    requirements = switch (request.requirements) { case (?reqs) reqs; case null existingJob.requirements; };
                    skills = switch (request.skills) { case (?skills) skills; case null existingJob.skills; };
                    jobType = switch (request.jobType) { case (?jobType) jobType; case null existingJob.jobType; };
                    location = switch (request.location) { case (?loc) loc; case null existingJob.location; };
                    isRemote = switch (request.isRemote) { case (?remote) remote; case null existingJob.isRemote; };
                    budget = switch (request.budget) { case (?budget) budget; case null existingJob.budget; };
                    budgetCurrency = switch (request.budgetCurrency) { case (?curr) curr; case null existingJob.budgetCurrency; };
                    status = switch (request.status) { case (?status) status; case null existingJob.status; };
                    applications = existingJob.applications;
                    createdAt = existingJob.createdAt;
                    updatedAt = Time.now();
                    deadline = switch (request.deadline) { case (?deadline) ?deadline; case null existingJob.deadline; };
                };
                
                jobs.put(jobId, updatedJob);
                #ok(updatedJob)
            };
        };
    };
    
    /// Get a job by ID
    public query func getJob(jobId: JobId) : async ?Job {
        jobs.get(jobId)
    };
    
    /// Get all open jobs
    public query func getOpenJobs() : async [Job] {
        let allJobs = jobs.vals() |> Iter.toArray(_);
        Array.filter<Job>(allJobs, func(job) {
            job.status == #open
        })
    };
    
    /// Get jobs by employer
    public query func getJobsByEmployer(employerId: EmployerId) : async [Job] {
        let allJobs = jobs.vals() |> Iter.toArray(_);
        Array.filter<Job>(allJobs, func(job) {
            job.employerId == employerId
        })
    };
    
    /// Search jobs by skills
    public query func searchBySkills(skills: [Text]) : async [Job] {
        let openJobs = jobs.vals() |> Iter.toArray(_);
        Array.filter<Job>(openJobs, func(job) {
            job.status == #open and Array.find<Text>(skills, func(skill) {
                Array.find<Text>(job.skills, func(jobSkill) {
                    Text.contains(Text.toLowercase(jobSkill), #text(Text.toLowercase(skill)))
                }) != null
            }) != null
        })
    };
    
    /// Search jobs by location and remote preference
    public query func searchByLocation(location: Text, includeRemote: Bool) : async [Job] {
        let openJobs = jobs.vals() |> Iter.toArray(_);
        Array.filter<Job>(openJobs, func(job) {
            job.status == #open and (
                Text.contains(Text.toLowercase(job.location), #text(Text.toLowercase(location))) or
                (includeRemote and job.isRemote)
            )
        })
    };
    
    /// Increment application count
    public shared(_msg) func incrementApplications(jobId: JobId) : async Result.Result<(), Text> {
        // In production, verify this is called by the MatchEngine canister
        
        switch (jobs.get(jobId)) {
            case null {
                return #err("Job not found");
            };
            case (?job) {
                let updatedJob: Job = {
                    job with 
                    applications = job.applications + 1;
                    updatedAt = Time.now();
                };
                
                jobs.put(jobId, updatedJob);
                #ok(())
            };
        };
    };
    
    /// Get job statistics
    public query func getStats() : async {
        totalJobs: Nat; 
        openJobs: Nat; 
        averageBudget: Float;
        remoteJobs: Nat;
    } {
        let allJobs = jobs.vals() |> Iter.toArray(_);
        let totalJobs = allJobs.size();
        
        if (totalJobs == 0) {
            return {
                totalJobs = 0;
                openJobs = 0;
                averageBudget = 0.0;
                remoteJobs = 0;
            };
        };
        
        var openJobs: Nat = 0;
        var totalBudget: Float = 0.0;
        var remoteJobs: Nat = 0;
        
        for (job in allJobs.vals()) {
            if (job.status == #open) {
                openJobs += 1;
            };
            totalBudget += job.budget;
            if (job.isRemote) {
                remoteJobs += 1;
            };
        };
        
        {
            totalJobs = totalJobs;
            openJobs = openJobs;
            averageBudget = totalBudget / Float.fromInt(totalJobs);
            remoteJobs = remoteJobs;
        }
    };
}