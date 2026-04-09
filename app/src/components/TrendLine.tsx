import { Box } from '@mui/material';

interface Props {
  data: number[];
  labels: string[];
  width?: number;
  height?: number;
}

export default function TrendLine({ data, labels, width = 200, height = 50 }: Props) {
  const max = 100;
  const pts = data.map((v, i) => `${(i / (data.length - 1)) * width},${height - (v / max) * height}`).join(' ');

  return (
    <Box sx={{ display: 'inline-block' }}>
      <svg width={width} height={height + 20} style={{ overflow: 'visible' }}>
        <polyline points={pts} fill="none" stroke="#3b82f6" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        {data.map((v, i) => {
          const x = (i / (data.length - 1)) * width;
          const y = height - (v / max) * height;
          return (
            <g key={i}>
              <circle cx={x} cy={y} r="3" fill="#3b82f6" />
              <text x={x} y={height + 14} textAnchor="middle" fontSize="9" fill="#94a3b8">{labels[i]}</text>
            </g>
          );
        })}
      </svg>
    </Box>
  );
}
