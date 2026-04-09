export const MOCK_COMPANY = {
  name: 'Intel Corporation — Folsom Campus',
  overallScore: 47,
};

export const VALUE_PROPS = [
  {
    key: 'maintenance', title: 'Maintenance Value', weight: 45, score: 52, icon: 'build',
    description: 'Can teams find, understand, isolate, service, and restore assets safely?',
    buckets: [
      { name: 'Identity & Context', weight: 15, pct: 82, present: 12, missing: 2, verified: 8 },
      { name: 'Technical Documentation', weight: 30, pct: 38, present: 6, missing: 9, verified: 2 },
      { name: 'Physical Operability', weight: 25, pct: 55, present: 8, missing: 5, verified: 4 },
      { name: 'Maintenance Readiness', weight: 20, pct: 42, present: 4, missing: 6, verified: 1 },
      { name: 'Safety / Incident Readiness', weight: 10, pct: 30, present: 2, missing: 5, verified: 1 },
    ],
  },
  {
    key: 'water', title: 'Water Isolation Readiness', weight: 30, score: 38, icon: 'water_drop',
    description: 'Can the organization turn off water quickly, correctly, with minimal collateral damage?',
    buckets: [
      { name: 'Source / Main Identification', weight: 20, pct: 65, present: 5, missing: 2, verified: 3 },
      { name: 'Sectional Isolation Coverage', weight: 25, pct: 28, present: 3, missing: 7, verified: 1 },
      { name: 'Valve Location Certainty', weight: 20, pct: 35, present: 4, missing: 6, verified: 2 },
      { name: 'Dependency Mapping', weight: 20, pct: 30, present: 3, missing: 5, verified: 1 },
      { name: 'SOP / Restoration Readiness', weight: 15, pct: 22, present: 2, missing: 6, verified: 0 },
    ],
  },
  {
    key: 'tribal', title: 'Tribal Knowledge Capture', weight: 25, score: 44, icon: 'psychology',
    description: 'How much site-specific operational knowledge has been captured into the system?',
    buckets: [
      { name: 'Locational Knowledge', weight: 20, pct: 60, present: 6, missing: 3, verified: 3 },
      { name: 'Dependency Knowledge', weight: 30, pct: 35, present: 4, missing: 7, verified: 1 },
      { name: 'Operational Knowledge', weight: 25, pct: 42, present: 5, missing: 5, verified: 2 },
      { name: 'Human Knowledge', weight: 15, pct: 50, present: 4, missing: 3, verified: 2 },
      { name: 'Evidence Knowledge', weight: 10, pct: 38, present: 3, missing: 4, verified: 1 },
    ],
  },
];

export const ASSETS = [
  { id: '1', name: 'Main Electrical Panel MDP-1', location: 'Building A — Basement', system: 'Electrical', score: 68, blockers: 3 },
  { id: '2', name: 'AHU-3 Rooftop Unit', location: 'Building A — Roof', system: 'HVAC', score: 45, blockers: 5 },
  { id: '3', name: 'Chiller CH-01', location: 'Building B — Mech Room', system: 'HVAC', score: 55, blockers: 4 },
  { id: '4', name: 'Main Water Shutoff MWS-1', location: 'Building A — Utility Room', system: 'Plumbing', score: 32, blockers: 7 },
  { id: '5', name: 'Emergency Panel EP-2', location: 'Building C — 2nd Floor', system: 'Electrical', score: 72, blockers: 2 },
  { id: '6', name: 'Boiler BLR-1', location: 'Building B — Basement', system: 'HVAC', score: 28, blockers: 8 },
  { id: '7', name: 'Fire Pump FP-01', location: 'Building A — Pump Room', system: 'Plumbing', score: 61, blockers: 3 },
  { id: '8', name: 'Sub Panel SP-4A', location: 'Building C — 1st Floor', system: 'Electrical', score: 38, blockers: 6 },
];

export const BLOCKERS = [
  { severity: 'critical', title: 'Missing: Panel Schedules for 12 electrical assets', description: 'Cannot trace circuits or verify breaker assignments without panel schedules.' },
  { severity: 'critical', title: 'Missing: Sectional shutoff valve mapping', description: 'Only main shutoff identified — no sectional isolation capability documented.' },
  { severity: 'critical', title: 'Missing: Turn-Off-Water SOP', description: 'No documented procedure for emergency water isolation across 3 buildings.' },
  { severity: 'major', title: 'Missing: Fed-from/fed-to relationships for HVAC', description: '8 HVAC assets have no documented power or control dependencies.' },
  { severity: 'major', title: 'Missing: Riser diagrams for plumbing', description: 'No riser or distribution diagrams found for any plumbing zone.' },
  { severity: 'major', title: 'Unverified: Emergency disconnect locations', description: '6 assets have disconnect info but none field-verified.' },
  { severity: 'improvement', title: 'Missing: After-hours contact workflow', description: 'No documented escalation path for after-hours emergencies.' },
  { severity: 'improvement', title: 'Missing: Field photos for valve locations', description: 'Valve positions are text-described but lack photo evidence.' },
];

export const RECOMMENDATIONS = [
  { title: 'Upload panel schedules for Building A electrical', impact: 'high', urgency: 'critical', effort: 'moderate', delta: 8, page: '' },
  { title: 'Map sectional shutoff valves per building zone', impact: 'high', urgency: 'critical', effort: 'significant', delta: 12, page: '' },
  { title: 'Document Turn-Off-Water SOP with restoration steps', impact: 'high', urgency: 'critical', effort: 'moderate', delta: 6, page: '' },
  { title: 'Add fed-from/fed-to links for all HVAC units', impact: 'medium', urgency: 'high', effort: 'moderate', delta: 5, page: '' },
  { title: 'Upload riser diagrams for plumbing zones', impact: 'medium', urgency: 'high', effort: 'moderate', delta: 4, page: '' },
  { title: 'Field-verify emergency disconnect locations', impact: 'medium', urgency: 'medium', effort: 'minimal', delta: 3, page: '' },
  { title: 'Capture tribal knowledge from senior tech Mike R.', impact: 'high', urgency: 'high', effort: 'moderate', delta: 7, page: '' },
  { title: 'Add field photos for all identified valves', impact: 'low', urgency: 'medium', effort: 'minimal', delta: 2, page: '' },
];
