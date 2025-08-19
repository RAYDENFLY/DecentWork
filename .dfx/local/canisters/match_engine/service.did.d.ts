import type { Principal } from '@dfinity/principal';
import type { ActorMethod } from '@dfinity/agent';
import type { IDL } from '@dfinity/candid';

export type JobId = string;
export interface Match {
  'id' : MatchId,
  'status' : MatchStatus,
  'createdAt' : bigint,
  'jobId' : JobId,
  'score' : MatchScore,
  'skillsMatched' : Array<string>,
  'candidateId' : ProfileId,
}
export type MatchId = string;
export interface MatchRequest {
  'jobId' : JobId,
  'minScore' : [] | [number],
  'maxResults' : [] | [bigint],
}
export type MatchScore = number;
export type MatchStatus = { 'hired' : null } |
  { 'pending' : null } |
  { 'applied' : null } |
  { 'completed' : null } |
  { 'rejected' : null };
export type ProfileId = Principal;
export type Result = { 'ok' : Match } |
  { 'err' : string };
export type Result_1 = { 'ok' : Array<Match> } |
  { 'err' : string };
export interface _SERVICE {
  'findCandidatesForJob' : ActorMethod<[MatchRequest], Result_1>,
  'findJobsForCandidate' : ActorMethod<[ProfileId], Result_1>,
  'getMatch' : ActorMethod<[MatchId], [] | [Match]>,
  'getMatchesForCandidate' : ActorMethod<[ProfileId], Array<Match>>,
  'getMatchesForJob' : ActorMethod<[JobId], Array<Match>>,
  'getStats' : ActorMethod<
    [],
    {
      'totalMatches' : bigint,
      'successfulMatches' : bigint,
      'averageScore' : number,
    }
  >,
  'updateMatchStatus' : ActorMethod<[MatchId, MatchStatus], Result>,
}
export declare const idlFactory: IDL.InterfaceFactory;
export declare const init: (args: { IDL: typeof IDL }) => IDL.Type[];
