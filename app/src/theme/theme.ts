import { createTheme } from '@mui/material/styles';

const theme = createTheme({
  palette: {
    mode: 'light',
    primary: { main: '#3b82f6' },
    secondary: { main: '#743ee4' },
    success: { main: '#10b981' },
    warning: { main: '#f59e0b' },
    error: { main: '#ef4444' },
    text: { primary: '#334155', secondary: '#6b7280' },
    background: { default: '#f5f8ff', paper: '#ffffff' },
    divider: '#e2e8f0',
  },
  typography: {
    fontFamily: 'Inter, sans-serif',
    fontSize: 14,
    h5: { fontSize: 18, fontWeight: 700, color: '#334155' },
    h6: { fontSize: 14, fontWeight: 600, color: '#6b7280' },
    body1: { fontSize: 14, color: '#6b7280' },
    body2: { fontSize: 12, color: '#6b7280' },
  },
  shape: { borderRadius: 8 },
  components: {
    MuiPaper: {
      styleOverrides: {
        root: { boxShadow: '0 2px 6px rgba(0,0,0,0.05)', border: '1px solid #e2e8f0' },
      },
    },
    MuiLinearProgress: {
      styleOverrides: { root: { height: 8, borderRadius: 4 } },
    },
  },
});

export default theme;
