import { useState, type ReactNode } from 'react';
import {
  Box, Avatar, Typography, Divider, List, ListItem, ListItemButton, ListItemIcon,
  ListItemText, IconButton, Menu, MenuItem, Tooltip, Chip, Collapse, useMediaQuery, useTheme,
} from '@mui/material';
import { useLocation, useNavigate } from 'react-router-dom';
import { getVisibleMockups, CATEGORIES, type MockupEntry } from '../data/mockupRegistry';
import { useSession } from '../App';

const SIDEBAR_EXPANDED = 260;
const SIDEBAR_COLLAPSED = 80;

interface Props {
  children: ReactNode;
  headerContent?: ReactNode;
}

const statusBadge: Record<string, { label: string; color: string; bgcolor: string }> = {
  enabled: { label: 'Live', color: '#10b981', bgcolor: '#ecfdf5' },
  draft: { label: 'Draft', color: '#f59e0b', bgcolor: '#fffbeb' },
  disabled: { label: 'Off', color: '#94a3b8', bgcolor: '#f1f5f9' },
};

export default function Layout({ children, headerContent }: Props) {
  const { isAdmin, isAdminView, viewMode, setViewMode, signOut: onSignOut } = useSession();
  const muiTheme = useTheme();
  const isMobile = useMediaQuery(muiTheme.breakpoints.down('lg'));
  const [isOpen, setIsOpen] = useState(false);
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [profileAnchor, setProfileAnchor] = useState<null | HTMLElement>(null);
  const [collapsedCats, setCollapsedCats] = useState<Record<string, boolean>>({});
  const location = useLocation();
  const navigate = useNavigate();

  const mockups = getVisibleMockups(isAdminView);
  const sideWidth = isCollapsed ? SIDEBAR_COLLAPSED : SIDEBAR_EXPANDED;

  const handleToggleSidebar = () => {
    if (isMobile) setIsOpen(!isOpen);
    else setIsCollapsed(!isCollapsed);
  };

  const handleNav = (path: string) => {
    navigate(path);
    if (isMobile) setIsOpen(false);
  };

  const toggleCat = (key: string) => {
    setCollapsedCats(prev => ({ ...prev, [key]: !prev[key] }));
  };

  const expanded = isMobile ? true : !isCollapsed;

  // Group mockups by category
  const grouped = CATEGORIES.map(cat => ({
    ...cat,
    items: mockups.filter(m => m.category === cat.key),
  })).filter(g => g.items.length > 0);

  // Uncategorized
  const catKeys = new Set(CATEGORIES.map(c => c.key));
  const uncategorized = mockups.filter(m => !catKeys.has(m.category));

  const renderMockupItem = (m: MockupEntry) => {
    const active = location.pathname === m.path;
    const badge = statusBadge[m.status];
    return (
      <ListItem key={m.id} disablePadding>
        <Tooltip title={expanded ? '' : m.title} placement="right" arrow>
          <ListItemButton onClick={() => handleNav(m.path)} sx={{
            borderRadius: 1, mb: 0.3,
            justifyContent: expanded ? 'flex-start' : 'center',
            px: expanded ? 2 : 0, minHeight: 38,
            bgcolor: active ? 'rgba(59,130,246,0.15)' : 'transparent',
            '&:hover': { bgcolor: active ? 'rgba(59,130,246,0.2)' : 'rgba(255,255,255,0.08)' },
          }}>
            <ListItemIcon sx={{ color: active ? '#3b82f6' : '#9ca3af', minWidth: expanded ? 32 : 'auto', justifyContent: 'center' }}>
              <span className="material-icons" style={{ fontSize: 18 }}>{m.icon}</span>
            </ListItemIcon>
            {expanded && (
              <>
                <ListItemText
                  primary={m.title}
                  primaryTypographyProps={{ fontSize: 12, color: active ? '#fff' : '#d1d5db', noWrap: true }}
                />
                {isAdminView && m.status !== 'enabled' && (
                  <Chip label={badge.label} size="small" sx={{
                    fontSize: 9, height: 18, fontWeight: 600, ml: 0.5,
                    bgcolor: badge.bgcolor, color: badge.color,
                  }} />
                )}
              </>
            )}
          </ListItemButton>
        </Tooltip>
      </ListItem>
    );
  };

  const sidebarContent = (
    <Box sx={{
      width: isMobile ? SIDEBAR_EXPANDED : sideWidth,
      height: '100%', bgcolor: '#000', color: '#fff',
      display: 'flex', flexDirection: 'column',
      transition: 'width 0.3s ease', overflow: 'hidden',
    }}>
      {/* Logo */}
      <Box sx={{
        p: expanded ? 2 : 1.5, display: 'flex', alignItems: 'center',
        gap: 1.5, justifyContent: expanded ? 'flex-start' : 'center',
        minHeight: 56,
      }}>
        <Avatar onClick={() => handleNav('/')} sx={{
          bgcolor: '#3b82f6', width: 32, height: 32, fontSize: 13, cursor: 'pointer',
        }}>CA</Avatar>
        {expanded && (
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <Typography onClick={() => handleNav('/')} sx={{
              color: '#fff', fontWeight: 600, fontSize: 13, cursor: 'pointer',
              '&:hover': { textDecoration: 'underline' },
            }}>
              Mockups
            </Typography>
            {isAdminView && (
              <Chip label="Admin" size="small" sx={{ fontSize: 9, height: 18, bgcolor: '#7c3aed', color: '#fff', fontWeight: 700 }} />
            )}
          </Box>
        )}
      </Box>
      <Divider sx={{ borderColor: 'rgba(255,255,255,0.1)' }} />

      {/* Nav Items grouped by category */}
      <Box sx={{ flex: 1, overflowY: 'auto', px: expanded ? 0.5 : 0.5, pt: 0.5 }}>
        {grouped.map(group => (
          <Box key={group.key}>
            {expanded ? (
              <ListItemButton
                onClick={() => toggleCat(group.key)}
                sx={{ px: 1.5, py: 0.5, borderRadius: 1, minHeight: 30, '&:hover': { bgcolor: 'rgba(255,255,255,0.05)' } }}
              >
                <span className="material-icons" style={{ fontSize: 14, color: '#64748b', marginRight: 6 }}>{group.icon}</span>
                <Typography sx={{ fontSize: 10, fontWeight: 700, color: '#64748b', textTransform: 'uppercase', letterSpacing: 0.5, flex: 1 }}>
                  {group.label}
                </Typography>
                <span className="material-icons" style={{ fontSize: 14, color: '#64748b' }}>
                  {collapsedCats[group.key] ? 'expand_more' : 'expand_less'}
                </span>
              </ListItemButton>
            ) : (
              <Divider sx={{ borderColor: 'rgba(255,255,255,0.06)', my: 0.5 }} />
            )}
            <Collapse in={!collapsedCats[group.key]} timeout="auto">
              <List disablePadding dense>
                {group.items.map(renderMockupItem)}
              </List>
            </Collapse>
          </Box>
        ))}
        {uncategorized.length > 0 && (
          <List disablePadding dense>
            {uncategorized.map(renderMockupItem)}
          </List>
        )}
      </Box>

      {/* Bottom section */}
      <Box sx={{ borderTop: '1px solid rgba(255,255,255,0.1)' }}>
        {/* Collapse toggle (desktop only) */}
        {!isMobile && (
          <Box sx={{ px: 1, pt: 1 }}>
            <ListItemButton onClick={() => setIsCollapsed(!isCollapsed)} sx={{
              borderRadius: 1, justifyContent: expanded ? 'flex-start' : 'center',
              px: expanded ? 2 : 0, minHeight: 36,
              '&:hover': { bgcolor: 'rgba(255,255,255,0.08)' },
            }}>
              <ListItemIcon sx={{ color: '#9ca3af', minWidth: expanded ? 32 : 'auto', justifyContent: 'center' }}>
                <span className="material-icons" style={{ fontSize: 18 }}>{isCollapsed ? 'chevron_right' : 'chevron_left'}</span>
              </ListItemIcon>
              {expanded && (
                <ListItemText primary="Collapse" primaryTypographyProps={{ fontSize: 12, color: '#9ca3af' }} />
              )}
            </ListItemButton>
          </Box>
        )}
      </Box>
    </Box>
  );

  return (
    <Box sx={{ display: 'flex', minHeight: '100vh' }}>
      {!isMobile && (
        <Box sx={{ width: sideWidth, flexShrink: 0, transition: 'width 0.3s ease' }}>
          {sidebarContent}
        </Box>
      )}

      {isMobile && isOpen && (
        <>
          <Box onClick={() => setIsOpen(false)} sx={{ position: 'fixed', inset: 0, bgcolor: 'rgba(0,0,0,0.48)', zIndex: 999 }} />
          <Box sx={{ position: 'fixed', top: 0, left: 0, bottom: 0, zIndex: 1000, width: SIDEBAR_EXPANDED }}>
            {sidebarContent}
          </Box>
        </>
      )}

      <Box sx={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'auto', minWidth: 0 }}>
        {/* Header */}
        <Box sx={{
          height: 56, bgcolor: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          px: 2, position: 'sticky', top: 0, zIndex: 99, boxShadow: '0 4px 8px rgba(0,0,0,0.1)',
        }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, flex: 1, minWidth: 0 }}>
            <IconButton size="small" onClick={handleToggleSidebar}>
              <span className="material-icons" style={{ fontSize: 20 }}>
                {isMobile ? 'menu' : (isCollapsed ? 'menu' : 'menu_open')}
              </span>
            </IconButton>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, flex: 1, minWidth: 0, overflow: 'hidden' }}>
              {headerContent}
            </Box>
          </Box>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, flexShrink: 0 }}>
            <IconButton size="small" onClick={(e) => setProfileAnchor(e.currentTarget)}>
              <Avatar sx={{ bgcolor: isAdminView ? '#7c3aed' : '#3b82f6', width: 34, height: 34, fontSize: 13 }}>
                {isAdminView ? 'AD' : 'CL'}
              </Avatar>
            </IconButton>
            <Menu anchorEl={profileAnchor} open={!!profileAnchor} onClose={() => setProfileAnchor(null)}
              anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
              transformOrigin={{ vertical: 'top', horizontal: 'right' }}
              slotProps={{ paper: { sx: { mt: 0.5, minWidth: 220, border: '1px solid #e2e8f0', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' } } }}>
              <Box sx={{ px: 2, py: 1.5, borderBottom: '1px solid #e2e8f0' }}>
                <Typography sx={{ fontSize: 13, fontWeight: 600, color: '#334155' }}>
                  {isAdminView ? 'Admin View' : 'Client View'}
                </Typography>
                <Typography sx={{ fontSize: 11, color: '#94a3b8' }}>
                  {isAdminView ? 'Full access — manage mockups' : 'Viewing as client'}
                </Typography>
              </Box>
              {/* Mode switcher — admin only */}
              {isAdmin && (
                <Box sx={{ px: 1, py: 0.5, borderBottom: '1px solid #e2e8f0' }}>
                  <MenuItem
                    selected={viewMode === 'admin'}
                    onClick={() => { setViewMode('admin'); setProfileAnchor(null); handleNav('/'); }}
                    sx={{ fontSize: 13, py: 0.8, borderRadius: 1, mb: 0.3 }}
                  >
                    <span className="material-icons" style={{ fontSize: 18, marginRight: 8, color: '#7c3aed' }}>admin_panel_settings</span>
                    Admin Mode
                    {viewMode === 'admin' && <span className="material-icons" style={{ fontSize: 16, marginLeft: 'auto', color: '#7c3aed' }}>check</span>}
                  </MenuItem>
                  <MenuItem
                    selected={viewMode === 'client'}
                    onClick={() => { setViewMode('client'); setProfileAnchor(null); handleNav('/'); }}
                    sx={{ fontSize: 13, py: 0.8, borderRadius: 1 }}
                  >
                    <span className="material-icons" style={{ fontSize: 18, marginRight: 8, color: '#3b82f6' }}>person</span>
                    Client Preview
                    {viewMode === 'client' && <span className="material-icons" style={{ fontSize: 16, marginLeft: 'auto', color: '#3b82f6' }}>check</span>}
                  </MenuItem>
                </Box>
              )}
              {isAdminView && (
                <MenuItem sx={{ fontSize: 13, py: 1 }} onClick={() => { setProfileAnchor(null); handleNav('/'); }}>
                  <span className="material-icons" style={{ fontSize: 18, marginRight: 8, color: '#6b7280' }}>settings</span>Manage Mockups
                </MenuItem>
              )}
              <Divider />
              <MenuItem sx={{ fontSize: 13, py: 1, color: '#ef4444' }} onClick={() => { setProfileAnchor(null); onSignOut(); }}>
                <span className="material-icons" style={{ fontSize: 18, marginRight: 8 }}>logout</span>Sign Out
              </MenuItem>
            </Menu>
          </Box>
        </Box>
        {children}
      </Box>
    </Box>
  );
}
