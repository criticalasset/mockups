import { Box, Typography } from '@mui/material';
import { severityColor, severityIcon } from '../theme/helpers';

interface Props {
  severity: string;
  title: string;
  description: string;
  action?: string;
  onClick?: () => void;
}

export default function BlockerCard({ severity, title, description, action, onClick }: Props) {
  return (
    <Box onClick={onClick} sx={{
      display: 'flex', gap: 1, p: 1.5, borderRadius: 1, mb: 1,
      bgcolor: severity === 'critical' ? '#fef2f2' : severity === 'major' ? '#fff7ed' : '#eff6ff',
      cursor: onClick ? 'pointer' : 'default',
      '&:hover': onClick ? { opacity: 0.85 } : {},
    }}>
      <span className="material-icons" style={{ fontSize: 18, color: severityColor(severity), marginTop: 2 }}>{severityIcon(severity)}</span>
      <Box sx={{ flex: 1 }}>
        <Typography sx={{ fontSize: 12, fontWeight: 600, color: '#334155' }}>{title}</Typography>
        <Typography sx={{ fontSize: 11, color: '#6b7280', mt: 0.3 }}>{description}</Typography>
        {action && (
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5, mt: 0.5 }}>
            <span className="material-icons" style={{ fontSize: 12, color: '#3b82f6' }}>open_in_new</span>
            <Typography sx={{ fontSize: 10, color: '#3b82f6', fontWeight: 500 }}>{action}</Typography>
          </Box>
        )}
      </Box>
    </Box>
  );
}
