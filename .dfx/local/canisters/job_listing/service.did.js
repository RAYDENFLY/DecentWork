export const idlFactory = ({ IDL }) => {
  const JobType = IDL.Variant({
    'contract' : IDL.Null,
    'partTime' : IDL.Null,
    'fullTime' : IDL.Null,
    'freelance' : IDL.Null,
  });
  const CreateJobRequest = IDL.Record({
    'title' : IDL.Text,
    'jobType' : JobType,
    'isRemote' : IDL.Bool,
    'description' : IDL.Text,
    'deadline' : IDL.Opt(IDL.Int),
    'requirements' : IDL.Vec(IDL.Text),
    'budget' : IDL.Float64,
    'budgetCurrency' : IDL.Text,
    'skills' : IDL.Vec(IDL.Text),
    'location' : IDL.Text,
  });
  const JobId = IDL.Text;
  const JobStatus = IDL.Variant({
    'cancelled' : IDL.Null,
    'open' : IDL.Null,
    'completed' : IDL.Null,
    'filled' : IDL.Null,
  });
  const EmployerId = IDL.Principal;
  const Job = IDL.Record({
    'id' : JobId,
    'status' : JobStatus,
    'title' : IDL.Text,
    'jobType' : JobType,
    'createdAt' : IDL.Int,
    'isRemote' : IDL.Bool,
    'description' : IDL.Text,
    'deadline' : IDL.Opt(IDL.Int),
    'updatedAt' : IDL.Int,
    'employerId' : EmployerId,
    'requirements' : IDL.Vec(IDL.Text),
    'applications' : IDL.Nat,
    'budget' : IDL.Float64,
    'budgetCurrency' : IDL.Text,
    'skills' : IDL.Vec(IDL.Text),
    'location' : IDL.Text,
  });
  const Result = IDL.Variant({ 'ok' : Job, 'err' : IDL.Text });
  const Result_1 = IDL.Variant({ 'ok' : IDL.Null, 'err' : IDL.Text });
  const UpdateJobRequest = IDL.Record({
    'status' : IDL.Opt(JobStatus),
    'title' : IDL.Opt(IDL.Text),
    'jobType' : IDL.Opt(JobType),
    'isRemote' : IDL.Opt(IDL.Bool),
    'description' : IDL.Opt(IDL.Text),
    'deadline' : IDL.Opt(IDL.Int),
    'requirements' : IDL.Opt(IDL.Vec(IDL.Text)),
    'budget' : IDL.Opt(IDL.Float64),
    'budgetCurrency' : IDL.Opt(IDL.Text),
    'skills' : IDL.Opt(IDL.Vec(IDL.Text)),
    'location' : IDL.Opt(IDL.Text),
  });
  return IDL.Service({
    'createJob' : IDL.Func([CreateJobRequest], [Result], []),
    'getJob' : IDL.Func([JobId], [IDL.Opt(Job)], ['query']),
    'getJobsByEmployer' : IDL.Func([EmployerId], [IDL.Vec(Job)], ['query']),
    'getOpenJobs' : IDL.Func([], [IDL.Vec(Job)], ['query']),
    'getStats' : IDL.Func(
        [],
        [
          IDL.Record({
            'totalJobs' : IDL.Nat,
            'averageBudget' : IDL.Float64,
            'openJobs' : IDL.Nat,
            'remoteJobs' : IDL.Nat,
          }),
        ],
        ['query'],
      ),
    'incrementApplications' : IDL.Func([JobId], [Result_1], []),
    'searchByLocation' : IDL.Func(
        [IDL.Text, IDL.Bool],
        [IDL.Vec(Job)],
        ['query'],
      ),
    'searchBySkills' : IDL.Func([IDL.Vec(IDL.Text)], [IDL.Vec(Job)], ['query']),
    'updateJob' : IDL.Func([JobId, UpdateJobRequest], [Result], []),
  });
};
export const init = ({ IDL }) => { return []; };
