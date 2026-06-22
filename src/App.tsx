import { Navigate, Route, Routes } from 'react-router-dom';
import { DashboardPage } from './pages/DashboardPage';
import { PlayPage } from './pages/PlayPage';
import { ProfilePage } from './pages/ProfilePage';
import { ResultPage } from './pages/ResultPage';
import { StartPage } from './pages/StartPage';
import { useGameStore } from './store/gameStore';

function Protected({ children }: { children: React.ReactNode }) {
  const activeProfileId = useGameStore((state) => state.activeProfileId);
  return activeProfileId ? children : <Navigate to="/" replace />;
}

export default function App() {
  const storageError = useGameStore((state) => state.storageError);
  const clear = useGameStore((state) => state.clearStorageError);
  return (
    <div className="app-shell">
      <div className="ambient-grid" aria-hidden="true" />
      {storageError && <div className="error-banner" role="alert">{storageError}<button onClick={clear}>Закрыть</button></div>}
      <Routes>
        <Route path="/" element={<StartPage />} />
        <Route path="/dashboard" element={<Protected><DashboardPage /></Protected>} />
        <Route path="/profile" element={<Protected><ProfilePage /></Protected>} />
        <Route path="/play/:trainer" element={<Protected><PlayPage /></Protected>} />
        <Route path="/result/:sessionId" element={<Protected><ResultPage /></Protected>} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </div>
  );
}
