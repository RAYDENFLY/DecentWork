import type { Principal } from '@dfinity/principal';
import type { ActorMethod } from '@dfinity/agent';
import type { IDL } from '@dfinity/candid';

export interface CreateProfileRequest {
  'bio' : string,
  'title' : string,
  'name' : string,
  'hourlyRate' : number,
  'availability' : string,
  'portfolioUrl' : [] | [string],
  'skills' : Array<string>,
  'location' : string,
}
export interface Profile {
  'id' : ProfileId,
  'bio' : string,
  'title' : string,
  'reputationScore' : number,
  'name' : string,
  'createdAt' : bigint,
  'hourlyRate' : number,
  'totalJobs' : bigint,
  'availability' : string,
  'updatedAt' : bigint,
  'portfolioUrl' : [] | [string],
  'skills' : Array<string>,
  'location' : string,
}
export type ProfileId = Principal;
export type Result = { 'ok' : null } |
  { 'err' : string };
export type Result_1 = { 'ok' : Profile } |
  { 'err' : string };
export interface UpdateProfileRequest {
  'bio' : [] | [string],
  'title' : [] | [string],
  'name' : [] | [string],
  'hourlyRate' : [] | [number],
  'availability' : [] | [string],
  'portfolioUrl' : [] | [string],
  'skills' : [] | [Array<string>],
  'location' : [] | [string],
}
export interface _SERVICE {
  'createProfile' : ActorMethod<[CreateProfileRequest], Result_1>,
  'getAllProfiles' : ActorMethod<[], Array<Profile>>,
  'getProfile' : ActorMethod<[ProfileId], [] | [Profile]>,
  'getStats' : ActorMethod<
    [],
    { 'averageReputation' : number, 'totalProfiles' : bigint }
  >,
  'searchBySkills' : ActorMethod<[Array<string>], Array<Profile>>,
  'updateProfile' : ActorMethod<[UpdateProfileRequest], Result_1>,
  'updateReputation' : ActorMethod<[ProfileId, number], Result>,
}
export declare const idlFactory: IDL.InterfaceFactory;
export declare const init: (args: { IDL: typeof IDL }) => IDL.Type[];
