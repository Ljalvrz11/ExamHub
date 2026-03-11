import React, { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import {
  LayoutDashboard, BookOpen, BarChart2, Users, ClipboardList,
  FileText, TrendingUp, Code2, UserCircle, LogOut, GraduationCap, Menu, X
} from 'lucide-react';

interface SidebarProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
}

export const StudentSidebar: React.FC<SidebarProps> = ({ activeTab, onTabChange }) => {
  const { user, logout } = useAuth();
  const [mobileOpen, setMobileOpen] = useState(false);

  const nav = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'exams', label: 'My Exams', icon: BookOpen },
    { id: 'results', label: 'Results', icon: BarChart2 },
    { id: 'classes', label: 'My Classes', icon: Users },
  ];

  const initials = user?.name?.split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase() || 'U';

  const SidebarContent = () => (
    <div style={styles.sidebar}>
      <div style={styles.logo}>
        <div style={styles.logoIcon}><BookOpen size={16} color="#fff" /></div>
        <div>
          <div style={styles.logoName}>ExamHub</div>
          <div style={styles.logoRole}>Student</div>
        </div>
      </div>
      <nav style={styles.nav}>
        {nav.map(item => {
          const Icon = item.icon;
          return (
            <button
              key={item.id}
              style={{ ...styles.navItem, ...(activeTab === item.id ? styles.navItemActive : {}) }}
              onClick={() => { onTabChange(item.id); setMobileOpen(false); }}
            >
              <Icon size={16} />
              <span>{item.label}</span>
            </button>
          );
        })}
      </nav>
      <div style={styles.userSection}>
        <div style={styles.userInfo}>
          <div style={styles.avatar}>{initials}</div>
          <div>
            <div style={styles.userName}>{user?.name}</div>
            <div style={styles.userEmail}>{user?.email}</div>
          </div>
        </div>
        <button style={styles.logoutBtn} onClick={logout}>
          <LogOut size={14} />
          <span>Sign out</span>
        </button>
      </div>
    </div>
  );

  return (
    <>
      <div style={{ display: 'none', ...styles.mobileMenuBtn }} className="mobile-menu-btn">
        <button onClick={() => setMobileOpen(!mobileOpen)} style={styles.hamburger}>
          {mobileOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>
      <div style={{ ...styles.sidebarWrapper, ...(mobileOpen ? {} : {}) }}>
        <SidebarContent />
      </div>
    </>
  );
};

export const AdminSidebar: React.FC<SidebarProps> = ({ activeTab, onTabChange }) => {
  const { user, logout } = useAuth();

  const nav = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'users', label: 'Users', icon: Users },
    { id: 'exams', label: 'Exams', icon: FileText },
    { id: 'results', label: 'Results', icon: ClipboardList },
    { id: 'reports', label: 'Reports', icon: TrendingUp },
    { id: 'api', label: 'API Docs', icon: Code2 },
    { id: 'profile', label: 'Profile', icon: UserCircle },
  ];

  const initials = user?.name?.split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase() || 'AU';

  return (
    <div style={styles.sidebarWrapper}>
      <div style={styles.sidebar}>
        <div style={styles.logo}>
          <div style={styles.logoIcon}><BookOpen size={16} color="#fff" /></div>
          <div>
            <div style={styles.logoName}>ExamHub</div>
            <div style={styles.logoRole}>Admin</div>
          </div>
        </div>
        <nav style={styles.nav}>
          {nav.map(item => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                style={{ ...styles.navItem, ...(activeTab === item.id ? styles.navItemActive : {}) }}
                onClick={() => onTabChange(item.id)}
              >
                <Icon size={16} />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>
        <div style={styles.userSection}>
          <div style={styles.userInfo}>
            <div style={styles.avatar}>{initials}</div>
            <div>
              <div style={styles.userName}>{user?.name}</div>
              <div style={styles.userEmail}>{user?.email}</div>
            </div>
          </div>
          <button style={styles.logoutBtn} onClick={logout}>
            <LogOut size={14} />
            <span>Sign out</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export const TopBar: React.FC<{ breadcrumb: string; portalName: string }> = ({ breadcrumb, portalName }) => {
  const { user } = useAuth();
  const initials = user?.name?.split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase() || 'U';
  const role = user?.role ? user.role.charAt(0).toUpperCase() + user.role.slice(1) : '';

  return (
    <div style={styles.topbar}>
      <div style={styles.breadcrumb}>
        <span style={styles.breadcrumbLink}>ExamHub</span>
        <span style={styles.breadcrumbSep}>›</span>
        <span style={styles.breadcrumbCurrent}>{portalName}</span>
        {breadcrumb && breadcrumb !== portalName && (
          <>
            <span style={styles.breadcrumbSep}>›</span>
            <span style={styles.breadcrumbCurrent}>{breadcrumb}</span>
          </>
        )}
      </div>
      <div style={styles.topbarUser}>
        <div style={{ textAlign: 'right' }}>
          <div style={{ fontSize: 13, fontWeight: 600, color: '#1a1a2e' }}>{user?.name}</div>
          <div style={{ fontSize: 11, color: '#64748b' }}>{role}</div>
        </div>
        <div style={{ ...styles.avatar, background: '#1a1a2e' }}>{initials}</div>
      </div>
    </div>
  );
};

const styles: Record<string, React.CSSProperties> = {
  sidebarWrapper: {
    width: 230,
    flexShrink: 0,
    height: '100vh',
    position: 'sticky',
    top: 0,
  },
  sidebar: {
    width: 230,
    height: '100vh',
    background: '#fff',
    borderRight: '1px solid #e2e8f0',
    display: 'flex',
    flexDirection: 'column',
    fontFamily: "'DM Sans', sans-serif",
  },
  logo: {
    display: 'flex',
    alignItems: 'center',
    gap: 10,
    padding: '20px 16px',
    borderBottom: '1px solid #e2e8f0',
  },
  logoIcon: {
    width: 32,
    height: 32,
    background: '#1a1a2e',
    borderRadius: 8,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  logoName: { fontSize: 14, fontWeight: 700, color: '#1a1a2e', lineHeight: 1.2 },
  logoRole: { fontSize: 11, color: '#64748b' },
  nav: { flex: 1, padding: '12px 10px', display: 'flex', flexDirection: 'column', gap: 2 },
  navItem: {
    display: 'flex', alignItems: 'center', gap: 10, padding: '9px 12px',
    borderRadius: 8, border: 'none', background: 'transparent', cursor: 'pointer',
    fontSize: 13, fontWeight: 500, color: '#64748b', width: '100%', textAlign: 'left',
    transition: 'all 0.15s',
  },
  navItemActive: { background: '#1a1a2e', color: '#fff' },
  userSection: { padding: '12px 16px', borderTop: '1px solid #e2e8f0' },
  userInfo: { display: 'flex', alignItems: 'center', gap: 8, marginBottom: 10 },
  avatar: {
    width: 32, height: 32, borderRadius: '50%', background: '#1a1a2e',
    color: '#fff', fontSize: 12, fontWeight: 700,
    display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
  },
  userName: { fontSize: 12, fontWeight: 600, color: '#1a1a2e' },
  userEmail: { fontSize: 10, color: '#94a3b8', maxWidth: 130, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' },
  logoutBtn: {
    display: 'flex', alignItems: 'center', gap: 6, border: 'none',
    background: 'transparent', cursor: 'pointer', fontSize: 12, color: '#64748b',
    padding: '4px 0',
  },
  topbar: {
    height: 56, borderBottom: '1px solid #e2e8f0', display: 'flex',
    alignItems: 'center', justifyContent: 'space-between', padding: '0 24px',
    background: '#fff', flexShrink: 0,
  },
  breadcrumb: { display: 'flex', alignItems: 'center', gap: 6, fontSize: 12 },
  breadcrumbLink: { color: '#64748b' },
  breadcrumbSep: { color: '#94a3b8' },
  breadcrumbCurrent: { color: '#1a1a2e', fontWeight: 500 },
  topbarUser: { display: 'flex', alignItems: 'center', gap: 10 },
  mobileMenuBtn: { position: 'fixed', top: 12, left: 12, zIndex: 100 },
  hamburger: {
    background: '#1a1a2e', border: 'none', borderRadius: 8, padding: '6px 8px',
    cursor: 'pointer', color: '#fff', display: 'flex', alignItems: 'center',
  },
};
