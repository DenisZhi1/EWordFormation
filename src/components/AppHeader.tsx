import { ArrowLeft, Volume2, VolumeX } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useGameStore } from '../store/gameStore';
import { Brand } from './Brand';
import { ProfileBadge } from './ProfileBadge';

export function AppHeader({ backTo }: { backTo?: string }) {
  const navigate = useNavigate();
  const { activeProfileId, profiles, settings, toggleSound } = useGameStore();
  const profile = profiles.find((item) => item.id === activeProfileId);
  return (
    <header className="app-header">
      <div className="header-side">{backTo ? <button className="icon-button" onClick={() => navigate(backTo)} aria-label="Назад"><ArrowLeft /></button> : <Brand />}</div>
      {!backTo && <div className="header-line" aria-hidden="true"><i /><i /><i /></div>}
      <div className="header-actions">
        <button className="icon-button" onClick={toggleSound} aria-label={settings.soundEnabled ? 'Выключить звук' : 'Включить звук'}>{settings.soundEnabled ? <Volume2 /> : <VolumeX />}</button>
        {profile && <button className="badge-button" onClick={() => navigate('/profile')} aria-label="Открыть профиль"><ProfileBadge profile={profile} compact /></button>}
      </div>
    </header>
  );
}
