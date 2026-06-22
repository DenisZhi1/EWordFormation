import { motion } from 'motion/react';
import { ArrowRight, Check, Gem, RotateCcw, X } from 'lucide-react';
import { useNavigate, useParams } from 'react-router-dom';
import { AppHeader } from '../components/AppHeader';
import { partLabels, trainerLabels } from '../domain/game';
import type { PartOfSpeech } from '../domain/types';
import { useGameStore } from '../store/gameStore';

export function ResultPage() {
  const navigate = useNavigate();
  const { sessionId } = useParams();
  const { sessions } = useGameStore();
  const session = sessions.find((item) => item.id === sessionId);
  if (!session) return <main className="page empty-state"><h1>Сигнал потерян</h1><p>Такой завершённой сессии нет.</p><button className="primary-button" onClick={() => navigate('/dashboard')}>На главный экран</button></main>;
  const title = session.percentage === 100 ? 'Идеальная цепь!' : session.percentage >= 75 ? 'Сеть работает!' : 'Первый заряд получен';
  return <main className="page result-page">
    <AppHeader backTo="/dashboard" />
    <motion.section className="result-hero" initial={{ opacity: 0, scale: .96 }} animate={{ opacity: 1, scale: 1 }}>
      <span className="eyebrow">ДИАГНОСТИКА ЗАВЕРШЕНА</span><h1>{title}</h1>
      <div className="score-orb" style={{ '--score': `${session.percentage * 3.6}deg` } as React.CSSProperties}><div><strong>{session.percentage}%</strong><span>{session.correctCount} / {session.totalCount} верно</span></div></div>
      <div className="reward-row">{[1, 2, 3].map((value) => <motion.span key={value} className={value <= session.diamondsAwarded ? 'earned' : ''} initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: .2 + value * .12 }}><Gem fill="currentColor" /></motion.span>)}<div><strong>+{session.diamondsAwarded} {session.diamondsAwarded === 1 ? 'алмаз' : 'алмаза'}</strong><small>{session.percentage === 100 ? 'Базовый + точность 75% + идеальная цепь' : session.percentage >= 75 ? 'Базовый + точность 75%' : 'Награда за завершение'}</small></div></div>
    </motion.section>
    <section className="diagnostics"><div className="section-heading"><div><span>ОТЧЁТ</span><h2>Диагностика контактов</h2></div><strong>{trainerLabels[session.trainerType]}</strong></div>
      <div className="answer-report">{session.answers.map((answer, index) => <article className={answer.isCorrect ? 'correct' : 'wrong'} key={answer.itemId}><span>{answer.isCorrect ? <Check /> : <X />}</span><div><small>КОНТАКТ {String(index + 1).padStart(2, '0')}</small><p>{answer.prompt}</p>{!answer.isCorrect && <em>Твой ответ: <b>{session.trainerType === 'sorting' ? partLabels[answer.answer as PartOfSpeech] : answer.answer}</b> · Верно: <b>{session.trainerType === 'sorting' ? partLabels[answer.correctAnswer as PartOfSpeech] : answer.correctAnswer}</b></em>}</div></article>)}</div>
    </section>
    <div className="result-actions"><button className="secondary-button" onClick={() => navigate(`/play/${session.trainerType}`)}><RotateCcw /> Продолжить этот тренажёр</button><button className="primary-button" onClick={() => navigate('/dashboard')}>К выбору тренажёра <ArrowRight /></button></div>
  </main>;
}
