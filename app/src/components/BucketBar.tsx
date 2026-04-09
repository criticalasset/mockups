import { Box, Typography, LinearProgress, Chip, Tooltip } from '@mui/material';
import { scoreColor } from '../theme/helpers';

interface Props {
  name: string;
  pct: number;
  filled: number;
  total: number;
  source: string;
  fields: string[];
  onClick?: () => void;
}

export default function BucketBar({ name, pct, filled, total, source, fields, onClick }: Props) {
  return (
    <Box onClick={onClick} sx={{ mb: 1.5, cursor: onClick ? 'pointer' : 'default', borderRadius: 1, mx: -0.5, px: 0.5, '&:hover': onClick ? { bgcolor: '#f8fafc' } : {} }}>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 0.3 }}>
        <Tooltip title={`Source: ${source}`} arrow placement="top">
          <Typography sx={{ fontSize: 12, fontWeight: 500, color: '#334155', cursor: 'help', borderBottom: '1px dashed #cbd5e1' }}>{name}</Typography>
        </Tooltip>
        <Box sx={{ display: 'flex', gap: 1, alignItems: 'center' }}>
          <Typography sx={{ fontSize: 11, color: '#94a3b8' }}>{filled}/{total}</Typography>
          <Typography sx={{ fontSize: 12, fontWeight: 600, color: scoreColor(pct) }}>{pct}%</Typography>
        </Box>
      </Box>
      <LinearProgress variant="determinate" value={pct} sx={{
        bgcolor: '#f1f5f9',
        '& .MuiLinearProgress-bar': { bgcolor: scoreColor(pct), borderRadius: 4 },
      }} />
      <Box sx={{ display: 'flex', gap: 0.5, mt: 0.5, flexWrap: 'wrap' }}>
        {fields.map(f => (
          <Chip key={f} label={f} size="small" sx={{ fontSize: 9, height: 16, bgcolor: '#f1f5f9', color: '#64748b', fontFamily: 'monospace' }} />
        ))}
      </Box>
    </Box>
  );
}
