export type MockupStatus = 'enabled' | 'draft' | 'disabled';

export interface MockupEntry {
  id: string;
  title: string;
  subtitle: string;
  path: string;
  icon: string;
  category: string;
  status: MockupStatus;
}

export interface MockupCategory {
  key: string;
  label: string;
  icon: string;
}

export const CATEGORIES: MockupCategory[] = [
  { key: 'onboarding', label: 'Onboarding Score', icon: 'trending_up' },
  { key: 'readiness', label: 'Readiness', icon: 'checklist' },
  { key: 'dashboards', label: 'Dashboards', icon: 'dashboard' },
  { key: 'workflows', label: 'Workflows', icon: 'route' },
];

const STORAGE_KEY = 'mockup_registry';

const DEFAULT_MOCKUPS: MockupEntry[] = [
  // Onboarding Score
  { id: 'v1', title: 'Value Prop Readiness', subtitle: 'Asset Proof Point', path: '/v1', icon: 'score', category: 'onboarding', status: 'enabled' },
  { id: 'v2', title: 'Onboarding Readiness', subtitle: 'Tuned to CA Data', path: '/v2', icon: 'tune', category: 'onboarding', status: 'enabled' },
  // Readiness
  { id: 'v3', title: 'Capability Readiness', subtitle: 'Prerequisite Based', path: '/v3', icon: 'checklist', category: 'readiness', status: 'draft' },
  { id: 'v4', title: 'Scoring Lens', subtitle: 'Fluid Lens Diagram', path: '/v4', icon: 'lens', category: 'readiness', status: 'draft' },
];

function load(): MockupEntry[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) return JSON.parse(raw);
  } catch { /* ignore */ }
  return structuredClone(DEFAULT_MOCKUPS);
}

function save(entries: MockupEntry[]) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(entries));
}

export function getMockups(): MockupEntry[] {
  return load();
}

export function updateMockupStatus(id: string, status: MockupStatus): MockupEntry[] {
  const entries = load();
  const entry = entries.find(e => e.id === id);
  if (entry) entry.status = status;
  save(entries);
  return entries;
}

export function deleteMockup(id: string): MockupEntry[] {
  const entries = load().filter(e => e.id !== id);
  save(entries);
  return entries;
}

export function getVisibleMockups(isAdmin: boolean): MockupEntry[] {
  const entries = load();
  if (isAdmin) return entries;
  return entries.filter(e => e.status === 'enabled');
}

export function resetRegistry(): MockupEntry[] {
  const entries = structuredClone(DEFAULT_MOCKUPS);
  save(entries);
  return entries;
}
