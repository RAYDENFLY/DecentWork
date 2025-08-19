import type { Principal } from '@dfinity/principal';
import type { ActorMethod } from '@dfinity/agent';
import type { IDL } from '@dfinity/candid';

export interface CreateJobRequest {
  'title' : string,
  'jobType' : JobType,
  'isRemote' : boolean,
  'description' : string,
  'deadline' : [] | [bigint],
  'requirements' : Array<string>,
  'budget' : number,
  'budgetCurrency' : string,
  'skills' : Array<string>,
  'location' : string,
}
export type EmployerId = Principal;
export interface Job {
  'id' : JobId,
  'status' : JobStatus,
  'title' : string,
  'jobType' : JobType,
  'createdAt' : bigint,
  'isRemote' : boolean,
  'description' : string,
  'deadline' : [] | [bigint],
  'updatedAt' : bigint,
  'employerId' : EmployerId,
  'requirements' : Array<string>,
  'applications' : bigint,
  'budget' : number,
  'budgetCurrency' : string,
  'skills' : Array<string>,
  'location' : string,
}
export type JobId = string;
export type JobStatus = { 'cancelled' : null } |
  { 'open' : null } |
  { 'completed' : null } |
  { 'filled' : null };
export type JobType = { 'contract' : null } |
  { 'partTime' : null } |
  { 'fullTime' : null } |
  { 'freelance' : null };
export type Result = { 'ok' : Job } |
  { 'err' : string };
export type Result_1 = { 'ok' : null } |
  { 'err' : string };
export interface UpdateJobRequest {
  'status' : [] | [JobStatus],
  'title' : [] | [string],
  'jobType' : [] | [JobType],
  'isRemote' : [] | [boolean],
  'description' : [] | [string],
  'deadline' : [] | [bigint],
  'requirements' : [] | [Array<string>],
  'budget' : [] | [number],
  'budgetCurrency' : [] | [string],
  'skills' : [] | [Array<string>],
  'location' : [] | [string],
}
export interface _SERVICE {
  'createJob' : ActorMethod<[CreateJobRequest], Result>,
  'getJob' : ActorMethod<[JobId], [] | [Job]>,
  'getJobsByEmployer' : ActorMethod<[EmployerId], Array<Job>>,
  'getOpenJobs' : ActorMethod<[], Array<Job>>,
  'getStats' : ActorMethod<
    [],
    {
      'totalJobs' : bigint,
      'averageBudget' : number,
      'openJobs' : bigint,
      'remoteJobs' : bigint,
    }
  >,
  'incrementApplications' : ActorMethod<[JobId], Result_1>,
  'searchByLocation' : ActorMethod<[string, boolean], Array<Job>>,
  'searchBySkills' : ActorMethod<[Array<string>], Array<Job>>,
  'updateJob' : ActorMethod<[JobId, UpdateJobRequest], Result>,
}
export declare const idlFactory: IDL.InterfaceFactory;
export declare const init: (args: { IDL: typeof IDL }) => IDL.Type[];
