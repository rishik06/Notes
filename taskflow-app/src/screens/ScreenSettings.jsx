import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTaskStore } from '../store/useTaskStore';
import { AppHeader } from '../components/UI';
import { IcMic, IcSparkle, IcWaveSm, IcBell, IcMoon, IcShield, IcChart, IcFolder, IcFire, IcChevron, IcUser } from '../icons/Icons';

export default function ScreenSettings() {
  const navigate = useNavigate();
  const { tasks, resetTasks, user, token, signup, login, logout, loading, showToast } = useTaskStore();
  const [reminders, setReminders] = useState(true);
  const [dark, setDark] = useState(true);
  const [haptics, setHaptics] = useState(true);

  // Auth form states
  const [isRegister, setIsRegister] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [authError, setAuthError] = useState(null);

  const done = tasks.filter(t => t.done).length;
  const total = tasks.length;
  const rate = total > 0 ? Math.round((done / total) * 100) : 0;

  const handleAuthSubmit = async (e) => {
    e.preventDefault();
    setAuthError(null);
    try {
      if (isRegister) {
        await signup(email, password, name);
      } else {
        await login(email, password);
      }
      // Clear forms on success
      setEmail('');
      setPassword('');
      setName('');
    } catch (err) {
      setAuthError(err.message || 'Authentication failed. Please try again.');
    }
  };

  const triggerExport = () => {
    try {
      const blob = new Blob([JSON.stringify(tasks, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'taskflow_backup.json';
      a.click();
      showToast('Exported tasks as JSON!', 'success');
    } catch (e) {
      showToast('Failed to export tasks.', 'error');
    }
  };

  return (
    <div className="tf-screen tf-scroll" style={{ paddingBottom: 120 }}>
      <AppHeader/>
      <div style={{ padding: '14px 20px 4px' }}>
        <div className="display" style={{ fontWeight: 700, fontSize: 28, letterSpacing: '-0.02em' }}>Settings</div>
      </div>

      {/* Profile or Login Card */}
      <div style={{ padding: '14px 20px 0' }}>
        {token && user ? (
          /* Logged In State */
          <div className="card anim-pop" style={{ padding: 16, display: 'flex', gap: 14, alignItems: 'center', background: 'radial-gradient(130% 100% at 0% 0%, rgba(77,209,124,0.12), transparent 70%), linear-gradient(180deg, rgba(255,255,255,0.045), rgba(255,255,255,0.015))', border: '1px solid rgba(77,209,124,0.3)' }}>
            <div style={{ width: 54, height: 54, borderRadius: '50%', background: 'linear-gradient(135deg, #4DD17C, #2DAA66)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, color: '#fff', fontSize: 18, boxShadow: '0 0 16px rgba(77,209,124,0.4)' }}>{user.name ? user.name.slice(0, 2).toUpperCase() : 'US'}</div>
            <div style={{ flex: 1 }}>
              <div style={{ fontWeight: 600, fontSize: 15, display: 'flex', alignItems: 'center', gap: 6 }}>{user.name || 'User'} <span style={{ fontSize: 9.5, padding: '2px 6px', background: 'rgba(77,209,124,0.2)', color: '#C8F0D7', borderRadius: 9999, fontWeight: 700 }}>SYNCED</span></div>
              <div className="tf-cap">{user.email} · Pro account</div>
              <div style={{ marginTop: 6, display: 'flex', gap: 14 }}>
                <Stat value={String(done)} label="Done"/>
                <Stat value="14" label="Streak" icon={<IcFire size={11} stroke="#FF8A5C"/>}/>
                <Stat value={rate + '%'} label="Rate"/>
              </div>
            </div>
          </div>
        ) : (
          /* Logged Out / Login Form State */
          <div className="card anim-pop" style={{ padding: '20px 18px', background: 'radial-gradient(130% 100% at 50% 0%, rgba(107,91,255,0.15), transparent 70%), linear-gradient(180deg, rgba(255,255,255,0.045), rgba(255,255,255,0.015))' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 14 }}>
              <div style={{ width: 34, height: 34, borderRadius: 10, background: 'rgba(107,91,255,0.18)', color: '#DDD6FF', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><IcUser size={16}/></div>
              <div>
                <div style={{ fontWeight: 600, fontSize: 14.5 }}>{isRegister ? 'Create secure account' : 'Sync tasks with Cloud'}</div>
                <div className="tf-cap">{isRegister ? 'Get dynamic database backup' : 'Sign in to access anywhere'}</div>
              </div>
            </div>

            {authError && (
              <div style={{ marginBottom: 12, padding: '8px 12px', background: 'rgba(255,93,108,0.12)', border: '1px solid rgba(255,93,108,0.25)', borderRadius: 10, color: '#FFC4CA', fontSize: 12 }}>
                ⚠️ {authError}
              </div>
            )}

            <form onSubmit={handleAuthSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {isRegister && (
                <input
                  type="text" placeholder="Your Name" value={name} onChange={e => setName(e.target.value)} required
                  style={{ width: '100%', padding: '10px 12px', background: 'rgba(255,255,255,0.04)', border: '1px solid var(--border)', borderRadius: 10, color: '#fff', fontSize: 13.5, outline: 'none' }}
                />
              )}
              <input
                type="email" placeholder="Email Address" value={email} onChange={e => setEmail(e.target.value)} required
                style={{ width: '100%', padding: '10px 12px', background: 'rgba(255,255,255,0.04)', border: '1px solid var(--border)', borderRadius: 10, color: '#fff', fontSize: 13.5, outline: 'none' }}
              />
              <input
                type="password" placeholder="Password" value={password} onChange={e => setPassword(e.target.value)} required
                style={{ width: '100%', padding: '10px 12px', background: 'rgba(255,255,255,0.04)', border: '1px solid var(--border)', borderRadius: 10, color: '#fff', fontSize: 13.5, outline: 'none' }}
              />

              <button type="submit" className="btn btn-primary" style={{ height: 38, borderRadius: 10, fontSize: 13.5, marginTop: 4 }} disabled={loading}>
                {loading ? 'Authenticating…' : isRegister ? 'Register' : 'Log In & Sync'}
              </button>
            </form>

            <div style={{ textAlign: 'center', marginTop: 12 }}>
              <button onClick={() => { setIsRegister(!isRegister); setAuthError(null); }} style={{ background: 'transparent', border: 'none', color: 'var(--accent-2)', fontSize: 12.5, fontWeight: 600, cursor: 'pointer' }}>
                {isRegister ? 'Already have an account? Log In' : "Don't have an account? Sign Up"}
              </button>
            </div>
          </div>
        )}
      </div>

      <SettingsGroup title="Voice & capture">
        <Row icon={<IcMic size={16}/>} iconBg="#6B5BFF" title="Voice language" detail="English (US)" chev onClick={() => showToast('Voice capture language set: English (US)', 'success')}/>
        <Row icon={<IcSparkle size={16}/>} iconBg="#4F8EFF" title="Smart extraction" detail="AI-powered" chev onClick={() => showToast('Claude AI task extractor is active.', 'success')}/>
        <Row icon={<IcWaveSm size={16}/>} iconBg="#A88BFF" title="Audio quality" detail="High" chev onClick={() => showToast('Audio recording bit-rate set to HD Premium.', 'success')}/>
      </SettingsGroup>

      <SettingsGroup title="App">
        <Toggle icon={<IcBell size={16}/>} iconBg="#F5A524" title="Reminders" subtitle="Push & in-app" value={reminders} onChange={(val) => { setReminders(val); showToast(val ? 'Notifications enabled!' : 'Notifications muted.', 'success'); }}/>
        <Toggle icon={<IcMoon size={16}/>} iconBg="#4F8EFF" title="Dark mode" value={dark} onChange={(val) => { setDark(val); showToast(val ? 'Dark mode enabled.' : 'Dark mode is locked to Premium styling!', 'success'); }}/>
        <Toggle icon={<IcWaveSm size={16}/>} iconBg="#4DD17C" title="Haptic feedback" value={haptics} onChange={(val) => { setHaptics(val); showToast(val ? 'Haptic click actions enabled!' : 'Haptics silenced.', 'success'); }}/>
      </SettingsGroup>

      <SettingsGroup title="Account">
        <Row icon={<IcShield size={16}/>} iconBg="#4DD17C" title="Privacy & data" chev onClick={() => showToast('All tasks & audio files are encrypted end-to-end.', 'success')}/>
        <Row icon={<IcChart size={16}/>} iconBg="#A88BFF" title="Productivity insights" chev onClick={() => showToast(`Your current task completion rate is ${rate}%!`, 'success')}/>
        <Row icon={<IcFolder size={16}/>} iconBg="#7A7E99" title="Export tasks" detail=".json" chev onClick={triggerExport}/>
      </SettingsGroup>

      <SettingsGroup title="Demo Controls">
        <Row icon={<IcFolder size={16}/>} iconBg="#FF5D6C" title="Reset default tasks" chev onClick={resetTasks}/>
      </SettingsGroup>

      {token && (
        <div style={{ padding: '18px 20px 0' }}>
          <button onClick={() => { logout(); navigate('/welcome'); }} style={{ width: '100%', padding: '14px', background: 'rgba(255,93,108,0.08)', border: '1px solid rgba(255,93,108,0.25)', color: '#FFC4CA', fontWeight: 600, borderRadius: 12, cursor: 'pointer', fontSize: 14 }}>
            Sign out / Disconnect
          </button>
        </div>
      )}
      <div className="tf-cap" style={{ padding: '12px 20px 0', textAlign: 'center' }}>TaskFlow v3.0.0 · Built with ♥</div>
    </div>
  );
}

function Stat({ value, label, icon }) {
  return (
    <div>
      <div style={{ fontWeight: 700, fontSize: 14, display: 'flex', alignItems: 'center', gap: 4 }}>{icon}{value}</div>
      <div style={{ fontSize: 10.5, color: 'var(--text-3)', textTransform: 'uppercase', letterSpacing: 0.06 }}>{label}</div>
    </div>
  );
}

function SettingsGroup({ title, children }) {
  return (
    <div style={{ padding: '18px 20px 0' }}>
      <div className="tf-label" style={{ marginBottom: 8, paddingLeft: 4 }}>{title}</div>
      <div className="card" style={{ padding: 0, overflow: 'hidden' }}>{children}</div>
    </div>
  );
}

function Row({ icon, iconBg, title, detail, chev, onClick }) {
  return (
    <div onClick={onClick} style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '12px 14px', borderBottom: '1px solid var(--border)', cursor: 'pointer', transition: 'background 140ms' }}
      onMouseEnter={e => e.currentTarget.style.background = 'rgba(255,255,255,0.025)'}
      onMouseLeave={e => e.currentTarget.style.background = 'transparent'}>
      <div style={{ width: 30, height: 30, borderRadius: 9, background: (iconBg || '#fff') + '22', color: iconBg || '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{icon}</div>
      <div style={{ flex: 1, fontSize: 14, fontWeight: 500 }}>{title}</div>
      {detail && <div className="tf-cap">{detail}</div>}
      {chev && <IcChevron size={15} stroke="var(--text-3)"/>}
    </div>
  );
}

function Toggle({ icon, iconBg, title, subtitle, value, onChange }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '12px 14px', borderBottom: '1px solid var(--border)' }}>
      <div style={{ width: 30, height: 30, borderRadius: 9, background: (iconBg || '#fff') + '22', color: iconBg || '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{icon}</div>
      <div style={{ flex: 1 }}>
        <div style={{ fontSize: 14, fontWeight: 500 }}>{title}</div>
        {subtitle && <div className="tf-cap" style={{ marginTop: 1 }}>{subtitle}</div>}
      </div>
      <button onClick={() => onChange(!value)} aria-label={title} style={{ width: 44, height: 26, borderRadius: 9999, border: 'none', cursor: 'pointer', padding: 2, background: value ? 'linear-gradient(135deg, #6B5BFF, #4F8EFF)' : 'rgba(255,255,255,0.10)', transition: 'background 220ms ease', boxShadow: value ? '0 0 0 1px rgba(107,91,255,0.4)' : 'inset 0 0 0 1px rgba(255,255,255,0.06)' }}>
        <div style={{ width: 22, height: 22, borderRadius: '50%', background: '#fff', transform: value ? 'translateX(18px)' : 'translateX(0)', transition: 'transform 220ms cubic-bezier(0.68,-0.55,0.265,1.55)', boxShadow: '0 1px 4px rgba(0,0,0,0.3)' }}/>
      </button>
    </div>
  );
}
