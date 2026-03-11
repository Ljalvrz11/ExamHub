import React, { useState } from 'react';
import { MOCK_USERS, MOCK_EXAMS, MOCK_SUBMISSIONS, MOCK_CLASSES } from '../data/mockData';
import { User } from '../types';
import { Users, FileText, ClipboardList, TrendingUp, LayoutDashboard, Eye, Trash2, Edit2, Plus, Search, X } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, LineChart, Line } from 'recharts';

const s: Record<string, React.CSSProperties> = {
  page: { padding: '28px 32px', flex: 1, overflowY: 'auto', background: '#f8fafc' },
  title: { fontSize: 22, fontWeight: 700, color: '#1a1a2e', marginBottom: 2 },
  sub: { fontSize: 13, color: '#64748b', marginBottom: 24 },
  statsRow: { display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 16, marginBottom: 24 },
  statCard: { background: '#fff', borderRadius: 12, padding: '20px', border: '1px solid #e2e8f0' },
  statNum: { fontSize: 28, fontWeight: 700, color: '#1a1a2e', marginBottom: 2 },
  statLabel: { fontSize: 11, color: '#64748b', textTransform: 'uppercase' as const, letterSpacing: '0.05em', fontWeight: 600 },
  statSub: { fontSize: 11, color: '#94a3b8' },
  card: { background: '#fff', borderRadius: 12, padding: '20px', border: '1px solid #e2e8f0', marginBottom: 16 },
  cardTitle: { fontSize: 14, fontWeight: 600, color: '#1a1a2e', marginBottom: 16 },
  row2: { display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 16, marginBottom: 24 },
  table: { width: '100%', borderCollapse: 'collapse' as const, fontSize: 13 },
  th: { textAlign: 'left' as const, padding: '10px 12px', fontSize: 11, fontWeight: 700, color: '#94a3b8', textTransform: 'uppercase' as const, letterSpacing: '0.05em', borderBottom: '1px solid #e2e8f0', background: '#f8fafc' },
  td: { padding: '12px', borderBottom: '1px solid #f1f5f9', color: '#374151', verticalAlign: 'middle' as const },
  roleBadge: { display: 'inline-block', padding: '2px 10px', borderRadius: 6, fontSize: 11, fontWeight: 700, textTransform: 'uppercase' as const, letterSpacing: '0.04em' },
  statusBadge: { display: 'inline-block', padding: '2px 10px', borderRadius: 6, fontSize: 11, fontWeight: 700 },
  actionBtn: { background: 'none', border: 'none', cursor: 'pointer', padding: 4, borderRadius: 4 },
  headerRow: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 },
  addBtn: { background: '#1a1a2e', color: '#fff', border: 'none', borderRadius: 8, padding: '10px 18px', fontSize: 13, fontWeight: 600, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 8 },
  miniStatRow: { display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 12, marginBottom: 20 },
  miniStat: { background: '#f8fafc', borderRadius: 10, padding: '16px', border: '1px solid #e2e8f0', textAlign: 'center' as const },
  miniStatNum: { fontSize: 20, fontWeight: 700, color: '#1a1a2e', marginBottom: 2 },
  miniStatLabel: { fontSize: 10, color: '#64748b', textTransform: 'uppercase' as const, letterSpacing: '0.05em' },
  filterTabs: { display: 'flex', gap: 4, marginBottom: 16, background: '#f1f5f9', borderRadius: 8, padding: 4, width: 'fit-content' },
  filterTab: { padding: '6px 14px', borderRadius: 6, border: 'none', cursor: 'pointer', fontSize: 12, fontWeight: 600, background: 'transparent', color: '#64748b' },
  filterTabActive: { background: '#fff', color: '#1a1a2e' },
  searchBox: { display: 'flex', alignItems: 'center', gap: 8, padding: '8px 12px', border: '1.5px solid #e2e8f0', borderRadius: 8, background: '#fff' },
  searchInput: { border: 'none', outline: 'none', fontSize: 13, color: '#1a1a2e', width: 180, fontFamily: "'DM Sans', sans-serif", background: 'transparent' },
  tableCard: { background: '#fff', borderRadius: 12, border: '1px solid #e2e8f0', overflow: 'hidden' },
  avatarCircle: { width: 32, height: 32, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 12, fontWeight: 700, color: '#fff', flexShrink: 0 },
  modal: { position: 'fixed' as const, inset: 0, background: 'rgba(0,0,0,0.4)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000 },
  modalCard: { background: '#fff', borderRadius: 16, padding: '28px', width: '100%', maxWidth: 480, boxShadow: '0 20px 60px rgba(0,0,0,0.15)' },
  modalTitle: { fontSize: 16, fontWeight: 700, color: '#1a1a2e', marginBottom: 20, display: 'flex', justifyContent: 'space-between', alignItems: 'center' },
  input: { width: '100%', padding: '10px 12px', border: '1.5px solid #e2e8f0', borderRadius: 8, fontSize: 13, outline: 'none', boxSizing: 'border-box' as const, fontFamily: "'DM Sans', sans-serif", marginBottom: 14, background: '#f8fafc' },
  label: { fontSize: 11, fontWeight: 600, color: '#374151', display: 'block', marginBottom: 6, textTransform: 'uppercase' as const, letterSpacing: '0.05em' },
  row2form: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 },
};

const avatarColors = ['#4f8ef7', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6', '#06b6d4', '#f97316'];
const getColor = (id: string) => avatarColors[id.charCodeAt(0) % avatarColors.length];
const getInitials = (name: string) => name.split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase();

export const AdminDashboard: React.FC<{ onTabChange: (t: string) => void }> = ({ onTabChange }) => {
  const students = MOCK_USERS.filter(u => u.role === 'student').length;
  const teachers = MOCK_USERS.filter(u => u.role === 'teacher').length;
  const admins = MOCK_USERS.filter(u => u.role === 'admin').length;

  const userDist = [{ name: 'Students', value: students }, { name: 'Teachers', value: teachers }, { name: 'Admin', value: admins }];
  const examsByStatus = [
    { name: 'Draft', count: MOCK_EXAMS.filter(e => e.status === 'draft').length },
    { name: 'Published', count: MOCK_EXAMS.filter(e => e.status === 'published').length },
    { name: 'Completed', count: MOCK_EXAMS.filter(e => e.status === 'completed').length },
  ];
  const studentsPerClass = MOCK_CLASSES.map(c => ({ name: c.name.length > 14 ? c.name.slice(0, 14) : c.name, count: c.studentCount }));
  const passRate = Math.round(MOCK_SUBMISSIONS.filter(s => s.status === 'graded' && s.score! / s.totalMarks >= 0.5).length / MOCK_SUBMISSIONS.filter(s => s.status === 'graded').length * 100);
  const pieColors = ['#4f8ef7', '#f59e0b', '#1a1a2e'];

  const quickLinks = [
    { icon: <Users size={18} />, label: 'Users', count: MOCK_USERS.length, tab: 'users' },
    { icon: <FileText size={18} />, label: 'Exams', count: MOCK_EXAMS.length, tab: 'exams' },
    { icon: <ClipboardList size={18} />, label: 'Results', count: MOCK_SUBMISSIONS.length, tab: 'results' },
    { icon: <TrendingUp size={18} />, label: 'Reports', count: '', tab: 'reports' },
    { icon: <span style={{ fontSize: 15 }}>&lt;/&gt;</span>, label: 'API Docs', count: '', tab: 'api' },
  ];

  return (
    <div style={s.page}>
      <div style={s.title}>Dashboard</div>
      <div style={s.sub}>Platform overview and statistics</div>
      <div style={s.statsRow}>
        {[
          { num: MOCK_USERS.length, label: 'Total Users', sub: `${students} students · ${teachers} teachers` },
          { num: MOCK_EXAMS.length, label: 'Total Exams', sub: `${MOCK_EXAMS.filter(e => e.status === 'published').length} published` },
          { num: MOCK_SUBMISSIONS.length, label: 'Submissions', sub: `${MOCK_SUBMISSIONS.filter(s => s.status === 'submitted').length} pending` },
          { num: `${passRate}%`, label: 'Pass Rate', sub: 'Avg score: 80%' },
        ].map((stat, i) => (
          <div key={i} style={s.statCard}>
            <div style={s.statNum}>{stat.num}</div>
            <div style={s.statLabel}>{stat.label}</div>
            <div style={s.statSub}>{stat.sub}</div>
          </div>
        ))}
      </div>
      <div style={s.row2}>
        <div style={s.card}>
          <div style={s.cardTitle}>User Distribution</div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <PieChart width={120} height={120}>
              <Pie data={userDist} cx={60} cy={60} innerRadius={35} outerRadius={55} dataKey="value">
                {userDist.map((_, i) => <Cell key={i} fill={pieColors[i]} />)}
              </Pie>
            </PieChart>
            <div>
              {userDist.map((d, i) => (
                <div key={d.name} style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 6, fontSize: 12 }}>
                  <div style={{ width: 8, height: 8, background: pieColors[i], borderRadius: 2 }} />
                  <span style={{ color: '#374151' }}>● {d.name}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
        <div style={s.card}>
          <div style={s.cardTitle}>Exams by Status</div>
          <ResponsiveContainer width="100%" height={120}>
            <BarChart data={examsByStatus}>
              <XAxis dataKey="name" tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={{ fontSize: 12, borderRadius: 8 }} />
              <Bar dataKey="count" fill="#1a1a2e" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
        <div style={s.card}>
          <div style={s.cardTitle}>Students per Class</div>
          <ResponsiveContainer width="100%" height={120}>
            <BarChart data={studentsPerClass} layout="vertical">
              <XAxis type="number" tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
              <YAxis dataKey="name" type="category" tick={{ fontSize: 9, fill: '#94a3b8' }} axisLine={false} tickLine={false} width={80} />
              <Tooltip contentStyle={{ fontSize: 12, borderRadius: 8 }} />
              <Bar dataKey="count" fill="#1a1a2e" radius={[0, 4, 4, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: 12 }}>
        {quickLinks.map(l => (
          <div key={l.tab} onClick={() => onTabChange(l.tab)} style={{ background: '#fff', borderRadius: 12, padding: '16px', border: '1px solid #e2e8f0', cursor: 'pointer', textAlign: 'center' }}>
            <div style={{ color: '#374151', marginBottom: 6 }}>{l.icon}</div>
            <div style={{ fontSize: 14, fontWeight: 700, color: '#1a1a2e' }}>{l.label}</div>
            {l.count !== '' && <div style={{ fontSize: 12, color: '#94a3b8' }}>{l.count}</div>}
          </div>
        ))}
      </div>
    </div>
  );
};

export const AdminUsers: React.FC = () => {
  const [users, setUsers] = useState([...MOCK_USERS]);
  const [filter, setFilter] = useState<'All' | 'Student' | 'Teacher' | 'Admin'>('All');
  const [search, setSearch] = useState('');
  const [editUser, setEditUser] = useState<User | null>(null);
  const [deleteUser, setDeleteUser] = useState<User | null>(null);
  const [showAdd, setShowAdd] = useState(false);
  const [newUser, setNewUser] = useState({ name: '', email: '', role: 'student', department: '', phone: '' });

  const filtered = users.filter(u => {
    const matchRole = filter === 'All' || u.role === filter.toLowerCase();
    const matchSearch = u.name.toLowerCase().includes(search.toLowerCase()) || u.email.toLowerCase().includes(search.toLowerCase());
    return matchRole && matchSearch;
  });

  const handleDelete = () => {
    if (deleteUser) setUsers(prev => prev.filter(u => u.id !== deleteUser.id));
    setDeleteUser(null);
  };

  const handleSaveEdit = () => {
    if (editUser) setUsers(prev => prev.map(u => u.id === editUser.id ? editUser : u));
    setEditUser(null);
  };

  const handleAddUser = () => {
    const u: User = { id: String(Date.now()), name: newUser.name, email: newUser.email, role: newUser.role as any, department: newUser.department, phone: newUser.phone, joinedAt: new Date().toISOString().split('T')[0] };
    setUsers(prev => [...prev, u]);
    setShowAdd(false);
    setNewUser({ name: '', email: '', role: 'student', department: '', phone: '' });
  };

  const roleStyle = (role: string) => {
    if (role === 'admin') return { background: '#1a1a2e', color: '#fff' };
    if (role === 'teacher') return { background: '#dbeafe', color: '#1e40af' };
    return { background: '#f1f5f9', color: '#374151' };
  };

  return (
    <div style={s.page}>
      <div style={s.headerRow}>
        <div><div style={s.title}>User Management</div><div style={s.sub}>Manage all platform users</div></div>
        <button style={s.addBtn} onClick={() => setShowAdd(true)}><Plus size={16} /> Add User</button>
      </div>
      <div style={s.miniStatRow}>
        {[
          { num: users.length, label: 'Total Users', icon: '👥' },
          { num: users.filter(u => u.role === 'student').length, label: 'Students', icon: '🎓' },
          { num: users.filter(u => u.role === 'teacher').length, label: 'Teachers', icon: '📖' },
          { num: users.filter(u => u.role === 'admin').length, label: 'Admins', icon: '🔒' },
        ].map(stat => (
          <div key={stat.label} style={s.miniStat}>
            <div style={{ fontSize: 20, marginBottom: 4 }}>{stat.icon}</div>
            <div style={s.miniStatNum}>{stat.num}</div>
            <div style={s.miniStatLabel}>{stat.label}</div>
          </div>
        ))}
      </div>
      <div style={{ display: 'flex', gap: 16, alignItems: 'center', marginBottom: 16, flexWrap: 'wrap' }}>
        <div style={s.filterTabs}>
          {(['All', 'Student', 'Teacher', 'Admin'] as const).map(f => (
            <button key={f} style={{ ...s.filterTab, ...(filter === f ? s.filterTabActive : {}) }} onClick={() => setFilter(f)}>{f}</button>
          ))}
        </div>
        <div style={s.searchBox}>
          <Search size={14} color="#94a3b8" />
          <input style={s.searchInput} placeholder="Search users..." value={search} onChange={e => setSearch(e.target.value)} />
        </div>
      </div>
      <div style={s.tableCard}>
        <table style={s.table}>
          <thead>
            <tr>{['User', 'Email', 'Role', 'Department', 'Joined', 'Actions'].map(h => <th key={h} style={s.th}>{h}</th>)}</tr>
          </thead>
          <tbody>
            {filtered.map(u => (
              <tr key={u.id}>
                <td style={s.td}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                    <div style={{ ...s.avatarCircle, background: getColor(u.id) }}>{getInitials(u.name)}</div>
                    <span style={{ fontWeight: 600 }}>{u.name}</span>
                  </div>
                </td>
                <td style={s.td}>{u.email}</td>
                <td style={s.td}><span style={{ ...s.roleBadge, ...roleStyle(u.role) }}>{u.role}</span></td>
                <td style={{ ...s.td, color: '#64748b', fontSize: 12 }}>{u.department || '—'}</td>
                <td style={{ ...s.td, fontSize: 12, color: '#64748b' }}>{u.joinedAt}</td>
                <td style={s.td}>
                  <button style={s.actionBtn} onClick={() => setEditUser({ ...u })}><Edit2 size={14} color="#64748b" /></button>
                  <button style={s.actionBtn} onClick={() => setDeleteUser(u)}><Trash2 size={14} color="#ef4444" /></button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Edit Modal */}
      {editUser && (
        <div style={s.modal}>
          <div style={s.modalCard}>
            <div style={s.modalTitle}>Edit User — {editUser.name} <button style={{ background: 'none', border: 'none', cursor: 'pointer' }} onClick={() => setEditUser(null)}><X size={16} /></button></div>
            <div style={s.row2form}>
              <div><label style={s.label}>Full Name *</label><input style={s.input} value={editUser.name} onChange={e => setEditUser({ ...editUser, name: e.target.value })} /></div>
              <div><label style={s.label}>Role</label><select style={{ ...s.input }} value={editUser.role} onChange={e => setEditUser({ ...editUser, role: e.target.value as any })}><option value="student">Student</option><option value="teacher">Teacher</option><option value="admin">Admin</option></select></div>
            </div>
            <label style={s.label}>Email Address *</label>
            <input style={s.input} value={editUser.email} onChange={e => setEditUser({ ...editUser, email: e.target.value })} />
            <label style={s.label}>New Password (leave blank to keep current)</label>
            <input style={s.input} type="password" placeholder="••••••••" />
            <div style={s.row2form}>
              <div><label style={s.label}>Department</label><input style={s.input} value={editUser.department || ''} onChange={e => setEditUser({ ...editUser, department: e.target.value })} /></div>
              <div><label style={s.label}>Phone</label><input style={s.input} value={editUser.phone || ''} onChange={e => setEditUser({ ...editUser, phone: e.target.value })} /></div>
            </div>
            <div style={{ display: 'flex', gap: 10, justifyContent: 'flex-end' }}>
              <button onClick={() => setEditUser(null)} style={{ padding: '10px 20px', border: '1.5px solid #e2e8f0', borderRadius: 8, background: '#fff', fontSize: 13, cursor: 'pointer', color: '#374151' }}>Cancel</button>
              <button onClick={handleSaveEdit} style={{ padding: '10px 20px', border: 'none', borderRadius: 8, background: '#1a1a2e', color: '#fff', fontSize: 13, fontWeight: 600, cursor: 'pointer' }}>Save Changes</button>
            </div>
          </div>
        </div>
      )}

      {/* Delete Modal */}
      {deleteUser && (
        <div style={s.modal}>
          <div style={{ ...s.modalCard, maxWidth: 380 }}>
            <div style={{ fontSize: 16, fontWeight: 700, color: '#1a1a2e', marginBottom: 12 }}>Delete User</div>
            <div style={{ fontSize: 13, color: '#64748b', marginBottom: 24, lineHeight: 1.6 }}>Are you sure you want to permanently delete this user? This action cannot be undone.</div>
            <div style={{ display: 'flex', gap: 10, justifyContent: 'flex-end' }}>
              <button onClick={() => setDeleteUser(null)} style={{ padding: '10px 20px', border: '1.5px solid #e2e8f0', borderRadius: 8, background: '#fff', fontSize: 13, cursor: 'pointer', color: '#374151' }}>Cancel</button>
              <button onClick={handleDelete} style={{ padding: '10px 20px', border: 'none', borderRadius: 8, background: '#1a1a2e', color: '#fff', fontSize: 13, fontWeight: 600, cursor: 'pointer' }}>Delete User</button>
            </div>
          </div>
        </div>
      )}

      {/* Add User Modal */}
      {showAdd && (
        <div style={s.modal}>
          <div style={s.modalCard}>
            <div style={s.modalTitle}>Add New User <button style={{ background: 'none', border: 'none', cursor: 'pointer' }} onClick={() => setShowAdd(false)}><X size={16} /></button></div>
            <div style={s.row2form}>
              <div><label style={s.label}>Full Name</label><input style={s.input} placeholder="John Doe" value={newUser.name} onChange={e => setNewUser({ ...newUser, name: e.target.value })} /></div>
              <div><label style={s.label}>Role</label><select style={{ ...s.input }} value={newUser.role} onChange={e => setNewUser({ ...newUser, role: e.target.value })}><option value="student">Student</option><option value="teacher">Teacher</option><option value="admin">Admin</option></select></div>
            </div>
            <label style={s.label}>Email</label>
            <input style={s.input} placeholder="user@example.com" value={newUser.email} onChange={e => setNewUser({ ...newUser, email: e.target.value })} />
            <div style={s.row2form}>
              <div><label style={s.label}>Department</label><input style={s.input} value={newUser.department} onChange={e => setNewUser({ ...newUser, department: e.target.value })} /></div>
              <div><label style={s.label}>Phone</label><input style={s.input} value={newUser.phone} onChange={e => setNewUser({ ...newUser, phone: e.target.value })} /></div>
            </div>
            <div style={{ display: 'flex', gap: 10, justifyContent: 'flex-end' }}>
              <button onClick={() => setShowAdd(false)} style={{ padding: '10px 20px', border: '1.5px solid #e2e8f0', borderRadius: 8, background: '#fff', fontSize: 13, cursor: 'pointer', color: '#374151' }}>Cancel</button>
              <button onClick={handleAddUser} style={{ padding: '10px 20px', border: 'none', borderRadius: 8, background: '#1a1a2e', color: '#fff', fontSize: 13, fontWeight: 600, cursor: 'pointer' }}>Add User</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export const AdminExams: React.FC = () => {
  const [filter, setFilter] = useState<'All' | 'Draft' | 'Published' | 'Completed'>('All');
  const [search, setSearch] = useState('');

  const filtered = MOCK_EXAMS.filter(e => {
    const matchStatus = filter === 'All' || e.status === filter.toLowerCase();
    const matchSearch = e.title.toLowerCase().includes(search.toLowerCase());
    return matchStatus && matchSearch;
  });

  const statusStyle = (status: string) => {
    if (status === 'published') return { background: '#dcfce7', color: '#166534' };
    if (status === 'completed') return { background: '#dbeafe', color: '#1e40af' };
    return { background: '#f1f5f9', color: '#64748b' };
  };

  return (
    <div style={s.page}>
      <div style={s.title}>Exam Management</div>
      <div style={s.sub}>View and manage all platform exams</div>
      <div style={s.miniStatRow}>
        {[
          { num: MOCK_EXAMS.length, label: 'Total Exams' },
          { num: MOCK_EXAMS.filter(e => e.status === 'draft').length, label: 'Draft Exams' },
          { num: MOCK_EXAMS.filter(e => e.status === 'published').length, label: 'Published Exams' },
          { num: MOCK_EXAMS.filter(e => e.status === 'completed').length, label: 'Completed Exams' },
        ].map(stat => (
          <div key={stat.label} style={{ ...s.statCard, textAlign: 'center' }}>
            <div style={{ fontSize: 24, fontWeight: 700, color: '#1a1a2e', marginBottom: 2 }}>{stat.num}</div>
            <div style={s.statLabel}>{stat.label}</div>
          </div>
        ))}
      </div>
      <div style={{ display: 'flex', gap: 16, marginBottom: 16 }}>
        <div style={s.filterTabs}>
          {(['All', 'Draft', 'Published', 'Completed'] as const).map(f => (
            <button key={f} style={{ ...s.filterTab, ...(filter === f ? s.filterTabActive : {}) }} onClick={() => setFilter(f)}>{f}</button>
          ))}
        </div>
        <div style={s.searchBox}>
          <Search size={14} color="#94a3b8" />
          <input style={s.searchInput} placeholder="Search exams..." value={search} onChange={e => setSearch(e.target.value)} />
        </div>
      </div>
      <div style={s.tableCard}>
        <table style={s.table}>
          <thead><tr>{['Exam', 'Class', 'Teacher', 'Status', 'Submissions', 'Actions'].map(h => <th key={h} style={s.th}>{h}</th>)}</tr></thead>
          <tbody>
            {filtered.length === 0
              ? <tr><td colSpan={6} style={{ ...s.td, textAlign: 'center', color: '#94a3b8', padding: 40 }}>No exams found</td></tr>
              : filtered.map(e => (
                <tr key={e.id}>
                  <td style={s.td}>
                    <div style={{ fontWeight: 600, color: '#1a1a2e' }}>{e.title}</div>
                    <div style={{ fontSize: 11, color: '#94a3b8' }}>⏱ {e.duration}m · 📋 {e.questions.length}Q · {e.totalMarks} marks</div>
                  </td>
                  <td style={s.td}>{e.className}</td>
                  <td style={{ ...s.td, fontSize: 12 }}>{e.teacherName}</td>
                  <td style={s.td}><span style={{ ...s.statusBadge, ...statusStyle(e.status) }}>{e.status}</span></td>
                  <td style={s.td}>
                    <div style={{ fontSize: 12 }}>{e.submissionCount} total</div>
                    <div style={{ fontSize: 11, color: '#94a3b8' }}>{e.gradedCount} graded</div>
                  </td>
                  <td style={s.td}>
                    <button style={s.actionBtn}><Eye size={14} color="#4f8ef7" /></button>
                    <button style={s.actionBtn}><Trash2 size={14} color="#ef4444" /></button>
                  </td>
                </tr>
              ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export const AdminResults: React.FC = () => {
  const [filter, setFilter] = useState<'All' | 'Submitted' | 'Graded'>('All');
  const [search, setSearch] = useState('');

  const filtered = MOCK_SUBMISSIONS.filter(s => {
    const matchStatus = filter === 'All' || s.status === filter.toLowerCase();
    const matchSearch = s.studentName.toLowerCase().includes(search.toLowerCase()) || s.examTitle.toLowerCase().includes(search.toLowerCase());
    return matchStatus && matchSearch;
  });

  const gradeStyle = (g?: string) => {
    if (!g) return {};
    if (['A+', 'A'].includes(g)) return { background: '#dcfce7', color: '#166534' };
    if (['B+', 'B'].includes(g)) return { background: '#dbeafe', color: '#1e40af' };
    return { background: '#fef9c3', color: '#854d0e' };
  };

  return (
    <div style={s.page}>
      <div style={s.title}>All Results</div>
      <div style={s.sub}>View all exam submissions and grades</div>
      <div style={s.miniStatRow}>
        {[
          { num: MOCK_SUBMISSIONS.length, label: 'Total Submissions' },
          { num: MOCK_SUBMISSIONS.filter(s => s.status === 'graded').length, label: 'Graded' },
          { num: MOCK_SUBMISSIONS.filter(s => s.status === 'submitted').length, label: 'Pending' },
          { num: '80%', label: 'Platform Avg' },
        ].map(stat => (
          <div key={stat.label} style={{ ...s.statCard, textAlign: 'center' }}>
            <div style={{ fontSize: 22, fontWeight: 700, color: '#1a1a2e', marginBottom: 2 }}>{stat.num}</div>
            <div style={s.statLabel}>{stat.label}</div>
          </div>
        ))}
      </div>
      <div style={{ display: 'flex', gap: 16, marginBottom: 16 }}>
        <div style={s.filterTabs}>
          {(['All', 'Submitted', 'Graded'] as const).map(f => (
            <button key={f} style={{ ...s.filterTab, ...(filter === f ? s.filterTabActive : {}) }} onClick={() => setFilter(f)}>{f}</button>
          ))}
        </div>
        <div style={s.searchBox}>
          <Search size={14} color="#94a3b8" />
          <input style={s.searchInput} placeholder="Search by student or exam..." value={search} onChange={e => setSearch(e.target.value)} />
        </div>
      </div>
      <div style={s.tableCard}>
        <table style={s.table}>
          <thead><tr>{['Student', 'Exam', 'Class', 'Status', 'Score', 'Grade', 'Detail'].map(h => <th key={h} style={s.th}>{h}</th>)}</tr></thead>
          <tbody>
            {filtered.map(sub => (
              <tr key={sub.id}>
                <td style={s.td}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    <div style={{ ...s.avatarCircle, width: 28, height: 28, fontSize: 10, background: getColor(sub.studentId) }}>{getInitials(sub.studentName)}</div>
                    <span style={{ fontWeight: 600 }}>{sub.studentName}</span>
                  </div>
                </td>
                <td style={s.td}>{sub.examTitle}</td>
                <td style={{ ...s.td, fontSize: 12, color: '#64748b' }}>{sub.className}</td>
                <td style={s.td}>
                  <span style={{ ...s.statusBadge, ...(sub.status === 'graded' ? { background: '#dcfce7', color: '#166534' } : { background: '#fef9c3', color: '#854d0e' }) }}>
                    {sub.status}
                  </span>
                </td>
                <td style={s.td}>{sub.score != null ? `${sub.score}/${sub.totalMarks} (${Math.round(sub.score / sub.totalMarks * 100)}%)` : '—'}</td>
                <td style={s.td}>{sub.grade ? <span style={{ ...s.statusBadge, ...gradeStyle(sub.grade) }}>{sub.grade}</span> : '—'}</td>
                <td style={s.td}><a style={{ color: '#4f8ef7', fontSize: 12, cursor: 'pointer', textDecoration: 'none' }}>View</a></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export const AdminReports: React.FC = () => {
  const graded = MOCK_SUBMISSIONS.filter(s => s.status === 'graded');
  const passed = graded.filter(s => s.score! / s.totalMarks >= 0.5).length;
  const avgScore = Math.round(graded.reduce((a, s) => a + (s.score! / s.totalMarks * 100), 0) / graded.length);

  const monthlyData = [
    { month: 'Sep', submissions: 0, exams: 0 },
    { month: 'Oct', submissions: 1, exams: 0 },
    { month: 'Nov', submissions: 1, exams: 1 },
    { month: 'Dec', submissions: 2, exams: 1 },
    { month: 'Jan', submissions: 3, exams: 2 },
    { month: 'Feb', submissions: MOCK_SUBMISSIONS.length, exams: MOCK_EXAMS.length },
  ];

  const gradeDistData = [
    { name: 'A+', count: graded.filter(s => s.grade === 'A+').length },
    { name: 'A', count: graded.filter(s => s.grade === 'A').length },
    { name: 'B+', count: graded.filter(s => s.grade === 'B+').length },
    { name: 'B', count: graded.filter(s => s.grade === 'B').length },
    { name: 'C+', count: graded.filter(s => s.grade === 'C+').length },
  ].filter(d => d.count > 0);

  const subjectAvg = [
    { subject: 'Mathematics', avg: 77 },
    { subject: 'Physics', avg: 86 },
    { subject: 'Computer Science', avg: 82 },
  ];

  return (
    <div style={s.page}>
      <div style={s.title}>Analytics & Reports</div>
      <div style={s.sub}>Platform-wide performance analytics</div>
      <div style={s.miniStatRow}>
        {[
          { num: `${avgScore}%`, label: 'Platform Avg Score' },
          { num: '100%', label: 'Pass Rate' },
          { num: MOCK_EXAMS.filter(e => e.status === 'completed' || e.status === 'published').length, label: 'Total Assessments' },
          { num: MOCK_USERS.filter(u => u.role === 'student').length, label: 'Active Learners' },
        ].map(stat => (
          <div key={stat.label} style={{ ...s.statCard, textAlign: 'center' }}>
            <div style={{ fontSize: 22, fontWeight: 700, color: '#1a1a2e', marginBottom: 2 }}>{stat.num}</div>
            <div style={s.statLabel}>{stat.label}</div>
          </div>
        ))}
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginBottom: 16 }}>
        <div style={s.card}>
          <div style={s.cardTitle}>Monthly Activity Trend</div>
          <ResponsiveContainer width="100%" height={180}>
            <LineChart data={monthlyData}>
              <XAxis dataKey="month" tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={{ fontSize: 12, borderRadius: 8 }} />
              <Line type="monotone" dataKey="submissions" stroke="#1a1a2e" strokeWidth={2} dot={{ fill: '#1a1a2e', r: 3 }} />
              <Line type="monotone" dataKey="exams" stroke="#94a3b8" strokeWidth={2} strokeDasharray="4 4" dot={{ fill: '#94a3b8', r: 3 }} />
            </LineChart>
          </ResponsiveContainer>
          <div style={{ display: 'flex', gap: 16, fontSize: 11, color: '#94a3b8', marginTop: 8 }}>
            <span>● Submissions</span><span>● Exams</span>
          </div>
        </div>
        <div style={s.card}>
          <div style={s.cardTitle}>Pass / Fail Rate</div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
            <PieChart width={140} height={140}>
              <Pie data={[{ value: passed }, { value: graded.length - passed }]} cx={70} cy={70} innerRadius={40} outerRadius={65} dataKey="value" startAngle={90} endAngle={-270}>
                <Cell fill="#16a34a" />
                <Cell fill="#e2e8f0" />
              </Pie>
            </PieChart>
            <div>
              <div style={{ fontSize: 24, fontWeight: 700, color: '#1a1a2e' }}>{Math.round(passed / graded.length * 100)}%</div>
              <div style={{ fontSize: 12, color: '#64748b', marginBottom: 12 }}>Pass rate</div>
              <div style={{ display: 'flex', gap: 6, alignItems: 'center', fontSize: 12, color: '#374151' }}>
                <div style={{ width: 8, height: 8, background: '#16a34a', borderRadius: 2 }} /> Passed: {passed}
              </div>
            </div>
          </div>
        </div>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
        <div style={s.card}>
          <div style={s.cardTitle}>Grade Distribution</div>
          <ResponsiveContainer width="100%" height={160}>
            <BarChart data={gradeDistData}>
              <XAxis dataKey="name" tick={{ fontSize: 11, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={{ fontSize: 12, borderRadius: 8 }} />
              <Bar dataKey="count" fill="#1a1a2e" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
        <div style={s.card}>
          <div style={s.cardTitle}>Avg Score by Subject</div>
          <ResponsiveContainer width="100%" height={160}>
            <BarChart data={subjectAvg} layout="vertical">
              <XAxis type="number" domain={[0, 100]} tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
              <YAxis dataKey="subject" type="category" tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} width={100} />
              <Tooltip contentStyle={{ fontSize: 12, borderRadius: 8 }} />
              <Bar dataKey="avg" fill="#1a1a2e" radius={[0, 4, 4, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};
