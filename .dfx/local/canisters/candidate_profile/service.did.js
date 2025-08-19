export const idlFactory = ({ IDL }) => {
  const CreateProfileRequest = IDL.Record({
    'bio' : IDL.Text,
    'title' : IDL.Text,
    'name' : IDL.Text,
    'hourlyRate' : IDL.Float64,
    'availability' : IDL.Text,
    'portfolioUrl' : IDL.Opt(IDL.Text),
    'skills' : IDL.Vec(IDL.Text),
    'location' : IDL.Text,
  });
  const ProfileId = IDL.Principal;
  const Profile = IDL.Record({
    'id' : ProfileId,
    'bio' : IDL.Text,
    'title' : IDL.Text,
    'reputationScore' : IDL.Float64,
    'name' : IDL.Text,
    'createdAt' : IDL.Int,
    'hourlyRate' : IDL.Float64,
    'totalJobs' : IDL.Nat,
    'availability' : IDL.Text,
    'updatedAt' : IDL.Int,
    'portfolioUrl' : IDL.Opt(IDL.Text),
    'skills' : IDL.Vec(IDL.Text),
    'location' : IDL.Text,
  });
  const Result_1 = IDL.Variant({ 'ok' : Profile, 'err' : IDL.Text });
  const UpdateProfileRequest = IDL.Record({
    'bio' : IDL.Opt(IDL.Text),
    'title' : IDL.Opt(IDL.Text),
    'name' : IDL.Opt(IDL.Text),
    'hourlyRate' : IDL.Opt(IDL.Float64),
    'availability' : IDL.Opt(IDL.Text),
    'portfolioUrl' : IDL.Opt(IDL.Text),
    'skills' : IDL.Opt(IDL.Vec(IDL.Text)),
    'location' : IDL.Opt(IDL.Text),
  });
  const Result = IDL.Variant({ 'ok' : IDL.Null, 'err' : IDL.Text });
  return IDL.Service({
    'createProfile' : IDL.Func([CreateProfileRequest], [Result_1], []),
    'getAllProfiles' : IDL.Func([], [IDL.Vec(Profile)], ['query']),
    'getProfile' : IDL.Func([ProfileId], [IDL.Opt(Profile)], ['query']),
    'getStats' : IDL.Func(
        [],
        [
          IDL.Record({
            'averageReputation' : IDL.Float64,
            'totalProfiles' : IDL.Nat,
          }),
        ],
        ['query'],
      ),
    'searchBySkills' : IDL.Func(
        [IDL.Vec(IDL.Text)],
        [IDL.Vec(Profile)],
        ['query'],
      ),
    'updateProfile' : IDL.Func([UpdateProfileRequest], [Result_1], []),
    'updateReputation' : IDL.Func([ProfileId, IDL.Float64], [Result], []),
  });
};
export const init = ({ IDL }) => { return []; };
