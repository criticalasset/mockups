import { Box, Typography, Paper } from '@mui/material';

interface Phase {
  label: string;
  icon: string;
  status: 'complete' | 'partial' | 'not_started';
  detail: string;
  description?: string;
  items?: { name: string; status: string }[];
}

interface Props {
  phases: Phase[];
  onPhaseClick?: (phase: Phase) => void;
}

export default function PhaseStepper({ phases, onPhaseClick }: Props) {
  const statusColor = (s: string) => s === 'complete' ? '#10b981' : s === 'partial' ? '#f59e0b' : '#cbd5e1';
  const statusBg = (s: string) => s === 'complete' ? '#ecfdf5' : s === 'partial' ? '#fffbeb' : '#f8fafc';

  return (
    <Paper sx={{ p: 2, mb: 3 }}>
      <Typography sx={{ fontSize: 12, fontWeight: 600, color: '#334155', mb: 1.5, textTransform: 'uppercase', letterSpacing: 0.5 }}>
        Onboarding Progress
      </Typography>
      <Box sx={{ display: 'flex', alignItems: 'flex-start' }}>
        {phases.map((p, i) => (
          <Box key={p.label} sx={{ display: 'contents' }}>
            <Box
              onClick={() => onPhaseClick?.(p)}
              sx={{ flex: 1, textAlign: 'center', cursor: onPhaseClick ? 'pointer' : 'default', '&:hover .phase-circle': onPhaseClick ? { transform: 'scale(1.1)', boxShadow: `0 0 0 4px ${statusColor(p.status)}25` } : {} }}
            >
              <Box className="phase-circle" sx={{
                width: 40, height: 40, borderRadius: '50%', mx: 'auto', mb: 0.5,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                bgcolor: statusBg(p.status), border: `2px solid ${statusColor(p.status)}`,
                transition: 'transform 0.2s, box-shadow 0.2s',
              }}>
                <span className="material-icons" style={{ fontSize: 20, color: statusColor(p.status) }}>
                  {p.status === 'complete' ? 'check' : p.icon}
                </span>
              </Box>
              <Typography sx={{ fontSize: 11, fontWeight: 600, color: '#334155' }}>{p.label}</Typography>
              <Typography sx={{ fontSize: 10, color: '#94a3b8' }}>{p.detail}</Typography>
            </Box>
            {i < phases.length - 1 && (
              <Box sx={{ flex: 0.5, display: 'flex', alignItems: 'center', pt: 2.5 }}>
                <Box sx={{ height: 2, width: '100%', bgcolor: p.status === 'complete' ? '#10b981' : '#e2e8f0', borderRadius: 1 }} />
              </Box>
            )}
          </Box>
        ))}
      </Box>
    </Paper>
  );
}
