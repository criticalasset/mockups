export interface Client {
  id: string;
  name: string;
  facility: string;
  icon: string;
}

export const CLIENTS: Client[] = [
  { id: 'intel_folsom', name: 'Intel Corporation', facility: 'Folsom Campus', icon: 'memory' },
  { id: 'boeing_everett', name: 'Boeing', facility: 'Everett Factory', icon: 'flight' },
  { id: 'kaiser_sf', name: 'Kaiser Permanente', facility: 'SF Medical Center', icon: 'local_hospital' },
];

export const MOCK_COMPANY = {
  name: 'Intel Corporation — Folsom Campus',
};

export interface Prerequisite {
  name: string;
  status: 'met' | 'partial' | 'not_met';
  detail: string;
}

export interface DiscoveryQuestion {
  id: string;
  question: string;
  type: 'yesno' | 'text' | 'provider';
  showWhen?: { questionId: string; answer: string };  // conditional
}

export interface Capability {
  key: string;
  title: string;
  icon: string;
  category: string;
  readiness: number;
  status: 'ready' | 'partial' | 'blocked';
  description: string;
  prerequisites: Prerequisite[];
  blockers: string[];
  discoveryQuestions?: DiscoveryQuestion[];
}

export const CATEGORIES = [
  { key: 'operations', label: 'Operations', icon: 'settings' },
  { key: 'compliance', label: 'Compliance & Risk', icon: 'gavel' },
  { key: 'visualization', label: 'Visualization', icon: 'view_in_ar' },
  { key: 'intelligence', label: 'Intelligence', icon: 'psychology' },
  { key: 'response', label: 'Incident Response', icon: 'warning' },
];

export const CAPABILITIES: Capability[] = [
  // Operations
  {
    key: 'asset_navigation', title: 'Asset Navigation & Search', icon: 'search', category: 'operations',
    readiness: 78, status: 'partial',
    description: 'Browse, search, and filter assets by location, type, system, and status. Requires asset names, locations, and product types.',
    prerequisites: [
      { name: 'Assets registered with names', status: 'met', detail: '46/50 assets have names' },
      { name: 'Location hierarchy set up', status: 'met', detail: '3 buildings, 18 zones defined' },
      { name: 'Product types linked', status: 'met', detail: '44/50 assets linked to product types' },
      { name: 'Asset descriptions filled', status: 'partial', detail: '18/50 have descriptions' },
    ],
    blockers: ['32 assets missing descriptions — search results will lack context'],
    discoveryQuestions: [
      { id: 'an_complete_register', question: 'Do we have a complete asset register?', type: 'yesno' },
      { id: 'an_loc_structured', question: 'Are locations structured as building → floor → zone?', type: 'yesno' },
      { id: 'an_maintain_desc', question: 'Will the customer maintain asset descriptions going forward?', type: 'yesno' },
      { id: 'an_add_method', question: 'How do new assets get added — manual entry or bulk import?', type: 'text' },
      { id: 'an_who_maintains', question: 'Who maintains the asset register?', type: 'provider', showWhen: { questionId: 'an_maintain_desc', answer: 'yes' } },
    ],
  },
  {
    key: 'maintenance_tracking', title: 'Preventive Maintenance Tracking', icon: 'build', category: 'operations',
    readiness: 20, status: 'blocked',
    description: 'Track maintenance schedules, due dates, and completion. Requires schedules, assigned users, and obligation results.',
    prerequisites: [
      { name: 'Maintenance schedules created', status: 'not_met', detail: '10/50 assets have schedules' },
      { name: 'Next due dates assigned', status: 'not_met', detail: '7/50 have due dates' },
      { name: 'Responsible users assigned', status: 'not_met', detail: '4/50 have assigned users' },
      { name: 'Obligation results recorded', status: 'not_met', detail: '5/50 have results' },
    ],
    blockers: ['40 assets have no maintenance schedule', '43 assets have no due date', '46 assets have no assigned owner'],
    discoveryQuestions: [
      { id: 'mt_existing_pm', question: 'Does the customer have existing PM schedules (even in spreadsheets)?', type: 'yesno' },
      { id: 'mt_pm_source', question: 'Where do current PM schedules live?', type: 'text', showWhen: { questionId: 'mt_existing_pm', answer: 'yes' } },
      { id: 'mt_who_creates', question: 'Who owns schedule creation — facility team or vendor?', type: 'provider' },
      { id: 'mt_log_in_system', question: 'Will they log completion in our system?', type: 'yesno' },
      { id: 'mt_cmms', question: 'Do they use a CMMS we need to integrate with?', type: 'yesno' },
      { id: 'mt_cmms_name', question: 'Which CMMS?', type: 'text', showWhen: { questionId: 'mt_cmms', answer: 'yes' } },
      { id: 'mt_synthesize', question: 'Do we synthesize schedules from manufacturer specs?', type: 'yesno' },
    ],
  },
  {
    key: 'work_orders', title: 'Work Order Management', icon: 'assignment', category: 'operations',
    readiness: 15, status: 'blocked',
    description: 'Create, assign, and track work orders tied to assets and obligations. Requires obligations, users, and task infrastructure.',
    prerequisites: [
      { name: 'Obligations generated', status: 'not_met', detail: '12/50 assets have obligations' },
      { name: 'Tasks created from obligations', status: 'not_met', detail: '5 tasks exist' },
      { name: 'Users assigned to assets', status: 'not_met', detail: '4/50 have users' },
      { name: 'Evidence upload workflow active', status: 'not_met', detail: '3 evidence docs uploaded' },
    ],
    blockers: ['Obligations not generated for 38 assets', 'No user assignment for most assets'],
    discoveryQuestions: [
      { id: 'wo_existing', question: 'Do they already use a WO system (ServiceNow, Maximo, etc.)?', type: 'yesno' },
      { id: 'wo_which', question: 'Which system?', type: 'text', showWhen: { questionId: 'wo_existing', answer: 'yes' } },
      { id: 'wo_integrate_switch', question: 'Can we integrate with it or do they switch to ours?', type: 'text', showWhen: { questionId: 'wo_existing', answer: 'yes' } },
      { id: 'wo_assign', question: 'Who assigns tasks — admin manually or auto-generated?', type: 'text' },
      { id: 'wo_evidence', question: 'Will field techs upload evidence/photos from the field?', type: 'yesno' },
      { id: 'wo_evidence_device', question: 'What devices will they use — phone, tablet?', type: 'text', showWhen: { questionId: 'wo_evidence', answer: 'yes' } },
      { id: 'wo_notifications', question: 'Do they need email/push notifications for new WOs?', type: 'yesno' },
    ],
  },
  // Compliance & Risk
  {
    key: 'jurisdiction_compliance', title: 'Jurisdiction Compliance', icon: 'account_balance', category: 'compliance',
    readiness: 12, status: 'blocked',
    description: 'Track compliance with local building codes, fire codes, and jurisdiction-specific requirements (e.g., NYC Local Law 152, NFPA).',
    prerequisites: [
      { name: 'Obligations generated per jurisdiction', status: 'not_met', detail: '0 jurisdiction packs applied' },
      { name: 'Asset types classified', status: 'met', detail: '44/50 have product types' },
      { name: 'Compliance evidence uploaded', status: 'not_met', detail: '3/50 have evidence' },
      { name: 'Inspection results recorded', status: 'not_met', detail: '0 inspections recorded' },
    ],
    blockers: ['No jurisdiction compliance packs applied', 'No inspection records exist', 'Evidence upload almost empty'],
  },
  {
    key: 'risk_scoring', title: 'Risk Tier Scoring', icon: 'shield', category: 'compliance',
    readiness: 24, status: 'blocked',
    description: 'Score assets by risk tier based on criticality, compliance status, maintenance gaps, and incident history.',
    prerequisites: [
      { name: 'Obligations with risk tiers', status: 'not_met', detail: '12/50 have obligations' },
      { name: 'Maintenance completion data', status: 'not_met', detail: '10/50 have schedules' },
      { name: 'Asset criticality tagged', status: 'partial', detail: '30/50 have criticality' },
      { name: 'Incident history available', status: 'not_met', detail: '0 incidents recorded' },
    ],
    blockers: ['Obligations needed for risk calculation', 'No incident history to factor in'],
  },
  {
    key: 'permit_tracking', title: 'Permit & Certification Tracking', icon: 'verified_user', category: 'compliance',
    readiness: 5, status: 'blocked',
    description: 'Track permits, certifications, and their expiration dates for regulated assets like boilers, fire pumps, and elevators.',
    prerequisites: [
      { name: 'Regulated assets identified', status: 'partial', detail: 'Boiler, fire pump found' },
      { name: 'Permit documents uploaded', status: 'not_met', detail: '0 permits uploaded' },
      { name: 'Expiration dates set', status: 'not_met', detail: '0 expiration dates' },
      { name: 'Renewal obligations created', status: 'not_met', detail: '0 renewal tasks' },
    ],
    blockers: ['No permit documents uploaded', 'No expiration tracking configured'],
  },
  // Visualization
  {
    key: 'facility_3d', title: '3D Facility Visualization', icon: 'view_in_ar', category: 'visualization',
    readiness: 35, status: 'partial',
    description: 'Interactive 3D model of the facility with asset pins, location drill-down, and system overlays.',
    prerequisites: [
      { name: 'Location hierarchy defined', status: 'met', detail: '3 buildings, 18 zones' },
      { name: 'Floor plans uploaded', status: 'partial', detail: '2/3 buildings have plans' },
      { name: 'Asset positions mapped', status: 'not_met', detail: '4/50 have coordinates' },
      { name: 'System domains tagged', status: 'partial', detail: '35/50 have system type' },
    ],
    blockers: ['Building C has no floor plan', '46 assets missing position coordinates'],
  },
  {
    key: 'connection_diagram', title: 'Power Flow & Connection Diagram', icon: 'account_tree', category: 'visualization',
    readiness: 16, status: 'blocked',
    description: 'Interactive diagram showing fed-from/fed-to relationships, isolation paths, and dependency chains.',
    prerequisites: [
      { name: 'Assets registered', status: 'met', detail: '50 assets in system' },
      { name: 'Fed-from connections linked', status: 'not_met', detail: '8 extracted, 0 linked' },
      { name: 'Breaker/panel config set', status: 'partial', detail: '2/3 panels configured' },
      { name: 'Isolation paths verified', status: 'not_met', detail: '0 paths verified' },
    ],
    blockers: ['0 connections linked to real assets', 'Cannot render diagram without relationships'],
  },
  {
    key: 'dashboard_analytics', title: 'Dashboard & Analytics', icon: 'dashboard', category: 'visualization',
    readiness: 42, status: 'partial',
    description: 'Overview dashboards with asset counts, compliance status, maintenance due, and trend charts.',
    prerequisites: [
      { name: 'Assets with basic data', status: 'met', detail: '46/50 have core fields' },
      { name: 'Location data complete', status: 'met', detail: 'Hierarchy defined' },
      { name: 'Maintenance data available', status: 'not_met', detail: '10/50 have schedules' },
      { name: 'Compliance data available', status: 'not_met', detail: '12/50 have obligations' },
    ],
    blockers: ['Dashboards will show incomplete maintenance and compliance sections'],
  },
  // Intelligence
  {
    key: 'tribal_knowledge', title: 'Tribal Knowledge Capture', icon: 'psychology', category: 'intelligence',
    readiness: 22, status: 'blocked',
    description: 'Capture and surface operational knowledge — quirks, workarounds, vendor contacts, and field-learned procedures.',
    prerequisites: [
      { name: 'AI document extraction done', status: 'partial', detail: '22/50 extractions complete' },
      { name: 'Human review of extractions', status: 'not_met', detail: '6/50 reviewed' },
      { name: 'Manual notes added', status: 'not_met', detail: '8/50 have notes' },
      { name: 'Field photos uploaded', status: 'not_met', detail: '11/50 have photos' },
    ],
    blockers: ['Most AI extractions unreviewed', 'Very few manual notes captured'],
  },
  {
    key: 'ai_assistant', title: 'AI Facility Assistant', icon: 'smart_toy', category: 'intelligence',
    readiness: 48, status: 'partial',
    description: 'Chat-based AI that answers questions about assets, locations, procedures, and maintenance using onboarded data.',
    prerequisites: [
      { name: 'Documents uploaded & processed', status: 'met', detail: '24 documents processed' },
      { name: 'Asset data available', status: 'met', detail: '46/50 have core data' },
      { name: 'Connections mapped', status: 'not_met', detail: '0 connections linked' },
      { name: 'SOPs & procedures linked', status: 'not_met', detail: '9/50 have SOPs' },
    ],
    blockers: ['AI cannot answer connection/dependency questions', 'Limited SOP knowledge'],
  },
  // Incident Response
  {
    key: 'water_leak', title: 'Water Leak Response', icon: 'water_damage', category: 'response',
    readiness: 10, status: 'blocked',
    description: 'Guided water leak response — identify affected zone, nearest shutoff valve, isolation steps, and downstream impact.',
    prerequisites: [
      { name: 'Water assets identified', status: 'partial', detail: 'Main shutoff + fire pump found' },
      { name: 'Valve locations mapped', status: 'not_met', detail: '0 valve positions set' },
      { name: 'Isolation paths defined', status: 'not_met', detail: '0 paths verified' },
      { name: 'Turn-off-water SOP linked', status: 'not_met', detail: 'No SOP exists' },
      { name: 'Downstream impact mapped', status: 'not_met', detail: '0 fed-to relationships' },
    ],
    blockers: ['No valve positions', 'No isolation paths', 'No water SOP', 'Cannot determine downstream impact'],
  },
  {
    key: 'electrical_incident', title: 'Electrical Incident Analysis', icon: 'bolt', category: 'response',
    readiness: 28, status: 'blocked',
    description: 'Trace electrical faults — identify affected panel, upstream source, downstream loads, and emergency disconnect.',
    prerequisites: [
      { name: 'Electrical panels registered', status: 'met', detail: '3 panels in system' },
      { name: 'Breaker configurations set', status: 'partial', detail: '2/3 panels configured' },
      { name: 'Fed-from chain linked', status: 'not_met', detail: '0 connections linked' },
      { name: 'Emergency disconnect documented', status: 'not_met', detail: '0 disconnects mapped' },
      { name: 'Panel schedules uploaded', status: 'not_met', detail: '0 panel schedules' },
    ],
    blockers: ['No fed-from connections linked', 'No emergency disconnects documented', 'No panel schedules uploaded'],
  },
  {
    key: 'emergency_playbook', title: 'Emergency Playbook', icon: 'local_fire_department', category: 'response',
    readiness: 8, status: 'blocked',
    description: 'Pre-built emergency response playbooks — fire, flood, power outage, gas leak — with asset-specific steps.',
    prerequisites: [
      { name: 'SOPs created per scenario', status: 'not_met', detail: '0 emergency SOPs' },
      { name: 'Incident plans linked to assets', status: 'not_met', detail: '0 incident plans' },
      { name: 'Emergency contacts assigned', status: 'not_met', detail: '0 contacts set' },
      { name: 'Isolation paths verified', status: 'not_met', detail: '0 paths verified' },
    ],
    blockers: ['No SOPs, incident plans, or emergency contacts configured'],
  },
];

/* ── Boeing — Everett Factory ──────────────────────────────────── */
const BOEING_CAPABILITIES: Capability[] = [
  // Operations
  {
    key: 'asset_navigation', title: 'Asset Navigation & Search', icon: 'search', category: 'operations',
    readiness: 92, status: 'ready',
    description: 'Browse, search, and filter assets by location, type, system, and status.',
    prerequisites: [
      { name: 'Assets registered with names', status: 'met', detail: '312/320 assets have names' },
      { name: 'Location hierarchy set up', status: 'met', detail: '8 buildings, 64 zones defined' },
      { name: 'Product types linked', status: 'met', detail: '310/320 assets linked' },
      { name: 'Asset descriptions filled', status: 'met', detail: '290/320 have descriptions' },
    ],
    blockers: [],
  },
  {
    key: 'maintenance_tracking', title: 'Preventive Maintenance Tracking', icon: 'build', category: 'operations',
    readiness: 85, status: 'ready',
    description: 'Track maintenance schedules, due dates, and completion.',
    prerequisites: [
      { name: 'Maintenance schedules created', status: 'met', detail: '280/320 assets have schedules' },
      { name: 'Next due dates assigned', status: 'met', detail: '275/320 have due dates' },
      { name: 'Responsible users assigned', status: 'met', detail: '260/320 have assigned users' },
      { name: 'Obligation results recorded', status: 'partial', detail: '180/320 have results' },
    ],
    blockers: ['140 assets still missing obligation results'],
  },
  {
    key: 'work_orders', title: 'Work Order Management', icon: 'assignment', category: 'operations',
    readiness: 72, status: 'partial',
    description: 'Create, assign, and track work orders tied to assets and obligations.',
    prerequisites: [
      { name: 'Obligations generated', status: 'met', detail: '280/320 have obligations' },
      { name: 'Tasks created from obligations', status: 'partial', detail: '195 tasks exist' },
      { name: 'Users assigned to assets', status: 'met', detail: '260/320 have users' },
      { name: 'Evidence upload workflow active', status: 'partial', detail: '120 evidence docs uploaded' },
    ],
    blockers: ['125 obligations have no tasks created yet'],
  },
  // Compliance & Risk
  {
    key: 'jurisdiction_compliance', title: 'Jurisdiction Compliance', icon: 'account_balance', category: 'compliance',
    readiness: 68, status: 'partial',
    description: 'Track compliance with local building codes, fire codes, and jurisdiction-specific requirements.',
    prerequisites: [
      { name: 'Obligations generated per jurisdiction', status: 'met', detail: '3 jurisdiction packs applied' },
      { name: 'Asset types classified', status: 'met', detail: '310/320 have product types' },
      { name: 'Compliance evidence uploaded', status: 'partial', detail: '180/320 have evidence' },
      { name: 'Inspection results recorded', status: 'partial', detail: '95 inspections recorded' },
    ],
    blockers: ['140 assets missing compliance evidence'],
  },
  {
    key: 'risk_scoring', title: 'Risk Tier Scoring', icon: 'shield', category: 'compliance',
    readiness: 78, status: 'partial',
    description: 'Score assets by risk tier based on criticality, compliance, maintenance gaps, and incidents.',
    prerequisites: [
      { name: 'Obligations with risk tiers', status: 'met', detail: '280/320 have obligations' },
      { name: 'Maintenance completion data', status: 'met', detail: '280/320 have schedules' },
      { name: 'Asset criticality tagged', status: 'met', detail: '300/320 have criticality' },
      { name: 'Incident history available', status: 'partial', detail: '42 incidents recorded' },
    ],
    blockers: [],
  },
  {
    key: 'permit_tracking', title: 'Permit & Certification Tracking', icon: 'verified_user', category: 'compliance',
    readiness: 55, status: 'partial',
    description: 'Track permits, certifications, and expiration dates for regulated assets.',
    prerequisites: [
      { name: 'Regulated assets identified', status: 'met', detail: '48 regulated assets found' },
      { name: 'Permit documents uploaded', status: 'partial', detail: '30/48 permits uploaded' },
      { name: 'Expiration dates set', status: 'partial', detail: '28/48 expiration dates' },
      { name: 'Renewal obligations created', status: 'not_met', detail: '5 renewal tasks' },
    ],
    blockers: ['18 regulated assets missing permits', 'Renewal automation not set up'],
  },
  // Visualization
  {
    key: 'facility_3d', title: '3D Facility Visualization', icon: 'view_in_ar', category: 'visualization',
    readiness: 88, status: 'ready',
    description: 'Interactive 3D model with asset pins, location drill-down, and system overlays.',
    prerequisites: [
      { name: 'Location hierarchy defined', status: 'met', detail: '8 buildings, 64 zones' },
      { name: 'Floor plans uploaded', status: 'met', detail: '8/8 buildings have plans' },
      { name: 'Asset positions mapped', status: 'met', detail: '285/320 have coordinates' },
      { name: 'System domains tagged', status: 'met', detail: '310/320 have system type' },
    ],
    blockers: [],
  },
  {
    key: 'connection_diagram', title: 'Power Flow & Connection Diagram', icon: 'account_tree', category: 'visualization',
    readiness: 62, status: 'partial',
    description: 'Interactive diagram showing fed-from/fed-to relationships and dependency chains.',
    prerequisites: [
      { name: 'Assets registered', status: 'met', detail: '320 assets in system' },
      { name: 'Fed-from connections linked', status: 'partial', detail: '180 connections linked' },
      { name: 'Breaker/panel config set', status: 'met', detail: '12/12 panels configured' },
      { name: 'Isolation paths verified', status: 'not_met', detail: '15 paths verified' },
    ],
    blockers: ['140 connections still unlinked', 'Most isolation paths unverified'],
  },
  {
    key: 'dashboard_analytics', title: 'Dashboard & Analytics', icon: 'dashboard', category: 'visualization',
    readiness: 82, status: 'ready',
    description: 'Overview dashboards with asset counts, compliance, maintenance, and trends.',
    prerequisites: [
      { name: 'Assets with basic data', status: 'met', detail: '312/320 have core fields' },
      { name: 'Location data complete', status: 'met', detail: 'Hierarchy defined' },
      { name: 'Maintenance data available', status: 'met', detail: '280/320 have schedules' },
      { name: 'Compliance data available', status: 'partial', detail: '180/320 have obligations' },
    ],
    blockers: [],
  },
  // Intelligence
  {
    key: 'tribal_knowledge', title: 'Tribal Knowledge Capture', icon: 'psychology', category: 'intelligence',
    readiness: 70, status: 'partial',
    description: 'Capture operational knowledge — quirks, workarounds, vendor contacts, and procedures.',
    prerequisites: [
      { name: 'AI document extraction done', status: 'met', detail: '290/320 extractions complete' },
      { name: 'Human review of extractions', status: 'partial', detail: '180/320 reviewed' },
      { name: 'Manual notes added', status: 'partial', detail: '120/320 have notes' },
      { name: 'Field photos uploaded', status: 'partial', detail: '95/320 have photos' },
    ],
    blockers: ['110 extractions still unreviewed'],
  },
  {
    key: 'ai_assistant', title: 'AI Facility Assistant', icon: 'smart_toy', category: 'intelligence',
    readiness: 80, status: 'partial',
    description: 'Chat-based AI that answers questions about assets, locations, and maintenance.',
    prerequisites: [
      { name: 'Documents uploaded & processed', status: 'met', detail: '156 documents processed' },
      { name: 'Asset data available', status: 'met', detail: '312/320 have core data' },
      { name: 'Connections mapped', status: 'partial', detail: '180 connections linked' },
      { name: 'SOPs & procedures linked', status: 'partial', detail: '85/320 have SOPs' },
    ],
    blockers: ['Limited SOP coverage'],
  },
  // Incident Response
  {
    key: 'water_leak', title: 'Water Leak Response', icon: 'water_damage', category: 'response',
    readiness: 45, status: 'partial',
    description: 'Guided water leak response — affected zone, shutoff valve, isolation steps, downstream impact.',
    prerequisites: [
      { name: 'Water assets identified', status: 'met', detail: '28 water assets found' },
      { name: 'Valve locations mapped', status: 'partial', detail: '18/28 valve positions set' },
      { name: 'Isolation paths defined', status: 'not_met', detail: '5 paths verified' },
      { name: 'Turn-off-water SOP linked', status: 'partial', detail: '2 SOPs linked' },
      { name: 'Downstream impact mapped', status: 'not_met', detail: '8 fed-to relationships' },
    ],
    blockers: ['10 valves unmapped', 'Most isolation paths unverified'],
  },
  {
    key: 'electrical_incident', title: 'Electrical Incident Analysis', icon: 'bolt', category: 'response',
    readiness: 58, status: 'partial',
    description: 'Trace electrical faults — affected panel, upstream source, downstream loads, emergency disconnect.',
    prerequisites: [
      { name: 'Electrical panels registered', status: 'met', detail: '12 panels in system' },
      { name: 'Breaker configurations set', status: 'met', detail: '12/12 panels configured' },
      { name: 'Fed-from chain linked', status: 'partial', detail: '180 connections linked' },
      { name: 'Emergency disconnect documented', status: 'not_met', detail: '3 disconnects mapped' },
      { name: 'Panel schedules uploaded', status: 'partial', detail: '8/12 panel schedules' },
    ],
    blockers: ['Emergency disconnects mostly undocumented'],
  },
  {
    key: 'emergency_playbook', title: 'Emergency Playbook', icon: 'local_fire_department', category: 'response',
    readiness: 35, status: 'blocked',
    description: 'Pre-built emergency response playbooks — fire, flood, power outage, gas leak.',
    prerequisites: [
      { name: 'SOPs created per scenario', status: 'partial', detail: '3 emergency SOPs' },
      { name: 'Incident plans linked to assets', status: 'not_met', detail: '2 incident plans' },
      { name: 'Emergency contacts assigned', status: 'partial', detail: '8 contacts set' },
      { name: 'Isolation paths verified', status: 'not_met', detail: '5 paths verified' },
    ],
    blockers: ['Most scenarios have no SOP', 'Very few incident plans linked'],
  },
];

/* ── Kaiser — SF Medical Center ────────────────────────────────── */
const KAISER_CAPABILITIES: Capability[] = [
  // Operations
  {
    key: 'asset_navigation', title: 'Asset Navigation & Search', icon: 'search', category: 'operations',
    readiness: 55, status: 'partial',
    description: 'Browse, search, and filter assets by location, type, system, and status.',
    prerequisites: [
      { name: 'Assets registered with names', status: 'met', detail: '120/140 assets have names' },
      { name: 'Location hierarchy set up', status: 'met', detail: '5 buildings, 32 zones defined' },
      { name: 'Product types linked', status: 'partial', detail: '90/140 assets linked' },
      { name: 'Asset descriptions filled', status: 'not_met', detail: '30/140 have descriptions' },
    ],
    blockers: ['50 assets missing product type links', '110 assets missing descriptions'],
  },
  {
    key: 'maintenance_tracking', title: 'Preventive Maintenance Tracking', icon: 'build', category: 'operations',
    readiness: 40, status: 'partial',
    description: 'Track maintenance schedules, due dates, and completion.',
    prerequisites: [
      { name: 'Maintenance schedules created', status: 'partial', detail: '60/140 assets have schedules' },
      { name: 'Next due dates assigned', status: 'partial', detail: '55/140 have due dates' },
      { name: 'Responsible users assigned', status: 'not_met', detail: '25/140 have assigned users' },
      { name: 'Obligation results recorded', status: 'not_met', detail: '18/140 have results' },
    ],
    blockers: ['80 assets have no maintenance schedule', '115 assets have no assigned owner'],
  },
  {
    key: 'work_orders', title: 'Work Order Management', icon: 'assignment', category: 'operations',
    readiness: 30, status: 'blocked',
    description: 'Create, assign, and track work orders tied to assets and obligations.',
    prerequisites: [
      { name: 'Obligations generated', status: 'partial', detail: '50/140 have obligations' },
      { name: 'Tasks created from obligations', status: 'not_met', detail: '20 tasks exist' },
      { name: 'Users assigned to assets', status: 'not_met', detail: '25/140 have users' },
      { name: 'Evidence upload workflow active', status: 'not_met', detail: '12 evidence docs uploaded' },
    ],
    blockers: ['90 assets have no obligations', 'Most assets have no assigned users'],
  },
  // Compliance & Risk
  {
    key: 'jurisdiction_compliance', title: 'Jurisdiction Compliance', icon: 'account_balance', category: 'compliance',
    readiness: 45, status: 'partial',
    description: 'Track compliance with healthcare facility codes, JCAHO, and jurisdiction requirements.',
    prerequisites: [
      { name: 'Obligations generated per jurisdiction', status: 'partial', detail: '1 jurisdiction pack applied' },
      { name: 'Asset types classified', status: 'partial', detail: '90/140 have product types' },
      { name: 'Compliance evidence uploaded', status: 'not_met', detail: '28/140 have evidence' },
      { name: 'Inspection results recorded', status: 'partial', detail: '35 inspections recorded' },
    ],
    blockers: ['112 assets missing compliance evidence'],
  },
  {
    key: 'risk_scoring', title: 'Risk Tier Scoring', icon: 'shield', category: 'compliance',
    readiness: 38, status: 'blocked',
    description: 'Score assets by risk tier based on criticality, compliance, maintenance, and incidents.',
    prerequisites: [
      { name: 'Obligations with risk tiers', status: 'partial', detail: '50/140 have obligations' },
      { name: 'Maintenance completion data', status: 'partial', detail: '60/140 have schedules' },
      { name: 'Asset criticality tagged', status: 'partial', detail: '75/140 have criticality' },
      { name: 'Incident history available', status: 'not_met', detail: '5 incidents recorded' },
    ],
    blockers: ['Not enough obligation data for reliable risk scores'],
  },
  {
    key: 'permit_tracking', title: 'Permit & Certification Tracking', icon: 'verified_user', category: 'compliance',
    readiness: 52, status: 'partial',
    description: 'Track permits, certifications, and expiration dates for regulated medical equipment and building systems.',
    prerequisites: [
      { name: 'Regulated assets identified', status: 'met', detail: '35 regulated assets found' },
      { name: 'Permit documents uploaded', status: 'partial', detail: '22/35 permits uploaded' },
      { name: 'Expiration dates set', status: 'partial', detail: '20/35 expiration dates' },
      { name: 'Renewal obligations created', status: 'not_met', detail: '3 renewal tasks' },
    ],
    blockers: ['13 regulated assets missing permits'],
  },
  // Visualization
  {
    key: 'facility_3d', title: '3D Facility Visualization', icon: 'view_in_ar', category: 'visualization',
    readiness: 28, status: 'blocked',
    description: 'Interactive 3D model with asset pins, location drill-down, and system overlays.',
    prerequisites: [
      { name: 'Location hierarchy defined', status: 'met', detail: '5 buildings, 32 zones' },
      { name: 'Floor plans uploaded', status: 'partial', detail: '3/5 buildings have plans' },
      { name: 'Asset positions mapped', status: 'not_met', detail: '12/140 have coordinates' },
      { name: 'System domains tagged', status: 'partial', detail: '80/140 have system type' },
    ],
    blockers: ['2 buildings have no floor plan', '128 assets missing coordinates'],
  },
  {
    key: 'connection_diagram', title: 'Power Flow & Connection Diagram', icon: 'account_tree', category: 'visualization',
    readiness: 20, status: 'blocked',
    description: 'Interactive diagram showing fed-from/fed-to relationships and dependency chains.',
    prerequisites: [
      { name: 'Assets registered', status: 'met', detail: '140 assets in system' },
      { name: 'Fed-from connections linked', status: 'not_met', detail: '12 extracted, 0 linked' },
      { name: 'Breaker/panel config set', status: 'partial', detail: '3/6 panels configured' },
      { name: 'Isolation paths verified', status: 'not_met', detail: '0 paths verified' },
    ],
    blockers: ['0 connections linked', 'Half the panels unconfigured'],
  },
  {
    key: 'dashboard_analytics', title: 'Dashboard & Analytics', icon: 'dashboard', category: 'visualization',
    readiness: 50, status: 'partial',
    description: 'Overview dashboards with asset counts, compliance, maintenance, and trends.',
    prerequisites: [
      { name: 'Assets with basic data', status: 'met', detail: '120/140 have core fields' },
      { name: 'Location data complete', status: 'met', detail: 'Hierarchy defined' },
      { name: 'Maintenance data available', status: 'partial', detail: '60/140 have schedules' },
      { name: 'Compliance data available', status: 'not_met', detail: '28/140 have obligations' },
    ],
    blockers: ['Dashboards will show incomplete maintenance and compliance sections'],
  },
  // Intelligence
  {
    key: 'tribal_knowledge', title: 'Tribal Knowledge Capture', icon: 'psychology', category: 'intelligence',
    readiness: 35, status: 'blocked',
    description: 'Capture operational knowledge — quirks, workarounds, vendor contacts, and procedures.',
    prerequisites: [
      { name: 'AI document extraction done', status: 'partial', detail: '65/140 extractions complete' },
      { name: 'Human review of extractions', status: 'not_met', detail: '20/140 reviewed' },
      { name: 'Manual notes added', status: 'not_met', detail: '15/140 have notes' },
      { name: 'Field photos uploaded', status: 'not_met', detail: '22/140 have photos' },
    ],
    blockers: ['75 assets have no AI extraction', 'Most extractions unreviewed'],
  },
  {
    key: 'ai_assistant', title: 'AI Facility Assistant', icon: 'smart_toy', category: 'intelligence',
    readiness: 55, status: 'partial',
    description: 'Chat-based AI that answers questions about assets, locations, and maintenance.',
    prerequisites: [
      { name: 'Documents uploaded & processed', status: 'met', detail: '48 documents processed' },
      { name: 'Asset data available', status: 'met', detail: '120/140 have core data' },
      { name: 'Connections mapped', status: 'not_met', detail: '0 connections linked' },
      { name: 'SOPs & procedures linked', status: 'partial', detail: '22/140 have SOPs' },
    ],
    blockers: ['AI cannot answer connection questions', 'Limited SOP coverage'],
  },
  // Incident Response
  {
    key: 'water_leak', title: 'Water Leak Response', icon: 'water_damage', category: 'response',
    readiness: 18, status: 'blocked',
    description: 'Guided water leak response — affected zone, shutoff valve, isolation steps.',
    prerequisites: [
      { name: 'Water assets identified', status: 'partial', detail: '8 water assets found' },
      { name: 'Valve locations mapped', status: 'not_met', detail: '2/8 valve positions set' },
      { name: 'Isolation paths defined', status: 'not_met', detail: '0 paths verified' },
      { name: 'Turn-off-water SOP linked', status: 'not_met', detail: 'No SOP exists' },
      { name: 'Downstream impact mapped', status: 'not_met', detail: '0 fed-to relationships' },
    ],
    blockers: ['6 valves unmapped', 'No isolation paths', 'No water SOP'],
  },
  {
    key: 'electrical_incident', title: 'Electrical Incident Analysis', icon: 'bolt', category: 'response',
    readiness: 22, status: 'blocked',
    description: 'Trace electrical faults — affected panel, upstream source, downstream loads.',
    prerequisites: [
      { name: 'Electrical panels registered', status: 'met', detail: '6 panels in system' },
      { name: 'Breaker configurations set', status: 'partial', detail: '3/6 panels configured' },
      { name: 'Fed-from chain linked', status: 'not_met', detail: '0 connections linked' },
      { name: 'Emergency disconnect documented', status: 'not_met', detail: '0 disconnects mapped' },
      { name: 'Panel schedules uploaded', status: 'not_met', detail: '0 panel schedules' },
    ],
    blockers: ['No connections linked', 'No emergency disconnects', 'No panel schedules'],
  },
  {
    key: 'emergency_playbook', title: 'Emergency Playbook', icon: 'local_fire_department', category: 'response',
    readiness: 12, status: 'blocked',
    description: 'Pre-built emergency response playbooks — fire, flood, power outage, gas leak.',
    prerequisites: [
      { name: 'SOPs created per scenario', status: 'not_met', detail: '1 emergency SOP' },
      { name: 'Incident plans linked to assets', status: 'not_met', detail: '0 incident plans' },
      { name: 'Emergency contacts assigned', status: 'partial', detail: '3 contacts set' },
      { name: 'Isolation paths verified', status: 'not_met', detail: '0 paths verified' },
    ],
    blockers: ['Almost no SOPs or incident plans configured'],
  },
];

/* ── Client → Capabilities map ─────────────────────────────────── */
export const CLIENT_CAPABILITIES: Record<string, Capability[]> = {
  intel_folsom: CAPABILITIES,
  boeing_everett: BOEING_CAPABILITIES,
  kaiser_sf: KAISER_CAPABILITIES,
};
