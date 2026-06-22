import { motion } from 'motion/react';
import { ArrowRight, Blocks, Cable, GitBranch, Sparkles } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { AppHeader } from '../components/AppHeader';
import { getNextProfileLevel, getProfileLevel, trainerLabels } from '../domain/game';
import type { TrainerType } from '../domain/types';
import { useGameStore } from '../store/gameStore';

const cards: { type: TrainerType; code: string; icon: typeof Cable; description: string; tag: string }[] = [
  { type: 'gap-fill', code: '01', icon: Cable, description: 'Подбери правильную форму слова и установи предохранитель в цепь.', tag: '5 КОНТАКТОВ' },
  { type: 'word-family', code: '02', icon: GitBranch, description: 'Распредели формы одного корня по параллельным линиям.', tag: '3 КОНТУРА' },
  { type: 'sorting', code: '03', icon: Blocks, description: 'Направь слова на нужные шины частей речи.', tag: '12 МОДУЛЕЙ' },
];

export function DashboardPage() {
  const navigate = useNavigate();
  const { activeProfileId, profiles, sessions } = useGameStore();
  const profile = profiles.find((p) => p.id === activeProfileId)!;
  const level = getProfileLevel(profile.diamonds);
  const next = getNextProfileLevel(profile.diamonds);
  return (
    <main className="page dashboard-page">
      <AppHeader />
      <section className="dashboard-intro">
        <div><span className="eyebrow">ГЛАВНЫЙ РАСПРЕДЕЛИТЕЛЬ</span><h1>Выбери контур, <em>{profile.name}</em></h1><p>Каждая собранная схема усиливает твою языковую сеть.</p></div>
        <div className="level-meter"><Sparkles /><div><span>{level.name}</span><strong>{next ? `${profile.diamonds} / ${next.threshold}` : `${profile.diamonds} — MAX`}</strong><i><b style={{ width: next ? `${Math.max(4, (profile.diamonds % 5) * 20)}%` : '100%' }} /></i><small>{next ? `До улучшения «${next.name}»` : 'Максимальный уровень сети'}</small></div></div>
      </section>
      <section className="trainer-grid">
        {cards.map((card, index) => {
          const modeSessions = sessions.filter((s) => s.profileId === profile.id && s.trainerType === card.type);
          const best = Math.max(0, ...modeSessions.map((s) => s.percentage));
          const Icon = card.icon;
          return <motion.button key={card.type} className={`trainer-card card-${index + 1}`} onClick={() => navigate(`/play/${card.type}`)} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: index * .08 }}>
            <span className="card-code">КОНТУР {card.code}</span><span className="trainer-icon"><Icon /></span>
            <h2>{trainerLabels[card.type]}</h2><p>{card.description}</p>
            <div className="circuit-decoration" aria-hidden="true"><i /><i /><i /></div>
            <footer><span>{card.tag}</span><span>ЛУЧШИЙ: {best}%</span><ArrowRight /></footer>
          </motion.button>;
        })}
      </section>
      <div className="dashboard-status"><span><i className="online-dot" /> ВСЕ КОНТУРЫ ДОСТУПНЫ</span><span>ЗАВЕРШЕНО СЕССИЙ: {sessions.filter((s) => s.profileId === profile.id).length}</span></div>
    </main>
  );
}
