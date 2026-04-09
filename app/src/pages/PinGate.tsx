import { useState } from 'react';
import { Box, Typography, TextField, Button, Paper, Avatar } from '@mui/material';

const PINS: Record<string, 'admin' | 'client'> = {
  '7766': 'admin',
  '4040': 'client',
};

export default function PinGate({ onUnlock }: { onUnlock: (role: 'admin' | 'client') => void }) {
  const [pin, setPin] = useState('');
  const [error, setError] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const role = PINS[pin];
    if (role) {
      sessionStorage.setItem('mockups_unlocked', '1');
      sessionStorage.setItem('mockups_role', role);
      onUnlock(role);
    } else {
      setError(true);
      setPin('');
    }
  };

  return (
    <Box sx={{
      minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center',
      bgcolor: '#0a0a0a',
      backgroundImage: 'radial-gradient(circle at 50% 50%, rgba(59,130,246,0.08) 0%, transparent 60%)',
    }}>
      <Paper sx={{
        p: { xs: 3, sm: 5 }, width: { xs: '90vw', sm: 380 }, maxWidth: 380, textAlign: 'center',
        border: '1px solid #1e293b', bgcolor: '#0f172a', boxShadow: '0 8px 32px rgba(0,0,0,0.4)',
      }}>
        <Avatar sx={{ bgcolor: '#3b82f6', width: 48, height: 48, fontSize: 18, mx: 'auto', mb: 2 }}>CA</Avatar>
        <Typography sx={{ fontSize: 20, fontWeight: 700, color: '#f1f5f9', mb: 0.5 }}>
          CriticalAsset
        </Typography>
        <Typography sx={{ fontSize: 13, color: '#64748b', mb: 3 }}>
          Enter PIN to view mockups
        </Typography>
        <form onSubmit={handleSubmit}>
          <TextField
            value={pin}
            onChange={(e) => { setPin(e.target.value); setError(false); }}
            type="password"
            placeholder="Enter PIN"
            autoFocus
            fullWidth
            inputProps={{ maxLength: 4, style: { textAlign: 'center', letterSpacing: 12, fontSize: 24, fontWeight: 700 } }}
            error={error}
            helperText={error ? 'Incorrect PIN' : ' '}
            sx={{
              mb: 2,
              '& .MuiOutlinedInput-root': {
                bgcolor: '#1e293b', color: '#f1f5f9',
                '& fieldset': { borderColor: error ? '#ef4444' : '#334155' },
                '&:hover fieldset': { borderColor: '#3b82f6' },
                '&.Mui-focused fieldset': { borderColor: '#3b82f6' },
              },
              '& .MuiFormHelperText-root': { textAlign: 'center' },
            }}
          />
          <Button type="submit" variant="contained" fullWidth disabled={pin.length < 4}
            sx={{ py: 1.2, fontSize: 14, fontWeight: 600, textTransform: 'none' }}>
            Unlock
          </Button>
        </form>
      </Paper>
    </Box>
  );
}
