import { Box, Typography, Chip } from '@mui/material';
import { impactColor } from '../theme/helpers';

interface Props {
  title: string;
  impact: string;
  urgency: string;
  effort: string;
  delta: number;
  page: string;
  onClick?: () => void;
}

export default function RecommendationCard({ title, impact, urgency, effort, delta, page, onClick }: Props) {
  return (
    <Box onClick={onClick} sx={{
      display: 'flex', alignItems: 'center', gap: 1.5, p: 1.5, borderRadius: 1,
      border: '1px solid #e2e8f0', mb: 1, cursor: onClick ? 'pointer' : 'default',
      '&:hover': { bgcolor: '#f8fafc' },
    }}>
      <span className="material-icons" style={{
        fontSize: 18,
        color: urgency === 'critical' ? '#ef4444' : urgency === 'high' ? '#f59e0b' : '#6b7280',
      }}>
        {urgency === 'critical' ? 'local_fire_department' : urgency === 'high' ? 'bolt' : 'schedule'}
      </span>
      <Box sx={{ flex: 1 }}>
        <Typography sx={{ fontSize: 12, fontWeight: 500, color: '#334155' }}>{title}</Typography>
        <Box sx={{ display: 'flex', gap: 0.8, mt: 0.5, alignItems: 'center' }}>
          <Chip label={impact} size="small" sx={{ fontSize: 9, height: 16, bgcolor: impactColor(impact) + '18', color: impactColor(impact), textTransform: 'uppercase', fontWeight: 600 }} />
          <Chip label={effort} size="small" sx={{ fontSize: 9, height: 16, bgcolor: '#f1f5f9', color: '#64748b' }} />
          <Typography sx={{ fontSize: 10, color: '#94a3b8' }}>→ {page}</Typography>
        </Box>
      </Box>
      <Chip label={`+${delta}pts`} size="small" sx={{ fontSize: 11, fontWeight: 700, bgcolor: '#ecfdf5', color: '#10b981' }} />
    </Box>
  );
}
