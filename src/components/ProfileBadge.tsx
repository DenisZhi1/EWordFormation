import { Gem, Zap } from 'lucide-react';
import { getProfileLevel, profileLevels } from '../domain/game';
import type { StudentProfile } from '../domain/types';

export function ProfileBadge({ profile, compact = false }: { profile: StudentProfile; compact?: boolean }) {
  const level = getProfileLevel(profile.diamonds);
  const index = profileLevels.indexOf(level);
  return (
    <div className={`profile-badge tier-${index} ${compact ? 'compact' : ''}`}>
      <span className="profile-core"><Zap size={compact ? 14 : 18} fill="currentColor" /></span>
      <span className="profile-copy"><strong>{profile.name}</strong><small>{level.name}</small></span>
      <span className="diamond-count"><Gem size={15} fill="currentColor" /> {profile.diamonds}</span>
    </div>
  );
}
