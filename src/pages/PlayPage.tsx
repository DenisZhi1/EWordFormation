import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { BatteryCharging, Check, ChevronRight, CircleDot, PlugZap } from 'lucide-react';
import { Navigate, useNavigate, useParams } from 'react-router-dom';
import { AppHeader } from '../components/AppHeader';
import { gapFillTasks, sortingWords, wordFamilyTasks } from '../data/tasks';
import { getRequiredAnswerCount, partLabels, trainerLabels } from '../domain/game';
import type { PartOfSpeech, SessionDraft, TrainerType } from '../domain/types';
import { useGameStore } from '../store/gameStore';
import { playTone } from '../utils/sound';

const validTypes: TrainerType[] = ['gap-fill', 'word-family', 'sorting'];

function ProgressBar({ current, total }: { current: number; total: number }) {
  return <div className="session-progress"><div><span>ЗАПОЛНЕНИЕ ЦЕПИ</span><strong>{current} / {total}</strong></div><div className="progress-track"><i style={{ width: `${(current / total) * 100}%` }} /></div></div>;
}

function GapFill({ draft, setAnswer }: TrainerProps) {
  const tasks = draft.taskIds.map((id) => gapFillTasks.find((task) => task.id === id)!);
  return <div className="gap-board">
    {tasks.map((task, index) => <motion.article className={`gap-circuit ${draft.answers[task.id] ? 'connected' : ''}`} key={task.id} initial={{ opacity: 0, x: -12 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: index * .05 }}>
      <div className="node-number">{String(index + 1).padStart(2, '0')}</div>
      <div className="sentence-line"><span>{task.before}</span><strong>{draft.answers[task.id] || '________'}</strong><span>{task.after}</span><small>BASE SIGNAL: {task.baseWord.toUpperCase()}</small></div>
      <div className="option-bank" role="group" aria-label={`Варианты для задания ${index + 1}`}>
        {task.options.map((option) => <button className={draft.answers[task.id] === option ? 'active' : ''} onClick={() => setAnswer(task.id, option)} key={option}><CircleDot size={12} /> {option}</button>)}
      </div>
      <div className="circuit-pin"><span /><PlugZap size={18} /></div>
    </motion.article>)}
  </div>;
}

function WordFamily({ draft, setAnswer }: TrainerProps) {
  const tasks = draft.taskIds.map((id) => wordFamilyTasks.find((task) => task.id === id)!);
  const [selected, setSelected] = useState<Record<string, string>>({});
  const pick = (taskId: string, form: string) => setSelected((state) => ({ ...state, [taskId]: state[taskId] === form ? '' : form }));
  return <div className="family-board">
    {tasks.map((task, groupIndex) => {
      const used = task.sentences.map((sentence) => draft.answers[sentence.id]).filter(Boolean);
      return <article className="family-circuit" key={task.id}>
        <header><span>ВЕТКА {groupIndex + 1}</span><strong>{task.forms[0].toUpperCase()} / WORD BUS</strong></header>
        <div className="component-rack">
          {task.forms.map((form) => <button key={form} disabled={used.includes(form) && selected[task.id] !== form} className={selected[task.id] === form ? 'selected' : ''} onClick={() => pick(task.id, form)}><span /><b>{form}</b><small>{used.includes(form) ? 'ПОДКЛЮЧЕНО' : 'ГОТОВ'}</small></button>)}
        </div>
        <div className="family-lines">
          {task.sentences.map((sentence, index) => <button key={sentence.id} className={draft.answers[sentence.id] ? 'filled' : ''} onClick={() => {
            const chosen = selected[task.id];
            if (chosen) { setAnswer(sentence.id, chosen); setSelected((state) => ({ ...state, [task.id]: '' })); }
            else if (draft.answers[sentence.id]) setAnswer(sentence.id, '');
          }}>
            <span className="line-id">L{index + 1}</span><span>{sentence.before}</span><strong>{draft.answers[sentence.id] || '________'}</strong><span>{sentence.after}</span><ChevronRight />
          </button>)}
        </div>
        <p className="tap-hint">Выбери модуль сверху, затем нажми на нужную линию. Нажми заполненную линию без выбранного модуля, чтобы снять ответ.</p>
      </article>;
    })}
  </div>;
}

function Sorting({ draft, setAnswer }: TrainerProps) {
  const words = draft.taskIds.map((id) => sortingWords.find((word) => word.id === id)!);
  const [selected, setSelected] = useState<string | null>(null);
  const parts: PartOfSpeech[] = ['noun', 'verb', 'adjective', 'adverb'];
  return <div className="sorting-board">
    <div className="word-rack"><span className="rack-label">МОДУЛИ СИГНАЛА</span>{words.map((word) => <button key={word.id} className={`${selected === word.id ? 'selected' : ''} ${draft.answers[word.id] ? 'assigned' : ''}`} onClick={() => setSelected(selected === word.id ? null : word.id)}><i />{word.word}<small>{draft.answers[word.id] ? partLabels[draft.answers[word.id] as PartOfSpeech] : 'НЕ ПОДКЛЮЧЕН'}</small></button>)}</div>
    <div className="bus-grid">{parts.map((part, index) => <button className={`power-bus bus-${index}`} key={part} onClick={() => { if (selected) { setAnswer(selected, part); setSelected(null); } }}>
      <header><span>BUS {String(index + 1).padStart(2, '0')}</span><strong>{partLabels[part]}</strong><small>{part === 'noun' ? 'существительные' : part === 'verb' ? 'глаголы' : part === 'adjective' ? 'прилагательные' : 'наречия'}</small></header>
      <div>{words.filter((word) => draft.answers[word.id] === part).map((word) => <span key={word.id} onClick={(event) => { event.stopPropagation(); setAnswer(word.id, ''); }}><Check size={13} /> {word.word}</span>)}</div>
      <footer><i /><BatteryCharging /></footer>
    </button>)}</div>
    <p className="tap-hint">Выбери слово, затем нажми на подходящую шину. Нажми на слово внутри шины, чтобы отключить его.</p>
  </div>;
}

interface TrainerProps { draft: SessionDraft; setAnswer: (itemId: string, answer: string) => void }

export function PlayPage() {
  const navigate = useNavigate();
  const { trainer } = useParams();
  const type = trainer as TrainerType;
  const { activeProfileId, drafts, startSession, setAnswer, finishSession, settings } = useGameStore();
  const [ready, setReady] = useState(false);
  useEffect(() => {
    if (validTypes.includes(type)) startSession(type);
    setReady(true);
  }, [type, startSession]);
  const draft = drafts.find((item) => item.profileId === activeProfileId && item.trainerType === type);
  const total = useMemo(() => draft ? getRequiredAnswerCount(draft) : 0, [draft]);
  const answered = draft ? Object.values(draft.answers).filter(Boolean).length : 0;
  if (!validTypes.includes(type)) return <Navigate to="/dashboard" replace />;
  if (!ready || !draft) return <main className="page loading-page"><span className="loader" />Подключаем контур…</main>;
  const applyAnswer = (itemId: string, answer: string) => { setAnswer(draft.id, itemId, answer); playTone(settings.soundEnabled); };
  const finish = () => {
    if (answered !== total) return;
    const result = finishSession(draft.id);
    if (result) { playTone(settings.soundEnabled, 'success'); navigate(`/result/${result.id}`); }
  };
  return <main className="page play-page">
    <AppHeader backTo="/dashboard" />
    <section className="play-heading"><div><span className="eyebrow">АКТИВНЫЙ КОНТУР / {trainerLabels[type].toUpperCase()}</span><h1>{trainerLabels[type]}</h1><p>{type === 'gap-fill' ? 'Установи подходящие формы в пять разрывов цепи.' : type === 'word-family' ? 'Один модуль останется запасным в каждой ветке.' : 'Распредели все модули по четырём силовым шинам.'}</p></div><ProgressBar current={answered} total={total} /></section>
    <AnimatePresence mode="wait">
      {type === 'gap-fill' ? <GapFill draft={draft} setAnswer={applyAnswer} /> : type === 'word-family' ? <WordFamily draft={draft} setAnswer={applyAnswer} /> : <Sorting draft={draft} setAnswer={applyAnswer} />}
    </AnimatePresence>
    <div className="check-dock"><div><span className={answered === total ? 'ready-light on' : 'ready-light'} /><div><strong>{answered === total ? 'ЦЕПЬ ГОТОВА' : 'ЦЕПЬ НЕ ЗАМКНУТА'}</strong><small>{answered === total ? 'Все контакты подключены' : `Осталось подключить: ${total - answered}`}</small></div></div><button className="primary-button" disabled={answered !== total} onClick={finish}>Проверить цепь <PlugZap size={19} /></button></div>
  </main>;
}
