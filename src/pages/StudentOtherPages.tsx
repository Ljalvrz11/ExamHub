import React, { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { MOCK_SUBMISSIONS, MOCK_CLASSES, STUDENT_CLASSES, MOCK_EXAMS } from '../data/mockData';
import { FileText, TrendingUp, Award, CheckCircle, BookOpen, LogOut, Plus, Search } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';

const s: Record<string, React.CSSProperties> = {
  page: { padding: '28px 32px', flex: 1, overflowY: 'auto', background: '#f8fafc' },
  title: { fontSize: 22, fontWeight: 700, color: '#1a1a2e', marginBottom: 2 },
  sub: { fontSize: 13, color: '#64748b', marginBottom: 24 },
  statsRow: { display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 16, marginBottom: 24 },
  statCard: { background: '#fff', borderRadius: 12, padding: '20px', border: '1px solid #e2e8f0' },
  statNum: { fontSize: 24, fontWeight: 700, color: '#1a1a2e', marginBottom: 2 },
  statLabel: { fontSize: 11, color: '#64748b', textTransform: 'uppercase' as const, letterSpacing: '0.05em', fontWeight: 600 },
  row2: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginBottom: 24 },
  card: { background: '#fff', borderRadius: 12, padding: '20px', border: '1px solid #e2e8f0' },
  cardTitle: { fontSize: 14, fontWeight: 600, color: '#1a1a2e', marginBottom: 16 },
  table: { width: '100%', borderCollapse: 'collapse' as const, fontSize: 13 },
  th: { textAlign: 'left' as const, padding: '8px 0', fontSize: 11, fontWeight: 700, color: '#94a3b8', textTransform: 'uppercase' as const, letterSpacing: '0.05em', borderBottom: '1px solid #e2e8f0' },
  td: { padding: '12px 0', borderBottom: '1px solid #f1f5f9', color: '#374151', verticalAlign: 'middle' as const },
  gradeBadge: { display: 'inline-block', padding: '2px 8px', borderRadius: 6, fontSize: 11, fontWeight: 700 },
  statusBadge: { display: 'inline-flex', alignItems: 'center', gap: 4, padding: '3px 10px', borderRadius: 6, fontSize: 11, fontWeight: 600 },
};

export const StudentResults: React.FC = () => {
  const { user } = useAuth();
  const mySubmissions = MOCK_SUBMISSIONS.filter(s => s.studentId === user?.id && s.status === 'graded');
  const avgScore = mySubmissions.length > 0
    ? Math.round(mySubmissions.reduce((a, s) => a + (s.score! / s.totalMarks) * 100, 0) / mySubmissions.length)
    : 0;
  const bestScore = mySubmissions.length > 0 ? Math.max(...mySubmissions.map(s => Math.round(s.score! / s.totalMarks * 100))) : 0;
  const passed = mySubmissions.filter(s => (s.score! / s.totalMarks) >= 0.5).length;

  const chartData = mySubmissions.map(s => ({
    name: s.examTitle.length > 14 ? s.examTitle.slice(0, 14) + '...' : s.examTitle,
    score: Math.round((s.score! / s.totalMarks) * 100),
  }));

  const gradeDistribution = Object.entries(
    mySubmissions.reduce((acc, s) => { acc[s.grade!] = (acc[s.grade!] || 0) + 1; return acc; }, {} as Record<string, number>)
  ).map(([g, count]) => ({ name: g, value: count }));

  const gradeColors = ['#16a34a', '#4f8ef7', '#f59e0b', '#ef4444', '#8b5cf6'];

  const gradeStyle = (g?: string) => {
    if (!g) return {};
    if (['A+', 'A'].includes(g)) return { background: '#dcfce7', color: '#166534' };
    if (['B+', 'B'].includes(g)) return { background: '#dbeafe', color: '#1e40af' };
    if (['C+', 'C'].includes(g)) return { background: '#fef9c3', color: '#854d0e' };
    return { background: '#fee2e2', color: '#991b1b' };
  };

  return (
    <div style={s.page}>
      <div style={s.title}>My Results</div>
      <div style={s.sub}>View your exam performance and grades</div>
      <div style={s.statsRow}>
        {[
          { icon: <FileText size={20} color="#4f8ef7" />, num: mySubmissions.length, label: 'Exams Taken' },
          { icon: <TrendingUp size={20} color="#10b981" />, num: `${avgScore}%`, label: 'Average Score' },
          { icon: <Award size={20} color="#8b5cf6" />, num: `${bestScore}%`, label: 'Best Score' },
          { icon: <CheckCircle size={20} color="#f59e0b" />, num: `${passed}/${mySubmissions.length}`, label: 'Passed' },
        ].map((stat, i) => (
          <div key={i} style={s.statCard}>
            <div style={{ marginBottom: 10 }}>{stat.icon}</div>
            <div style={s.statNum}>{stat.num}</div>
            <div style={s.statLabel}>{stat.label}</div>
          </div>
        ))}
      </div>
      <div style={s.row2}>
        <div style={s.card}>
          <div style={s.cardTitle}>Score by Exam</div>
          <ResponsiveContainer width="100%" height={180}>
            <BarChart data={chartData}>
              <XAxis dataKey="name" tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
              <YAxis domain={[0, 100]} tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={{ fontSize: 12, borderRadius: 8, border: '1px solid #e2e8f0' }} />
              <Bar dataKey="score" fill="#16a34a" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
        <div style={s.card}>
          <div style={s.cardTitle}>Grade Distribution</div>
          {gradeDistribution.length > 0 ? (
            <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
              <PieChart width={140} height={140}>
                <Pie data={gradeDistribution} cx={70} cy={70} innerRadius={40} outerRadius={65} dataKey="value">
                  {gradeDistribution.map((_, i) => <Cell key={i} fill={gradeColors[i % gradeColors.length]} />)}
                </Pie>
              </PieChart>
              <div>
                {gradeDistribution.map((g, i) => (
                  <div key={g.name} style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 6, fontSize: 12 }}>
                    <div style={{ width: 10, height: 10, background: gradeColors[i], borderRadius: 2 }} />
                    <span style={{ color: '#374151', fontWeight: 600 }}>{g.name}</span>
                    <span style={{ color: '#94a3b8' }}>{Math.round(g.value / mySubmissions.length * 100)}%</span>
                  </div>
                ))}
              </div>
            </div>
          ) : <div style={{ textAlign: 'center', color: '#94a3b8', fontSize: 13, padding: 24 }}>No graded results yet</div>}
        </div>
      </div>
      <div style={s.card}>
        <div style={s.cardTitle}>All Results</div>
        <table style={s.table}>
          <thead>
            <tr>
              {['Exam', 'Class', 'Date', 'Score', 'Grade', 'Status'].map(h => <th key={h} style={s.th}>{h}</th>)}
            </tr>
          </thead>
          <tbody>
            {mySubmissions.map(sub => (
              <tr key={sub.id}>
                <td style={{ ...s.td, fontWeight: 600 }}>{sub.examTitle}</td>
                <td style={s.td}>{sub.className}</td>
                <td style={{ ...s.td, fontSize: 12, color: '#64748b' }}>{new Date(sub.submittedAt).toLocaleDateString()}</td>
                <td style={s.td}>{sub.score}/{sub.totalMarks} ({Math.round(sub.score! / sub.totalMarks * 100)}%)</td>
                <td style={s.td}><span style={{ ...s.gradeBadge, ...gradeStyle(sub.grade) }}>{sub.grade}</span></td>
                <td style={s.td}><span style={{ ...s.statusBadge, background: '#dcfce7', color: '#166534' }}><CheckCircle size={10} /> Graded</span></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export const MyClasses: React.FC = () => {
  const { user } = useAuth();
  const [classCode, setClassCode] = useState('');
  const myClassIds = STUDENT_CLASSES[user?.id || ''] || [];
  const myClasses = MOCK_CLASSES.filter(c => myClassIds.includes(c.id));
  const availableCodes = MOCK_CLASSES.filter(c => !myClassIds.includes(c.id));

  const totalExams = myClasses.reduce((a, c) => {
    const exams = MOCK_EXAMS.filter(e => e.classId === c.id);
    return a + exams.length;
  }, 0);

  return (
    <div style={s.page}>
      <div style={s.title}>My Classes</div>
      <div style={s.sub}>Manage your class enrollments</div>
      <div style={{ display: 'grid', gridTemplateColumns: '280px 1fr', gap: 20 }}>
        {/* Join section */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <div style={{ background: '#fff', borderRadius: 12, padding: '20px', border: '1px solid #e2e8f0' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 16 }}>
              <Plus size={16} color="#1a1a2e" />
              <div style={{ fontSize: 14, fontWeight: 700, color: '#1a1a2e' }}>Join a Class</div>
            </div>
            <div style={{ fontSize: 12, color: '#64748b', marginBottom: 12 }}>Enter the class code from your teacher</div>
            <div style={{ fontSize: 11, fontWeight: 700, color: '#374151', marginBottom: 6 }}>Class Code</div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, border: '1.5px solid #e2e8f0', borderRadius: 8, padding: '8px 12px', background: '#f8fafc', marginBottom: 14 }}>
              <span style={{ color: '#94a3b8', fontSize: 13 }}>#</span>
              <input value={classCode} onChange={e => setClassCode(e.target.value)} placeholder="e.g. MATH01" style={{ border: 'none', outline: 'none', fontSize: 13, background: 'transparent', fontFamily: "'DM Sans', sans-serif", flex: 1 }} />
            </div>
            <button style={{ width: '100%', padding: '10px', background: '#e2e8f0', color: '#64748b', border: 'none', borderRadius: 8, fontSize: 13, fontWeight: 600, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6 }}>
              <Plus size={14} /> Join Class
            </button>
          </div>
          <div style={{ background: '#fff', borderRadius: 12, padding: '20px', border: '1px solid #e2e8f0' }}>
            <div style={{ fontSize: 12, fontWeight: 700, color: '#94a3b8', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: 12 }}>Available Class Codes</div>
            {availableCodes.map(c => (
              <div key={c.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
                <span style={{ fontSize: 13, color: '#374151' }}>{c.name}</span>
                <span style={{ background: '#f1f5f9', color: '#374151', fontSize: 11, fontWeight: 700, padding: '2px 8px', borderRadius: 6, fontFamily: 'monospace' }}>{c.code}</span>
              </div>
            ))}
          </div>
          <div style={{ background: '#1a1a2e', borderRadius: 12, padding: '20px', color: '#fff' }}>
            <div style={{ fontSize: 24, fontWeight: 700, marginBottom: 2 }}>{myClasses.length}</div>
            <div style={{ fontSize: 11, color: '#94a3b8', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: 16 }}>Enrolled Classes</div>
            <div style={{ fontSize: 24, fontWeight: 700, marginBottom: 2 }}>{totalExams}</div>
            <div style={{ fontSize: 11, color: '#94a3b8', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Total Exams</div>
          </div>
        </div>

        {/* Classes list */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          {myClasses.map(cls => {
            const classExams = MOCK_EXAMS.filter(e => e.classId === cls.id);
            return (
              <div key={cls.id} style={{ background: '#fff', borderRadius: 12, padding: '20px', border: '1px solid #e2e8f0' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 6 }}>
                  <div style={{ display: 'flex', gap: 12 }}>
                    <div style={{ width: 40, height: 40, background: '#f1f5f9', borderRadius: 10, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                      <BookOpen size={18} color="#374151" />
                    </div>
                    <div>
                      <div style={{ fontSize: 15, fontWeight: 700, color: '#1a1a2e' }}>{cls.name}</div>
                      <div style={{ fontSize: 12, color: '#ef4444', fontWeight: 600 }}>{cls.subject}</div>
                    </div>
                  </div>
                  <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                    <span style={{ background: '#f1f5f9', color: '#374151', fontSize: 11, fontWeight: 700, padding: '2px 8px', borderRadius: 6, fontFamily: 'monospace' }}>{cls.code}</span>
                    <button style={{ color: '#ef4444', background: 'transparent', border: 'none', fontSize: 12, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 4, fontWeight: 600 }}>
                      <LogOut size={12} /> Leave
                    </button>
                  </div>
                </div>
                <div style={{ fontSize: 12, color: '#64748b', marginBottom: 12, marginLeft: 52, lineHeight: 1.5 }}>{cls.description}</div>
                <div style={{ display: 'flex', gap: 16, marginLeft: 52, fontSize: 12, color: '#94a3b8' }}>
                  <span>👤 {cls.teacherName}</span>
                  <span>👥 {cls.studentCount} students</span>
                  <span>📋 {classExams.length} exams</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
