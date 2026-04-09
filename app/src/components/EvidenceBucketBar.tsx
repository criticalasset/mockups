import { Box, Typography, LinearProgress, Chip } from '@mui/material';
import { scoreColor } from '../theme/helpers';

interface Props {
  name: string;
  weight: number;
  pct: number;
  present: number;
  missing: number;
  verified: number;
}

export default function EvidenceBucketBar({ name, weight, pct, present, missing, verified }: Props) {
  return (
    <Box sx={{ mb: 1.5 }}>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 0.3 }}>
        <Typography sx={{ fontSize: 12, fontWeight: 500, color: '#334155' }}>{name}</Typography>
        <Box sx={{ display: 'flex', gap: 1, alignItems: 'center' }}>
          <Typography sx={{ fontSize: 11, color: '#94a3b8' }}>{weight}% wt</Typography>
          <Typography sx={{ fontSize: 12, fontWeight: 600, color: scoreColor(pct) }}>{pct}%</Typography>
        </Box>
      </Box>
      <LinearProgress variant="determinate" value={pct} sx={{
        bgcolor: '#f1f5f9',
        '& .MuiLinearProgress-bar': { bgcolor: scoreColor(pct), borderRadius: 4 },
      }} />
      <Box sx={{ display: 'flex', gap: 1, mt: 0.5 }}>
        <Chip label={`${present} present`} size="small" sx={{ fontSize: 10, height: 18, bgcolor: '#ecfdf5', color: '#10b981' }} />
        <Chip label={`${missing} missing`} size="small" sx={{ fontSize: 10, height: 18, bgcolor: '#fef2f2', color: '#ef4444' }} />
        <Chip label={`${verified} verified`} size="small" sx={{ fontSize: 10, height: 18, bgcolor: '#eff6ff', color: '#3b82f6' }} />
      </Box>
    </Box>
  );
}
