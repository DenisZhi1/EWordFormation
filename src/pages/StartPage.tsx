import { FormEvent, useState } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Plus, Trash2, UserRound } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { Brand } from '../components/Brand';
import { ProfileBadge } from '../components/ProfileBadge';
import { useGameStore } from '../store/gameStore';

export function StartPage() {
  const navigate = useNavigate();
  const { profiles, createProfile, selectProfile, deleteProfile } = useGameStore();
  const [name, setName] = useState('');
  const [creating, setCreating] = useState(profiles.length === 0);
  const submit = (event: FormEvent) => {
    event.preventDefault();
    if (!name.trim() || name.trim().length > 24) return;
    createProfile(name);
    navigate('/dashboard');
  };
  return (
    <main className="start-page page">
      <Brand />
      <motion.section className="hero-panel" initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }}>
        <div className="hero-kicker"><span /> УЧЕБНАЯ СЕТЬ ГОТОВА</div>
        <h1>Собирай слова.<br /><em>Замыкай знания.</em></h1>
        <p>Тренируй английское словообразование, подключая правильные формы к языковой цепи.</p>
      </motion.section>

      {profiles.length > 0 && !creating && (
        <section className="start-card">
          <div className="section-heading"><div><span>ПОДКЛЮЧЕНИЕ</span><h2>Выбери профиль</h2></div><UserRound /></div>
          <div className="profile-list">
            {[...profiles].sort((a, b) => b.lastActiveAt.localeCompare(a.lastActiveAt)).map((profile) => (
              <div className="profile-row" key={profile.id}>
                <button onClick={() => { selectProfile(profile.id); navigate('/dashboard'); }}><ProfileBadge profile={profile} /><ArrowRight /></button>
                <button className="delete-button" aria-label={`Удалить профиль ${profile.name}`} onClick={() => { if (confirm(`Удалить профиль «${profile.name}» и всю его историю?`)) deleteProfile(profile.id); }}><Trash2 size={18} /></button>
              </div>
            ))}
          </div>
          <button className="text-button" onClick={() => setCreating(true)}><Plus size={17} /> Новый ученик</button>
        </section>
      )}

      {(creating || profiles.length === 0) && (
        <motion.form className="start-card name-form" onSubmit={submit} initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
          <div className="section-heading"><div><span>НОВЫЙ КОНТАКТ</span><h2>Как тебя зовут?</h2></div><UserRound /></div>
          <label htmlFor="student-name">Имя ученика</label>
          <div className="input-wrap"><span>01</span><input id="student-name" autoFocus value={name} maxLength={24} onChange={(e) => setName(e.target.value)} placeholder="Введи имя" /></div>
          <button className="primary-button" disabled={!name.trim()} type="submit">Создать профиль <ArrowRight size={19} /></button>
          {profiles.length > 0 && <button type="button" className="text-button" onClick={() => setCreating(false)}>Вернуться к профилям</button>}
        </motion.form>
      )}
      <footer className="start-footer"><span>LOCAL STORAGE</span><span>•</span><span>СИСТЕМА ONLINE</span></footer>
    </main>
  );
}
