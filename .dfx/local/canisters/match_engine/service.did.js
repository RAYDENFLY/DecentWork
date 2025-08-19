export const idlFactory = ({ IDL }) => {
  const JobId = IDL.Text;
  const MatchRequest = IDL.Record({
    'jobId' : JobId,
    'minScore' : IDL.Opt(IDL.Float64),
    'maxResults' : IDL.Opt(IDL.Nat),
  });
  const MatchId = IDL.Text;
  const MatchStatus = IDL.Variant({
    'hired' : IDL.Null,
    'pending' : IDL.Null,
    'applied' : IDL.Null,
    'completed' : IDL.Null,
    'rejected' : IDL.Null,
  });
  const MatchScore = IDL.Float64;
  const ProfileId = IDL.Principal;
  const Match = IDL.Record({
    'id' : MatchId,
    'status' : MatchStatus,
    'createdAt' : IDL.Int,
    'jobId' : JobId,
    'score' : MatchScore,
    'skillsMatched' : IDL.Vec(IDL.Text),
    'candidateId' : ProfileId,
  });
  const Result_1 = IDL.Variant({ 'ok' : IDL.Vec(Match), 'err' : IDL.Text });
  const Result = IDL.Variant({ 'ok' : Match, 'err' : IDL.Text });
  return IDL.Service({
    'findCandidatesForJob' : IDL.Func([MatchRequest], [Result_1], []),
    'findJobsForCandidate' : IDL.Func([ProfileId], [Result_1], []),
    'getMatch' : IDL.Func([MatchId], [IDL.Opt(Match)], ['query']),
    'getMatchesForCandidate' : IDL.Func(
        [ProfileId],
        [IDL.Vec(Match)],
        ['query'],
      ),
    'getMatchesForJob' : IDL.Func([JobId], [IDL.Vec(Match)], ['query']),
    'getStats' : IDL.Func(
        [],
        [
          IDL.Record({
            'totalMatches' : IDL.Nat,
            'successfulMatches' : IDL.Nat,
            'averageScore' : IDL.Float64,
          }),
        ],
        ['query'],
      ),
    'updateMatchStatus' : IDL.Func([MatchId, MatchStatus], [Result], []),
  });
};
export const init = ({ IDL }) => { return []; };
