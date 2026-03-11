import React, { useState, useEffect, useRef } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { MOCK_EXAMS, MOCK_SUBMISSIONS, STUDENT_CLASSES } from '../data/mockData';
import { Exam, Submission } from '../types';
import { Clock, FileText, AlertTriangle, Flag, ChevronLeft, ChevronRight, Send, CheckCircle, ArrowLeft } from 'lucide-react';

const s: Record<string, React.CSSProperties> = {
  page: { padding: '28px 32px', flex: 1, overflowY: 'auto', background: '#f8fafc' },
  title: { fontSize: 22, fontWeight: 700, color: '#1a1a2e', marginBottom: 2 },
  sub: { fontSize: 13, color: '#64748b', marginBottom: 24 },
  tabs: { display: 'flex', gap: 4, marginBottom: 20, background: '#f1f5f9', borderRadius: 10, padding: 4, width: 'fit-content' },
  tab: { padding: '7px 16px', borderRadius: 7, border: 'none', cursor: 'pointer', fontSize: 13, fontWeight: 500, background: 'transparent', color: '#64748b', display: 'flex', alignItems: 'center', gap: 6 },
  tabActive: { background: '#fff', color: '#1a1a2e', boxShadow: '0 1px 4px rgba(0,0,0,0.08)' },
  badge: { background: '#1a1a2e', color: '#fff', borderRadius: 12, fontSize: 10, fontWeight: 700, padding: '1px 6px', minWidth: 16, textAlign: 'center' },
  search: {
    display: 'flex', alignItems: 'center', gap: 8, padding: '9px 12px',
    border: '1.5px solid #e2e8f0', borderRadius: 10, background: '#fff',
    marginBottom: 20, width: 260,
  },
  searchInput: { border: 'none', outline: 'none', fontSize: 13, color: '#1a1a2e', width: '100%', fontFamily: "'DM Sans', sans-serif", background: 'transparent' },
  grid: { display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 16 },
  examCard: { background: '#fff', borderRadius: 12, padding: '20px', border: '1px solid #e2e8f0' },
  examHeader: { display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 6 },
  examTitle: { fontSize: 15, fontWeight: 700, color: '#1a1a2e' },
  examClass: { fontSize: 12, color: '#64748b', marginBottom: 8 },
  examDesc: { fontSize: 12, color: '#64748b', marginBottom: 16, lineHeight: 1.5 },
  statusBadge: { fontSize: 10, fontWeight: 700, letterSpacing: '0.05em', padding: '3px 8px', borderRadius: 6, textTransform: 'uppercase' as const },
  statsGrid: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8, marginBottom: 14 },
  statBox: { padding: '10px 12px', background: '#f8fafc', borderRadius: 8 },
  statLabel: { fontSize: 10, color: '#94a3b8', textTransform: 'uppercase' as const, letterSpacing: '0.05em', fontWeight: 600, marginBottom: 2 },
  statVal: { fontSize: 14, fontWeight: 700, color: '#1a1a2e', display: 'flex', alignItems: 'center', gap: 4 },
  dateRow: { fontSize: 11, color: '#94a3b8', display: 'flex', alignItems: 'center', gap: 6, marginBottom: 14 },
  resultRow: { background: '#f0fdf4', borderRadius: 8, padding: '10px 12px', marginBottom: 12, display: 'flex', justifyContent: 'space-between', alignItems: 'center' },
  score: { fontSize: 13, color: '#16a34a', fontWeight: 600 },
  grade: { fontSize: 13, color: '#16a34a', fontWeight: 800 },
  btn: { width: '100%', padding: '11px', borderRadius: 8, border: 'none', fontSize: 13, fontWeight: 600, cursor: 'pointer', fontFamily: "'DM Sans', sans-serif" },
  btnPrimary: { background: '#1a1a2e', color: '#fff' },
  btnGray: { background: '#f1f5f9', color: '#94a3b8', cursor: 'default' },
  pendingRow: { background: '#fff7ed', border: '1px solid #fed7aa', borderRadius: 8, padding: '10px 12px', marginBottom: 12, display: 'flex', alignItems: 'center', gap: 8 },
};

interface Props { onTabChange?: (t: string) => void }

type ExamView = 'list' | 'confirm' | 'taking' | 'submitted';

export const MyExams: React.FC<Props> = () => {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState<'all' | 'available' | 'submitted' | 'graded'>('all');
  const [search, setSearch] = useState('');
  const [examView, setExamView] = useState<ExamView>('list');
  const [selectedExam, setSelectedExam] = useState<Exam | null>(null);
  const [submissions, setSubmissions] = useState<Submission[]>(MOCK_SUBMISSIONS.filter(s => s.studentId === user?.id));

  const myClassIds = STUDENT_CLASSES[user?.id || ''] || [];
  const myExams = MOCK_EXAMS.filter(e => myClassIds.includes(e.classId));

  const getExamStatus = (exam: Exam) => {
    const sub = submissions.find(s => s.examId === exam.id);
    if (sub) return sub.status;
    if (exam.status === 'published') return 'available';
    return exam.status;
  };

  const filtered = myExams.filter(e => {
    const st = getExamStatus(e);
    const matchSearch = e.title.toLowerCase().includes(search.toLowerCase());
    if (activeTab === 'available') return st === 'available' && matchSearch;
    if (activeTab === 'submitted') return st === 'submitted' && matchSearch;
    if (activeTab === 'graded') return st === 'graded' && matchSearch;
    return matchSearch;
  });

  const counts = {
    all: myExams.length,
    available: myExams.filter(e => getExamStatus(e) === 'available').length,
    submitted: myExams.filter(e => getExamStatus(e) === 'submitted').length,
    graded: myExams.filter(e => getExamStatus(e) === 'graded').length,
  };

  const handleStartExam = (exam: Exam) => { setSelectedExam(exam); setExamView('confirm'); };

  const handleSubmitExam = (answers: Record<string, string>) => {
    if (!selectedExam || !user) return;
    const newSub: Submission = {
      id: `s${Date.now()}`, examId: selectedExam.id, examTitle: selectedExam.title,
      studentId: user.id, studentName: user.name, classId: selectedExam.classId,
      className: selectedExam.className, status: 'submitted', totalMarks: selectedExam.totalMarks,
      submittedAt: new Date().toISOString(), answers,
    };
    setSubmissions(prev => [...prev, newSub]);
    setExamView('submitted');
  };

  if (examView === 'confirm' && selectedExam) {
    return <ExamConfirm exam={selectedExam} onStart={() => setExamView('taking')} onCancel={() => setExamView('list')} />;
  }
  if (examView === 'taking' && selectedExam) {
    return <ExamTaking exam={selectedExam} onSubmit={handleSubmitExam} />;
  }
  if (examView === 'submitted' && selectedExam) {
    return <ExamSubmitted exam={selectedExam} onBack={() => { setExamView('list'); setSelectedExam(null); }} />;
  }

  return (
    <div style={s.page}>
      <div style={s.title}>My Exams</div>
      <div style={s.sub}>View and take exams for your enrolled classes</div>
      <div style={s.tabs}>
        {(['all', 'available', 'submitted', 'graded'] as const).map(tab => (
          <button key={tab} style={{ ...s.tab, ...(activeTab === tab ? s.tabActive : {}) }} onClick={() => setActiveTab(tab)}>
            {tab.charAt(0).toUpperCase() + tab.slice(1)}
            <span style={{ ...s.badge, ...(activeTab !== tab ? { background: '#cbd5e1', color: '#fff' } : {}) }}>{counts[tab]}</span>
          </button>
        ))}
      </div>
      <div style={s.search}>
        <FileText size={14} color="#94a3b8" />
        <input style={s.searchInput} placeholder="Search exams..." value={search} onChange={e => setSearch(e.target.value)} />
      </div>
      <div style={s.grid}>
        {filtered.map(exam => {
          const sub = submissions.find(s => s.examId === exam.id);
          const status = getExamStatus(exam);
          return (
            <div key={exam.id} style={s.examCard}>
              <div style={s.examHeader}>
                <div style={s.examTitle}>{exam.title}</div>
                <span style={{ ...s.statusBadge, ...statusStyles[status as keyof typeof statusStyles] }}>{status}</span>
              </div>
              <div style={s.examClass}>{exam.className}</div>
              {exam.description && <div style={s.examDesc}>{exam.description}</div>}
              <div style={s.statsGrid}>
                <div style={s.statBox}><div style={s.statLabel}>Duration</div><div style={s.statVal}><Clock size={12} />{exam.duration} min</div></div>
                <div style={s.statBox}><div style={s.statLabel}>Total Marks</div><div style={s.statVal}>{exam.totalMarks}</div></div>
                <div style={s.statBox}><div style={s.statLabel}>Questions</div><div style={s.statVal}>{exam.questions.length}</div></div>
                <div style={s.statBox}><div style={s.statLabel}>Pass Mark</div><div style={s.statVal}>{exam.passMark}</div></div>
              </div>
              {exam.startDate && (
                <div style={s.dateRow}>
                  <FileText size={12} />
                  {new Date(exam.startDate).toLocaleDateString()} · {new Date(exam.startDate).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </div>
              )}
              {sub?.status === 'graded' && (
                <div style={s.resultRow}>
                  <span style={s.score}>Score: {sub.score}/{sub.totalMarks} ({Math.round(sub.score! / sub.totalMarks * 100)}%)</span>
                  <span style={s.grade}>Grade: {sub.grade}</span>
                </div>
              )}
              {sub?.status === 'submitted' && (
                <div style={s.pendingRow}>
                  <Clock size={14} color="#f59e0b" />
                  <span style={{ fontSize: 12, color: '#b45309' }}>Submitted – Awaiting grading</span>
                </div>
              )}
              {status === 'available'
                ? <button style={{ ...s.btn, ...s.btnPrimary }} onClick={() => handleStartExam(exam)}>Start Exam</button>
                : status === 'submitted'
                  ? <button style={{ ...s.btn, ...s.btnGray }}>Pending Review</button>
                  : status === 'graded'
                    ? <button style={{ ...s.btn, background: '#f0fdf4', color: '#16a34a' }}>✓ Graded</button>
                    : <button style={{ ...s.btn, ...s.btnGray }}>Not Published</button>
              }
            </div>
          );
        })}
      </div>
    </div>
  );
};

const statusStyles = {
  available: { background: '#1a1a2e', color: '#fff' },
  published: { background: '#1a1a2e', color: '#fff' },
  submitted: { background: '#fef3c7', color: '#92400e' },
  graded: { background: '#dcfce7', color: '#166534' },
  completed: { background: '#f0fdf4', color: '#166534' },
  draft: { background: '#f1f5f9', color: '#64748b' },
};

const ExamConfirm: React.FC<{ exam: Exam; onStart: () => void; onCancel: () => void }> = ({ exam, onStart, onCancel }) => (
  <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#f8fafc' }}>
    <div style={{ background: '#fff', borderRadius: 16, padding: '36px', width: '100%', maxWidth: 480, boxShadow: '0 4px 24px rgba(0,0,0,0.07)', fontFamily: "'DM Sans', sans-serif" }}>
      <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: '0.08em', color: '#64748b', textTransform: 'uppercase', marginBottom: 8 }}>{exam.className}</div>
      <div style={{ fontSize: 22, fontWeight: 700, color: '#1a1a2e', marginBottom: 6 }}>{exam.title}</div>
      {exam.description && <div style={{ fontSize: 13, color: '#64748b', marginBottom: 24, lineHeight: 1.6 }}>{exam.description}</div>}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, marginBottom: 24 }}>
        {[['Duration', `${exam.duration} min`], ['Total Marks', String(exam.totalMarks)], ['Questions', String(exam.questions.length)], ['Pass Mark', String(exam.passMark)]].map(([l, v]) => (
          <div key={l} style={{ background: '#f8fafc', borderRadius: 8, padding: '12px 16px' }}>
            <div style={{ fontSize: 11, color: '#94a3b8', marginBottom: 4 }}>{l}</div>
            <div style={{ fontSize: 15, fontWeight: 700, color: '#1a1a2e' }}>{v}</div>
          </div>
        ))}
      </div>
      <div style={{ background: '#fffbeb', border: '1px solid #fde68a', borderRadius: 10, padding: '14px 16px', display: 'flex', gap: 10, marginBottom: 24 }}>
        <AlertTriangle size={16} color="#f59e0b" style={{ flexShrink: 0, marginTop: 1 }} />
        <div style={{ fontSize: 12, color: '#92400e', lineHeight: 1.6 }}>
          <strong>Important:</strong> Once started, the timer cannot be paused. Ensure you have a stable connection and enough time before beginning.
        </div>
      </div>
      <div style={{ display: 'flex', gap: 12 }}>
        <button onClick={onCancel} style={{ flex: 1, padding: '12px', border: '1.5px solid #e2e8f0', borderRadius: 8, background: '#fff', fontSize: 14, fontWeight: 600, cursor: 'pointer', color: '#374151' }}>Cancel</button>
        <button onClick={onStart} style={{ flex: 2, padding: '12px', border: 'none', borderRadius: 8, background: '#1a1a2e', color: '#fff', fontSize: 14, fontWeight: 600, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8 }}>
          <Send size={15} /> Start Exam
        </button>
      </div>
    </div>
  </div>
);

const ExamTaking: React.FC<{ exam: Exam; onSubmit: (a: Record<string, string>) => void }> = ({ exam, onSubmit }) => {
  const [current, setCurrent] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [flagged, setFlagged] = useState<Set<string>>(new Set());
  const [timeLeft, setTimeLeft] = useState(exam.duration * 60);
  const [lastSaved, setLastSaved] = useState(new Date());
  const timerRef = useRef<ReturnType<typeof setInterval>>();

  useEffect(() => {
    timerRef.current = setInterval(() => {
      setTimeLeft(t => {
        if (t <= 1) { clearInterval(timerRef.current); onSubmit(answers); return 0; }
        return t - 1;
      });
    }, 1000);
    return () => clearInterval(timerRef.current);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => setLastSaved(new Date()), 30000);
    return () => clearInterval(interval);
  }, []);

  const mins = Math.floor(timeLeft / 60);
  const secs = timeLeft % 60;
  const q = exam.questions[current];

  const toggleFlag = () => {
    setFlagged(f => { const n = new Set(f); n.has(q.id) ? n.delete(q.id) : n.add(q.id); return n; });
  };

  const handleSubmit = () => { clearInterval(timerRef.current); onSubmit(answers); };

  return (
    <div style={{ flex: 1, display: 'flex', height: '100vh', overflow: 'hidden', fontFamily: "'DM Sans', sans-serif" }}>
      {/* Left panel */}
      <div style={{ width: 200, borderRight: '1px solid #e2e8f0', background: '#fff', display: 'flex', flexDirection: 'column', padding: 16, flexShrink: 0 }}>
        <div style={{ marginBottom: 16 }}>
          <div style={{ fontSize: 14, fontWeight: 700, color: '#1a1a2e' }}>{exam.title}</div>
          <div style={{ fontSize: 11, color: '#64748b' }}>{exam.className} · {Object.keys(answers).length}/{exam.questions.length} answered</div>
        </div>
        <div style={{ fontSize: 11, fontWeight: 700, color: '#94a3b8', marginBottom: 8, textTransform: 'uppercase', letterSpacing: '0.05em' }}>Questions</div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: 16 }}>
          {exam.questions.map((q, i) => (
            <button key={q.id} onClick={() => setCurrent(i)} style={{
              width: 32, height: 32, borderRadius: 8, border: 'none', cursor: 'pointer', fontSize: 12, fontWeight: 700,
              background: i === current ? '#1a1a2e' : answers[q.id] ? '#dcfce7' : flagged.has(q.id) ? '#fff7ed' : '#f1f5f9',
              color: i === current ? '#fff' : answers[q.id] ? '#166534' : flagged.has(q.id) ? '#b45309' : '#64748b',
            }}>{i + 1}</button>
          ))}
        </div>
        <div style={{ fontSize: 11, fontWeight: 700, color: '#94a3b8', marginBottom: 8, textTransform: 'uppercase', letterSpacing: '0.05em' }}>Legend</div>
        {[['#1a1a2e', '#fff', 'Current'], ['#dcfce7', '#166534', 'Answered'], ['#fff7ed', '#b45309', 'Flagged'], ['#f1f5f9', '#64748b', 'Unanswered']].map(([bg, c, l]) => (
          <div key={l} style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 4 }}>
            <div style={{ width: 12, height: 12, background: bg, borderRadius: 3, border: '1px solid #e2e8f0' }} />
            <span style={{ fontSize: 11, color: '#64748b' }}>{l}</span>
          </div>
        ))}
        <div style={{ marginTop: 'auto', fontSize: 11, fontWeight: 700, color: '#94a3b8', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Progress</div>
        <div style={{ width: '100%', height: 6, background: '#f1f5f9', borderRadius: 99, overflow: 'hidden', marginTop: 6 }}>
          <div style={{ width: `${(Object.keys(answers).length / exam.questions.length) * 100}%`, height: '100%', background: '#1a1a2e', borderRadius: 99 }} />
        </div>
      </div>

      {/* Main content */}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
        {/* Top bar */}
        <div style={{ borderBottom: '1px solid #e2e8f0', background: '#fff', padding: '12px 24px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ fontSize: 12, color: '#94a3b8', display: 'flex', alignItems: 'center', gap: 6 }}>
            <FileText size={12} /> Saved {lastSaved.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <div style={{ background: '#1a1a2e', color: '#fff', borderRadius: 8, padding: '6px 14px', fontSize: 14, fontWeight: 700, display: 'flex', alignItems: 'center', gap: 6 }}>
              <Clock size={14} /> {String(mins).padStart(2, '0')}:{String(secs).padStart(2, '0')}
            </div>
            <button onClick={handleSubmit} style={{ background: '#4f8ef7', color: '#fff', border: 'none', borderRadius: 8, padding: '7px 16px', fontSize: 13, fontWeight: 600, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 6 }}>
              <Send size={14} /> Submit
            </button>
          </div>
        </div>

        {/* Question area */}
        <div style={{ flex: 1, overflowY: 'auto', padding: 32 }}>
          <div style={{ background: '#fff', borderRadius: 12, border: '1px solid #e2e8f0', padding: 28, maxWidth: 700 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
              <div style={{ display: 'flex', gap: 8 }}>
                <span style={{ fontSize: 12, color: '#64748b' }}>Q{current + 1} of {exam.questions.length}</span>
                <span style={{ background: '#f1f5f9', color: '#374151', fontSize: 11, fontWeight: 700, padding: '2px 8px', borderRadius: 6 }}>
                  {q.type === 'mcq' ? 'Multiple Choice' : q.type === 'short_answer' ? 'Short Answer' : 'Essay'}
                </span>
                <span style={{ background: '#1a1a2e', color: '#fff', fontSize: 11, fontWeight: 700, padding: '2px 8px', borderRadius: 6 }}>{q.marks} marks</span>
              </div>
              <button onClick={toggleFlag} style={{ display: 'flex', alignItems: 'center', gap: 4, border: 'none', background: 'transparent', cursor: 'pointer', fontSize: 12, color: flagged.has(q.id) ? '#f59e0b' : '#94a3b8' }}>
                <Flag size={14} /> Flag
              </button>
            </div>
            <div style={{ fontSize: 16, fontWeight: 600, color: '#1a1a2e', marginBottom: 20 }}>{q.text}</div>
            {q.type === 'mcq' && q.options ? (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                {q.options.map((opt, i) => (
                  <label key={i} style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '12px 16px', border: `2px solid ${answers[q.id] === String(i) ? '#1a1a2e' : '#e2e8f0'}`, borderRadius: 8, cursor: 'pointer', background: answers[q.id] === String(i) ? '#f0f9ff' : '#fff' }}>
                    <input type="radio" name={q.id} checked={answers[q.id] === String(i)} onChange={() => setAnswers(a => ({ ...a, [q.id]: String(i) }))} style={{ accentColor: '#1a1a2e' }} />
                    <span style={{ fontSize: 14, color: '#374151' }}>{opt}</span>
                  </label>
                ))}
              </div>
            ) : (
              <div>
                <textarea
                  placeholder="Type your answer here..."
                  value={answers[q.id] || ''}
                  onChange={e => setAnswers(a => ({ ...a, [q.id]: e.target.value }))}
                  style={{ width: '100%', minHeight: 140, padding: '12px', border: '1.5px solid #e2e8f0', borderRadius: 8, fontSize: 14, color: '#1a1a2e', resize: 'vertical', outline: 'none', fontFamily: "'DM Sans', sans-serif", boxSizing: 'border-box' }}
                />
                <div style={{ fontSize: 11, color: '#94a3b8', textAlign: 'right', marginTop: 4 }}>
                  {(answers[q.id] || '').split(/\s+/).filter(Boolean).length} words · {(answers[q.id] || '').length} chars
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Navigation */}
        <div style={{ borderTop: '1px solid #e2e8f0', background: '#fff', padding: '16px 32px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <button onClick={() => setCurrent(c => Math.max(0, c - 1))} disabled={current === 0} style={{ display: 'flex', alignItems: 'center', gap: 6, border: 'none', background: 'transparent', cursor: current > 0 ? 'pointer' : 'default', fontSize: 13, color: current > 0 ? '#374151' : '#cbd5e1' }}>
            <ChevronLeft size={16} /> Previous
          </button>
          {current === exam.questions.length - 1
            ? <button onClick={handleSubmit} style={{ display: 'flex', alignItems: 'center', gap: 6, background: '#1a1a2e', color: '#fff', border: 'none', borderRadius: 8, padding: '10px 20px', fontSize: 13, fontWeight: 600, cursor: 'pointer' }}><Send size={14} /> Submit Exam</button>
            : <button onClick={() => setCurrent(c => Math.min(exam.questions.length - 1, c + 1))} style={{ display: 'flex', alignItems: 'center', gap: 6, background: '#1a1a2e', color: '#fff', border: 'none', borderRadius: 8, padding: '10px 20px', fontSize: 13, fontWeight: 600, cursor: 'pointer' }}>Next <ChevronRight size={14} /></button>
          }
        </div>
      </div>
    </div>
  );
};

const ExamSubmitted: React.FC<{ exam: Exam; onBack: () => void }> = ({ exam, onBack }) => (
  <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#f8fafc', fontFamily: "'DM Sans', sans-serif" }}>
    <div style={{ background: '#fff', borderRadius: 16, padding: '48px 36px', textAlign: 'center', maxWidth: 420, boxShadow: '0 4px 24px rgba(0,0,0,0.07)' }}>
      <div style={{ width: 56, height: 56, background: '#dcfce7', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 20px' }}>
        <CheckCircle size={28} color="#16a34a" />
      </div>
      <div style={{ fontSize: 22, fontWeight: 700, color: '#1a1a2e', marginBottom: 6 }}>Exam Submitted!</div>
      <div style={{ fontSize: 13, color: '#64748b', marginBottom: 24 }}>{exam.title}</div>
      <div style={{ background: '#fffbeb', border: '1px solid #fde68a', borderRadius: 10, padding: '12px 16px', display: 'flex', gap: 8, alignItems: 'center', marginBottom: 24, textAlign: 'left' }}>
        <AlertTriangle size={14} color="#f59e0b" style={{ flexShrink: 0 }} />
        <span style={{ fontSize: 12, color: '#92400e' }}>Awaiting grading by your teacher.</span>
      </div>
      <button onClick={onBack} style={{ width: '100%', padding: '12px', background: '#1a1a2e', color: '#fff', border: 'none', borderRadius: 8, fontSize: 14, fontWeight: 600, cursor: 'pointer', marginBottom: 10 }}>Back to Exams</button>
      <button onClick={onBack} style={{ width: '100%', padding: '12px', background: 'transparent', color: '#64748b', border: 'none', fontSize: 14, cursor: 'pointer' }}>View Results</button>
    </div>
  </div>
);
