import React from 'react';
import { useAuth } from '../contexts/AuthContext';
import { MOCK_EXAMS, MOCK_SUBMISSIONS, MOCK_CLASSES, STUDENT_CLASSES } from '../data/mockData';
import { Users, BookOpen, CheckCircle, TrendingUp, ChevronRight } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';

const s: Record<string, React.CSSProperties> = {
  page: { padding: '28px 32px', flex: 1, overflowY: 'auto', background: '#f8fafc' },
  title: { fontSize: 22, fontWeight: 700, color: '#1a1a2e', marginBottom: 2 },
  sub: { fontSize: 13, color: '#64748b', marginBottom: 24 },
  statsRow: { display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 16, marginBottom: 24 },
  statCard: { background: '#fff', borderRadius: 12, padding: '20px', border: '1px solid #e2e8f0' },
  statIcon: { marginBottom: 12 },
  statNum: { fontSize: 24, fontWeight: 700, color: '#1a1a2e', marginBottom: 2 },
  statLabel: { fontSize: 11, color: '#64748b', textTransform: 'uppercase', letterSpacing: '0.05em', fontWeight: 600 },
  row2: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginBottom: 24 },
  card: { background: '#fff', borderRadius: 12, padding: '20px', border: '1px solid #e2e8f0' },
  cardTitle: { fontSize: 14, fontWeight: 600, color: '#1a1a2e', marginBottom: 16 },
  cardHeader: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 },
  viewAll: { fontSize: 12, color: '#4f8ef7', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 2 },
  emptyState: { textAlign: 'center', color: '#94a3b8', fontSize: 13, padding: '24px 0' },
  tableHeader: { display: 'grid', gridTemplateColumns: '1fr auto auto auto', gap: 8, padding: '8px 0', borderBottom: '1px solid #e2e8f0', marginBottom: 8 },
  tableHeaderCell: { fontSize: 11, fontWeight: 600, color: '#94a3b8', textTransform: 'uppercase', letterSpacing: '0.05em' },
  tableRow: { display: 'grid', gridTemplateColumns: '1fr auto auto auto', gap: 8, padding: '12px 0', borderBottom: '1px solid #f1f5f9', alignItems: 'center' },
  tableCell: { fontSize: 13, color: '#374151' },
  grade: { fontSize: 13, fontWeight: 700, color: '#16a34a' },
  score: { fontSize: 12, color: '#64748b' },
};

interface Props { onTabChange: (tab: string) => void }

export const StudentDashboard: React.FC<Props> = ({ onTabChange }) => {
  const { user } = useAuth();
  const myClassIds = STUDENT_CLASSES[user?.id || ''] || [];
  const myClasses = MOCK_CLASSES.filter(c => myClassIds.includes(c.id));
  const myExams = MOCK_EXAMS.filter(e => myClassIds.includes(e.classId));
  const mySubmissions = MOCK_SUBMISSIONS.filter(s => s.studentId === user?.id && s.status === 'graded');
  const availableExams = myExams.filter(e => e.status === 'published' && !MOCK_SUBMISSIONS.find(s => s.studentId === user?.id && s.examId === e.id));

  const avgScore = mySubmissions.length > 0
    ? Math.round(mySubmissions.reduce((a, s) => a + (s.score! / s.totalMarks) * 100, 0) / mySubmissions.length)
    : 0;

  const chartData = mySubmissions.map(s => ({
    name: s.examTitle.length > 12 ? s.examTitle.slice(0, 12) + '...' : s.examTitle,
    score: Math.round((s.score! / s.totalMarks) * 100),
  }));

  return (
    <div style={s.page}>
      <div style={s.title}>Welcome back, {user?.name?.split(' ')[0]}</div>
      <div style={s.sub}>Your academic overview</div>
      <div style={s.statsRow}>
        {[
          { icon: <Users size={20} color="#4f8ef7" />, num: myClasses.length, label: 'Enrolled Classes' },
          { icon: <BookOpen size={20} color="#f59e0b" />, num: availableExams.length, label: 'Available Exams' },
          { icon: <CheckCircle size={20} color="#10b981" />, num: mySubmissions.length, label: 'Completed' },
          { icon: <TrendingUp size={20} color="#8b5cf6" />, num: `${avgScore}%`, label: 'Average Score' },
        ].map((stat, i) => (
          <div key={i} style={s.statCard}>
            <div style={s.statIcon}>{stat.icon}</div>
            <div style={s.statNum}>{stat.num}</div>
            <div style={s.statLabel}>{stat.label}</div>
          </div>
        ))}
      </div>
      <div style={s.row2}>
        <div style={s.card}>
          <div style={s.cardTitle}>Performance History</div>
          {chartData.length > 0 ? (
            <ResponsiveContainer width="100%" height={160}>
              <BarChart data={chartData}>
                <XAxis dataKey="name" tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                <YAxis domain={[0, 100]} tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                <Tooltip contentStyle={{ fontSize: 12, borderRadius: 8, border: '1px solid #e2e8f0' }} />
                <Bar dataKey="score" fill="#1a1a2e" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          ) : <div style={s.emptyState}>No results yet</div>}
        </div>
        <div style={s.card}>
          <div style={s.cardHeader}>
            <div style={s.cardTitle}>Available Exams</div>
            <span style={s.viewAll} onClick={() => onTabChange('exams')}>View all <ChevronRight size={12} /></span>
          </div>
          {availableExams.length === 0
            ? <div style={s.emptyState}>No available exams</div>
            : availableExams.slice(0, 3).map(e => (
              <div key={e.id} style={{ padding: '10px 0', borderBottom: '1px solid #f1f5f9' }}>
                <div style={{ fontSize: 13, fontWeight: 600, color: '#1a1a2e' }}>{e.title}</div>
                <div style={{ fontSize: 11, color: '#64748b' }}>{e.className} · {e.duration} min</div>
              </div>
            ))
          }
        </div>
      </div>
      <div style={s.card}>
        <div style={s.cardHeader}>
          <div style={s.cardTitle}>Recent Results</div>
          <span style={s.viewAll} onClick={() => onTabChange('results')}>View all <ChevronRight size={12} /></span>
        </div>
        {mySubmissions.length === 0 ? (
          <div style={s.emptyState}>No results yet</div>
        ) : (
          <>
            <div style={s.tableHeader}>
              <div style={s.tableHeaderCell}>Exam</div>
              <div style={s.tableHeaderCell}>Date</div>
              <div style={s.tableHeaderCell}>Score</div>
              <div style={s.tableHeaderCell}>Grade</div>
            </div>
            {mySubmissions.slice(0, 5).map(sub => (
              <div key={sub.id} style={s.tableRow}>
                <div style={s.tableCell}>{sub.examTitle}</div>
                <div style={{ ...s.tableCell, fontSize: 12, color: '#64748b' }}>{new Date(sub.submittedAt).toLocaleDateString()}</div>
                <div style={s.score}>{sub.score}/{sub.totalMarks}</div>
                <div style={s.grade}>{sub.grade}</div>
              </div>
            ))}
          </>
        )}
      </div>
    </div>
  );
};
