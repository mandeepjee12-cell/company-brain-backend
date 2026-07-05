export const stats = {
  documents: 4,
  documentsDelta: '+2 this week',
  entities: 23,
  entitiesDelta: '+5 today',
  insights: 5,
  insightsDelta: '+2 today',
  risks: 3,
  risksDelta: '+1 today',
};

export const risks = [
  {
    id: 'r1',
    title: 'Project Alpha is likely to miss its ship date',
    severity: 'critical',
    confidence: 87,
    trail: [
      'Engineering headcount is two roles short of plan',
      'Backend hiring has stalled for three weeks',
      'Alpha depends on backend work that has no owner',
    ],
    evidence: ['Meeting_Notes.pdf', 'Hiring_Plan.pdf'],
  },
  {
    id: 'r2',
    title: 'Support load is rising faster than the team can absorb',
    severity: 'high',
    confidence: 72,
    trail: [
      'Crash reports are up across the last three releases',
      'Each crash generates an average of four support tickets',
    ],
    evidence: ['Customer_Complaints.pdf'],
  },
  {
    id: 'r3',
    title: 'Hiring spend is tracking above the approved budget',
    severity: 'medium',
    confidence: 65,
    trail: ['Two senior offers exceed the banded range', 'No compensating cuts identified yet'],
    evidence: ['Budget_Report.pdf'],
  },
];

export const opportunities = [
  {
    id: 'o1',
    title: 'A single feature is driving 40% of inbound requests',
    confidence: 75,
    evidence: ['Customer_Complaints.pdf'],
  },
  {
    id: 'o2',
    title: 'Current product fits an adjacent, unaddressed market',
    confidence: 68,
    evidence: ['Market_Research.pdf'],
  },
];

export const gaps = [
  {
    id: 'g1',
    title: 'No onboarding path exists for backend developers',
    detail: 'Three new hires have asked the same setup questions in the last month.',
  },
];

export const entities = [
  { id: 1, label: 'Rahul', type: 'person', x: 130, y: 70 },
  { id: 2, label: 'Project Alpha', type: 'project', x: 360, y: 60 },
  { id: 3, label: 'Engineering Team', type: 'team', x: 250, y: 190 },
  { id: 4, label: 'Feature X', type: 'project', x: 500, y: 130 },
  { id: 5, label: 'App Crashes', type: 'risk', x: 400, y: 300 },
  { id: 6, label: 'Support Backlog', type: 'risk', x: 210, y: 350 },
  { id: 7, label: 'Backend Hiring', type: 'task', x: 90, y: 250 },
  { id: 8, label: 'Priya', type: 'person', x: 520, y: 280 },
];

export const relations = [
  { source: 1, target: 2, label: 'manages' },
  { source: 2, target: 3, label: 'staffed by' },
  { source: 2, target: 4, label: 'includes' },
  { source: 3, target: 5, label: 'causes' },
  { source: 4, target: 5, label: 'blocked by' },
  { source: 5, target: 6, label: 'creates' },
  { source: 3, target: 7, label: 'needs' },
  { source: 8, target: 4, label: 'owns' },
];

export const insightFeed = [
  { id: 1, type: 'risk', severity: 'critical', title: 'Project Alpha is likely to miss its ship date', description: 'Engineering is understaffed and backend hiring has stalled.', confidence: 87, evidence: ['Meeting_Notes.pdf', 'Hiring_Plan.pdf'], date: '2026-07-04' },
  { id: 2, type: 'risk', severity: 'high', title: 'Support load is rising faster than the team can absorb', description: 'Crash reports are up across the last three releases.', confidence: 72, evidence: ['Customer_Complaints.pdf'], date: '2026-07-04' },
  { id: 3, type: 'opportunity', severity: 'medium', title: 'A single feature is driving 40% of inbound requests', description: 'Bundling it into the core plan could lift retention.', confidence: 75, evidence: ['Customer_Complaints.pdf'], date: '2026-07-03' },
  { id: 4, type: 'gap', severity: 'high', title: 'No onboarding path exists for backend developers', description: 'New hires are ramping up slower than expected.', confidence: null, evidence: ['Meeting_Notes.pdf'], date: '2026-07-03' },
  { id: 5, type: 'opportunity', severity: 'low', title: 'Current product fits an adjacent, unaddressed market', description: 'Early research suggests low switching cost for that segment.', confidence: 68, evidence: ['Market_Research.pdf'], date: '2026-07-02' },
];

export const documents = [
  { id: 1, name: 'Customer_Complaints.pdf', size: '2.4 MB', status: 'indexed' },
  { id: 2, name: 'Meeting_Notes.pdf', size: '1.8 MB', status: 'indexed' },
  { id: 3, name: 'Hiring_Plan.pdf', size: '0.5 MB', status: 'indexed' },
  { id: 4, name: 'Product_Roadmap.pdf', size: '1.2 MB', status: 'indexed' },
];

export const actionTemplates = [
  {
    id: 'onboarding',
    title: 'Onboarding guide',
    description: 'Assemble what a new hire needs to know from everything indexed so far.',
    fields: [{ label: 'Role', options: ['Backend developer', 'Frontend developer', 'DevOps', 'Product manager'] }],
  },
  {
    id: 'report',
    title: 'Executive report',
    description: 'Summarize performance, risk, and open questions for leadership.',
    fields: [{ label: 'Time period', options: ['Last 7 days', 'Last 30 days', 'Last 90 days'] }],
  },
  {
    id: 'summary',
    title: 'Project summary',
    description: 'Pull every mention of a project into one coherent brief.',
    fields: [{ label: 'Project', options: ['Project Alpha', 'Project Beta', 'Feature X'] }],
  },
  {
    id: 'sop',
    title: 'Standard operating procedure',
    description: 'Turn scattered process mentions into a step-by-step document.',
    fields: [{ label: 'Department', options: ['Engineering', 'Product', 'Sales', 'HR'] }],
  },
];
