export const PHASES = [
  {
    label: 'Locations', icon: 'location_on', status: 'complete' as const, detail: '3 buildings, 18 zones',
    description: 'Define your facility hierarchy — buildings, floors, rooms, and zones.',
    items: [
      { name: 'Building A', status: 'complete' },
      { name: 'Building A — Basement', status: 'complete' },
      { name: 'Building A — Roof', status: 'complete' },
      { name: 'Building A — Utility Room', status: 'complete' },
      { name: 'Building A — Pump Room', status: 'complete' },
      { name: 'Building B', status: 'complete' },
      { name: 'Building B — Mech Room', status: 'complete' },
      { name: 'Building B — Basement', status: 'complete' },
      { name: 'Building C', status: 'complete' },
      { name: 'Building C — 1st Floor', status: 'complete' },
      { name: 'Building C — 2nd Floor', status: 'complete' },
    ],
  },
  {
    label: 'Assets', icon: 'inventory_2', status: 'partial' as const, detail: '42/56 fields filled',
    description: 'Register critical assets with identity, product type, serial number, and location.',
    items: [
      { name: 'Main Electrical Panel MDP-1', status: 'complete' },
      { name: 'AHU-3 Rooftop Unit', status: 'partial' },
      { name: 'Chiller CH-01', status: 'partial' },
      { name: 'Main Water Shutoff MWS-1', status: 'missing' },
      { name: 'Emergency Panel EP-2', status: 'complete' },
      { name: 'Boiler BLR-1', status: 'missing' },
      { name: 'Fire Pump FP-01', status: 'partial' },
      { name: 'Sub Panel SP-4A', status: 'missing' },
    ],
  },
  {
    label: 'Connections', icon: 'cable', status: 'not_started' as const, detail: '8 extracted, 0 linked',
    description: 'Link fed-from/fed-to relationships between assets to map power flow and isolation paths.',
    items: [
      { name: 'MDP-1 → EP-2 (feeds)', status: 'missing' },
      { name: 'MDP-1 → SP-4A (feeds)', status: 'missing' },
      { name: 'Chiller CH-01 ← MDP-1 (fed by)', status: 'missing' },
      { name: 'AHU-3 ← MDP-1 (fed by)', status: 'missing' },
      { name: 'Boiler BLR-1 ← SP-4A (fed by)', status: 'missing' },
      { name: 'MWS-1 → FP-01 (isolates)', status: 'missing' },
      { name: 'FP-01 ← MWS-1 (fed by)', status: 'missing' },
      { name: 'AHU-3 → Zone A, B, C (serves)', status: 'missing' },
    ],
  },
  {
    label: 'Obligations', icon: 'gavel', status: 'not_started' as const, detail: 'Not generated yet',
    description: 'Generate compliance obligations per asset type — maintenance cadence, inspections, and risk tiers.',
    items: [
      { name: 'Electrical panel annual inspection', status: 'missing' },
      { name: 'HVAC filter replacement (quarterly)', status: 'missing' },
      { name: 'Fire pump weekly test', status: 'missing' },
      { name: 'Boiler annual certification', status: 'missing' },
      { name: 'Backflow preventer test (annual)', status: 'missing' },
      { name: 'Emergency lighting monthly check', status: 'missing' },
    ],
  },
  {
    label: 'Evidences', icon: 'cloud_upload', status: 'not_started' as const, detail: '0 uploaded',
    description: 'Upload supporting documents — panel schedules, riser diagrams, SOPs, field photos, and inspection records.',
    items: [
      { name: 'Panel schedule for MDP-1', status: 'missing' },
      { name: 'One-line diagram — Building A', status: 'missing' },
      { name: 'Plumbing riser diagram', status: 'missing' },
      { name: 'Turn-off-water SOP', status: 'missing' },
      { name: 'Field photos — valve locations', status: 'missing' },
      { name: 'Maintenance completion records', status: 'missing' },
    ],
  },
];

export const MOCK_COMPANY = {
  name: 'Intel Corporation — Folsom Campus',
  overallScore: 39,
  trend: [12, 18, 25, 33, 39],
  trendLabels: ['Dec', 'Jan', 'Feb', 'Mar', 'Apr'],
};

export const VALUE_PROPS = [
  {
    key: 'completeness', title: 'Asset Completeness', weight: 30, score: 48, icon: 'inventory_2',
    description: 'Are asset identity fields populated? Name, product, serial, install date, location assignment.',
    buckets: [
      { name: 'Name & Product Link', fields: ['name', 'productId'], pct: 92, filled: 46, total: 50, source: 'asset.name, asset.productId', items: [
        { asset: 'MDP-1', status: 'filled' }, { asset: 'AHU-3', status: 'filled' }, { asset: 'CH-01', status: 'filled' }, { asset: 'MWS-1', status: 'filled' },
        { asset: 'EP-2', status: 'filled' }, { asset: 'BLR-1', status: 'filled' }, { asset: 'FP-01', status: 'filled' }, { asset: 'SP-4A', status: 'missing' },
      ]},
      { name: 'Serial & Install Date', fields: ['serialNumber', 'installationDate'], pct: 28, filled: 14, total: 50, source: 'asset.serialNumber, asset.installationDate', items: [
        { asset: 'MDP-1', status: 'filled' }, { asset: 'AHU-3', status: 'missing' }, { asset: 'CH-01', status: 'missing' }, { asset: 'MWS-1', status: 'missing' },
        { asset: 'EP-2', status: 'filled' }, { asset: 'BLR-1', status: 'missing' }, { asset: 'FP-01', status: 'missing' }, { asset: 'SP-4A', status: 'missing' },
      ]},
      { name: 'Location Assignment', fields: ['locationIds'], pct: 78, filled: 39, total: 50, source: 'asset.locationIds.length > 0', items: [
        { asset: 'MDP-1', status: 'filled' }, { asset: 'AHU-3', status: 'filled' }, { asset: 'CH-01', status: 'filled' }, { asset: 'MWS-1', status: 'filled' },
        { asset: 'EP-2', status: 'filled' }, { asset: 'BLR-1', status: 'filled' }, { asset: 'FP-01', status: 'filled' }, { asset: 'SP-4A', status: 'missing' },
      ]},
      { name: 'Status & Description', fields: ['status', 'description'], pct: 35, filled: 18, total: 50, source: 'asset.status, asset.description', items: [
        { asset: 'MDP-1', status: 'filled' }, { asset: 'AHU-3', status: 'missing' }, { asset: 'CH-01', status: 'filled' }, { asset: 'MWS-1', status: 'missing' },
        { asset: 'EP-2', status: 'filled' }, { asset: 'BLR-1', status: 'missing' }, { asset: 'FP-01', status: 'missing' }, { asset: 'SP-4A', status: 'missing' },
      ]},
      { name: 'Responsible Users', fields: ['userIds'], pct: 8, filled: 4, total: 50, source: 'asset.userIds.length > 0', items: [
        { asset: 'MDP-1', status: 'filled' }, { asset: 'AHU-3', status: 'missing' }, { asset: 'CH-01', status: 'missing' }, { asset: 'MWS-1', status: 'missing' },
        { asset: 'EP-2', status: 'missing' }, { asset: 'BLR-1', status: 'missing' }, { asset: 'FP-01', status: 'missing' }, { asset: 'SP-4A', status: 'missing' },
      ]},
    ],
  },
  {
    key: 'documentation', title: 'Documentation & Evidence', weight: 25, score: 34, icon: 'description',
    description: 'Are files attached and categorized? Are obligation evidence documents uploaded?',
    buckets: [
      { name: 'Files Attached to Assets', fields: ['fileIds'], pct: 52, filled: 26, total: 50, source: 'asset.fileIds.length > 0', items: [
        { asset: 'MDP-1', status: 'filled' }, { asset: 'AHU-3', status: 'filled' }, { asset: 'CH-01', status: 'missing' }, { asset: 'MWS-1', status: 'missing' },
        { asset: 'EP-2', status: 'filled' }, { asset: 'BLR-1', status: 'missing' }, { asset: 'FP-01', status: 'filled' }, { asset: 'SP-4A', status: 'missing' },
      ]},
      { name: 'File Type Tagged', fields: ['documentType'], pct: 18, filled: 9, total: 50, source: 'file.documentType set', items: [
        { asset: 'MDP-1', status: 'filled' }, { asset: 'AHU-3', status: 'missing' }, { asset: 'CH-01', status: 'missing' }, { asset: 'MWS-1', status: 'missing' },
        { asset: 'EP-2', status: 'missing' }, { asset: 'BLR-1', status: 'missing' }, { asset: 'FP-01', status: 'missing' }, { asset: 'SP-4A', status: 'missing' },
      ]},
      { name: 'AI Extraction Complete', fields: ['documentEtl'], pct: 44, filled: 22, total: 50, source: 'documentEtl.status === "completed"', items: [
        { asset: 'MDP-1', status: 'filled' }, { asset: 'AHU-3', status: 'filled' }, { asset: 'CH-01', status: 'filled' }, { asset: 'MWS-1', status: 'missing' },
        { asset: 'EP-2', status: 'filled' }, { asset: 'BLR-1', status: 'missing' }, { asset: 'FP-01', status: 'missing' }, { asset: 'SP-4A', status: 'missing' },
      ]},
      { name: 'Human Verified Extractions', fields: ['user_modified'], pct: 12, filled: 6, total: 50, source: 'documentEtl.user_modified === true', items: [
        { asset: 'MDP-1', status: 'filled' }, { asset: 'AHU-3', status: 'missing' }, { asset: 'CH-01', status: 'missing' }, { asset: 'MWS-1', status: 'missing' },
        { asset: 'EP-2', status: 'missing' }, { asset: 'BLR-1', status: 'missing' }, { asset: 'FP-01', status: 'missing' }, { asset: 'SP-4A', status: 'missing' },
      ]},
      { name: 'Obligation Evidence Uploaded', fields: ['task.documentId'], pct: 6, filled: 3, total: 50, source: 'task.documentId !== null', items: [
        { asset: 'MDP-1', status: 'missing' }, { asset: 'AHU-3', status: 'missing' }, { asset: 'CH-01', status: 'missing' }, { asset: 'MWS-1', status: 'missing' },
        { asset: 'EP-2', status: 'filled' }, { asset: 'BLR-1', status: 'missing' }, { asset: 'FP-01', status: 'missing' }, { asset: 'SP-4A', status: 'missing' },
      ]},
    ],
  },
  {
    key: 'connections', title: 'Connection Readiness', weight: 20, score: 18, icon: 'cable',
    description: 'Are fed-from relationships linked to real assets? Can you trace isolation paths?',
    buckets: [
      { name: 'Assets with Fed-From Link', fields: ['assetRelations'], pct: 16, filled: 8, total: 50, source: 'asset.assetRelations.length > 0', items: [
        { asset: 'MDP-1', status: 'filled' }, { asset: 'AHU-3', status: 'missing' }, { asset: 'CH-01', status: 'missing' }, { asset: 'MWS-1', status: 'missing' },
        { asset: 'EP-2', status: 'missing' }, { asset: 'BLR-1', status: 'missing' }, { asset: 'FP-01', status: 'missing' }, { asset: 'SP-4A', status: 'missing' },
      ]},
      { name: 'Extracted → Linked Match', fields: ['fedFromIds'], pct: 10, filled: 5, total: 50, source: 'document.fedFromIds matched', items: [
        { asset: 'MDP-1', status: 'filled' }, { asset: 'AHU-3', status: 'missing' }, { asset: 'CH-01', status: 'missing' }, { asset: 'MWS-1', status: 'missing' },
        { asset: 'EP-2', status: 'missing' }, { asset: 'BLR-1', status: 'missing' }, { asset: 'FP-01', status: 'missing' }, { asset: 'SP-4A', status: 'missing' },
      ]},
      { name: 'No Orphan Connections', fields: ['fedFromId valid'], pct: 22, filled: 11, total: 50, source: 'assetRelation.fedFromId exists', items: [
        { asset: 'MDP-1', status: 'filled' }, { asset: 'AHU-3', status: 'missing' }, { asset: 'CH-01', status: 'filled' }, { asset: 'MWS-1', status: 'missing' },
        { asset: 'EP-2', status: 'missing' }, { asset: 'BLR-1', status: 'missing' }, { asset: 'FP-01', status: 'missing' }, { asset: 'SP-4A', status: 'missing' },
      ]},
      { name: 'Breaker/Panel Config', fields: ['breakerManagement'], pct: 30, filled: 6, total: 20, source: 'asset.breakerManagement set', items: [
        { asset: 'MDP-1', status: 'filled' }, { asset: 'EP-2', status: 'filled' }, { asset: 'SP-4A', status: 'missing' },
      ]},
      { name: 'Isolation Path Traceable', fields: ['path to source'], pct: 5, filled: 2, total: 50, source: 'Can trace fed-from chain', items: [
        { asset: 'MDP-1', status: 'filled' }, { asset: 'AHU-3', status: 'missing' }, { asset: 'CH-01', status: 'missing' }, { asset: 'MWS-1', status: 'missing' },
        { asset: 'EP-2', status: 'missing' }, { asset: 'BLR-1', status: 'missing' }, { asset: 'FP-01', status: 'missing' }, { asset: 'SP-4A', status: 'missing' },
      ]},
    ],
  },
  {
    key: 'compliance', title: 'Maintenance & Compliance', weight: 15, score: 22, icon: 'gavel',
    description: 'Are maintenance schedules set? Obligations generated? Tasks created with evidence?',
    buckets: [
      { name: 'Maintenance Schedules Set', fields: ['maintenanceSchedules'], pct: 20, filled: 10, total: 50, source: 'asset.maintenanceSchedules.length > 0', items: [
        { asset: 'MDP-1', status: 'filled' }, { asset: 'AHU-3', status: 'missing' }, { asset: 'CH-01', status: 'missing' }, { asset: 'MWS-1', status: 'missing' },
        { asset: 'EP-2', status: 'filled' }, { asset: 'BLR-1', status: 'missing' }, { asset: 'FP-01', status: 'missing' }, { asset: 'SP-4A', status: 'missing' },
      ]},
      { name: 'Next Due Date Assigned', fields: ['nextDueDate'], pct: 14, filled: 7, total: 50, source: 'schedule.nextDueDate set', items: [
        { asset: 'MDP-1', status: 'filled' }, { asset: 'AHU-3', status: 'missing' }, { asset: 'CH-01', status: 'missing' }, { asset: 'MWS-1', status: 'missing' },
        { asset: 'EP-2', status: 'missing' }, { asset: 'BLR-1', status: 'missing' }, { asset: 'FP-01', status: 'missing' }, { asset: 'SP-4A', status: 'missing' },
      ]},
      { name: 'Obligations Generated', fields: ['obligations'], pct: 24, filled: 12, total: 50, source: 'asset.obligations non-empty', items: [
        { asset: 'MDP-1', status: 'filled' }, { asset: 'AHU-3', status: 'missing' }, { asset: 'CH-01', status: 'filled' }, { asset: 'MWS-1', status: 'missing' },
        { asset: 'EP-2', status: 'missing' }, { asset: 'BLR-1', status: 'missing' }, { asset: 'FP-01', status: 'missing' }, { asset: 'SP-4A', status: 'missing' },
      ]},
      { name: 'Tasks Created', fields: ['obligationResult'], pct: 10, filled: 5, total: 50, source: 'obligationResult has task', items: [
        { asset: 'MDP-1', status: 'filled' }, { asset: 'AHU-3', status: 'missing' }, { asset: 'CH-01', status: 'missing' }, { asset: 'MWS-1', status: 'missing' },
        { asset: 'EP-2', status: 'missing' }, { asset: 'BLR-1', status: 'missing' }, { asset: 'FP-01', status: 'missing' }, { asset: 'SP-4A', status: 'missing' },
      ]},
      { name: 'SOPs / Incident Plans', fields: ['sops', 'incidentPlans'], pct: 18, filled: 9, total: 50, source: 'asset.sops + incidentPlans > 0', items: [
        { asset: 'MDP-1', status: 'filled' }, { asset: 'AHU-3', status: 'missing' }, { asset: 'CH-01', status: 'missing' }, { asset: 'MWS-1', status: 'missing' },
        { asset: 'EP-2', status: 'filled' }, { asset: 'BLR-1', status: 'missing' }, { asset: 'FP-01', status: 'missing' }, { asset: 'SP-4A', status: 'missing' },
      ]},
    ],
  },
  {
    key: 'verification', title: 'Field Verification', weight: 10, score: 15, icon: 'verified',
    description: 'Are AI extractions human-verified? Are field photos uploaded? Responsible people assigned?',
    buckets: [
      { name: 'Field Photos Attached', fields: ['fileIds (image)'], pct: 22, filled: 11, total: 50, source: 'asset.fileIds with mimeType image/*', items: [
        { asset: 'MDP-1', status: 'filled' }, { asset: 'AHU-3', status: 'missing' }, { asset: 'CH-01', status: 'missing' }, { asset: 'MWS-1', status: 'missing' },
        { asset: 'EP-2', status: 'filled' }, { asset: 'BLR-1', status: 'missing' }, { asset: 'FP-01', status: 'missing' }, { asset: 'SP-4A', status: 'missing' },
      ]},
      { name: 'AI Extractions Reviewed', fields: ['user_modified'], pct: 12, filled: 6, total: 50, source: 'documentEtl.user_modified === true', items: [
        { asset: 'MDP-1', status: 'filled' }, { asset: 'AHU-3', status: 'missing' }, { asset: 'CH-01', status: 'missing' }, { asset: 'MWS-1', status: 'missing' },
        { asset: 'EP-2', status: 'missing' }, { asset: 'BLR-1', status: 'missing' }, { asset: 'FP-01', status: 'missing' }, { asset: 'SP-4A', status: 'missing' },
      ]},
      { name: 'Manual Notes Added', fields: ['description'], pct: 16, filled: 8, total: 50, source: 'asset.description modified', items: [
        { asset: 'MDP-1', status: 'filled' }, { asset: 'AHU-3', status: 'missing' }, { asset: 'CH-01', status: 'filled' }, { asset: 'MWS-1', status: 'missing' },
        { asset: 'EP-2', status: 'missing' }, { asset: 'BLR-1', status: 'missing' }, { asset: 'FP-01', status: 'missing' }, { asset: 'SP-4A', status: 'missing' },
      ]},
      { name: 'Location Coordinates Set', fields: ['coordinates'], pct: 8, filled: 4, total: 50, source: 'location.coordinates !== null', items: [
        { asset: 'MDP-1', status: 'filled' }, { asset: 'AHU-3', status: 'missing' }, { asset: 'CH-01', status: 'missing' }, { asset: 'MWS-1', status: 'missing' },
        { asset: 'EP-2', status: 'missing' }, { asset: 'BLR-1', status: 'missing' }, { asset: 'FP-01', status: 'missing' }, { asset: 'SP-4A', status: 'missing' },
      ]},
      { name: 'Responsible Users Assigned', fields: ['userIds'], pct: 8, filled: 4, total: 50, source: 'asset.userIds.length > 0', items: [
        { asset: 'MDP-1', status: 'filled' }, { asset: 'AHU-3', status: 'missing' }, { asset: 'CH-01', status: 'missing' }, { asset: 'MWS-1', status: 'missing' },
        { asset: 'EP-2', status: 'missing' }, { asset: 'BLR-1', status: 'missing' }, { asset: 'FP-01', status: 'missing' }, { asset: 'SP-4A', status: 'missing' },
      ]},
    ],
  },
];

export const LOCATIONS = [
  { name: 'Building A', assets: 22, score: 48, phase: 'Assets', blockers: 12 },
  { name: 'Building B', assets: 18, score: 31, phase: 'Locations', blockers: 18 },
  { name: 'Building C', assets: 10, score: 28, phase: 'Locations', blockers: 14 },
];

export const ASSETS = [
  { id: '1', name: 'Main Electrical Panel MDP-1', location: 'Building A — Basement', system: 'Electrical', score: 62, fields: '8/12', connections: '2 linked', blockers: 3 },
  { id: '2', name: 'AHU-3 Rooftop Unit', location: 'Building A — Roof', system: 'HVAC', score: 41, fields: '5/12', connections: '0 linked', blockers: 6 },
  { id: '3', name: 'Chiller CH-01', location: 'Building B — Mech Room', system: 'HVAC', score: 38, fields: '5/12', connections: '1 extracted', blockers: 7 },
  { id: '4', name: 'Main Water Shutoff MWS-1', location: 'Building A — Utility', system: 'Plumbing', score: 25, fields: '3/12', connections: '0 linked', blockers: 9 },
  { id: '5', name: 'Emergency Panel EP-2', location: 'Building C — 2nd Floor', system: 'Electrical', score: 55, fields: '7/12', connections: '1 linked', blockers: 4 },
  { id: '6', name: 'Boiler BLR-1', location: 'Building B — Basement', system: 'HVAC', score: 22, fields: '3/12', connections: '0 linked', blockers: 10 },
  { id: '7', name: 'Fire Pump FP-01', location: 'Building A — Pump Room', system: 'Plumbing', score: 45, fields: '6/12', connections: '1 linked', blockers: 5 },
  { id: '8', name: 'Sub Panel SP-4A', location: 'Building C — 1st Floor', system: 'Electrical', score: 33, fields: '4/12', connections: '0 linked', blockers: 7 },
];

export const BLOCKERS = [
  { severity: 'critical', title: '8 extracted connections not linked to assets', description: 'Documents extracted fedFromIds but CreateAssetRelation was never called.', action: 'Connections page → Review extracted links' },
  { severity: 'critical', title: 'Obligations not generated for any asset', description: 'No compliance packs created. Tasks and evidence tracking cannot begin.', action: 'Asset → Obligations tab → Generate' },
  { severity: 'critical', title: '36 assets missing serial number', description: 'Serial numbers needed for warranty tracking and part ordering.', action: 'Asset detail → Edit → Add serial' },
  { severity: 'major', title: '40 assets have no maintenance schedule', description: 'No nextDueDate set. Preventive maintenance cannot be tracked.', action: 'Asset → Maintenance tab → Create' },
  { severity: 'major', title: '41 assets have no SOP or incident plan', description: 'Emergency procedures not documented for most critical assets.', action: 'Asset → Create SOP' },
  { severity: 'major', title: '44 assets missing responsible user', description: 'No owner assigned. Escalation and accountability gaps.', action: 'Asset detail → Assign Users' },
  { severity: 'major', title: '18 AI extractions not human-reviewed', description: 'DocumentEtl completed but user_modified is false.', action: 'Documents → Review extractions' },
  { severity: 'improvement', title: 'No field photos for valve locations', description: 'Plumbing valve positions are text-only.', action: 'Asset → Files tab → Upload photos' },
  { severity: 'improvement', title: 'Location coordinates not set for 15 zones', description: 'Floor plan mapping incomplete.', action: 'Location → Edit → Set coordinates' },
];

export const RECOMMENDATIONS = [
  { title: 'Link extracted connections to assets', impact: 'high', urgency: 'critical', effort: 'moderate', delta: 14, page: 'Connections' },
  { title: 'Generate obligations for all 50 assets', impact: 'high', urgency: 'critical', effort: 'minimal', delta: 10, page: 'Asset → Obligations' },
  { title: 'Bulk-fill serial numbers from uploaded specs', impact: 'high', urgency: 'high', effort: 'moderate', delta: 8, page: 'Asset detail → Edit' },
  { title: 'Create maintenance schedules for critical assets', impact: 'high', urgency: 'high', effort: 'moderate', delta: 7, page: 'Asset → Maintenance' },
  { title: 'Generate SOPs via AI for top 20 critical assets', impact: 'medium', urgency: 'high', effort: 'minimal', delta: 5, page: 'Asset → Create SOP' },
  { title: 'Assign responsible users per building zone', impact: 'medium', urgency: 'medium', effort: 'minimal', delta: 4, page: 'Asset detail → Edit' },
  { title: 'Review & confirm AI document extractions', impact: 'medium', urgency: 'medium', effort: 'moderate', delta: 4, page: 'Documents → Review' },
  { title: 'Upload field photos for plumbing valves', impact: 'low', urgency: 'medium', effort: 'moderate', delta: 2, page: 'Asset → Files' },
];
