import { useState } from 'react';
import { Box, Typography, Paper, Chip, Grid, Button, Divider, LinearProgress, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Tooltip, TextField, IconButton as MuiIconButton } from '@mui/material';
import Layout from '../components/Layout';
import ScoreRing from '../components/ScoreRing';
import BucketBar from '../components/BucketBar';
import BlockerCard from '../components/BlockerCard';
import RecommendationCard from '../components/RecommendationCard';
import TrendLine from '../components/TrendLine';
import PhaseStepper from '../components/PhaseStepper';
import RightSideModal from '../components/RightSideModal';
import { scoreColor, scoreLabel } from '../theme/helpers';
import { PHASES, MOCK_COMPANY, VALUE_PROPS, LOCATIONS, ASSETS, BLOCKERS, RECOMMENDATIONS } from '../data/v2Data';

const TAB_ITEMS = [
  { title: 'Overview', icon: 'dashboard', tab: 0 },
  { title: 'By Location', icon: 'location_on', tab: 1 },
  { title: 'Assets', icon: 'inventory_2', tab: 2 },
  { title: 'Blockers', icon: 'block', tab: 3 },
  { title: 'Actions', icon: 'task_alt', tab: 4 },
];

export default function OnboardingScoreV2() {
  const [activeTab, setActiveTab] = useState(0);
  const [selectedAsset, setSelectedAsset] = useState<typeof ASSETS[0] | null>(null);
  const [selectedPhase, setSelectedPhase] = useState<typeof PHASES[0] | null>(null);
  const [selectedBucket, setSelectedBucket] = useState<{ vpTitle: string; bucket: typeof VALUE_PROPS[0]['buckets'][0] } | null>(null);

  const headerContent = (
    <>
      <Typography variant="h6" sx={{ fontSize: 14, whiteSpace: 'nowrap' }}>Onboarding Readiness</Typography>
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
            <PhaseStepper phases={PHASES} onPhaseClick={(p) => setSelectedPhase(p as typeof PHASES[0])} />
            <Paper sx={{ p: 3, mb: 3 }}>
              <Grid container spacing={3} alignItems="center">
                <Grid item><ScoreRing value={MOCK_COMPANY.overallScore} size={140} label="OVERALL" /></Grid>
                <Grid item xs>
                  <Typography variant="h5" sx={{ mb: 0.5 }}>Onboarding Readiness</Typography>
                  <Tooltip arrow placement="right" title={
                    <Box sx={{ p: 0.5 }}>
                      <Typography sx={{ fontSize: 11, fontWeight: 600, mb: 0.5, color: '#fff' }}>Score Tiers</Typography>
                      {[
                        { range: '91-100%', label: 'Evidence-Grade', color: '#10b981' },
                        { range: '76-90%', label: 'Operationally Ready', color: '#34d399' },
                        { range: '51-75%', label: 'Partially Ready', color: '#f59e0b' },
                        { range: '26-50%', label: 'Foundation Built', color: '#f97316' },
                        { range: '0-25%', label: 'Early Stage', color: '#ef4444' },
                      ].map(t => (
                        <Box key={t.range} sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 0.3 }}>
                          <Box sx={{ width: 8, height: 8, borderRadius: '50%', bgcolor: t.color, flexShrink: 0 }} />
                          <Typography sx={{ fontSize: 10, color: '#d1d5db', flex: 1 }}>{t.range}</Typography>
                          <Typography sx={{ fontSize: 10, color: '#fff', fontWeight: t.label === scoreLabel(MOCK_COMPANY.overallScore) ? 700 : 400 }}>{t.label}</Typography>
                        </Box>
                      ))}
                    </Box>
                  }>
                    <Chip label={scoreLabel(MOCK_COMPANY.overallScore)} size="small" sx={{ mb: 1.5, fontWeight: 600, cursor: 'help', bgcolor: scoreColor(MOCK_COMPANY.overallScore) + '18', color: scoreColor(MOCK_COMPANY.overallScore) }} />
                  </Tooltip>
                  <Typography variant="body1" sx={{ mb: 1 }}>
                    Weighted composite: Asset Completeness (30%) + Documentation (25%) + Connections (20%) + Compliance (15%) + Field Verification (10%).
                  </Typography>
                  <Typography variant="body1" sx={{ mb: 2 }}>
                    This campus has asset identities captured but <strong>connections are not linked</strong>, <strong>obligations are not generated</strong>, and <strong>most AI extractions are unreviewed</strong>.
                  </Typography>
                </Grid>
              </Grid>
            </Paper>
            <Grid container spacing={2} sx={{ mb: 3 }}>
              {VALUE_PROPS.slice(0, 3).map(vp => (
                <Grid item xs={12} md={4} key={vp.key}>
                  <Paper sx={{ p: 2, height: '100%' }}>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 1.5 }}>
                      <ScoreRing value={vp.score} size={64} strokeWidth={6} />
                      <Box>
                        <Typography sx={{ fontSize: 13, fontWeight: 600, color: '#334155' }}>{vp.title}</Typography>
                        <Typography sx={{ fontSize: 11, color: '#94a3b8' }}>{vp.weight}% weight</Typography>
                      </Box>
                    </Box>
                    <Typography sx={{ fontSize: 11, color: '#6b7280', mb: 1.5 }}>{vp.description}</Typography>
                    {vp.buckets.map(b => <BucketBar key={b.name} {...b} onClick={() => setSelectedBucket({ vpTitle: vp.title, bucket: b })} />)}
                  </Paper>
                </Grid>
              ))}
            </Grid>
            <Grid container spacing={2} sx={{ mb: 3 }}>
              {VALUE_PROPS.slice(3).map(vp => (
                <Grid item xs={12} md={6} key={vp.key}>
                  <Paper sx={{ p: 2, height: '100%' }}>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 1.5 }}>
                      <ScoreRing value={vp.score} size={64} strokeWidth={6} />
                      <Box>
                        <Typography sx={{ fontSize: 13, fontWeight: 600, color: '#334155' }}>{vp.title}</Typography>
                        <Typography sx={{ fontSize: 11, color: '#94a3b8' }}>{vp.weight}% weight</Typography>
                      </Box>
                    </Box>
                    <Typography sx={{ fontSize: 11, color: '#6b7280', mb: 1.5 }}>{vp.description}</Typography>
                    {vp.buckets.map(b => <BucketBar key={b.name} {...b} onClick={() => setSelectedBucket({ vpTitle: vp.title, bucket: b })} />)}
                  </Paper>
                </Grid>
              ))}
            </Grid>
            <Grid container spacing={2}>
              <Grid item xs={12} md={6}>
                <Paper sx={{ p: 2 }}>
                  <Typography sx={{ fontSize: 14, fontWeight: 600, color: '#334155', mb: 1.5 }}>
                    <span className="material-icons" style={{ fontSize: 16, verticalAlign: 'text-bottom', marginRight: 6, color: '#ef4444' }}>block</span>
                    Top Blockers ({BLOCKERS.length})
                  </Typography>
                  {BLOCKERS.slice(0, 5).map((b, i) => <BlockerCard key={i} {...b} />)}
                  {BLOCKERS.length > 5 && <Button size="small" sx={{ fontSize: 11, textTransform: 'none' }} onClick={() => setActiveTab(3)}>+{BLOCKERS.length - 5} more →</Button>}
                </Paper>
              </Grid>
              <Grid item xs={12} md={6}>
                <Paper sx={{ p: 2 }}>
                  <Typography sx={{ fontSize: 14, fontWeight: 600, color: '#334155', mb: 0.5 }}>
                    <span className="material-icons" style={{ fontSize: 16, verticalAlign: 'text-bottom', marginRight: 6, color: '#10b981' }}>task_alt</span>
                    Recommended Actions ({RECOMMENDATIONS.length})
                  </Typography>
                  <Typography sx={{ fontSize: 11, color: '#94a3b8', mb: 1.5 }}>Total estimated uplift: +{RECOMMENDATIONS.reduce((s, r) => s + r.delta, 0)} points</Typography>
                  {RECOMMENDATIONS.slice(0, 5).map((r, i) => <RecommendationCard key={i} {...r} />)}
                  {RECOMMENDATIONS.length > 5 && <Button size="small" sx={{ fontSize: 11, textTransform: 'none' }} onClick={() => setActiveTab(4)}>+{RECOMMENDATIONS.length - 5} more →</Button>}
                </Paper>
              </Grid>
            </Grid>
          </>
        )}

        {/* By Location */}
        {activeTab === 1 && (
          <>
            <Typography sx={{ fontSize: 16, fontWeight: 600, color: '#334155', mb: 2 }}>Location Rollup</Typography>
            <Grid container spacing={2}>
              {LOCATIONS.map(loc => (
                <Grid item xs={12} md={4} key={loc.name}>
                  <Paper sx={{ p: 2 }}>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 2 }}>
                      <ScoreRing value={loc.score} size={72} strokeWidth={7} />
                      <Box>
                        <Typography sx={{ fontSize: 14, fontWeight: 600, color: '#334155' }}>{loc.name}</Typography>
                        <Typography sx={{ fontSize: 11, color: '#94a3b8' }}>{loc.assets} assets</Typography>
                        <Chip label={scoreLabel(loc.score)} size="small" sx={{ mt: 0.5, fontSize: 10, bgcolor: scoreColor(loc.score) + '18', color: scoreColor(loc.score), fontWeight: 600 }} />
                      </Box>
                    </Box>
                    <Divider sx={{ mb: 1.5 }} />
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                      <Typography sx={{ fontSize: 12, color: '#6b7280' }}>Current Phase</Typography>
                      <Chip label={loc.phase} size="small" sx={{ fontSize: 10, height: 20 }} />
                    </Box>
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                      <Typography sx={{ fontSize: 12, color: '#6b7280' }}>Open Blockers</Typography>
                      <Chip label={loc.blockers} size="small" sx={{ fontSize: 10, height: 20, bgcolor: '#fef2f2', color: '#ef4444', fontWeight: 600 }} />
                    </Box>
                    {VALUE_PROPS.map(vp => {
                      const clamped = Math.min(Math.round(loc.score * (0.7 + Math.random() * 0.6)), 100);
                      return (
                        <Box key={vp.key} sx={{ mb: 0.8 }}>
                          <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 0.2 }}>
                            <Typography sx={{ fontSize: 11, color: '#6b7280' }}>{vp.title}</Typography>
                            <Typography sx={{ fontSize: 11, fontWeight: 600, color: scoreColor(clamped) }}>{clamped}%</Typography>
                          </Box>
                          <LinearProgress variant="determinate" value={clamped} sx={{ height: 4, borderRadius: 2, bgcolor: '#f1f5f9', '& .MuiLinearProgress-bar': { bgcolor: scoreColor(clamped) } }} />
                        </Box>
                      );
                    })}
                  </Paper>
                </Grid>
              ))}
            </Grid>
          </>
        )}

        {/* Assets */}
        {activeTab === 2 && (
          <Paper sx={{ p: 0 }}>
            <Box sx={{ p: 2, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <Typography sx={{ fontSize: 14, fontWeight: 600, color: '#334155' }}>Asset Readiness ({ASSETS.length} assets)</Typography>
            </Box>
            <TableContainer>
              <Table size="small">
                <TableHead>
                  <TableRow sx={{ bgcolor: '#f8fafc' }}>
                    <TableCell sx={{ fontWeight: 600, fontSize: 12, color: '#6b7280' }}>Asset</TableCell>
                    <TableCell sx={{ fontWeight: 600, fontSize: 12, color: '#6b7280' }}>Location</TableCell>
                    <TableCell sx={{ fontWeight: 600, fontSize: 12, color: '#6b7280' }}>System</TableCell>
                    <TableCell sx={{ fontWeight: 600, fontSize: 12, color: '#6b7280' }} align="center">Fields</TableCell>
                    <TableCell sx={{ fontWeight: 600, fontSize: 12, color: '#6b7280' }} align="center">Connections</TableCell>
                    <TableCell sx={{ fontWeight: 600, fontSize: 12, color: '#6b7280' }} align="center">Score</TableCell>
                    <TableCell sx={{ fontWeight: 600, fontSize: 12, color: '#6b7280' }} align="center">Status</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {[...ASSETS].sort((a, b) => a.score - b.score).map(asset => (
                    <TableRow key={asset.id} hover sx={{ cursor: 'pointer', '& td': { py: 1.5, fontSize: 13 } }} onClick={() => setSelectedAsset(asset)}>
                      <TableCell sx={{ fontWeight: 500, color: '#334155' }}>{asset.name}</TableCell>
                      <TableCell>{asset.location}</TableCell>
                      <TableCell><Chip label={asset.system} size="small" sx={{ fontSize: 10, height: 20 }} /></TableCell>
                      <TableCell align="center"><Chip label={asset.fields} size="small" sx={{ fontSize: 10, height: 20, bgcolor: '#f1f5f9' }} /></TableCell>
                      <TableCell align="center">
                        <Chip label={asset.connections} size="small" sx={{
                          fontSize: 10, height: 20,
                          bgcolor: asset.connections.includes('linked') ? '#ecfdf5' : asset.connections.includes('extracted') ? '#fffbeb' : '#fef2f2',
                          color: asset.connections.includes('linked') ? '#10b981' : asset.connections.includes('extracted') ? '#f59e0b' : '#ef4444',
                        }} />
                      </TableCell>
                      <TableCell align="center"><Typography sx={{ fontWeight: 700, fontSize: 14, color: scoreColor(asset.score) }}>{asset.score}%</Typography></TableCell>
                      <TableCell align="center"><Chip label={scoreLabel(asset.score)} size="small" sx={{ fontSize: 10, bgcolor: scoreColor(asset.score) + '18', color: scoreColor(asset.score), fontWeight: 600 }} /></TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
          </Paper>
        )}

        {/* Blockers */}
        {activeTab === 3 && (
          <Paper sx={{ p: 2 }}>
            <Typography sx={{ fontSize: 14, fontWeight: 600, color: '#334155', mb: 2 }}>All Blockers ({BLOCKERS.length})</Typography>
            {BLOCKERS.map((b, i) => <BlockerCard key={i} {...b} />)}
          </Paper>
        )}

        {/* Actions */}
        {activeTab === 4 && (
          <Paper sx={{ p: 2 }}>
            <Typography sx={{ fontSize: 14, fontWeight: 600, color: '#334155', mb: 0.5 }}>Recommended Actions ({RECOMMENDATIONS.length})</Typography>
            <Typography sx={{ fontSize: 12, color: '#94a3b8', mb: 2 }}>Total estimated uplift: +{RECOMMENDATIONS.reduce((s, r) => s + r.delta, 0)} points</Typography>
            {RECOMMENDATIONS.map((r, i) => <RecommendationCard key={i} {...r} />)}
          </Paper>
        )}
      </Box>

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
            <Typography sx={{ fontSize: 13, fontWeight: 600, color: '#334155', mb: 1 }}>Field Presence</Typography>
            <Grid container spacing={0.5} sx={{ mb: 2 }}>
              {[
                { f: 'name', ok: true }, { f: 'productId', ok: true }, { f: 'serialNumber', ok: false },
                { f: 'installationDate', ok: false }, { f: 'locationIds', ok: true }, { f: 'fileIds', ok: true },
                { f: 'userIds', ok: false }, { f: 'description', ok: true }, { f: 'assetRelations', ok: selectedAsset.connections.includes('linked') },
                { f: 'maintenanceSchedule', ok: false }, { f: 'sops', ok: false }, { f: 'obligations', ok: false },
              ].map(item => (
                <Grid item xs={6} key={item.f}>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5, py: 0.3 }}>
                    <span className="material-icons" style={{ fontSize: 14, color: item.ok ? '#10b981' : '#ef4444' }}>{item.ok ? 'check_circle' : 'cancel'}</span>
                    <Typography sx={{ fontSize: 12, color: item.ok ? '#334155' : '#94a3b8', fontFamily: 'monospace' }}>{item.f}</Typography>
                  </Box>
                </Grid>
              ))}
            </Grid>
            <Divider sx={{ my: 2 }} />
            <Typography sx={{ fontSize: 13, fontWeight: 600, color: '#334155', mb: 1 }}>Score by Category</Typography>
            {VALUE_PROPS.map(vp => {
              const vpScore = Math.min(Math.round(selectedAsset.score * (0.6 + Math.random() * 0.8)), 100);
              return (
                <Box key={vp.key} sx={{ mb: 1 }}>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 0.3 }}>
                    <Typography sx={{ fontSize: 12, color: '#6b7280' }}>{vp.title}</Typography>
                    <Typography sx={{ fontSize: 12, fontWeight: 600, color: scoreColor(vpScore) }}>{vpScore}%</Typography>
                  </Box>
                  <LinearProgress variant="determinate" value={vpScore} sx={{ height: 6, borderRadius: 3, bgcolor: '#f1f5f9', '& .MuiLinearProgress-bar': { bgcolor: scoreColor(vpScore) } }} />
                </Box>
              );
            })}
            <Divider sx={{ my: 2 }} />
            <Typography sx={{ fontSize: 13, fontWeight: 600, color: '#334155', mb: 1 }}>Top Blockers</Typography>
            {BLOCKERS.slice(0, 3).map((b, i) => <BlockerCard key={i} {...b} />)}
            <Divider sx={{ my: 2 }} />
            <Typography sx={{ fontSize: 13, fontWeight: 600, color: '#334155', mb: 1 }}>Quick Actions</Typography>
            {RECOMMENDATIONS.slice(0, 3).map((r, i) => (
              <Button key={i} fullWidth size="small" variant="outlined" sx={{ mb: 0.5, fontSize: 12, textTransform: 'none', justifyContent: 'flex-start', py: 0.8 }}
                startIcon={<span className="material-icons" style={{ fontSize: 14 }}>open_in_new</span>}>{r.title}</Button>
            ))}
          </>
        )}
      </RightSideModal>

      {/* Phase Detail Modal */}
      <RightSideModal open={!!selectedPhase} onClose={() => setSelectedPhase(null)} title={selectedPhase?.label ?? ''}>
        {selectedPhase && (
          <>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 3 }}>
              <Box sx={{
                width: 56, height: 56, borderRadius: '50%', flexShrink: 0,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                bgcolor: selectedPhase.status === 'complete' ? '#ecfdf5' : selectedPhase.status === 'partial' ? '#fffbeb' : '#f8fafc',
                border: `2px solid ${selectedPhase.status === 'complete' ? '#10b981' : selectedPhase.status === 'partial' ? '#f59e0b' : '#cbd5e1'}`,
              }}>
                <span className="material-icons" style={{
                  fontSize: 28,
                  color: selectedPhase.status === 'complete' ? '#10b981' : selectedPhase.status === 'partial' ? '#f59e0b' : '#cbd5e1',
                }}>
                  {selectedPhase.status === 'complete' ? 'check' : selectedPhase.icon}
                </span>
              </Box>
              <Box>
                <Typography sx={{ fontSize: 16, fontWeight: 600, color: '#334155' }}>{selectedPhase.label}</Typography>
                <Chip
                  label={selectedPhase.status === 'complete' ? 'Complete' : selectedPhase.status === 'partial' ? 'In Progress' : 'Not Started'}
                  size="small"
                  sx={{
                    mt: 0.5, fontSize: 10, fontWeight: 600,
                    bgcolor: selectedPhase.status === 'complete' ? '#ecfdf5' : selectedPhase.status === 'partial' ? '#fffbeb' : '#f8fafc',
                    color: selectedPhase.status === 'complete' ? '#10b981' : selectedPhase.status === 'partial' ? '#f59e0b' : '#94a3b8',
                  }}
                />
              </Box>
            </Box>

            <Typography sx={{ fontSize: 13, color: '#6b7280', mb: 2, lineHeight: 1.6 }}>
              {selectedPhase.description}
            </Typography>

            <Typography sx={{ fontSize: 12, color: '#94a3b8', mb: 1 }}>{selectedPhase.detail}</Typography>

            <Divider sx={{ my: 2 }} />

            <Typography sx={{ fontSize: 13, fontWeight: 600, color: '#334155', mb: 1.5 }}>
              Items ({selectedPhase.items?.length ?? 0})
            </Typography>

            {selectedPhase.items?.map((item) => (
              <Box key={item.name} sx={{
                display: 'flex', alignItems: 'center', gap: 1, py: 1,
                borderBottom: '1px solid #f1f5f9',
              }}>
                <span className="material-icons" style={{
                  fontSize: 16,
                  color: item.status === 'complete' ? '#10b981' : item.status === 'partial' ? '#f59e0b' : '#ef4444',
                }}>
                  {item.status === 'complete' ? 'check_circle' : item.status === 'partial' ? 'pending' : 'cancel'}
                </span>
                <Typography sx={{
                  fontSize: 13, flex: 1,
                  color: item.status === 'complete' ? '#334155' : item.status === 'partial' ? '#334155' : '#94a3b8',
                }}>
                  {item.name}
                </Typography>
                <Chip
                  label={item.status === 'complete' ? 'Done' : item.status === 'partial' ? 'Partial' : 'Missing'}
                  size="small"
                  sx={{
                    fontSize: 9, height: 18, fontWeight: 600,
                    bgcolor: item.status === 'complete' ? '#ecfdf5' : item.status === 'partial' ? '#fffbeb' : '#fef2f2',
                    color: item.status === 'complete' ? '#10b981' : item.status === 'partial' ? '#f59e0b' : '#ef4444',
                  }}
                />
              </Box>
            ))}
          </>
        )}
      </RightSideModal>

      {/* Bucket Detail Modal */}
      <RightSideModal open={!!selectedBucket} onClose={() => setSelectedBucket(null)} title={selectedBucket?.bucket.name ?? ''}>
        {selectedBucket && (() => {
          const b = selectedBucket.bucket;
          const filledItems = b.items?.filter(i => i.status === 'filled') ?? [];
          const missingItems = b.items?.filter(i => i.status !== 'filled') ?? [];

          // Determine input type based on field names
          const fields = b.fields;
          const isFileField = fields.some(f => ['fileIds', 'fileIds (image)', 'documentType', 'documentEtl', 'task.documentId'].includes(f));
          const isUserField = fields.some(f => f === 'userIds');
          const isDateField = fields.some(f => ['installationDate', 'nextDueDate'].includes(f));
          const isTextField = !isFileField && !isUserField && !isDateField;

          return (
            <>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 2 }}>
                <ScoreRing value={b.pct} size={72} strokeWidth={6} />
                <Box>
                  <Typography sx={{ fontSize: 14, fontWeight: 600, color: '#334155' }}>{b.name}</Typography>
                  <Typography sx={{ fontSize: 12, color: '#94a3b8' }}>{selectedBucket.vpTitle}</Typography>
                </Box>
              </Box>

              <Box sx={{ display: 'flex', gap: 1, mb: 2 }}>
                <Chip label={`${b.filled} filled`} size="small" sx={{ fontSize: 10, bgcolor: '#ecfdf5', color: '#10b981', fontWeight: 600 }} />
                <Chip label={`${b.total - b.filled} missing`} size="small" sx={{ fontSize: 10, bgcolor: '#fef2f2', color: '#ef4444', fontWeight: 600 }} />
              </Box>

              <Divider sx={{ my: 2 }} />

              {/* Missing — with inline edit actions */}
              {missingItems.length > 0 && (
                <>
                  <Typography sx={{ fontSize: 13, fontWeight: 600, color: '#334155', mb: 1.5 }}>
                    <span className="material-icons" style={{ fontSize: 14, verticalAlign: 'text-bottom', marginRight: 4, color: '#ef4444' }}>cancel</span>
                    Needs Attention ({missingItems.length})
                  </Typography>
                  {missingItems.map(item => (
                    <Paper key={item.asset} variant="outlined" sx={{ p: 1.5, mb: 1, border: '1px solid #fecaca', bgcolor: '#fef2f230' }}>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                        <span className="material-icons" style={{ fontSize: 14, color: '#ef4444' }}>cancel</span>
                        <Typography sx={{ fontSize: 13, fontWeight: 600, color: '#334155', flex: 1 }}>{item.asset}</Typography>
                      </Box>

                      {/* File upload field */}
                      {isFileField && (
                        <Box sx={{
                          border: '1px dashed #cbd5e1', borderRadius: 1, p: 1.5, textAlign: 'center',
                          bgcolor: '#f8fafc', cursor: 'pointer', '&:hover': { borderColor: '#3b82f6', bgcolor: '#eff6ff' },
                        }}>
                          <span className="material-icons" style={{ fontSize: 24, color: '#94a3b8' }}>cloud_upload</span>
                          <Typography sx={{ fontSize: 11, color: '#6b7280', mt: 0.5 }}>Drop file here or click to upload</Typography>
                          <Typography sx={{ fontSize: 10, color: '#94a3b8' }}>PDF, PNG, JPG, DWG up to 25MB</Typography>
                        </Box>
                      )}

                      {/* Text input field */}
                      {isTextField && (
                        <Box sx={{ display: 'flex', gap: 1 }}>
                          <TextField
                            size="small" fullWidth
                            placeholder={`Enter ${fields[0]} for ${item.asset}`}
                            sx={{ '& .MuiOutlinedInput-root': { fontSize: 12 }, '& .MuiOutlinedInput-input': { py: 0.8 } }}
                          />
                          <Button variant="contained" size="small" sx={{ fontSize: 11, textTransform: 'none', px: 2, whiteSpace: 'nowrap' }}>Save</Button>
                        </Box>
                      )}

                      {/* Date picker field */}
                      {isDateField && (
                        <Box sx={{ display: 'flex', gap: 1 }}>
                          <TextField
                            size="small" fullWidth type="date"
                            sx={{ '& .MuiOutlinedInput-root': { fontSize: 12 }, '& .MuiOutlinedInput-input': { py: 0.8 } }}
                          />
                          <Button variant="contained" size="small" sx={{ fontSize: 11, textTransform: 'none', px: 2, whiteSpace: 'nowrap' }}>Save</Button>
                        </Box>
                      )}

                      {/* User assignment field */}
                      {isUserField && (
                        <Box sx={{ display: 'flex', gap: 1 }}>
                          <TextField
                            size="small" fullWidth select SelectProps={{ native: true }}
                            sx={{ '& .MuiOutlinedInput-root': { fontSize: 12 }, '& .MuiOutlinedInput-input': { py: 0.8 } }}
                          >
                            <option value="">Select user...</option>
                            <option value="mike">Mike Rodriguez (Facilities)</option>
                            <option value="sarah">Sarah Chen (Engineering)</option>
                            <option value="james">James Park (Operations)</option>
                          </TextField>
                          <Button variant="contained" size="small" sx={{ fontSize: 11, textTransform: 'none', px: 2, whiteSpace: 'nowrap' }}>Assign</Button>
                        </Box>
                      )}
                    </Paper>
                  ))}
                  <Divider sx={{ my: 2 }} />
                </>
              )}

              {/* Filled — compact with edit option */}
              {filledItems.length > 0 && (
                <>
                  <Typography sx={{ fontSize: 13, fontWeight: 600, color: '#334155', mb: 1 }}>
                    <span className="material-icons" style={{ fontSize: 14, verticalAlign: 'text-bottom', marginRight: 4, color: '#10b981' }}>check_circle</span>
                    Complete ({filledItems.length})
                  </Typography>
                  {filledItems.map(item => (
                    <Box key={item.asset} sx={{ display: 'flex', alignItems: 'center', gap: 1, py: 0.8, px: 1, borderRadius: 1, '&:hover': { bgcolor: '#f8fafc' }, '&:hover .edit-btn': { opacity: 1 } }}>
                      <span className="material-icons" style={{ fontSize: 14, color: '#10b981' }}>check_circle</span>
                      <Typography sx={{ fontSize: 13, color: '#334155', flex: 1 }}>{item.asset}</Typography>
                      <MuiIconButton className="edit-btn" size="small" sx={{ opacity: 0, transition: 'opacity 0.2s' }}>
                        <span className="material-icons" style={{ fontSize: 14, color: '#94a3b8' }}>edit</span>
                      </MuiIconButton>
                    </Box>
                  ))}
                </>
              )}
            </>
          );
        })()}
      </RightSideModal>
    </Layout>
  );
}
