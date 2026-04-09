import { useState, useEffect } from 'react';
import {
  Typography, Paper, Box, Chip, IconButton, Menu, MenuItem,
  List, ListItem, ListItemButton, ListItemIcon, ListItemText,
  Dialog, DialogTitle, DialogContent, DialogContentText, DialogActions, Button, Divider,
} from '@mui/material';
import { useNavigate } from 'react-router-dom';
import Layout from '../components/Layout';
import {
  getVisibleMockups, updateMockupStatus, deleteMockup, resetRegistry,
  CATEGORIES, type MockupEntry, type MockupStatus,
} from '../data/mockupRegistry';
import { useSession } from '../App';

const statusConfig: Record<MockupStatus, { label: string; icon: string; color: string; bgcolor: string }> = {
  enabled: { label: 'Enabled', icon: 'visibility', color: '#10b981', bgcolor: '#ecfdf5' },
  draft: { label: 'Draft', icon: 'edit_note', color: '#f59e0b', bgcolor: '#fffbeb' },
  disabled: { label: 'Disabled', icon: 'visibility_off', color: '#94a3b8', bgcolor: '#f1f5f9' },
};

export default function Home() {
  const navigate = useNavigate();
  const { isAdminView } = useSession();
  const [mockups, setMockups] = useState(() => getVisibleMockups(isAdminView));
  const [menuAnchor, setMenuAnchor] = useState<null | HTMLElement>(null);
  const [menuTarget, setMenuTarget] = useState<MockupEntry | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<MockupEntry | null>(null);

  useEffect(() => { setMockups(getVisibleMockups(isAdminView)); }, [isAdminView]);
  const refresh = () => setMockups(getVisibleMockups(isAdminView));

  const handleStatus = (id: string, status: MockupStatus) => {
    updateMockupStatus(id, status);
    refresh();
    setMenuAnchor(null);
    setMenuTarget(null);
  };

  const handleDelete = () => {
    if (deleteTarget) {
      deleteMockup(deleteTarget.id);
      refresh();
      setDeleteTarget(null);
    }
  };

  const handleReset = () => {
    resetRegistry();
    refresh();
  };

  const grouped = CATEGORIES.map(cat => ({
    ...cat,
    items: mockups.filter(m => m.category === cat.key),
  })).filter(g => g.items.length > 0);

  const headerContent = (
    <>
      <Typography variant="h6" sx={{ fontSize: 14, whiteSpace: 'nowrap' }}>
        {isAdminView ? 'Manage Mockups' : 'Mockups'}
      </Typography>
      {isAdminView && (
        <Chip label="Admin" size="small" sx={{ ml: 1, fontSize: 10, height: 20, bgcolor: '#7c3aed', color: '#fff', fontWeight: 700 }} />
      )}
      <Box sx={{ flex: 1 }} />
      {isAdminView && (
        <Button size="small" onClick={handleReset} sx={{ fontSize: 11, textTransform: 'none', color: '#94a3b8' }}
          startIcon={<span className="material-icons" style={{ fontSize: 14 }}>restart_alt</span>}>
          Reset
        </Button>
      )}
    </>
  );

  return (
    <Layout headerContent={headerContent}>
      <Box sx={{ p: { xs: 2, md: 3 }, maxWidth: 800, mx: 'auto', width: '100%' }}>

        {/* Greeting */}
        <Paper sx={{ p: 3, mb: 3, bgcolor: isAdminView ? '#faf5ff' : '#f0f9ff', border: isAdminView ? '1px solid #e9d5ff' : '1px solid #bae6fd' }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
            <span className="material-icons" style={{ fontSize: 22, color: isAdminView ? '#7c3aed' : '#3b82f6' }}>
              {isAdminView ? 'admin_panel_settings' : 'dashboard'}
            </span>
            <Typography sx={{ fontSize: 16, fontWeight: 700, color: '#0f172a' }}>
              {isAdminView ? 'Mockup Management' : 'Available Mockups'}
            </Typography>
          </Box>
          <Typography sx={{ fontSize: 13, color: '#6b7280' }}>
            {isAdminView
              ? 'Manage which mockups are visible to clients. Enable, disable, or keep as draft.'
              : 'Browse through the mockups prepared for you.'}
          </Typography>
        </Paper>

        {/* Mockup groups */}
        {grouped.map(group => (
          <Box key={group.key} sx={{ mb: 3 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5, mb: 1 }}>
              <span className="material-icons" style={{ fontSize: 16, color: '#94a3b8' }}>{group.icon}</span>
              <Typography sx={{ fontSize: 12, fontWeight: 700, color: '#94a3b8', textTransform: 'uppercase', letterSpacing: 0.5 }}>
                {group.label}
              </Typography>
              <Chip label={group.items.length} size="small" sx={{ fontSize: 10, height: 18, bgcolor: '#f1f5f9', color: '#64748b' }} />
            </Box>
            <Paper sx={{ overflow: 'hidden' }}>
              <List disablePadding>
                {group.items.map((m, i) => {
                  const sc = statusConfig[m.status];
                  return (
                    <ListItem
                      key={m.id}
                      disablePadding
                      divider={i < group.items.length - 1}
                      secondaryAction={isAdminView ? (
                        <IconButton
                          size="small"
                          onClick={(e) => { setMenuAnchor(e.currentTarget); setMenuTarget(m); }}
                        >
                          <span className="material-icons" style={{ fontSize: 18, color: '#94a3b8' }}>more_vert</span>
                        </IconButton>
                      ) : undefined}
                    >
                      <ListItemButton onClick={() => navigate(m.path)} sx={{ px: 2, py: 1.5 }}>
                        <ListItemIcon sx={{ minWidth: 40, color: '#3b82f6' }}>
                          <span className="material-icons">{m.icon}</span>
                        </ListItemIcon>
                        <ListItemText
                          primary={
                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                              <Typography sx={{ fontSize: 14, fontWeight: 500, color: m.status === 'disabled' ? '#94a3b8' : '#334155' }}>
                                {m.title}
                              </Typography>
                              {isAdminView && (
                                <Chip
                                  icon={<span className="material-icons" style={{ fontSize: 12, color: sc.color, marginLeft: 4 }}>{sc.icon}</span>}
                                  label={sc.label}
                                  size="small"
                                  sx={{ fontSize: 10, height: 20, fontWeight: 600, bgcolor: sc.bgcolor, color: sc.color }}
                                />
                              )}
                            </Box>
                          }
                          secondary={m.subtitle}
                          secondaryTypographyProps={{ fontSize: 12, color: '#94a3b8' }}
                        />
                      </ListItemButton>
                    </ListItem>
                  );
                })}
              </List>
            </Paper>
          </Box>
        ))}

        {mockups.length === 0 && (
          <Paper sx={{ p: 4, textAlign: 'center' }}>
            <span className="material-icons" style={{ fontSize: 40, color: '#cbd5e1' }}>inbox</span>
            <Typography sx={{ fontSize: 14, color: '#94a3b8', mt: 1 }}>
              {isAdminView ? 'No mockups yet. They will appear here as you build them.' : 'No mockups available yet.'}
            </Typography>
          </Paper>
        )}
      </Box>

      {/* Admin context menu */}
      <Menu
        anchorEl={menuAnchor}
        open={!!menuAnchor}
        onClose={() => { setMenuAnchor(null); setMenuTarget(null); }}
        slotProps={{ paper: { sx: { minWidth: 180, border: '1px solid #e2e8f0', boxShadow: '0 4px 12px rgba(0,0,0,0.08)' } } }}
      >
        {menuTarget && menuTarget.status !== 'enabled' && (
          <MenuItem onClick={() => handleStatus(menuTarget.id, 'enabled')} sx={{ fontSize: 13, py: 1 }}>
            <span className="material-icons" style={{ fontSize: 16, marginRight: 8, color: '#10b981' }}>visibility</span>
            Enable — visible to client
          </MenuItem>
        )}
        {menuTarget && menuTarget.status !== 'draft' && (
          <MenuItem onClick={() => handleStatus(menuTarget.id, 'draft')} sx={{ fontSize: 13, py: 1 }}>
            <span className="material-icons" style={{ fontSize: 16, marginRight: 8, color: '#f59e0b' }}>edit_note</span>
            Draft — admin only
          </MenuItem>
        )}
        {menuTarget && menuTarget.status !== 'disabled' && (
          <MenuItem onClick={() => handleStatus(menuTarget.id, 'disabled')} sx={{ fontSize: 13, py: 1 }}>
            <span className="material-icons" style={{ fontSize: 16, marginRight: 8, color: '#94a3b8' }}>visibility_off</span>
            Disable — hidden but kept
          </MenuItem>
        )}
        <Divider />
        <MenuItem onClick={() => { setMenuAnchor(null); setDeleteTarget(menuTarget); }} sx={{ fontSize: 13, py: 1, color: '#ef4444' }}>
          <span className="material-icons" style={{ fontSize: 16, marginRight: 8 }}>delete</span>
          Delete permanently
        </MenuItem>
      </Menu>

      {/* Delete confirmation dialog */}
      <Dialog open={!!deleteTarget} onClose={() => setDeleteTarget(null)}>
        <DialogTitle sx={{ fontSize: 16, fontWeight: 600 }}>Delete mockup?</DialogTitle>
        <DialogContent>
          <DialogContentText sx={{ fontSize: 13 }}>
            This will permanently remove <strong>{deleteTarget?.title}</strong>. This cannot be undone.
            You can use "Reset" to restore defaults.
          </DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setDeleteTarget(null)} sx={{ fontSize: 12, textTransform: 'none' }}>Cancel</Button>
          <Button onClick={handleDelete} color="error" variant="contained" sx={{ fontSize: 12, textTransform: 'none' }}>Delete</Button>
        </DialogActions>
      </Dialog>
    </Layout>
  );
}
