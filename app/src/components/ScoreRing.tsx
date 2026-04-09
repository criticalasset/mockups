import { Box, Typography } from '@mui/material';
import { scoreColor } from '../theme/helpers';

interface Props {
  value: number;
  size?: number;
  strokeWidth?: number;
  label?: string;
}

export default function ScoreRing({ value, size = 120, strokeWidth = 10, label }: Props) {
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (value / 100) * circumference;
  const color = scoreColor(value);

  return (
    <Box sx={{ position: 'relative', width: size, height: size, flexShrink: 0 }}>
      <svg width={size} height={size} style={{ transform: 'rotate(-90deg)' }}>
        <circle cx={size / 2} cy={size / 2} r={radius} fill="none" stroke="#e2e8f0" strokeWidth={strokeWidth} />
        <circle cx={size / 2} cy={size / 2} r={radius} fill="none" stroke={color} strokeWidth={strokeWidth}
          strokeDasharray={circumference} strokeDashoffset={offset} strokeLinecap="round"
          style={{ transition: 'stroke-dashoffset 1s ease' }} />
      </svg>
      <Box sx={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
        <Typography sx={{ fontSize: size * 0.25, fontWeight: 700, color, lineHeight: 1 }}>{value}%</Typography>
        {label && <Typography sx={{ fontSize: 10, color: '#6b7280', mt: 0.3, textTransform: 'uppercase', letterSpacing: 1 }}>{label}</Typography>}
      </Box>
    </Box>
  );
}
