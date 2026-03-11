import React, { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { BookOpen, Eye, EyeOff, UserPlus, LogIn } from 'lucide-react';
import { Role } from '../types';

const s: Record<string, React.CSSProperties> = {
  page: { minHeight: '100vh', display: 'flex', fontFamily: "'DM Sans', sans-serif", background: '#f8fafc' },
  hero: {
    width: 360, background: '#1a1a2e', padding: '40px 36px', display: 'flex',
    flexDirection: 'column', justifyContent: 'center', flexShrink: 0,
  },
  heroLogo: { display: 'flex', alignItems: 'center', gap: 10, marginBottom: 48 },
  heroLogoBox: {
    width: 36, height: 36, background: 'rgba(255,255,255,0.15)', borderRadius: 10,
    display: 'flex', alignItems: 'center', justifyContent: 'center',
  },
  heroLogoText: { fontSize: 16, fontWeight: 700, color: '#fff' },
  heroTitle: { fontSize: 28, fontWeight: 700, color: '#fff', lineHeight: 1.3, marginBottom: 12 },
  heroSub: { fontSize: 13, color: '#94a3b8', marginBottom: 36, lineHeight: 1.6 },
  heroList: { listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: 10 },
  heroListItem: { display: 'flex', alignItems: 'center', gap: 10, fontSize: 13, color: '#cbd5e1' },
  heroDot: { width: 6, height: 6, background: '#4f8ef7', borderRadius: '50%', flexShrink: 0 },
  right: { flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 40 },
  card: {
    background: '#fff', borderRadius: 16, padding: '36px 32px', width: '100%',
    maxWidth: 400, boxShadow: '0 4px 24px rgba(0,0,0,0.07)',
  },
  cardTitle: { fontSize: 20, fontWeight: 700, color: '#1a1a2e', marginBottom: 4 },
  cardSub: { fontSize: 13, color: '#64748b', marginBottom: 28 },
  label: { fontSize: 11, fontWeight: 600, color: '#374151', letterSpacing: '0.06em', textTransform: 'uppercase', display: 'block', marginBottom: 6 },
  input: {
    width: '100%', padding: '10px 12px', border: '1.5px solid #e2e8f0', borderRadius: 8,
    fontSize: 13, color: '#1a1a2e', outline: 'none', boxSizing: 'border-box',
    fontFamily: "'DM Sans', sans-serif", transition: 'border-color 0.15s',
    background: '#f8fafc',
  },
  inputWrap: { position: 'relative', marginBottom: 18 },
  eyeBtn: {
    position: 'absolute', right: 10, top: '50%', transform: 'translateY(-50%)',
    background: 'none', border: 'none', cursor: 'pointer', color: '#94a3b8',
    display: 'flex', alignItems: 'center',
  },
  select: {
    width: '100%', padding: '10px 12px', border: '1.5px solid #e2e8f0', borderRadius: 8,
    fontSize: 13, color: '#1a1a2e', outline: 'none', boxSizing: 'border-box' as const,
    fontFamily: "'DM Sans', sans-serif", background: '#f8fafc', marginBottom: 18,
    appearance: 'none' as const,
  },
  btn: {
    width: '100%', padding: '12px', background: '#1a1a2e', border: 'none', borderRadius: 8,
    color: '#fff', fontSize: 14, fontWeight: 600, cursor: 'pointer', marginTop: 4,
    display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
    fontFamily: "'DM Sans', sans-serif",
  },
  switchText: { textAlign: 'center', fontSize: 13, color: '#64748b', marginTop: 20 },
  switchLink: { color: '#1a1a2e', fontWeight: 600, cursor: 'pointer', textDecoration: 'underline' },
  error: { background: '#fee2e2', color: '#dc2626', padding: '10px 12px', borderRadius: 8, fontSize: 12, marginBottom: 16 },
  registerPage: {
    minHeight: '100vh', display: 'flex', flexDirection: 'column', alignItems: 'center',
    justifyContent: 'center', background: '#f8fafc', fontFamily: "'DM Sans', sans-serif", padding: 24,
  },
  registerLogo: { display: 'flex', alignItems: 'center', gap: 10, marginBottom: 28 },
  registerLogoBox: {
    width: 40, height: 40, background: '#1a1a2e', borderRadius: 10,
    display: 'flex', alignItems: 'center', justifyContent: 'center',
  },
  registerCard: {
    background: '#fff', borderRadius: 16, padding: '36px 32px',
    width: '100%', maxWidth: 440, boxShadow: '0 4px 24px rgba(0,0,0,0.07)',
  },
  row: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 },
};

interface AuthPageProps {
  onSwitch: () => void;
}

export const LoginPage: React.FC<AuthPageProps> = ({ onSwitch }) => {
  const { login } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    setLoading(true);
    setError('');
    const ok = await login(email, password);
    if (!ok) setError('Invalid email or password. Try: alice@examhub.com, admin@examhub.com, or sarah@examhub.com');
    setLoading(false);
  };

  return (
    <div style={s.page}>
      <div style={s.hero}>
        <div style={s.heroLogo}>
          <div style={s.heroLogoBox}><BookOpen size={18} color="#fff" /></div>
          <span style={s.heroLogoText}>ExamHub</span>
        </div>
        <h1 style={s.heroTitle}>The modern online examination platform</h1>
        <p style={s.heroSub}>Manage exams, track performance, and analyze results — all in one place.</p>
        <ul style={s.heroList}>
          {['Instant exam delivery & auto-submission', 'Server-side MCQ auto-grading', 'Real-time analytics & reports', 'Multi-role access control'].map(f => (
            <li key={f} style={s.heroListItem}><span style={s.heroDot} />{f}</li>
          ))}
        </ul>
      </div>
      <div style={s.right}>
        <div style={s.card}>
          <h2 style={s.cardTitle}>Welcome back</h2>
          <p style={s.cardSub}>Sign in to your account</p>
          {error && <div style={s.error}>{error}</div>}
          <div style={s.inputWrap}>
            <label style={s.label}>Email Address</label>
            <input style={s.input} type="email" placeholder="you@example.com" value={email} onChange={e => setEmail(e.target.value)} onKeyDown={e => e.key === 'Enter' && handleSubmit()} />
          </div>
          <div style={s.inputWrap}>
            <label style={s.label}>Password</label>
            <input style={{ ...s.input, paddingRight: 36 }} type={showPass ? 'text' : 'password'} placeholder="••••••••" value={password} onChange={e => setPassword(e.target.value)} onKeyDown={e => e.key === 'Enter' && handleSubmit()} />
            <button style={s.eyeBtn} onClick={() => setShowPass(!showPass)}>
              {showPass ? <EyeOff size={16} /> : <Eye size={16} />}
            </button>
          </div>
          <button style={s.btn} onClick={handleSubmit} disabled={loading}>
            <LogIn size={16} />{loading ? 'Signing in...' : 'Sign In'}
          </button>
          <p style={s.switchText}>No account? <span style={s.switchLink} onClick={onSwitch}>Create one</span></p>
          <div style={{ marginTop: 20, padding: '12px', background: '#f0f9ff', borderRadius: 8, fontSize: 11, color: '#0369a1' }}>
            <strong>Demo accounts:</strong><br />
            Student: alice@examhub.com<br />
            Teacher: sarah@examhub.com<br />
            Admin: admin@examhub.com<br />
            (any password works)
          </div>
        </div>
      </div>
    </div>
  );
};

export const RegisterPage: React.FC<AuthPageProps> = ({ onSwitch }) => {
  const { register } = useAuth();
  const [form, setForm] = useState({ name: '', email: '', role: 'student' as Role, department: '', password: '', confirm: '' });
  const [showPass, setShowPass] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const set = (k: string, v: string) => setForm(f => ({ ...f, [k]: v }));

  const handleSubmit = async () => {
    if (form.password !== form.confirm) { setError('Passwords do not match'); return; }
    if (form.password.length < 6) { setError('Password must be at least 6 characters'); return; }
    setLoading(true);
    await register(form);
    setLoading(false);
  };

  return (
    <div style={s.registerPage}>
      <div style={s.registerLogo}>
        <div style={s.registerLogoBox}><BookOpen size={20} color="#fff" /></div>
        <span style={{ fontSize: 18, fontWeight: 700, color: '#1a1a2e' }}>ExamHub</span>
      </div>
      <div style={s.registerCard}>
        <h2 style={s.cardTitle}>Create an account</h2>
        <p style={s.cardSub}>Join ExamHub to get started</p>
        {error && <div style={s.error}>{error}</div>}
        <label style={s.label}>Full Name</label>
        <div style={s.inputWrap}><input style={s.input} placeholder="John Doe" value={form.name} onChange={e => set('name', e.target.value)} /></div>
        <label style={s.label}>Email Address</label>
        <div style={s.inputWrap}><input style={s.input} type="email" placeholder="you@example.com" value={form.email} onChange={e => set('email', e.target.value)} /></div>
        <label style={s.label}>Role</label>
        <select style={s.select} value={form.role} onChange={e => set('role', e.target.value)}>
          <option value="student">Student</option>
          <option value="teacher">Teacher</option>
          <option value="admin">Admin</option>
        </select>
        <label style={s.label}>Department / Major</label>
        <div style={s.inputWrap}><input style={s.input} placeholder="e.g. Computer Science" value={form.department} onChange={e => set('department', e.target.value)} /></div>
        <label style={s.label}>Password</label>
        <div style={s.inputWrap}>
          <input style={{ ...s.input, paddingRight: 36 }} type={showPass ? 'text' : 'password'} placeholder="Min. 6 characters" value={form.password} onChange={e => set('password', e.target.value)} />
          <button style={s.eyeBtn} onClick={() => setShowPass(!showPass)}>{showPass ? <EyeOff size={16} /> : <Eye size={16} />}</button>
        </div>
        <label style={s.label}>Confirm Password</label>
        <div style={s.inputWrap}><input style={s.input} type="password" placeholder="Re-enter your password" value={form.confirm} onChange={e => set('confirm', e.target.value)} /></div>
        <button style={s.btn} onClick={handleSubmit} disabled={loading}>
          <UserPlus size={16} />{loading ? 'Creating...' : 'Create Account'}
        </button>
        <p style={s.switchText}>Already have an account? <span style={s.switchLink} onClick={onSwitch}>Sign in</span></p>
      </div>
    </div>
  );
};
