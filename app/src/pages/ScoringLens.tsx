import { useState, useCallback, useMemo, useEffect } from 'react';
import { Box, Typography, Chip, TextField, IconButton } from '@mui/material';
import {
  ReactFlow,
  Background,
  Controls,
  Panel,
  useNodesState,
  useEdgesState,
  Handle,
  Position,
  MarkerType,
  type Node,
  type Edge,
  type NodeProps,
} from '@xyflow/react';
import '@xyflow/react/dist/style.css';
import dagre from '@dagrejs/dagre';
import * as XLSX from 'xlsx';
import Layout from '../components/Layout';
import { CATEGORIES as V3_CATS, CAPABILITIES, type Capability } from '../data/v3Data';

/* ── Colors ──────────────────────────────────────────────────── */
const CAT_COLORS: Record<string, string> = {
  operations: '#3b82f6', compliance: '#ef4444', visualization: '#8b5cf6',
  intelligence: '#f59e0b', response: '#10b981',
};

/* ── Flow step definitions ───────────────────────────────────── */
type YesNo = 'yes' | 'no' | null;
type V1Later = 'v1' | 'later' | null;

interface CapDiscovery {
  whyValue: string;
  needs: { item: string; haveIt: YesNo; canGet: YesNo; provider: string }[];
  discoveryAnswers: Record<string, string>;  // questionId → 'yes'|'no'|free text
  synthesize: YesNo;
  customerWillFeed: YesNo;
  howFeedIntoSystem: string;
  blockers: string;
  v1OrLater: V1Later;
  notes: string;
}

const STORAGE_KEY = 'scoring_lens_discovery';

function loadAll(): Record<string, CapDiscovery> {
  try { return JSON.parse(localStorage.getItem(STORAGE_KEY) ?? '{}'); } catch { return {}; }
}
function saveAll(d: Record<string, CapDiscovery>) { localStorage.setItem(STORAGE_KEY, JSON.stringify(d)); }

function emptyDiscovery(cap: Capability): CapDiscovery {
  return {
    whyValue: cap.description,
    needs: cap.prerequisites.map(p => ({ item: p.name, haveIt: p.status === 'met' ? 'yes' as const : null, canGet: null, provider: '' })),
    discoveryAnswers: {},
    synthesize: null,
    customerWillFeed: null,
    howFeedIntoSystem: '',
    blockers: cap.blockers.join('\n'),
    v1OrLater: null,
    notes: '',
  };
}

function calcProgress(disc: CapDiscovery): number {
  let total = 0;
  let done = 0;

  // 1. Why — pre-filled counts as done
  total++; if (disc.whyValue) done++;
  // 2. Needs — each item needs haveIt answered; if no, canGet answered
  disc.needs.forEach(n => {
    total++; if (n.haveIt !== null) done++;
    if (n.haveIt === 'no') { total++; if (n.canGet !== null) done++; }
  });
  // 2b. Discovery questions — count visible ones (those whose showWhen is met)
  // We don't have cap ref here, so count all answered keys
  const da = (disc.discoveryAnswers ?? {}) ?? {};
  const dqCount = Object.keys(da).length;
  if (dqCount > 0) { total += dqCount; done += Object.values(da).filter(v => v !== '').length; }
  // 3. Synthesize
  total++; if (disc.synthesize !== null) done++;
  // 4. Customer will feed
  total++; if (disc.customerWillFeed !== null) done++;
  // 5. How feeds in
  total++; if (disc.howFeedIntoSystem) done++;
  // 6. Blockers — pre-filled counts
  total++; if (disc.blockers) done++;
  // 7. V1 or Later
  total++; if (disc.v1OrLater !== null) done++;

  return total > 0 ? Math.round((done / total) * 100) : 0;
}

/* ── Excel export ────────────────────────────────────────────── */
function exportToExcel(allDisc: Record<string, CapDiscovery>) {
  const rows: Record<string, string | number>[] = [];

  V3_CATS.forEach(cat => {
    const caps = CAPABILITIES.filter(c => c.category === cat.key);
    caps.forEach(cap => {
      const disc = allDisc[cap.key] ?? emptyDiscovery(cap);
      const progress = calcProgress(disc);

      // One row per prerequisite/need item
      if (disc.needs.length > 0) {
        disc.needs.forEach((n, i) => {
          rows.push({
            Category: cat.label,
            Capability: cap.title,
            'Progress %': i === 0 ? progress : '',
            'Why / Value': i === 0 ? disc.whyValue : '',
            'Need Item': n.item,
            'Have It?': n.haveIt ?? '',
            'Can Get?': n.canGet ?? '',
            'Provider': n.provider,
            'Synthesize?': i === 0 ? (disc.synthesize ?? '') : '',
            'Customer Will Feed?': i === 0 ? (disc.customerWillFeed ?? '') : '',
            'How Feeds Into System': i === 0 ? disc.howFeedIntoSystem : '',
            'Blockers': i === 0 ? disc.blockers : '',
            'V1 or Later': i === 0 ? (disc.v1OrLater ?? '') : '',
            'Notes': i === 0 ? disc.notes : '',
          });
        });
      } else {
        rows.push({
          Category: cat.label,
          Capability: cap.title,
          'Progress %': progress,
          'Why / Value': disc.whyValue,
          'Need Item': '',
          'Have It?': '',
          'Can Get?': '',
          'Provider': '',
          'Synthesize?': disc.synthesize ?? '',
          'Customer Will Feed?': disc.customerWillFeed ?? '',
          'How Feeds Into System': disc.howFeedIntoSystem,
          'Blockers': disc.blockers,
          'V1 or Later': disc.v1OrLater ?? '',
          'Notes': disc.notes,
        });
      }
    });
  });

  const ws = XLSX.utils.json_to_sheet(rows);

  // Auto-size columns
  const colWidths = Object.keys(rows[0] ?? {}).map(key => ({
    wch: Math.max(key.length, ...rows.map(r => String(r[key] ?? '').length)).valueOf(),
  }));
  ws['!cols'] = colWidths.map(w => ({ wch: Math.min(w.wch + 2, 50) }));

  const wb = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(wb, ws, 'Scoring Lens');
  XLSX.writeFile(wb, `scoring-lens-discovery-${new Date().toISOString().slice(0, 10)}.xlsx`);
}

/* ── Dagre layout ────────────────────────────────────────────── */
function layoutNodes(nodes: Node[], edges: Edge[]): Node[] {
  const g = new dagre.graphlib.Graph();
  g.setDefaultEdgeLabel(() => ({}));
  g.setGraph({ rankdir: 'LR', nodesep: 24, ranksep: 70 });
  nodes.forEach(n => g.setNode(n.id, { width: n.width ?? 160, height: n.height ?? 50 }));
  edges.forEach(e => g.setEdge(e.source, e.target));
  dagre.layout(g);
  return nodes.map(n => {
    const pos = g.node(n.id);
    const w = n.width ?? 160;
    const h = n.height ?? 50;
    return { ...n, position: { x: pos.x - w / 2, y: pos.y - h / 2 } };
  });
}

/* ── Toggle button helper ────────────────────────────────────── */
function Toggle({ value, options, onChange }: {
  value: string | null;
  options: { key: string; label: string; color: string }[];
  onChange: (key: string | null) => void;
}) {
  return (
    <Box sx={{ display: 'flex', gap: 0.4 }}>
      {options.map(o => (
        <Box
          key={o.key}
          onClick={(e) => { e.stopPropagation(); onChange(value === o.key ? null : o.key); }}
          sx={{
            flex: 1, py: 0.4, borderRadius: 1.5, cursor: 'pointer', textAlign: 'center',
            bgcolor: value === o.key ? `${o.color}15` : 'transparent',
            border: value === o.key ? `1.5px solid ${o.color}` : '1.5px solid #e2e8f0',
            '&:hover': { borderColor: o.color },
          }}
        >
          <Typography sx={{ fontSize: 10, fontWeight: 600, color: value === o.key ? o.color : '#94a3b8' }}>{o.label}</Typography>
        </Box>
      ))}
    </Box>
  );
}

const YN_OPTS = [
  { key: 'yes', label: 'Yes', color: '#10b981' },
  { key: 'no', label: 'No', color: '#ef4444' },
];

const V1_OPTS = [
  { key: 'v1', label: 'V1', color: '#3b82f6' },
  { key: 'later', label: 'Later', color: '#f59e0b' },
];

/* ── Custom Nodes ────────────────────────────────────────────── */

// L1: Category Lens
function LensNode({ data }: NodeProps) {
  const d = data as { label: string; count: number; color: string };
  return (
    <Box sx={{
      px: 2.5, py: 1.5, borderRadius: 3, bgcolor: `${d.color}10`, border: `3px solid ${d.color}60`,
      textAlign: 'center', minWidth: 120,
    }}>
      <Typography sx={{ fontSize: 13, fontWeight: 700, color: d.color }}>{d.label}</Typography>
      <Typography sx={{ fontSize: 10, color: '#94a3b8' }}>{d.count} items</Typography>
      <Handle type="source" position={Position.Right} style={{ background: d.color, width: 6, height: 6 }} />
    </Box>
  );
}

// L2: Capability
function CapNode({ data }: NodeProps) {
  const d = data as { label: string; color: string; isActive: boolean; v1OrLater: V1Later; progress: number; onClick: () => void };
  const borderColor = d.v1OrLater === 'v1' ? '#3b82f6' : d.v1OrLater === 'later' ? '#f59e0b' : null;
  const progColor = d.progress === 100 ? '#10b981' : d.progress > 50 ? '#3b82f6' : d.progress > 0 ? '#f59e0b' : '#e2e8f0';

  return (
    <Box
      onClick={d.onClick}
      sx={{
        px: 1.5, py: 0.8, borderRadius: 2, cursor: 'pointer', minWidth: 180,
        bgcolor: d.isActive ? `${d.color}08` : '#fff',
        border: borderColor ? `3px solid ${borderColor}` : d.isActive ? `3px solid ${d.color}` : '2px solid #d1d5db',
        boxShadow: d.isActive ? `0 0 0 3px ${d.color}15` : '0 1px 3px rgba(0,0,0,0.05)',
        transition: 'all 0.15s',
        '&:hover': { borderColor: d.color, boxShadow: `0 0 0 3px ${d.color}15` },
      }}
    >
      <Handle type="target" position={Position.Left} style={{ background: d.color, width: 5, height: 5 }} />
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 0.4 }}>
        <Typography sx={{ fontSize: 11, fontWeight: 600, color: '#334155', flex: 1 }}>{d.label}</Typography>
        {d.v1OrLater && (
          <Chip label={d.v1OrLater === 'v1' ? 'V1' : 'Later'} size="small" sx={{
            fontSize: 8, height: 16, fontWeight: 700,
            bgcolor: d.v1OrLater === 'v1' ? '#eff6ff' : '#fffbeb',
            color: d.v1OrLater === 'v1' ? '#3b82f6' : '#f59e0b',
          }} />
        )}
      </Box>
      {/* Progress bar */}
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
        <Box sx={{ flex: 1, height: 3, borderRadius: 2, bgcolor: '#f1f5f9', overflow: 'hidden' }}>
          <Box sx={{ width: `${d.progress}%`, height: '100%', bgcolor: progColor, borderRadius: 2, transition: 'width 0.3s' }} />
        </Box>
        <Typography sx={{ fontSize: 8, fontWeight: 600, color: progColor, minWidth: 22, textAlign: 'right' }}>
          {d.progress}%
        </Typography>
      </Box>
      <Handle type="source" position={Position.Right} style={{ background: d.color, width: 5, height: 5 }} />
    </Box>
  );
}

// L3: Flow step cards
type FlowStep = 'why' | 'needs' | 'discovery' | 'synthesize' | 'customer_feed' | 'system' | 'blockers' | 'v1_later' | 'notes';

const FLOW_CONFIG: Record<FlowStep, { label: string; color: string }> = {
  why:           { label: 'Why This?',           color: '#6366f1' },
  needs:         { label: 'What We Need',        color: '#3b82f6' },
  discovery:     { label: 'Discovery Questions', color: '#d946ef' },
  synthesize:    { label: 'Synthesize Data?',    color: '#8b5cf6' },
  customer_feed: { label: 'Customer Will Feed?', color: '#0891b2' },
  system:        { label: 'How It Feeds In',     color: '#0d9488' },
  blockers:      { label: 'Blockers',            color: '#ef4444' },
  v1_later:      { label: 'V1 or Later',         color: '#f59e0b' },
  notes:         { label: 'Notes',               color: '#64748b' },
};

const FLOW_STEPS: FlowStep[] = ['why', 'needs', 'discovery', 'synthesize', 'customer_feed', 'system', 'blockers', 'v1_later', 'notes'];

function FlowCardNode({ data }: NodeProps) {
  const d = data as {
    step: FlowStep; color: string; capKey: string;
    cap: Capability;
    discovery: CapDiscovery;
    onUpdate: (patch: Partial<CapDiscovery>) => void;
  };

  const cfg = FLOW_CONFIG[d.step];
  const disc = d.discovery;

  return (
    <Box sx={{
      minWidth: 260, maxWidth: 320, border: `2.5px solid ${cfg.color}50`, borderRadius: 2.5, overflow: 'hidden', bgcolor: '#fff',
    }}>
      <Handle type="target" position={Position.Left} style={{ background: cfg.color, width: 5, height: 5 }} />
      <Box sx={{ bgcolor: `${cfg.color}10`, px: 1.5, py: 0.5, borderBottom: `2px solid ${cfg.color}30` }}>
        <Typography sx={{ fontSize: 9, fontWeight: 700, color: cfg.color, textTransform: 'uppercase', letterSpacing: 0.8 }}>
          {cfg.label}
        </Typography>
      </Box>
      <Box sx={{ px: 1.5, py: 1 }} onClick={(e) => e.stopPropagation()}>

        {/* 1. Why this? */}
        {d.step === 'why' && (
          <TextField
            multiline minRows={3} maxRows={8} fullWidth size="small" placeholder="What value does this give the customer?"
            value={disc.whyValue}
            onChange={(e) => d.onUpdate({ whyValue: e.target.value })}
            sx={{ '& .MuiOutlinedInput-root': { fontSize: 12, bgcolor: '#fafbfc', borderRadius: 1.5 }, '& .MuiOutlinedInput-notchedOutline': { borderColor: '#e2e8f0' }, '& textarea': { fontSize: 12, lineHeight: 1.5 } }}
          />
        )}

        {/* 2. What we need — per prerequisite: have it? can get? who? */}
        {d.step === 'needs' && (
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 0.8 }}>
            {disc.needs.map((n, i) => (
              <Box key={i} sx={{ borderBottom: '1px solid #f1f5f9', pb: 0.6 }}>
                <Typography sx={{ fontSize: 11, fontWeight: 600, color: '#334155', mb: 0.3 }}>{n.item}</Typography>
                <Box sx={{ display: 'flex', gap: 0.5, alignItems: 'center', mb: 0.3 }}>
                  <Typography sx={{ fontSize: 9, color: '#94a3b8', width: 50 }}>Have it?</Typography>
                  <Toggle value={n.haveIt} options={YN_OPTS} onChange={(v) => {
                    const updated = [...disc.needs]; updated[i] = { ...updated[i], haveIt: v as YesNo };
                    d.onUpdate({ needs: updated });
                  }} />
                </Box>
                {n.haveIt === 'no' && (
                  <>
                    <Box sx={{ display: 'flex', gap: 0.5, alignItems: 'center', mb: 0.3 }}>
                      <Typography sx={{ fontSize: 9, color: '#94a3b8', width: 50 }}>Can get?</Typography>
                      <Toggle value={n.canGet} options={YN_OPTS} onChange={(v) => {
                        const updated = [...disc.needs]; updated[i] = { ...updated[i], canGet: v as YesNo };
                        d.onUpdate({ needs: updated });
                      }} />
                    </Box>
                    {n.canGet === 'yes' && (
                      <Box sx={{ display: 'flex', gap: 0.5, alignItems: 'center' }}>
                        <Typography sx={{ fontSize: 9, color: '#94a3b8', width: 50 }}>Who?</Typography>
                        <TextField
                          size="small" fullWidth placeholder="Provider..."
                          value={n.provider}
                          onChange={(e) => {
                            const updated = [...disc.needs]; updated[i] = { ...updated[i], provider: e.target.value };
                            d.onUpdate({ needs: updated });
                          }}
                          sx={{ '& .MuiOutlinedInput-root': { fontSize: 9, height: 22, bgcolor: '#fafbfc' }, '& .MuiOutlinedInput-notchedOutline': { borderColor: '#e2e8f0' } }}
                        />
                      </Box>
                    )}
                  </>
                )}
              </Box>
            ))}
          </Box>
        )}

        {/* 2b. Discovery questions (tailored per capability) */}
        {d.step === 'discovery' && (
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
            {(d.cap.discoveryQuestions ?? []).length === 0 && (
              <Typography sx={{ fontSize: 11, color: '#94a3b8', fontStyle: 'italic' }}>No specific questions defined</Typography>
            )}
            {(d.cap.discoveryQuestions ?? []).map(q => {
              // Check conditional visibility
              if (q.showWhen) {
                const depAnswer = (disc.discoveryAnswers ?? {})[q.showWhen.questionId];
                if (depAnswer !== q.showWhen.answer) return null;
              }
              const answer = (disc.discoveryAnswers ?? {})[q.id] ?? '';
              return (
                <Box key={q.id} sx={{ pb: 0.5, borderBottom: '1px solid #f1f5f9' }}>
                  <Typography sx={{ fontSize: 11, fontWeight: 500, color: '#334155', mb: 0.4 }}>{q.question}</Typography>
                  {q.type === 'yesno' && (
                    <Toggle
                      value={answer || null}
                      options={YN_OPTS}
                      onChange={(v) => d.onUpdate({ discoveryAnswers: { ...(disc.discoveryAnswers ?? {}), [q.id]: v ?? '' } })}
                    />
                  )}
                  {(q.type === 'text' || q.type === 'provider') && (
                    <TextField
                      fullWidth size="small"
                      placeholder={q.type === 'provider' ? 'Who provides this?' : 'Details...'}
                      value={answer}
                      onChange={(e) => d.onUpdate({ discoveryAnswers: { ...(disc.discoveryAnswers ?? {}), [q.id]: e.target.value } })}
                      sx={{ '& .MuiOutlinedInput-root': { fontSize: 12, bgcolor: '#fafbfc', borderRadius: 1.5 }, '& .MuiOutlinedInput-notchedOutline': { borderColor: '#e2e8f0' } }}
                    />
                  )}
                </Box>
              );
            })}
          </Box>
        )}

        {/* 3. Synthesize data? */}
        {d.step === 'synthesize' && (
          <Box>
            <Typography sx={{ fontSize: 11, color: '#6b7280', mb: 0.5 }}>If we can't get real data, do we synthesize?</Typography>
            <Toggle value={disc.synthesize} options={YN_OPTS} onChange={(v) => d.onUpdate({ synthesize: v as YesNo })} />
          </Box>
        )}

        {/* 4. Customer will feed? */}
        {d.step === 'customer_feed' && (
          <Box>
            <Typography sx={{ fontSize: 11, color: '#6b7280', mb: 0.5 }}>Will the customer input/maintain this data?</Typography>
            <Toggle value={disc.customerWillFeed} options={YN_OPTS} onChange={(v) => d.onUpdate({ customerWillFeed: v as YesNo })} />
          </Box>
        )}

        {/* 5. How it feeds into system */}
        {d.step === 'system' && (
          <TextField
            multiline minRows={3} maxRows={8} fullWidth size="small" placeholder="Integration/ingestion path..."
            value={disc.howFeedIntoSystem}
            onChange={(e) => d.onUpdate({ howFeedIntoSystem: e.target.value })}
            sx={{ '& .MuiOutlinedInput-root': { fontSize: 12, bgcolor: '#fafbfc', borderRadius: 1.5 }, '& .MuiOutlinedInput-notchedOutline': { borderColor: '#e2e8f0' }, '& textarea': { fontSize: 12, lineHeight: 1.5 } }}
          />
        )}

        {/* 6. Blockers */}
        {d.step === 'blockers' && (
          <TextField
            multiline minRows={3} maxRows={8} fullWidth size="small" placeholder="Current blockers..."
            value={disc.blockers}
            onChange={(e) => d.onUpdate({ blockers: e.target.value })}
            sx={{ '& .MuiOutlinedInput-root': { fontSize: 12, bgcolor: '#fafbfc', borderRadius: 1.5 }, '& .MuiOutlinedInput-notchedOutline': { borderColor: '#e2e8f0' }, '& textarea': { fontSize: 12, lineHeight: 1.5 } }}
          />
        )}

        {/* 7. V1 or Later */}
        {d.step === 'v1_later' && (
          <Box>
            <Typography sx={{ fontSize: 11, color: '#6b7280', mb: 0.5 }}>Ship in V1 or park for later?</Typography>
            <Toggle value={disc.v1OrLater} options={V1_OPTS} onChange={(v) => d.onUpdate({ v1OrLater: v as V1Later })} />
          </Box>
        )}

        {/* 8. Notes */}
        {d.step === 'notes' && (
          <TextField
            multiline minRows={3} maxRows={8} fullWidth size="small" placeholder="Additional notes..."
            value={disc.notes}
            onChange={(e) => d.onUpdate({ notes: e.target.value })}
            sx={{ '& .MuiOutlinedInput-root': { fontSize: 12, bgcolor: '#fafbfc', borderRadius: 1.5 }, '& .MuiOutlinedInput-notchedOutline': { borderColor: '#e2e8f0' }, '& textarea': { fontSize: 12, lineHeight: 1.5 } }}
          />
        )}
      </Box>
      {d.step !== 'notes' && (
        <Handle type="source" position={Position.Right} style={{ background: cfg.color, width: 5, height: 5 }} />
      )}
    </Box>
  );
}

const nodeTypes = { lens: LensNode, cap: CapNode, flow: FlowCardNode };

/* ── Build graph ─────────────────────────────────────────────── */
function buildGraph(
  activeCap: Capability | null,
  allDisc: Record<string, CapDiscovery>,
  onSelectCap: (cap: Capability) => void,
  onUpdate: (key: string, patch: Partial<CapDiscovery>) => void,
): { nodes: Node[]; edges: Edge[] } {
  const nodes: Node[] = [];
  const edges: Edge[] = [];

  V3_CATS.forEach(cat => {
    const color = CAT_COLORS[cat.key] ?? '#64748b';
    const caps = CAPABILITIES.filter(c => c.category === cat.key);

    const lensId = `lens-${cat.key}`;
    nodes.push({
      id: lensId, type: 'lens', position: { x: 0, y: 0 },
      data: { label: cat.label, count: caps.length, color },
      width: 130, height: 52,
    });

    caps.forEach(cap => {
      const capId = `cap-${cap.key}`;
      const isActive = activeCap?.key === cap.key;
      const disc = allDisc[cap.key];
      const progress = disc ? calcProgress(disc) : 0;

      nodes.push({
        id: capId, type: 'cap', position: { x: 0, y: 0 },
        data: {
          label: cap.title, color, isActive,
          v1OrLater: disc?.v1OrLater ?? null,
          progress,
          onClick: () => onSelectCap(cap),
        },
        width: 200, height: 44,
      });
      edges.push({
        id: `e-${lensId}-${capId}`, source: lensId, target: capId,
        style: { stroke: `${color}40`, strokeWidth: 1.5 },
        markerEnd: { type: MarkerType.ArrowClosed, color: `${color}60`, width: 12, height: 12 },
      });

      if (isActive) {
        const capDisc = disc ?? emptyDiscovery(cap);
        let prevId = capId;

        const dqCount = cap.discoveryQuestions?.length ?? 0;
        FLOW_STEPS.forEach(step => {
          // Skip discovery card if no questions defined
          if (step === 'discovery' && dqCount === 0) return;
          const flowId = `flow-${cap.key}-${step}`;
          const hMap: Record<FlowStep, number> = {
            why: 110, needs: Math.max(120, capDisc.needs.length * 65),
            discovery: Math.max(80, dqCount * 50),
            synthesize: 80, customer_feed: 80, system: 110, blockers: 110, v1_later: 80, notes: 110,
          };
          nodes.push({
            id: flowId, type: 'flow', position: { x: 0, y: 0 },
            data: { step, color, capKey: cap.key, cap, discovery: capDisc, onUpdate: (patch: Partial<CapDiscovery>) => onUpdate(cap.key, patch) },
            width: 270, height: hMap[step],
          });
          edges.push({
            id: `e-${prevId}-${flowId}`, source: prevId, target: flowId,
            animated: true,
            style: { stroke: `${FLOW_CONFIG[step].color}50`, strokeWidth: 1.5 },
            markerEnd: { type: MarkerType.ArrowClosed, color: `${FLOW_CONFIG[step].color}70`, width: 10, height: 10 },
          });
          prevId = flowId;
        });
      }
    });
  });

  return { nodes: layoutNodes(nodes, edges), edges };
}

/* ── Page ─────────────────────────────────────────────────────── */
export default function ScoringLens() {
  const [activeCap, setActiveCap] = useState<Capability | null>(null);
  const [allDisc, setAllDisc] = useState<Record<string, CapDiscovery>>(loadAll);
  const [nodes, setNodes, onNodesChange] = useNodesState<Node>([]);
  const [edges, setEdges, onEdgesChange] = useEdgesState<Edge>([]);
  const [fullscreen, setFullscreen] = useState(false);

  const onSelectCap = useCallback((cap: Capability) => {
    setActiveCap(prev => prev?.key === cap.key ? null : cap);
    // Initialize discovery data if none exists
    setAllDisc(prev => {
      if (prev[cap.key]) return prev;
      const updated = { ...prev, [cap.key]: emptyDiscovery(cap) };
      saveAll(updated);
      return updated;
    });
  }, []);

  const onUpdate = useCallback((key: string, patch: Partial<CapDiscovery>) => {
    setAllDisc(prev => {
      const current = prev[key] ?? emptyDiscovery(CAPABILITIES.find(c => c.key === key)!);
      const updated = { ...prev, [key]: { ...current, ...patch } };
      saveAll(updated);
      return updated;
    });
  }, []);

  useEffect(() => {
    const { nodes: n, edges: e } = buildGraph(activeCap, allDisc, onSelectCap, onUpdate);
    setNodes(n);
    setEdges(e);
  }, [activeCap, allDisc, onSelectCap, onUpdate, setNodes, setEdges]);

  // Summary counts
  const v1Count = Object.values(allDisc).filter(d => d.v1OrLater === 'v1').length;
  const laterCount = Object.values(allDisc).filter(d => d.v1OrLater === 'later').length;
  const pendingCount = CAPABILITIES.length - v1Count - laterCount;

  const headerContent = (
    <>
      <Typography variant="h6" sx={{ fontSize: 14, whiteSpace: 'nowrap' }}>Scoring Lens</Typography>
      <Box sx={{ flex: 1 }} />
      <Box sx={{ display: 'flex', gap: 0.5, alignItems: 'center' }}>
        {v1Count > 0 && <Chip label={`${v1Count} V1`} size="small" sx={{ fontSize: 10, height: 22, bgcolor: '#eff6ff', color: '#3b82f6', fontWeight: 700 }} />}
        {laterCount > 0 && <Chip label={`${laterCount} Later`} size="small" sx={{ fontSize: 10, height: 22, bgcolor: '#fffbeb', color: '#f59e0b', fontWeight: 700 }} />}
        <Typography sx={{ fontSize: 10, color: '#94a3b8' }}>{pendingCount} undecided</Typography>
        <IconButton onClick={() => exportToExcel(allDisc)} size="small" sx={{
          ml: 0.5, border: '1px solid #e2e8f0', borderRadius: 1.5, px: 1, gap: 0.3,
          '&:hover': { bgcolor: '#f1f5f9' },
        }}>
          <span className="material-icons" style={{ fontSize: 16, color: '#10b981' }}>download</span>
          <Typography sx={{ fontSize: 10, fontWeight: 600, color: '#64748b' }}>Excel</Typography>
        </IconButton>
      </Box>
    </>
  );

  const defaultEdgeOptions = useMemo(() => ({ type: 'smoothstep' as const }), []);

  const flowProps = {
    nodes, edges, onNodesChange, onEdgesChange, nodeTypes, defaultEdgeOptions,
    fitView: true, minZoom: 0.2, maxZoom: 2,
    proOptions: { hideAttribution: true },
    panOnDrag: true, zoomOnScroll: true, nodesDraggable: false, nodesConnectable: false,
  };

  if (fullscreen) {
    return (
      <Box sx={{ position: 'fixed', inset: 0, zIndex: 9999, bgcolor: '#fff' }}>
        <ReactFlow {...flowProps} fitViewOptions={{ padding: 0.2 }}>
          <Background color="#e2e8f0" gap={20} size={1} />
          <Controls position="bottom-right" showInteractive={false} />
          <Panel position="bottom-right" style={{ marginBottom: 120 }}>
            <IconButton onClick={() => setFullscreen(false)} size="small" sx={{
              bgcolor: 'rgba(255,255,255,0.95)', border: '1px solid #e2e8f0', borderRadius: 1.5,
              boxShadow: '0 2px 8px rgba(0,0,0,0.08)', px: 1, gap: 0.3, '&:hover': { bgcolor: '#f1f5f9' },
            }}>
              <span className="material-icons" style={{ fontSize: 16, color: '#64748b' }}>fullscreen_exit</span>
              <Typography sx={{ fontSize: 10, fontWeight: 600, color: '#64748b' }}>Exit</Typography>
            </IconButton>
          </Panel>
        </ReactFlow>
      </Box>
    );
  }

  return (
    <Layout headerContent={headerContent}>
      <Box sx={{ flex: 1, width: '100%', height: '100%' }}>
        <ReactFlow {...flowProps} fitViewOptions={{ padding: 0.3 }}>
          <Background color="#e2e8f0" gap={20} size={1} />
          <Controls position="bottom-right" showInteractive={false} />
          <Panel position="bottom-right" style={{ marginBottom: 120 }}>
            <IconButton onClick={() => setFullscreen(true)} size="small" sx={{
              bgcolor: 'rgba(255,255,255,0.95)', border: '1px solid #e2e8f0', borderRadius: 1.5,
              boxShadow: '0 2px 8px rgba(0,0,0,0.08)', px: 1, gap: 0.3, '&:hover': { bgcolor: '#f1f5f9' },
            }}>
              <span className="material-icons" style={{ fontSize: 16, color: '#64748b' }}>fullscreen</span>
              <Typography sx={{ fontSize: 10, fontWeight: 600, color: '#64748b' }}>Focus</Typography>
            </IconButton>
          </Panel>
        </ReactFlow>
      </Box>
    </Layout>
  );
}
