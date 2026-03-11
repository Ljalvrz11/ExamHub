import React, { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { Globe, Zap, Code2, ChevronDown, ChevronRight, Copy, Edit2, Save, X, Key } from 'lucide-react';

const s: Record<string, React.CSSProperties> = {
  page: { padding: '28px 32px', flex: 1, overflowY: 'auto', background: '#f8fafc' },
  title: { fontSize: 22, fontWeight: 700, color: '#1a1a2e', marginBottom: 2 },
  sub: { fontSize: 13, color: '#64748b', marginBottom: 24 },
  statsRow: { display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 16, marginBottom: 24 },
  statCard: { background: '#fff', borderRadius: 12, padding: '20px', border: '1px solid #e2e8f0', display: 'flex', alignItems: 'center', gap: 14 },
  statNum: { fontSize: 22, fontWeight: 700, color: '#1a1a2e' },
  statLabel: { fontSize: 11, color: '#64748b', textTransform: 'uppercase' as const, letterSpacing: '0.05em', fontWeight: 600 },
  searchRow: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 },
  searchBox: { display: 'flex', alignItems: 'center', gap: 8, padding: '8px 14px', border: '1.5px solid #e2e8f0', borderRadius: 8, background: '#fff', flex: 1, maxWidth: 360 },
  searchInput: { border: 'none', outline: 'none', fontSize: 13, color: '#1a1a2e', flex: 1, fontFamily: "'DM Sans', sans-serif", background: 'transparent' },
  methodBtns: { display: 'flex', gap: 4 },
  methodBtn: { padding: '6px 12px', borderRadius: 6, border: 'none', fontSize: 11, fontWeight: 700, cursor: 'pointer' },
  sectionTitle: { fontSize: 12, fontWeight: 700, color: '#374151', marginBottom: 10, display: 'flex', alignItems: 'center', gap: 6 },
  endpointRow: { background: '#fff', border: '1px solid #e2e8f0', borderRadius: 10, marginBottom: 8, overflow: 'hidden' },
  endpointHeader: { display: 'flex', alignItems: 'center', gap: 10, padding: '12px 16px', cursor: 'pointer' },
  methodTag: { fontSize: 10, fontWeight: 700, padding: '3px 8px', borderRadius: 5, minWidth: 42, textAlign: 'center' as const, letterSpacing: '0.04em' },
  endpointPath: { fontSize: 13, fontWeight: 600, color: '#1a1a2e', fontFamily: 'monospace', flex: 1 },
  accessBadge: { fontSize: 10, padding: '2px 8px', borderRadius: 6, fontWeight: 600 },
  endpointBody: { padding: '0 16px 16px', borderTop: '1px solid #f1f5f9' },
  table: { width: '100%', borderCollapse: 'collapse' as const, fontSize: 12 },
  th: { textAlign: 'left' as const, padding: '8px 0', color: '#94a3b8', borderBottom: '1px solid #e2e8f0', fontWeight: 600 },
  td: { padding: '10px 0', borderBottom: '1px solid #f8fafc', verticalAlign: 'top' as const, color: '#374151' },
  codeBlock: { background: '#1a1a2e', color: '#a5f3fc', padding: '12px 14px', borderRadius: 8, fontSize: 11, fontFamily: 'monospace', overflowX: 'auto' as const, marginTop: 10 },
};

const ENDPOINTS = [
  {
    section: 'Auth', items: [
      { method: 'POST', path: '/api/auth/register', desc: 'Register a new user account. Returns a JWT token and user object.', access: 'Public', fullUrl: 'https://wupxrclwfrqwvtcerpzw.supabase.co/functions/v1/make-server-46ae078e/api/api/auth/register', fields: [{ name: 'name', type: 'string', required: true, desc: 'Full name' }, { name: 'email', type: 'string', required: true, desc: 'Unique email address' }, { name: 'password', type: 'string', required: true, desc: 'Password (min 6 chars)' }, { name: 'role', type: 'student | teacher | admin', required: true, desc: 'User role' }, { name: 'department', type: 'string', required: false, desc: 'Department or faculty' }] },
      { method: 'POST', path: '/api/auth/login', desc: 'Authenticate a user with email and password.', access: 'Public', fields: [{ name: 'email', type: 'string', required: true, desc: 'Email address' }, { name: 'password', type: 'string', required: true, desc: 'Password' }] },
    ]
  },
  {
    section: 'Profile & Users', items: [
      { method: 'GET', path: '/api/users/profile', desc: 'Retrieve the profile of the authenticated user.', access: 'Auth', fields: [] },
      { method: 'PUT', path: '/api/users/profile', desc: 'Update the authenticated user\'s profile information.', access: 'Auth', fields: [{ name: 'name', type: 'string', required: false, desc: 'Full name' }, { name: 'department', type: 'string', required: false, desc: 'Department' }, { name: 'phone', type: 'string', required: false, desc: 'Phone number' }] },
    ]
  },
  {
    section: 'Exams', items: [
      { method: 'POST', path: '/api/exams', desc: 'Create a new exam (admin/teacher only).', access: 'Auth', extraAccess: 'admin/teacher', fields: [{ name: 'title', type: 'string', required: true, desc: 'Exam title' }, { name: 'classId', type: 'string', required: true, desc: 'Target class ID' }, { name: 'duration', type: 'number', required: true, desc: 'Duration in minutes' }] },
      { method: 'GET', path: '/api/exams', desc: 'Retrieve exams accessible to the authenticated user.', access: 'Auth', fields: [] },
      { method: 'GET', path: '/api/exams/:id', desc: 'Get details of a specific exam.', access: 'Auth', fields: [] },
    ]
  },
];

const methodColors: Record<string, { bg: string; color: string }> = {
  GET: { bg: '#dbeafe', color: '#1e40af' },
  POST: { bg: '#dcfce7', color: '#166534' },
  PUT: { bg: '#fef9c3', color: '#854d0e' },
  DELETE: { bg: '#fee2e2', color: '#991b1b' },
};

const accessColors: Record<string, { bg: string; color: string }> = {
  Public: { bg: '#f0fdf4', color: '#16a34a' },
  Auth: { bg: '#eff6ff', color: '#2563eb' },
};

export const AdminApiDocs: React.FC = () => {
  const [expanded, setExpanded] = useState<string>('');
  const [search, setSearch] = useState('');

  const totalEndpoints = ENDPOINTS.reduce((a, s) => a + s.items.length, 0);
  const getCount = ENDPOINTS.reduce((a, s) => a + s.items.filter(i => i.method === 'GET').length, 0);
  const postCount = ENDPOINTS.reduce((a, s) => a + s.items.filter(i => i.method === 'POST').length, 0);
  const putDeleteCount = ENDPOINTS.reduce((a, s) => a + s.items.filter(i => ['PUT', 'DELETE'].includes(i.method)).length, 0);

  const toggle = (key: string) => setExpanded(e => e === key ? '' : key);

  return (
    <div style={s.page}>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 16, marginBottom: 24 }}>
        {[
          { icon: <Code2 size={20} color="#1a1a2e" />, num: totalEndpoints, label: 'Total Endpoints' },
          { icon: <Globe size={20} color="#2563eb" />, num: getCount, label: 'GET' },
          { icon: <Zap size={20} color="#16a34a" />, num: postCount, label: 'POST' },
          { icon: <span style={{ fontSize: 16 }}>✏️</span>, num: putDeleteCount, label: 'PUT / DELETE' },
        ].map(stat => (
          <div key={stat.label} style={s.statCard}>
            {stat.icon}
            <div>
              <div style={s.statNum}>{stat.num}</div>
              <div style={s.statLabel}>{stat.label}</div>
            </div>
          </div>
        ))}
      </div>
      <div style={s.searchRow}>
        <div style={s.searchBox}>
          <Code2 size={14} color="#94a3b8" />
          <input style={s.searchInput} placeholder="Search endpoints..." value={search} onChange={e => setSearch(e.target.value)} />
        </div>
        <div style={s.methodBtns}>
          {[{ label: `All (${totalEndpoints})`, active: true }, { label: 'GET' }, { label: 'POST' }, { label: 'PUT' }, { label: 'DELETE' }].map(m => (
            <button key={m.label} style={{ ...s.methodBtn, background: m.active ? '#1a1a2e' : '#f1f5f9', color: m.active ? '#fff' : '#64748b' }}>{m.label}</button>
          ))}
        </div>
      </div>
      {ENDPOINTS.map(section => (
        <div key={section.section} style={{ marginBottom: 20 }}>
          <div style={s.sectionTitle}><ChevronDown size={14} /> {section.section} <span style={{ color: '#94a3b8' }}>{section.items.length}</span></div>
          {section.items.filter(i => !search || i.path.includes(search) || i.desc.toLowerCase().includes(search.toLowerCase())).map(item => {
            const key = `${item.method}${item.path}`;
            const isOpen = expanded === key;
            const mc = methodColors[item.method];
            const ac = accessColors[item.access] || accessColors['Auth'];
            return (
              <div key={key} style={s.endpointRow}>
                <div style={s.endpointHeader} onClick={() => toggle(key)}>
                  <span style={{ ...s.methodTag, background: mc.bg, color: mc.color }}>{item.method}</span>
                  <span style={s.endpointPath}>{item.path}</span>
                  <span style={{ fontSize: 12, color: '#94a3b8', flex: 1 }}>{item.desc.slice(0, 40)}...</span>
                  <span style={{ ...s.accessBadge, background: ac.bg, color: ac.color }}>🔑 {item.access}</span>
                  {item.extraAccess && <span style={{ ...s.accessBadge, background: '#fef9c3', color: '#854d0e', marginLeft: 4 }}>{item.extraAccess}</span>}
                  {isOpen ? <ChevronDown size={14} color="#94a3b8" /> : <ChevronRight size={14} color="#94a3b8" />}
                </div>
                {isOpen && (
                  <div style={s.endpointBody}>
                    <p style={{ fontSize: 13, color: '#374151', margin: '8px 0 12px' }}>{item.desc}</p>
                    {item.fullUrl && (
                      <div style={{ display: 'flex', alignItems: 'center', gap: 8, background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: 8, padding: '8px 12px', marginBottom: 16 }}>
                        <span style={{ fontSize: 11, color: '#94a3b8' }}>Full URL:</span>
                        <code style={{ fontSize: 11, color: '#374151', fontFamily: 'monospace', flex: 1 }}>{item.fullUrl}</code>
                        <button style={{ background: 'none', border: 'none', cursor: 'pointer' }}><Copy size={12} color="#94a3b8" /></button>
                      </div>
                    )}
                    {item.fields.length > 0 && (
                      <>
                        <div style={{ fontSize: 11, fontWeight: 700, color: '#374151', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: 8 }}>Request Body (JSON)</div>
                        <table style={s.table}>
                          <thead><tr><th style={s.th}>Field</th><th style={s.th}>Type</th><th style={s.th}>Required</th><th style={s.th}>Description</th></tr></thead>
                          <tbody>
                            {item.fields.map(f => (
                              <tr key={f.name}>
                                <td style={{ ...s.td, fontFamily: 'monospace', fontWeight: 700, color: '#1a1a2e' }}>{f.name}</td>
                                <td style={{ ...s.td, fontFamily: 'monospace', color: '#4f8ef7' }}>{f.type}</td>
                                <td style={s.td}><span style={{ color: f.required ? '#ef4444' : '#94a3b8', fontWeight: 600, fontSize: 11 }}>{f.required ? 'Required' : 'Optional'}</span></td>
                                <td style={{ ...s.td, color: '#64748b' }}>{f.desc}</td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 12, marginBottom: 4 }}>
                          <span style={{ fontSize: 11, fontWeight: 700, color: '#374151', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Response Example (200 OK)</span>
                          <button style={{ background: 'none', border: 'none', cursor: 'pointer' }}><Copy size={12} color="#94a3b8" /></button>
                        </div>
                        <div style={s.codeBlock}>{'{'}<br />{'  "success": true,'}<br />{'  "token": "eyJhbGci...'}<br />{'}'}</div>
                      </>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      ))}
    </div>
  );
};

export const AdminProfile: React.FC = () => {
  const { user, updateProfile } = useAuth();
  const [editing, setEditing] = useState(false);
  const [changingPass, setChangingPass] = useState(false);
  const [form, setForm] = useState({ name: user?.name || '', phone: user?.phone || '', department: user?.department || '', bio: '' });
  const [passForm, setPassForm] = useState({ current: '', newPass: '', confirm: '' });

  const handleSave = () => { updateProfile({ name: form.name, phone: form.phone, department: form.department }); setEditing(false); };

  const initials = user?.name?.split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase() || 'AU';

  return (
    <div style={{ ...s.page, maxWidth: 700 }}>
      <div style={s.title}>Admin Profile</div>
      <div style={s.sub}>Manage your administrator account</div>
      <div style={{ background: '#fff', borderRadius: 16, border: '1px solid #e2e8f0', overflow: 'hidden', marginBottom: 16 }}>
        {/* Banner */}
        <div style={{ height: 80, background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' }} />
        <div style={{ padding: '0 28px 28px', position: 'relative' }}>
          <div style={{ width: 64, height: 64, background: '#1a1a2e', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 20, fontWeight: 700, color: '#fff', marginTop: -32, marginBottom: 12, border: '3px solid #fff' }}>{initials}</div>
          {!editing && (
            <div style={{ position: 'absolute', top: 16, right: 28 }}>
              <button onClick={() => setEditing(true)} style={{ display: 'flex', alignItems: 'center', gap: 6, padding: '8px 14px', border: '1.5px solid #e2e8f0', borderRadius: 8, background: '#fff', fontSize: 12, fontWeight: 600, cursor: 'pointer', color: '#374151' }}>
                <Edit2 size={13} /> Edit Profile
              </button>
            </div>
          )}
          {editing ? (
            <>
              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 10, marginBottom: 20 }}>
                <button onClick={() => setEditing(false)} style={{ display: 'flex', alignItems: 'center', gap: 6, padding: '8px 14px', border: '1.5px solid #e2e8f0', borderRadius: 8, background: '#fff', fontSize: 12, fontWeight: 600, cursor: 'pointer', color: '#374151' }}><X size={13} /> Cancel</button>
                <button onClick={handleSave} style={{ display: 'flex', alignItems: 'center', gap: 6, padding: '8px 14px', border: 'none', borderRadius: 8, background: '#1a1a2e', color: '#fff', fontSize: 12, fontWeight: 600, cursor: 'pointer' }}><Save size={13} /> Save</button>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, marginBottom: 12 }}>
                <div>
                  <label style={{ fontSize: 11, fontWeight: 700, color: '#374151', display: 'block', marginBottom: 6 }}>Full Name</label>
                  <input value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} style={{ width: '100%', padding: '10px 12px', border: '1.5px solid #e2e8f0', borderRadius: 8, fontSize: 13, outline: 'none', boxSizing: 'border-box' as const }} />
                </div>
                <div>
                  <label style={{ fontSize: 11, fontWeight: 700, color: '#374151', display: 'block', marginBottom: 6 }}>Phone</label>
                  <input value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} style={{ width: '100%', padding: '10px 12px', border: '1.5px solid #e2e8f0', borderRadius: 8, fontSize: 13, outline: 'none', boxSizing: 'border-box' as const }} />
                </div>
              </div>
              <div style={{ marginBottom: 12 }}>
                <label style={{ fontSize: 11, fontWeight: 700, color: '#374151', display: 'block', marginBottom: 6 }}>Department</label>
                <input value={form.department} onChange={e => setForm({ ...form, department: e.target.value })} style={{ width: '100%', padding: '10px 12px', border: '1.5px solid #e2e8f0', borderRadius: 8, fontSize: 13, outline: 'none', boxSizing: 'border-box' as const }} />
              </div>
              <div>
                <label style={{ fontSize: 11, fontWeight: 700, color: '#374151', display: 'block', marginBottom: 6 }}>Bio</label>
                <textarea value={form.bio} onChange={e => setForm({ ...form, bio: e.target.value })} rows={3} style={{ width: '100%', padding: '10px 12px', border: '1.5px solid #e2e8f0', borderRadius: 8, fontSize: 13, outline: 'none', resize: 'vertical', boxSizing: 'border-box' as const, fontFamily: "'DM Sans', sans-serif" }} />
              </div>
            </>
          ) : (
            <>
              <div style={{ fontSize: 18, fontWeight: 700, color: '#1a1a2e', marginBottom: 4 }}>{user?.name}</div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 12 }}>
                <span style={{ background: '#ede9fe', color: '#7c3aed', fontSize: 11, fontWeight: 700, padding: '2px 10px', borderRadius: 20 }}>Administrator</span>
                <span style={{ fontSize: 12, color: '#64748b' }}>{user?.department}</span>
              </div>
              <div style={{ fontSize: 12, color: '#64748b', marginBottom: 16 }}>Platform administrator for ExamHub.</div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                {[['📧', user?.email], ['📞', user?.phone || '+1 (555) 000-0001'], ['🏢', user?.department], ['👤', `Member since ${user?.joinedAt ? new Date(user.joinedAt).toLocaleDateString('en-US', { month: 'long', year: 'numeric' }) : 'January 2024'}`]].map(([icon, val]) => (
                  <div key={String(val)} style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 13, color: '#374151' }}>
                    <span>{icon}</span><span>{val}</span>
                  </div>
                ))}
              </div>
            </>
          )}
        </div>
      </div>

      {/* Security */}
      <div style={{ background: '#fff', borderRadius: 16, border: '1px solid #e2e8f0', padding: 24 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 15, fontWeight: 700, color: '#1a1a2e' }}>
            <Key size={16} /> Security
          </div>
          {!changingPass && <button onClick={() => setChangingPass(true)} style={{ fontSize: 12, color: '#1a1a2e', textDecoration: 'underline', background: 'none', border: 'none', cursor: 'pointer', fontWeight: 600 }}>Change Password</button>}
        </div>
        {!changingPass ? (
          <div style={{ fontSize: 13, color: '#64748b' }}>Keep your administrator account secure with a strong password.</div>
        ) : (
          <>
            <div style={{ fontSize: 13, color: '#64748b', marginBottom: 16 }}>Keep your administrator account secure with a strong password.</div>
            {['current', 'newPass', 'confirm'].map((k, i) => (
              <div key={k} style={{ marginBottom: 12 }}>
                <label style={{ fontSize: 11, fontWeight: 700, color: '#374151', display: 'block', marginBottom: 6 }}>{['Current Password', 'New Password', 'Confirm New Password'][i]}</label>
                <input type="password" value={passForm[k as keyof typeof passForm]} onChange={e => setPassForm({ ...passForm, [k]: e.target.value })} style={{ width: '100%', padding: '10px 12px', border: '1.5px solid #e2e8f0', borderRadius: 8, fontSize: 13, outline: 'none', boxSizing: 'border-box' as const }} />
              </div>
            ))}
            <div style={{ display: 'flex', gap: 10, marginTop: 4 }}>
              <button onClick={() => setChangingPass(false)} style={{ flex: 1, padding: '10px', border: '1.5px solid #e2e8f0', borderRadius: 8, background: '#fff', fontSize: 13, cursor: 'pointer', color: '#374151' }}>Cancel</button>
              <button onClick={() => setChangingPass(false)} style={{ flex: 2, padding: '10px', border: 'none', borderRadius: 8, background: '#1a1a2e', color: '#fff', fontSize: 13, fontWeight: 600, cursor: 'pointer' }}>Update Password</button>
            </div>
          </>
        )}
      </div>
    </div>
  );
};
