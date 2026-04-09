import { Document, Packer, Paragraph, TextRun, Table, TableRow, TableCell, WidthType, BorderStyle, AlignmentType, HeadingLevel } from 'docx';
import fs from 'fs';

const CATEGORIES = [
  { key: 'operations', label: 'Operations' },
  { key: 'compliance', label: 'Compliance & Risk' },
  { key: 'visualization', label: 'Visualization' },
  { key: 'intelligence', label: 'Intelligence' },
  { key: 'response', label: 'Incident Response' },
];

const CAPABILITIES = [
  // ── Operations ──
  {
    title: 'Asset Navigation & Search', category: 'operations',
    why: 'Can users find assets by name/location/type?',
    questions: [
      { q: 'Do we have a complete asset navigation or path information?', type: 'Have it?', answer: 'Partially yes' },
      { q: 'Do we have asset connections?', type: 'Customer feed?', answer: '' },
      { q: 'Will the customer maintain asset descriptions going forward?', type: 'Customer feed?', answer: 'Yes, we assist them if needed' },
    ],
  },
  {
    title: 'Preventive Maintenance Tracking', category: 'operations',
    why: 'Track PM schedules, due dates, completion rates',
    questions: [
      { q: 'Does the customer have existing PM schedules?', type: 'Have it?', answer: '' },
      { q: 'Where do current PM schedules live?', type: 'Text', answer: '' },
      { q: 'Who owns schedule creation — facility team or vendor?', type: 'Provider', answer: '' },
      { q: 'Will they log completion in our system or their existing system?', type: 'Customer feed?', answer: '' },
      { q: 'Do they use a BMS we need to integrate with?', type: 'Have it?', answer: '' },
      { q: 'Do we synthesize schedules from manufacturer specs?', type: 'Synthesize?', answer: '' },
    ],
  },
  {
    title: 'Work Order Management', category: 'operations',
    why: 'To track the existing work order migration completion',
    questions: [
      { q: 'Do they already use a WO system?', type: 'Have it?', answer: '' },
      { q: 'Can we integrate or do they switch? (any APIs or how we would integrate)', type: 'Text', answer: '' },
      { q: 'Who assigns tasks — admin or auto?', type: 'Provider', answer: '' },
      { q: 'Will field technicians upload evidence photos one by one on the go or upload later or both?', type: 'Customer feed?', answer: '' },
    ],
  },
  // ── Compliance & Risk ──
  {
    title: 'Jurisdiction Compliance', category: 'compliance',
    why: 'Track local codes, fire codes, NFPA, LL152 etc.',
    questions: [
      { q: 'What jurisdictions apply to this facility?', type: 'Have it?', answer: '' },
      { q: 'Do we have pre-built obligation packs for those?', type: 'Can get?', answer: '' },
      { q: 'Who does inspections — in-house or third-party?', type: 'Provider', answer: '' },
      { q: 'Will they upload inspection certificates?', type: 'Customer feed?', answer: '' },
    ],
  },
  {
    title: 'Risk Tier Scoring', category: 'compliance',
    why: 'Score assets by criticality, compliance gaps, incidents',
    questions: [
      { q: 'Has the customer tagged asset criticality (high/med/low)?', type: 'Have it?', answer: '' },
      { q: 'Do they track incidents anywhere today?', type: 'Have it?', answer: '' },
      { q: 'Do we synthesize risk scores from available data?', type: 'Synthesize?', answer: '' },
      { q: "What's the scoring formula — ours or theirs?", type: 'System feed', answer: '' },
    ],
  },
  {
    title: 'Permit & Certification Tracking', category: 'compliance',
    why: 'Track permits, certs, expiration for regulated assets',
    questions: [
      { q: 'Do they know which assets are regulated (boilers, elevators, fire pumps)?', type: 'Have it?', answer: '' },
      { q: 'Are permits in a filing cabinet or digital?', type: 'Can get?', answer: '' },
      { q: 'Who tracks renewals today?', type: 'Provider', answer: '' },
      { q: 'Will they upload permit PDFs?', type: 'Customer feed?', answer: '' },
    ],
  },
  // ── Visualization ──
  {
    title: '3D Facility Visualization', category: 'visualization',
    why: 'Interactive 3D model with asset pins and overlays',
    questions: [
      { q: 'Do floor plans exist (CAD, PDF, images)?', type: 'Have it?', answer: '' },
      { q: 'Can we get geo-coordinates for assets or do we synthesize positions?', type: 'Synthesize?', answer: '' },
      { q: 'Who will map assets to floor positions — us or them?', type: 'Provider', answer: '' },
      { q: 'Do they need real-time sensor overlays or static?', type: 'System feed', answer: '' },
    ],
  },
  {
    title: 'Power Flow & Connection Diagram', category: 'visualization',
    why: 'Show fed-from/fed-to, isolation paths, dependencies',
    questions: [
      { q: 'Do electrical single-line diagrams exist?', type: 'Have it?', answer: '' },
      { q: 'Can we extract connections from panel schedules?', type: 'Can get?', answer: '' },
      { q: 'Who verifies isolation paths — electrician?', type: 'Provider', answer: '' },
      { q: 'Do we synthesize connections from document extraction?', type: 'Synthesize?', answer: '' },
    ],
  },
  {
    title: 'Dashboard & Analytics', category: 'visualization',
    why: 'Overview dashboards with trends and KPIs',
    questions: [
      { q: 'What KPIs does the facility team care about?', type: 'Text', answer: '' },
      { q: 'Do they have historical data to show trends?', type: 'Can get?', answer: '' },
      { q: 'Will they check dashboards daily or weekly?', type: 'Customer feed?', answer: '' },
      { q: "What's the minimum data for a useful dashboard?", type: 'System feed', answer: '' },
    ],
  },
  // ── Intelligence ──
  {
    title: 'Tribal Knowledge Capture', category: 'intelligence',
    why: 'Capture quirks, workarounds, vendor contacts, field knowledge',
    questions: [
      { q: 'Do they have O&M manuals we can extract from?', type: 'Have it?', answer: '' },
      { q: 'Will facility staff review/correct AI extractions?', type: 'Customer feed?', answer: '' },
      { q: 'Do they have undocumented knowledge (the "old guy knows" stuff)?', type: 'Can get?', answer: '' },
      { q: 'Who does the knowledge capture interviews?', type: 'Provider', answer: '' },
    ],
  },
  {
    title: 'AI Facility Assistant', category: 'intelligence',
    why: 'Chat-based Q&A about assets, procedures, maintenance',
    questions: [
      { q: 'What questions do they currently struggle to answer?', type: 'Text', answer: '' },
      { q: 'Do SOPs exist or need to be created?', type: 'Can get?', answer: '' },
      { q: 'Will they trust AI answers or need human verification?', type: 'Customer feed?', answer: '' },
      { q: 'Do we synthesize answers from partial data?', type: 'Synthesize?', answer: '' },
    ],
  },
  // ── Incident Response ──
  {
    title: 'Water Leak Response', category: 'response',
    why: 'Guided response: zone, shutoff, isolation, downstream impact',
    questions: [
      { q: 'Are shutoff valve locations documented?', type: 'Have it?', answer: '' },
      { q: 'Does a water SOP exist?', type: 'Can get?', answer: '' },
      { q: 'Who maps valve positions — plumber or facility team?', type: 'Provider', answer: '' },
      { q: 'Can we synthesize isolation paths from connection data?', type: 'Synthesize?', answer: '' },
    ],
  },
  {
    title: 'Electrical Incident Analysis', category: 'response',
    why: 'Trace faults: panel, upstream, downstream, emergency disconnect',
    questions: [
      { q: 'Are panel schedules available (even photos of panel doors)?', type: 'Have it?', answer: '' },
      { q: 'Are emergency disconnects labeled on-site?', type: 'Can get?', answer: '' },
      { q: 'Who verifies the fed-from chain?', type: 'Provider', answer: '' },
      { q: 'Will they maintain panel configs as changes happen?', type: 'Customer feed?', answer: '' },
    ],
  },
  {
    title: 'Emergency Playbook', category: 'response',
    why: 'Pre-built playbooks: fire, flood, power outage, gas leak',
    questions: [
      { q: 'Do emergency plans exist in any form?', type: 'Have it?', answer: '' },
      { q: 'Who are the emergency contacts — facility or corporate?', type: 'Provider', answer: '' },
      { q: 'Will they update playbooks after drills/incidents?', type: 'Customer feed?', answer: '' },
      { q: 'Do we build template playbooks they customize?', type: 'Synthesize?', answer: '' },
    ],
  },
];

// ── Build document ──
const thinBorder = { style: BorderStyle.SINGLE, size: 1, color: 'D1D5DB' };
const cellBorders = { top: thinBorder, bottom: thinBorder, left: thinBorder, right: thinBorder };

function hdrCell(text, width) {
  return new TableCell({
    borders: cellBorders, shading: { fill: 'F1F5F9' },
    width: { size: width, type: WidthType.PERCENTAGE },
    children: [new Paragraph({ children: [new TextRun({ text, bold: true, size: 20, font: 'Calibri' })] })],
  });
}

function cell(text, width) {
  return new TableCell({
    borders: cellBorders, width: { size: width, type: WidthType.PERCENTAGE },
    children: [new Paragraph({ children: [new TextRun({ text: text || '', size: 20, font: 'Calibri', color: text ? '334155' : '94A3B8' })] })],
  });
}

function answerCell(answer) {
  return new TableCell({
    borders: cellBorders, width: { size: 40, type: WidthType.PERCENTAGE },
    children: [new Paragraph({ children: [new TextRun({ text: answer || '________', size: 20, font: 'Calibri', color: answer ? '334155' : 'CBD5E1' })] })],
  });
}

const allChildren = [];

// Title
allChildren.push(
  new Paragraph({
    heading: HeadingLevel.TITLE, alignment: AlignmentType.CENTER, spacing: { after: 100 },
    children: [new TextRun({ text: 'Scoring Lens — Discovery Questionnaire', bold: true, size: 36, font: 'Calibri', color: '0F172A' })],
  }),
  new Paragraph({
    alignment: AlignmentType.CENTER, spacing: { after: 100 },
    children: [new TextRun({ text: 'Client: Intel Corporation — Folsom Campus', size: 22, font: 'Calibri', color: '64748B' })],
  }),
  new Paragraph({
    alignment: AlignmentType.CENTER, spacing: { after: 300 },
    children: [new TextRun({ text: `Date: ${new Date().toISOString().slice(0, 10)}`, size: 20, font: 'Calibri', color: '94A3B8' })],
  }),
);

CATEGORIES.forEach((cat, catIdx) => {
  const caps = CAPABILITIES.filter(c => c.category === cat.key);

  // Category heading
  allChildren.push(new Paragraph({
    heading: HeadingLevel.HEADING_1,
    spacing: { before: catIdx > 0 ? 400 : 0, after: 200 },
    children: [new TextRun({ text: `${catIdx + 1}. ${cat.label}`, bold: true, size: 28, font: 'Calibri', color: '0F172A' })],
  }));

  caps.forEach((cap, capIdx) => {
    // Sub-category heading
    allChildren.push(new Paragraph({
      heading: HeadingLevel.HEADING_2,
      spacing: { before: 300, after: 100 },
      children: [new TextRun({ text: `${catIdx + 1}.${capIdx + 1} ${cap.title}`, bold: true, size: 24, font: 'Calibri', color: '1E40AF' })],
    }));

    // Why
    allChildren.push(new Paragraph({
      spacing: { after: 80 },
      children: [
        new TextRun({ text: 'Why? — ', bold: true, size: 20, font: 'Calibri' }),
        new TextRun({ text: cap.why, size: 20, font: 'Calibri', color: '6B7280' }),
      ],
    }));

    // Questions label
    allChildren.push(new Paragraph({
      spacing: { before: 100, after: 60 },
      children: [new TextRun({ text: 'Questions:', bold: true, size: 20, font: 'Calibri' })],
    }));

    // Questions table
    const rows = [
      new TableRow({ children: [hdrCell('#', 5), hdrCell('Question', 40), hdrCell('Type', 15), hdrCell('Answer', 40)] }),
    ];

    cap.questions.forEach((q, qi) => {
      rows.push(new TableRow({
        children: [
          cell(`${qi + 1}`, 5),
          cell(q.q, 40),
          cell(q.type, 15),
          answerCell(q.answer),
        ],
      }));
    });

    // 3 blank rows for additional questions
    for (let i = 0; i < 3; i++) {
      rows.push(new TableRow({
        children: [cell('', 5), cell('', 40), cell('', 15), answerCell('')],
      }));
    }

    allChildren.push(new Table({ rows, width: { size: 100, type: WidthType.PERCENTAGE } }));

    // Bottom fields
    allChildren.push(new Paragraph({ spacing: { before: 160 }, children: [] }));

    const fields = [
      'Synthesize data if unavailable?',
      'Will customer feed/maintain this data?',
      'How does this feed into the system?',
      'Current blockers:',
      'V1 or Later?',
      'Notes:',
    ];

    fields.forEach(label => {
      allChildren.push(new Paragraph({
        spacing: { before: 60, after: 20 },
        children: [
          new TextRun({ text: label + '  ', bold: true, size: 20, font: 'Calibri' }),
          new TextRun({ text: '________________________________________________', size: 20, font: 'Calibri', color: 'CBD5E1' }),
        ],
      }));
    });

    // Separator
    allChildren.push(new Paragraph({
      spacing: { before: 200, after: 100 },
      border: { bottom: { style: BorderStyle.SINGLE, size: 1, color: 'E2E8F0' } },
      children: [],
    }));
  });
});

const doc = new Document({
  title: 'Scoring Lens — Discovery Questionnaire',
  sections: [{ children: allChildren }],
});

const buffer = await Packer.toBuffer(doc);
const outPath = '/Users/krishnateja/ibase/mockups/scoring-lens-discovery.docx';
fs.writeFileSync(outPath, buffer);
console.log(`✓ Generated: ${outPath}`);
