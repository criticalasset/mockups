import { forwardRef, type ReactNode } from 'react';
import { Dialog, DialogTitle, DialogContent, Slide, IconButton, Typography } from '@mui/material';
import type { TransitionProps } from '@mui/material/transitions';

const SlideLeft = forwardRef(function SlideLeft(
  props: TransitionProps & { children: React.ReactElement },
  ref: React.Ref<unknown>,
) {
  return <Slide direction="left" ref={ref} {...props} />;
});

interface Props {
  open: boolean;
  onClose: () => void;
  title: string;
  children: ReactNode;
}

export default function RightSideModal({ open, onClose, title, children }: Props) {
  return (
    <Dialog
      open={open}
      onClose={onClose}
      TransitionComponent={SlideLeft}
      keepMounted
      PaperProps={{
        sx: {
          position: 'fixed', right: 0, top: 0, m: 0,
          width: { xs: '100vw', sm: 400, md: 500 },
          maxWidth: '100vw', height: '100vh', maxHeight: '100vh',
          borderRadius: 0, boxShadow: 8,
        },
      }}
      sx={{ '& .MuiBackdrop-root': { bgcolor: 'rgba(0,0,0,0.3)' } }}
    >
      <DialogTitle sx={{
        fontWeight: 700, fontSize: 16, color: '#334155',
        borderBottom: '1px solid', borderColor: 'divider',
        display: 'flex', justifyContent: 'space-between', alignItems: 'center',
        py: 1.5, px: 3,
      }}>
        <Typography sx={{ fontWeight: 700, fontSize: 16, color: '#334155' }}>{title}</Typography>
        <IconButton size="small" onClick={onClose}>
          <span className="material-icons" style={{ fontSize: 20 }}>close</span>
        </IconButton>
      </DialogTitle>
      <DialogContent sx={{ flex: 1, overflow: 'auto', p: 3 }}>
        {children}
      </DialogContent>
    </Dialog>
  );
}
