import React, { useState } from 'react';
import { useApp } from '../context/AppContext';

interface Props { onNavigate: (page: string) => void; }

export const LoginPage = ({ onNavigate }: Props) => {
  const { login } = useApp();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = () => {
    if (!login(email, password)) setError('Invalid credentials. Try any email from mock data.');
    else setError('');
  };

  return (
    <div style={{ display: 'flex', minHeight: '100vh', background: '#f0f4f8' }}>
      <div style={{ width: 380, background: '#0f172a', color: '#fff', padding: '48px 40px', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 40 }}>
          <div style={{ background: '#fff', color: '#0f172a', width: 32, height: 32, borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18, fontWeight: 700 }}>E</div>
          <span style={{ fontWeight: 700, fontSize: 18, fontFamily: 'Georgia, serif' }}>ExamHub</span>
        </div>
        <h1 style={{ fontSize: 28, fontWeight: 700, lineHeight: 1.3, marginBottom: 16, fontFamily: 'Georgia, serif' }}>The modern online examination platform</h1>
        <p style={{ color: '#94a3b8', marginBottom: 32, lineHeight: 1.6 }}>Manage exams, track performance, and analyze results — all in one place.</p>
        {['Instant exam delivery & auto-submission', 'Server-side MCQ auto-grading', 'Real-time analytics & reports', 'Multi-role access control'].map(f => (
          <div key={f} style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 12, color: '#cbd5e1', fontSize: 14 }}>
            <span style={{ color: '#38bdf8' }}>•</span> {f}
          </div>
        ))}
      </div>
      <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <div style={{ background: '#fff', borderRadius: 16, padding: '40px', width: 400, boxShadow: '0 4px 32px rgba(0,0,0,0.08)' }}>
          <h2 style={{ fontSize: 22, fontWeight: 700, marginBottom: 4 }}>Welcome back</h2>
          <p style={{ color: '#64748b', marginBottom: 28, fontSize: 14 }}>Sign in to your account</p>
          {error && <div style={{ background: '#fef2f2', color: '#dc2626', padding: '10px 14px', borderRadius: 8, marginBottom: 16, fontSize: 13 }}>{error}</div>}
          <label style={{ display: 'block', fontSize: 12, fontWeight: 600, color: '#374151', marginBottom: 6, letterSpacing: '0.05em' }}>EMAIL ADDRESS</label>
          <input value={email} onChange={e => setEmail(e.target.value)} placeholder="you@example.com"
            style={{ width: '100%', padding: '10px 14px', border: '1px solid #e2e8f0', borderRadius: 8, fontSize: 14, marginBottom: 16, outline: 'none', boxSizing: 'border-box' }} />
          <label style={{ display: 'block', fontSize: 12, fontWeight: 600, color: '#374151', marginBottom: 6, letterSpacing: '0.05em' }}>PASSWORD</label>
          <div style={{ position: 'relative', marginBottom: 24 }}>
            <input type={showPass ? 'text' : 'password'} value={password} onChange={e => setPassword(e.target.value)} placeholder="••••••••"
              style={{ width: '100%', padding: '10px 14px', border: '1px solid #e2e8f0', borderRadius: 8, fontSize: 14, outline: 'none', boxSizing: 'border-box' }} />
            <button onClick={() => setShowPass(!showPass)} style={{ position: 'absolute', right: 12, top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none', cursor: 'pointer', color: '#64748b', fontSize: 13 }}>
              {showPass ? 'Hide' : 'Show'}
            </button>
          </div>
          <button onClick={handleSubmit} style={{ width: '100%', padding: '12px', background: '#0f172a', color: '#fff', border: 'none', borderRadius: 8, fontSize: 15, fontWeight: 600, cursor: 'pointer', marginBottom: 16 }}>
            Sign In
          </button>
          <p style={{ textAlign: 'center', color: '#64748b', fontSize: 14 }}>
            No account? <button onClick={() => onNavigate('register')} style={{ background: 'none', border: 'none', color: '#0f172a', fontWeight: 600, cursor: 'pointer', padding: 0 }}>Create one</button>
          </p>
          <div style={{ marginTop: 20, padding: '12px', background: '#f8fafc', borderRadius: 8, fontSize: 12, color: '#64748b' }}>
            <strong>Demo accounts:</strong><br/>
            admin@examhub.com | alice@examhub.com | sarah@examhub.com<br/>
            (any password works)
          </div>
        </div>
      </div>
    </div>
  );
};
