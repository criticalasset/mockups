import { useState, useCallback, createContext, useContext } from 'react';
import { ThemeProvider, CssBaseline } from '@mui/material';
import { HashRouter, Routes, Route } from 'react-router-dom';
import theme from './theme/theme';
import PinGate from './pages/PinGate';
import Home from './pages/Home';
import OnboardingScoreV1 from './pages/OnboardingScoreV1';
import OnboardingScoreV2 from './pages/OnboardingScoreV2';
import CapabilityReadiness from './pages/CapabilityReadiness';
import ScoringLens from './pages/ScoringLens';

export type Role = 'admin' | 'client';

export type ViewMode = 'admin' | 'client';

interface SessionCtx {
  role: Role;
  viewMode: ViewMode;
  isAdmin: boolean;         // true if logged in as admin (regardless of viewMode)
  isAdminView: boolean;     // true if admin AND viewing as admin
  setViewMode: (m: ViewMode) => void;
  signOut: () => void;
}

const SessionContext = createContext<SessionCtx>({
  role: 'client', viewMode: 'client', isAdmin: false, isAdminView: false,
  setViewMode: () => {}, signOut: () => {},
});
export const useSession = () => useContext(SessionContext);

export default function App() {
  const [role, setRole] = useState<Role | null>(() => {
    if (sessionStorage.getItem('mockups_unlocked') === '1') {
      return (sessionStorage.getItem('mockups_role') as Role) ?? 'client';
    }
    return null;
  });
  const [viewMode, setViewModeState] = useState<ViewMode>(() => {
    return (sessionStorage.getItem('mockups_viewmode') as ViewMode) ?? 'admin';
  });

  const setViewMode = useCallback((m: ViewMode) => {
    sessionStorage.setItem('mockups_viewmode', m);
    setViewModeState(m);
  }, []);

  const handleUnlock = useCallback((r: Role) => {
    setRole(r);
    const mode = r === 'admin' ? (sessionStorage.getItem('mockups_viewmode') as ViewMode) ?? 'admin' : 'client';
    setViewMode(mode);
  }, [setViewMode]);

  const handleSignOut = useCallback(() => {
    sessionStorage.removeItem('mockups_unlocked');
    sessionStorage.removeItem('mockups_role');
    sessionStorage.removeItem('mockups_viewmode');
    setRole(null);
    setViewModeState('admin');
  }, []);

  if (!role) {
    return (
      <ThemeProvider theme={theme}>
        <CssBaseline />
        <PinGate onUnlock={handleUnlock} />
      </ThemeProvider>
    );
  }

  return (
    <SessionContext.Provider value={{
        role,
        viewMode: role === 'admin' ? viewMode : 'client',
        isAdmin: role === 'admin',
        isAdminView: role === 'admin' && viewMode === 'admin',
        setViewMode,
        signOut: handleSignOut,
      }}>
      <ThemeProvider theme={theme}>
        <CssBaseline />
        <HashRouter>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/v1" element={<OnboardingScoreV1 />} />
            <Route path="/v2" element={<OnboardingScoreV2 />} />
            <Route path="/v3" element={<CapabilityReadiness />} />
            <Route path="/v4" element={<ScoringLens />} />
          </Routes>
        </HashRouter>
      </ThemeProvider>
    </SessionContext.Provider>
  );
}
