import { useMemo, useState } from 'react';
import { BarChart3, CalendarDays, Gem, Pencil, Trophy } from 'lucide-react';
import { AppHeader } from '../components/AppHeader';
import { ProfileBadge } from '../components/ProfileBadge';
import { getNextProfileLevel, getProfileLevel, profileLevels, trainerLabels } from '../domain/game';
import type { TrainerType } from '../domain/types';
import { useGameStore } from '../store/gameStore';

export function ProfilePage() {
  const { activeProfileId, profiles, sessions, renameProfile } = useGameStore();
  const profile = profiles.find((item) => item.id === activeProfileId)!;
  const [filter, setFilter] = useState<'all' | TrainerType>('all');
  const [editing, setEditing] = useState(false);
  const [name, setName] = useState(profile.name);
  const ownSessions = useMemo(() => sessions.filter((s) => s.profileId === profile.id).sort((a, b) => b.completedAt.localeCompare(a.completedAt)), [sessions, profile.id]);
  const filtered = filter === 'all' ? ownSessions : ownSessions.filter((s) => s.trainerType === filter);
  const average = ownSessions.length ? Math.round(ownSessions.reduce((sum, s) => sum + s.percentage, 0) / ownSessions.length) : 0;
  const best = Math.max(0, ...ownSessions.map((s) => s.percentage));
  const level = getProfileLevel(profile.diamonds);
  const next = getNextProfileLevel(profile.diamonds);
  return <main className="page profile-page">
    <AppHeader backTo="/dashboard" />
    <section className="profile-hero">
      <div><span className="eyebrow">ПАСПОРТ СЕТИ</span><ProfileBadge profile={profile} /></div>
      <div className="profile-name-block">{editing ? <form onSubmit={(e) => { e.preventDefault(); if (name.trim()) { renameProfile(profile.id, name); setEditing(false); } }}><input value={name} maxLength={24} onChange={(e) => setName(e.target.value)} autoFocus /><button>Сохранить</button></form> : <><h1>{profile.name}</h1><button className="icon-button" onClick={() => setEditing(true)} aria-label="Изменить имя"><Pencil size={17} /></button></>}<p>Уровень {profileLevels.indexOf(level) + 1} · {level.name}</p></div>
      <div className="next-upgrade"><span>СЛЕДУЮЩИЙ МОДУЛЬ</span><strong>{next?.name ?? 'Максимальная мощность'}</strong><p>{next ? `${next.threshold - profile.diamonds} алмазов до улучшения` : level.description}</p></div>
    </section>
    <section className="stat-grid">
      <article><Gem /><span>АЛМАЗЫ</span><strong>{profile.diamonds}</strong></article>
      <article><BarChart3 /><span>СРЕДНИЙ СИГНАЛ</span><strong>{average}%</strong></article>
      <article><Trophy /><span>ЛУЧШИЙ РЕЗУЛЬТАТ</span><strong>{best}%</strong></article>
      <article><CalendarDays /><span>СЕССИЙ</span><strong>{ownSessions.length}</strong></article>
    </section>
    <section className="history-panel">
      <div className="section-heading"><div><span>ЖУРНАЛ СЕТИ</span><h2>История сессий</h2></div><div className="filter-tabs">{(['all', 'gap-fill', 'word-family', 'sorting'] as const).map((type) => <button className={filter === type ? 'active' : ''} onClick={() => setFilter(type)} key={type}>{type === 'all' ? 'Все' : trainerLabels[type]}</button>)}</div></div>
      {filtered.length === 0 ? <div className="history-empty"><BarChart3 /><h3>Сигналов пока нет</h3><p>Заверши первую тренировку, и здесь появится подробный отчёт.</p></div> : <div className="history-list">{filtered.map((session) => <article key={session.id}><span className={`history-score ${session.percentage === 100 ? 'perfect' : session.percentage >= 75 ? 'good' : ''}`}>{session.percentage}%</span><div><strong>{trainerLabels[session.trainerType]}</strong><small>{new Intl.DateTimeFormat('ru-RU', { dateStyle: 'medium', timeStyle: 'short' }).format(new Date(session.completedAt))}</small></div><span>{session.correctCount}/{session.totalCount}</span><span className="history-gems"><Gem size={14} fill="currentColor" /> +{session.diamondsAwarded}</span></article>)}</div>}
    </section>
  </main>;
}
