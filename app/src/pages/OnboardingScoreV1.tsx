import { useState } from 'react';
import { Box, Typography, Paper, Chip, Grid, Button, Divider, Table, TableBody, TableCell, TableContainer, TableHead, TableRow } from '@mui/material';
import Layout from '../components/Layout';
import ScoreRing from '../components/ScoreRing';
import EvidenceBucketBar from '../components/EvidenceBucketBar';
import BlockerCard from '../components/BlockerCard';
import RecommendationCard from '../components/RecommendationCard';
import RightSideModal from '../components/RightSideModal';
import { scoreColor, scoreLabel } from '../theme/helpers';
import { MOCK_COMPANY, VALUE_PROPS, ASSETS, BLOCKERS, RECOMMENDATIONS } from '../data/v1Data';

const TAB_ITEMS = [
  { title: 'Overview', icon: 'dashboard', tab: 0 },
  { title: 'Assets', icon: 'inventory_2', tab: 1 },
  { title: 'Blockers', icon: 'block', tab: 2 },
  { title: 'Actions', icon: 'task_alt', tab: 3 },
];

export default function OnboardingScoreV1() {
  const [activeTab, setActiveTab] = useState(0);
  const [selectedVP, setSelectedVP] = useState<typeof VALUE_PROPS[0] | null>(null);
  const [selectedAsset, setSelectedAsset] = useState<typeof ASSETS[0] | null>(null);

  const headerContent = (
    <>
      <Typography variant="h6" sx={{ fontSize: 14, whiteSpace: 'nowrap' }}>Value Prop Readiness</Typography>
      <Chip label={MOCK_COMPANY.name} size="small" sx={{ ml: 0.5, fontSize: 11, bgcolor: '#eff6ff', color: '#3b82f6', fontWeight: 600, border: '1px solid #bfdbfe', display: { xs: 'none', sm: 'flex' } }} />
      <Box sx={{ flex: 1 }} />
    </>
  );

  return (
    <Layout headerContent={headerContent}>
      {/* Tabs */}
      <Box sx={{ bgcolor: '#fff', borderBottom: '1px solid #e2e8f0', px: { xs: 1, md: 3 }, display: 'flex', overflowX: 'auto', '&::-webkit-scrollbar': { display: 'none' } }}>
        {TAB_ITEMS.map(m => (
          <Button key={m.title} onClick={() => setActiveTab(m.tab)} sx={{
            fontSize: 12, textTransform: 'none', px: { xs: 1.5, md: 2 }, py: 1.2, borderRadius: 0,
            color: activeTab === m.tab ? '#3b82f6' : '#6b7280', fontWeight: activeTab === m.tab ? 600 : 400,
            borderBottom: activeTab === m.tab ? '2px solid #3b82f6' : '2px solid transparent',
            '&:hover': { bgcolor: '#f8fafc' }, whiteSpace: 'nowrap', minWidth: 'auto',
          }} startIcon={<span className="material-icons" style={{ fontSize: 16 }}>{m.icon}</span>}>
            {m.title}
          </Button>
        ))}
      </Box>

      <Box sx={{ p: { xs: 2, md: 3 }, maxWidth: 1200, mx: 'auto', width: '100%' }}>
        {/* Overview */}
        {activeTab === 0 && (
          <>
            {/* Hero */}
            <Paper sx={{ p: 3, mb: 3 }}>
              <Grid container spacing={3} alignItems="center">
                <Grid item><ScoreRing value={MOCK_COMPANY.overallScore} size={140} label="SCORE" /></Grid>
                <Grid item xs>
                  <Typography variant="h5" sx={{ mb: 0.5 }}>Value Proposition Achievement</Typography>
                  <Chip label={scoreLabel(MOCK_COMPANY.overallScore)} size="small" sx={{ mb: 1.5, fontWeight: 600, bgcolor: scoreColor(MOCK_COMPANY.overallScore) + '18', color: scoreColor(MOCK_COMPANY.overallScore) }} />
                  <Typography variant="body1" sx={{ mb: 1 }}>
                    Weighted composite of Maintenance ({VALUE_PROPS[0].weight}%), Water Isolation ({VALUE_PROPS[1].weight}%), and Tribal Knowledge ({VALUE_PROPS[2].weight}%).
                  </Typography>
                  <Typography variant="body1">
                    This campus is <strong>partially navigable</strong> — asset identities are mostly captured but critical documentation, isolation procedures, and tribal knowledge have significant gaps.
                  </Typography>
                </Grid>
              </Grid>
            </Paper>

            {/* Evidence Legend */}
            <Paper sx={{ p: 1.5, mb: 3, display: 'flex', gap: 3, alignItems: 'center', justifyContent: 'center' }}>
              {[
                { label: 'Verified (1.0×)', color: '#3b82f6' },
                { label: 'Present unverified (0.7×)', color: '#f59e0b' },
                { label: 'Inferred (0.4×)', color: '#94a3b8' },
                { label: 'Missing (0×)', color: '#ef4444' },
              ].map(e => (
                <Box key={e.label} sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                  <Box sx={{ width: 8, height: 8, borderRadius: '50%', bgcolor: e.color }} />
                  <Typography sx={{ fontSize: 11, color: '#6b7280' }}>{e.label}</Typography>
                </Box>
              ))}
            </Paper>

            {/* 3 VP Cards */}
            <Grid container spacing={2} sx={{ mb: 3 }}>
              {VALUE_PROPS.map(vp => (
                <Grid item xs={12} md={4} key={vp.key}>
                  <Paper sx={{ p: 2, height: '100%', cursor: 'pointer', '&:hover': { borderColor: '#3b82f6' } }}
                    onClick={() => setSelectedVP(vp)}>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 1.5 }}>
                      <ScoreRing value={vp.score} size={64} strokeWidth={6} />
                      <Box>
                        <Typography sx={{ fontSize: 13, fontWeight: 600, color: '#334155' }}>{vp.title}</Typography>
                        <Typography sx={{ fontSize: 11, color: '#94a3b8' }}>{vp.weight}% of overall</Typography>
                      </Box>
                    </Box>
                    <Typography sx={{ fontSize: 11, color: '#6b7280', mb: 1.5 }}>{vp.description}</Typography>
                    {vp.buckets.map(b => <EvidenceBucketBar key={b.name} {...b} />)}
                  </Paper>
                </Grid>
              ))}
            </Grid>

            {/* Blockers + Recommendations */}
            <Grid container spacing={2}>
              <Grid item xs={12} md={6}>
                <Paper sx={{ p: 2 }}>
                  <Typography sx={{ fontSize: 14, fontWeight: 600, color: '#334155', mb: 1.5 }}>
                    <span className="material-icons" style={{ fontSize: 16, verticalAlign: 'text-bottom', marginRight: 6, color: '#ef4444' }}>block</span>
                    Top Blockers ({BLOCKERS.length})
                  </Typography>
                  {BLOCKERS.slice(0, 5).map((b, i) => <BlockerCard key={i} {...b} />)}
                  {BLOCKERS.length > 5 && <Button size="small" sx={{ fontSize: 11, textTransform: 'none' }} onClick={() => setActiveTab(2)}>+{BLOCKERS.length - 5} more →</Button>}
                </Paper>
              </Grid>
              <Grid item xs={12} md={6}>
                <Paper sx={{ p: 2 }}>
                  <Typography sx={{ fontSize: 14, fontWeight: 600, color: '#334155', mb: 0.5 }}>
                    <span className="material-icons" style={{ fontSize: 16, verticalAlign: 'text-bottom', marginRight: 6, color: '#10b981' }}>task_alt</span>
                    Recommended Actions ({RECOMMENDATIONS.length})
                  </Typography>
                  <Typography sx={{ fontSize: 11, color: '#94a3b8', mb: 1.5 }}>Total uplift: +{RECOMMENDATIONS.reduce((s, r) => s + r.delta, 0)} points</Typography>
                  {RECOMMENDATIONS.slice(0, 5).map((r, i) => <RecommendationCard key={i} {...r} />)}
                  {RECOMMENDATIONS.length > 5 && <Button size="small" sx={{ fontSize: 11, textTransform: 'none' }} onClick={() => setActiveTab(3)}>+{RECOMMENDATIONS.length - 5} more →</Button>}
                </Paper>
              </Grid>
            </Grid>
          </>
        )}

        {/* Assets */}
        {activeTab === 1 && (
          <Paper sx={{ p: 0 }}>
            <Box sx={{ p: 2 }}>
              <Typography sx={{ fontSize: 14, fontWeight: 600, color: '#334155' }}>Asset Readiness ({ASSETS.length} assets)</Typography>
            </Box>
            <TableContainer>
              <Table size="small">
                <TableHead>
                  <TableRow sx={{ bgcolor: '#f8fafc' }}>
                    <TableCell sx={{ fontWeight: 600, fontSize: 12, color: '#6b7280' }}>Asset</TableCell>
                    <TableCell sx={{ fontWeight: 600, fontSize: 12, color: '#6b7280' }}>Location</TableCell>
                    <TableCell sx={{ fontWeight: 600, fontSize: 12, color: '#6b7280' }}>System</TableCell>
                    <TableCell sx={{ fontWeight: 600, fontSize: 12, color: '#6b7280' }} align="center">Score</TableCell>
                    <TableCell sx={{ fontWeight: 600, fontSize: 12, color: '#6b7280' }} align="center">Blockers</TableCell>
                    <TableCell sx={{ fontWeight: 600, fontSize: 12, color: '#6b7280' }} align="center">Status</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {[...ASSETS].sort((a, b) => a.score - b.score).map(asset => (
                    <TableRow key={asset.id} hover sx={{ cursor: 'pointer', '& td': { py: 1.5, fontSize: 13 } }} onClick={() => setSelectedAsset(asset)}>
                      <TableCell sx={{ fontWeight: 500, color: '#334155' }}>{asset.name}</TableCell>
                      <TableCell>{asset.location}</TableCell>
                      <TableCell><Chip label={asset.system} size="small" sx={{ fontSize: 10, height: 20 }} /></TableCell>
                      <TableCell align="center"><Typography sx={{ fontWeight: 700, fontSize: 14, color: scoreColor(asset.score) }}>{asset.score}%</Typography></TableCell>
                      <TableCell align="center"><Chip label={asset.blockers} size="small" sx={{ fontSize: 11, fontWeight: 600, bgcolor: asset.blockers > 5 ? '#fef2f2' : '#fff7ed', color: asset.blockers > 5 ? '#ef4444' : '#f97316' }} /></TableCell>
                      <TableCell align="center"><Chip label={scoreLabel(asset.score)} size="small" sx={{ fontSize: 10, bgcolor: scoreColor(asset.score) + '18', color: scoreColor(asset.score), fontWeight: 600 }} /></TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
          </Paper>
        )}

        {/* Blockers */}
        {activeTab === 2 && (
          <Paper sx={{ p: 2 }}>
            <Typography sx={{ fontSize: 14, fontWeight: 600, color: '#334155', mb: 2 }}>All Blockers ({BLOCKERS.length})</Typography>
            {BLOCKERS.map((b, i) => <BlockerCard key={i} {...b} />)}
          </Paper>
        )}

        {/* Actions */}
        {activeTab === 3 && (
          <Paper sx={{ p: 2 }}>
            <Typography sx={{ fontSize: 14, fontWeight: 600, color: '#334155', mb: 0.5 }}>Recommended Actions ({RECOMMENDATIONS.length})</Typography>
            <Typography sx={{ fontSize: 12, color: '#94a3b8', mb: 2 }}>Total uplift: +{RECOMMENDATIONS.reduce((s, r) => s + r.delta, 0)} points</Typography>
            {RECOMMENDATIONS.map((r, i) => <RecommendationCard key={i} {...r} />)}
          </Paper>
        )}
      </Box>

      {/* VP Detail Modal */}
      <RightSideModal open={!!selectedVP} onClose={() => setSelectedVP(null)} title={selectedVP?.title ?? ''}>
        {selectedVP && (
          <>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 3 }}>
              <ScoreRing value={selectedVP.score} size={80} strokeWidth={7} />
              <Box>
                <Typography sx={{ fontSize: 16, fontWeight: 600, color: '#334155' }}>{selectedVP.title}</Typography>
                <Typography sx={{ fontSize: 12, color: '#94a3b8' }}>{selectedVP.weight}% of overall score</Typography>
              </Box>
            </Box>
            <Typography sx={{ fontSize: 13, color: '#6b7280', mb: 2, lineHeight: 1.6 }}>{selectedVP.description}</Typography>

            <Divider sx={{ my: 2 }} />
            <Typography sx={{ fontSize: 13, fontWeight: 600, color: '#334155', mb: 1.5 }}>Bucket Breakdown</Typography>
            {selectedVP.buckets.map(b => <EvidenceBucketBar key={b.name} {...b} />)}

            <Divider sx={{ my: 2 }} />
            <Typography sx={{ fontSize: 13, fontWeight: 600, color: '#334155', mb: 1 }}>Score Interpretation</Typography>
            {[
              { range: '91-100%', label: 'Evidence-Grade', color: '#10b981' },
              { range: '76-90%', label: 'Maintenance-Ready', color: '#34d399' },
              { range: '51-75%', label: 'Operationally Useful', color: '#f59e0b' },
              { range: '26-50%', label: 'Partially Navigable', color: '#f97316' },
              { range: '0-25%', label: 'Registry Only', color: '#ef4444' },
            ].map(tier => (
              <Box key={tier.range} sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 0.4 }}>
                <Box sx={{ width: 8, height: 8, borderRadius: '50%', bgcolor: tier.color, flexShrink: 0 }} />
                <Typography sx={{ fontSize: 11, color: '#6b7280', flex: 1 }}>{tier.range}</Typography>
                <Typography sx={{ fontSize: 11, color: '#334155', fontWeight: tier.label === scoreLabel(selectedVP.score) ? 700 : 400 }}>{tier.label}</Typography>
              </Box>
            ))}

            <Divider sx={{ my: 2 }} />
            <Typography sx={{ fontSize: 13, fontWeight: 600, color: '#334155', mb: 1 }}>Related Blockers</Typography>
            {BLOCKERS.slice(0, 3).map((b, i) => <BlockerCard key={i} {...b} />)}
          </>
        )}
      </RightSideModal>

      {/* Asset Detail Modal */}
      <RightSideModal open={!!selectedAsset} onClose={() => setSelectedAsset(null)} title="Asset Detail">
        {selectedAsset && (
          <>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 3 }}>
              <ScoreRing value={selectedAsset.score} size={80} strokeWidth={7} />
              <Box>
                <Typography sx={{ fontSize: 16, fontWeight: 600, color: '#334155' }}>{selectedAsset.name}</Typography>
                <Typography sx={{ fontSize: 12, color: '#6b7280' }}>{selectedAsset.location}</Typography>
                <Chip label={scoreLabel(selectedAsset.score)} size="small" sx={{ mt: 0.5, fontSize: 10, bgcolor: scoreColor(selectedAsset.score) + '18', color: scoreColor(selectedAsset.score), fontWeight: 600 }} />
              </Box>
            </Box>

            <Grid container spacing={1} sx={{ mb: 2 }}>
              {[
                { label: 'Present', value: 14, color: '#10b981' },
                { label: 'Missing', value: selectedAsset.blockers, color: '#ef4444' },
                { label: 'Verified', value: 6, color: '#3b82f6' },
              ].map(s => (
                <Grid item xs={4} key={s.label}>
                  <Box sx={{ textAlign: 'center', p: 1, bgcolor: '#f8fafc', borderRadius: 1 }}>
                    <Typography sx={{ fontSize: 18, fontWeight: 700, color: s.color }}>{s.value}</Typography>
                    <Typography sx={{ fontSize: 10, color: '#94a3b8' }}>{s.label}</Typography>
                  </Box>
                </Grid>
              ))}
            </Grid>

            <Divider sx={{ my: 2 }} />
            <Typography sx={{ fontSize: 13, fontWeight: 600, color: '#334155', mb: 1 }}>Bucket Breakdown</Typography>
            {VALUE_PROPS[0].buckets.map(b => <EvidenceBucketBar key={b.name} {...b} />)}

            <Divider sx={{ my: 2 }} />
            <Typography sx={{ fontSize: 13, fontWeight: 600, color: '#334155', mb: 1 }}>Why This Score</Typography>
            <Typography sx={{ fontSize: 12, color: '#6b7280', lineHeight: 1.6, mb: 2 }}>
              This asset has identity and location data captured but is missing critical technical documentation. Without panel schedules and dependency mapping, maintenance teams cannot safely isolate or service this asset with confidence.
            </Typography>

            <Typography sx={{ fontSize: 13, fontWeight: 600, color: '#334155', mb: 1 }}>Top Blockers</Typography>
            {BLOCKERS.slice(0, 3).map((b, i) => <BlockerCard key={i} {...b} />)}
          </>
        )}
      </RightSideModal>
    </Layout>
  );
}
