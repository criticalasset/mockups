import { useState } from 'react';
import { Box, Typography, Paper, Chip, Grid, Divider, LinearProgress, List, ListItem, ListItemButton, ListItemIcon, ListItemText } from '@mui/material';
import Layout from '../components/Layout';
import ScoreRing from '../components/ScoreRing';
import { scoreColor } from '../theme/helpers';
import { CATEGORIES, CAPABILITIES, type Capability } from '../data/v3Data';

function prereqIcon(status: string) {
  if (status === 'met') return { icon: 'check_circle', color: '#10b981', label: 'Done' };
  if (status === 'partial') return { icon: 'pending', color: '#f59e0b', label: 'In Progress' };
  return { icon: 'cancel', color: '#ef4444', label: 'Not Started' };
}

export default function CapabilityReadiness() {
  const [selected, setSelected] = useState<Capability>(CAPABILITIES[0]);

  const metCount = selected.prerequisites.filter(p => p.status === 'met').length;
  const totalCount = selected.prerequisites.length;

  const headerContent = (
    <>
      <Typography variant="h6" sx={{ fontSize: 14, whiteSpace: 'nowrap' }}>Capability Readiness</Typography>
      <Chip label="Intel — Folsom Campus" size="small" sx={{ ml: 0.5, fontSize: 11, bgcolor: '#eff6ff', color: '#3b82f6', fontWeight: 600, border: '1px solid #bfdbfe', display: { xs: 'none', sm: 'flex' } }} />
      <Box sx={{ flex: 1 }} />
    </>
  );

  return (
    <Layout headerContent={headerContent}>
      <Box sx={{ display: 'flex', flex: 1, overflow: 'hidden' }}>
        {/* Left: Capability List */}
        <Box sx={{
          width: { xs: 260, md: 300 }, flexShrink: 0,
          borderRight: '1px solid #e2e8f0', bgcolor: '#fafbfc',
          overflowY: 'auto', display: 'flex', flexDirection: 'column',
        }}>
          <Box sx={{ p: 2, pb: 1 }}>
            <Typography sx={{ fontSize: 13, fontWeight: 600, color: '#334155', mb: 0.5 }}>
              <span className="material-icons" style={{ fontSize: 16, verticalAlign: 'text-bottom', marginRight: 4 }}>flag</span>
              {' '}What do you want to do?
            </Typography>
            <Typography sx={{ fontSize: 11, color: '#94a3b8' }}>
              Pick a capability to see what's needed
            </Typography>
          </Box>

          {CATEGORIES.map(cat => {
            const catCaps = CAPABILITIES.filter(c => c.category === cat.key);
            return (
              <Box key={cat.key}>
                <Box sx={{ px: 2, pt: 1.5, pb: 0.5, display: 'flex', alignItems: 'center', gap: 0.5 }}>
                  <span className="material-icons" style={{ fontSize: 14, color: '#94a3b8' }}>{cat.icon}</span>
                  <Typography sx={{ fontSize: 10, fontWeight: 700, color: '#94a3b8', textTransform: 'uppercase', letterSpacing: 0.5 }}>
                    {cat.label}
                  </Typography>
                </Box>
                <List disablePadding dense>
                  {catCaps.map(cap => {
                    const active = selected.key === cap.key;
                    const statusColor = cap.status === 'ready' ? '#10b981' : cap.status === 'partial' ? '#f59e0b' : '#ef4444';
                    return (
                      <ListItem key={cap.key} disablePadding>
                        <ListItemButton
                          onClick={() => setSelected(cap)}
                          sx={{
                            py: 0.8, px: 2, mx: 0.5, borderRadius: 1,
                            bgcolor: active ? '#eff6ff' : 'transparent',
                            borderLeft: active ? '3px solid #3b82f6' : '3px solid transparent',
                            '&:hover': { bgcolor: active ? '#eff6ff' : '#f1f5f9' },
                          }}
                        >
                          <ListItemIcon sx={{ minWidth: 28 }}>
                            <span className="material-icons" style={{ fontSize: 18, color: active ? '#3b82f6' : '#6b7280' }}>{cap.icon}</span>
                          </ListItemIcon>
                          <ListItemText
                            primary={cap.title}
                            primaryTypographyProps={{ fontSize: 12, fontWeight: active ? 600 : 400, color: active ? '#1e40af' : '#334155' }}
                          />
                          <Box sx={{ width: 8, height: 8, borderRadius: '50%', bgcolor: statusColor, flexShrink: 0, ml: 0.5 }} />
                        </ListItemButton>
                      </ListItem>
                    );
                  })}
                </List>
              </Box>
            );
          })}
        </Box>

        {/* Right: Detail */}
        <Box sx={{ flex: 1, overflowY: 'auto', p: { xs: 2, md: 3 } }}>
          <Box sx={{ maxWidth: 800, mx: 'auto' }}>
            {/* Header */}
            <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 2.5, mb: 3 }}>
              <ScoreRing value={selected.readiness} size={100} label="READY" />
              <Box sx={{ flex: 1 }}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 0.5, flexWrap: 'wrap' }}>
                  <span className="material-icons" style={{ fontSize: 24, color: scoreColor(selected.readiness) }}>{selected.icon}</span>
                  <Typography variant="h5" sx={{ fontWeight: 700, color: '#0f172a' }}>{selected.title}</Typography>
                </Box>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                  <Chip
                    label={CATEGORIES.find(c => c.key === selected.category)?.label ?? ''}
                    size="small"
                    sx={{ fontSize: 10, bgcolor: '#f1f5f9', color: '#64748b' }}
                  />
                  <Chip
                    label={selected.status === 'ready' ? 'Ready' : selected.status === 'partial' ? 'Partially Ready' : 'Blocked'}
                    size="small"
                    sx={{
                      fontSize: 10, fontWeight: 600,
                      bgcolor: selected.status === 'ready' ? '#ecfdf5' : selected.status === 'partial' ? '#fffbeb' : '#fef2f2',
                      color: selected.status === 'ready' ? '#10b981' : selected.status === 'partial' ? '#f59e0b' : '#ef4444',
                    }}
                  />
                </Box>
                <Typography sx={{ fontSize: 14, color: '#6b7280', lineHeight: 1.6 }}>{selected.description}</Typography>
              </Box>
            </Box>

            <Divider sx={{ mb: 3 }} />

            {/* Prerequisites */}
            <Typography sx={{ fontSize: 15, fontWeight: 700, color: '#0f172a', mb: 0.5 }}>
              What's Required
            </Typography>
            <Typography sx={{ fontSize: 12, color: '#94a3b8', mb: 2 }}>
              {metCount}/{totalCount} prerequisites met — {metCount === totalCount ? 'all done!' : `${totalCount - metCount} remaining`}
            </Typography>

            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 3 }}>
              <LinearProgress
                variant="determinate"
                value={(metCount / totalCount) * 100}
                sx={{ flex: 1, height: 8, borderRadius: 4, bgcolor: '#f1f5f9', '& .MuiLinearProgress-bar': { bgcolor: scoreColor(selected.readiness), borderRadius: 4 } }}
              />
              <Typography sx={{ fontSize: 12, fontWeight: 600, color: scoreColor(selected.readiness) }}>
                {Math.round((metCount / totalCount) * 100)}%
              </Typography>
            </Box>

            <Grid container spacing={2} sx={{ mb: 3 }}>
              {selected.prerequisites.map(p => {
                const pi = prereqIcon(p.status);
                return (
                  <Grid item xs={12} sm={6} key={p.name}>
                    <Paper sx={{
                      p: 2, height: '100%',
                      borderLeft: `3px solid ${pi.color}`,
                      bgcolor: p.status === 'met' ? '#f0fdf4' : p.status === 'partial' ? '#fffbeb' : '#fff',
                    }}>
                      <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 1 }}>
                        <span className="material-icons" style={{ fontSize: 20, color: pi.color, marginTop: 1 }}>{pi.icon}</span>
                        <Box sx={{ flex: 1 }}>
                          <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 0.5 }}>
                            <Typography sx={{ fontSize: 13, fontWeight: 600, color: '#334155' }}>{p.name}</Typography>
                            <Chip label={pi.label} size="small" sx={{
                              fontSize: 9, height: 18, fontWeight: 600,
                              bgcolor: p.status === 'met' ? '#ecfdf5' : p.status === 'partial' ? '#fffbeb' : '#fef2f2',
                              color: pi.color,
                            }} />
                          </Box>
                          <Typography sx={{ fontSize: 12, color: '#6b7280' }}>{p.detail}</Typography>
                        </Box>
                      </Box>
                    </Paper>
                  </Grid>
                );
              })}
            </Grid>

            {/* Blockers */}
            {selected.blockers.length > 0 && (
              <Paper sx={{ p: 2, mb: 3, bgcolor: '#fef2f2', border: '1px solid #fecaca' }}>
                <Typography sx={{ fontSize: 13, fontWeight: 700, color: '#dc2626', mb: 1.5, display: 'flex', alignItems: 'center', gap: 0.5 }}>
                  <span className="material-icons" style={{ fontSize: 16 }}>block</span>
                  Blockers preventing full readiness
                </Typography>
                {selected.blockers.map((b, i) => (
                  <Box key={i} sx={{ display: 'flex', alignItems: 'flex-start', gap: 1, mb: i < selected.blockers.length - 1 ? 1 : 0 }}>
                    <span className="material-icons" style={{ fontSize: 14, color: '#ef4444', marginTop: 2 }}>warning</span>
                    <Typography sx={{ fontSize: 12, color: '#334155', lineHeight: 1.5 }}>{b}</Typography>
                  </Box>
                ))}
              </Paper>
            )}

            {/* What to do next */}
            {selected.prerequisites.some(p => p.status !== 'met') && (
              <>
                <Typography sx={{ fontSize: 15, fontWeight: 700, color: '#0f172a', mb: 0.5 }}>
                  What To Do Next
                </Typography>
                <Typography sx={{ fontSize: 12, color: '#94a3b8', mb: 2 }}>
                  Complete these steps to unlock this capability
                </Typography>

                {selected.prerequisites.filter(p => p.status !== 'met').map((p, i) => (
                  <Paper key={p.name} sx={{ p: 2, mb: 1.5, display: 'flex', alignItems: 'center', gap: 2, cursor: 'pointer', '&:hover': { boxShadow: '0 2px 8px rgba(0,0,0,0.06)' } }}>
                    <Box sx={{
                      width: 28, height: 28, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center',
                      bgcolor: p.status === 'partial' ? '#fef3c7' : '#fee2e2',
                      color: p.status === 'partial' ? '#d97706' : '#dc2626',
                      fontSize: 13, fontWeight: 700, flexShrink: 0,
                    }}>
                      {i + 1}
                    </Box>
                    <Box sx={{ flex: 1 }}>
                      <Typography sx={{ fontSize: 13, fontWeight: 600, color: '#334155' }}>
                        {p.status === 'partial' ? `Complete: ${p.name}` : `Set up: ${p.name}`}
                      </Typography>
                      <Typography sx={{ fontSize: 11, color: '#94a3b8' }}>{p.detail}</Typography>
                    </Box>
                    <span className="material-icons" style={{ fontSize: 18, color: '#cbd5e1' }}>chevron_right</span>
                  </Paper>
                ))}
              </>
            )}

            {/* All done state */}
            {selected.prerequisites.every(p => p.status === 'met') && selected.blockers.length === 0 && (
              <Paper sx={{ p: 3, textAlign: 'center', bgcolor: '#f0fdf4', border: '1px solid #bbf7d0' }}>
                <span className="material-icons" style={{ fontSize: 40, color: '#10b981' }}>verified</span>
                <Typography sx={{ fontSize: 16, fontWeight: 700, color: '#065f46', mt: 1 }}>
                  This capability is fully ready
                </Typography>
                <Typography sx={{ fontSize: 13, color: '#6b7280', mt: 0.5 }}>
                  All prerequisites have been met. This feature is available for use.
                </Typography>
              </Paper>
            )}
          </Box>
        </Box>
      </Box>
    </Layout>
  );
}
