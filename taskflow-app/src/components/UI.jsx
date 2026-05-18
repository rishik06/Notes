import { useNavigate, useLocation } from 'react-router-dom';
import { IcHome, IcList, IcSettings, IcBell } from '../icons/Icons';
import { useTaskStore } from '../store/useTaskStore';

// ── Tab Bar ─────────────────────────────────────────────
export function TabBar() {
  const navigate = useNavigate();
  const { pathname } = useLocation();

  const items = [
    { id: 'home',     path: '/home',     Icon: IcHome,     label: 'Home' },
    { id: 'tasks',    path: '/tasks',    Icon: IcList,     label: 'Tasks' },
    { id: 'settings', path: '/settings', Icon: IcSettings, label: 'Settings' },
  ];

  const activeId = pathname.startsWith('/tasks') ? 'tasks'
    : pathname.startsWith('/settings') ? 'settings' : 'home';

  return (
    <>
      <svg width="0" height="0" style={{ position: 'absolute' }}>
        <defs>
          <linearGradient id="tabGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#6B5BFF"/>
            <stop offset="1" stopColor="#4F8EFF"/>
          </linearGradient>
        </defs>
      </svg>
      <div className="tabbar">
        {items.map(({ id, path, Icon, label }) => {
          const active = activeId === id;
          return (
            <button key={id} className={'tab' + (active ? ' active' : '')}
              onClick={() => navigate(path)} aria-label={label}>
              <Icon size={22} stroke={active ? 'url(#tabGrad)' : '#7A7E99'}/>
              <span>{label}</span>
            </button>
          );
        })}
      </div>
    </>
  );
}

// ── App Header ───────────────────────────────────────────
export function AppHeader({ unread = 0 }) {
  const navigate = useNavigate();
  const showToast = useTaskStore(state => state.showToast);

  return (
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '6px 20px 0' }}>
      <div 
        onClick={() => navigate('/settings')} 
        style={{ display: 'flex', alignItems: 'center', gap: 10, cursor: 'pointer' }}
      >
        <div style={{ width: 34, height: 34, borderRadius: '50%', background: 'linear-gradient(135deg, #FFC4CA, #FF8A5C)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, fontSize: 13, color: '#3A1A20', boxShadow: '0 0 0 2px rgba(255,255,255,0.06)' }}>AM</div>
        <div><div style={{ fontSize: 13.5, fontWeight: 600 }}>TaskFlow</div><div className="tf-cap">Premium</div></div>
      </div>
      <button 
        onClick={() => showToast(unread > 0 ? `Daily Briefing: ${unread} high-priority task${unread !== 1 ? 's' : ''} due today!` : 'All caught up! Synced successfully.', 'success')}
        aria-label="Notifications" 
        style={{ position: 'relative', width: 38, height: 38, borderRadius: 12, border: '1px solid var(--border)', background: 'rgba(255,255,255,0.03)', color: 'var(--text-2)', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
      >
        <IcBell size={18}/>
        {unread > 0 && <span style={{ position: 'absolute', top: 6, right: 6, width: 8, height: 8, borderRadius: '50%', background: 'var(--danger)', boxShadow: '0 0 0 2px #161A2A' }}/>}
      </button>
    </div>
  );
}

// ── Filter Chips ─────────────────────────────────────────
export function FilterChips({ value, onChange, options }) {
  return (
    <div style={{ display: 'flex', gap: 8, overflowX: 'auto', padding: '6px 20px 8px', scrollbarWidth: 'none' }}>
      {options.map(opt => (
        <button key={opt.id} className={'chip' + (value === opt.id ? ' active' : '')} onClick={() => onChange(opt.id)}>
          {opt.icon}{opt.label}
          {opt.count !== undefined && <span style={{ opacity: 0.6, marginLeft: 2 }}>{opt.count}</span>}
        </button>
      ))}
    </div>
  );
}

// ── Section Header ───────────────────────────────────────
export function SectionHeader({ title, action, onAction }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '10px 20px 8px' }}>
      <div style={{ fontSize: 13.5, fontWeight: 600, color: 'var(--text-2)' }}>{title}</div>
      {action && <button onClick={onAction} style={{ background: 'transparent', border: 'none', cursor: 'pointer', color: 'var(--accent-2)', fontSize: 12.5, fontWeight: 600 }}>{action}</button>}
    </div>
  );
}

// ── Toast ────────────────────────────────────────────────
export function Toast({ message, icon, kind = 'success', onDone }) {
  useEffect(() => {
    const t = setTimeout(() => onDone?.(), 2400);
    return () => clearTimeout(t);
  }, [onDone]);
  const accent = kind === 'success' ? 'var(--success)' : kind === 'error' ? 'var(--danger)' : 'var(--accent)';
  return (
    <div style={{
      position: 'absolute', left: '50%', bottom: 110, transform: 'translateX(-50%)',
      background: 'rgba(20,22,36,0.9)', backdropFilter: 'blur(20px) saturate(180%)',
      border: '1px solid ' + accent + '44', borderRadius: 14, padding: '12px 18px',
      display: 'flex', alignItems: 'center', gap: 10,
      color: 'var(--text)', fontSize: 13.5, fontWeight: 500,
      boxShadow: '0 16px 40px rgba(0,0,0,0.5)', whiteSpace: 'nowrap',
      animation: 'fadeIn 280ms var(--ease-out) both', zIndex: 20,
    }}>
      <span style={{ color: accent, display: 'inline-flex' }}>{icon}</span>
      {message}
    </div>
  );
}
