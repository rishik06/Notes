// TaskFlow reusable components

const { useState, useEffect, useRef, useMemo, useCallback } = React;

// ──────────────────────────────────────────────────────────────
// Animated checkmark SVG (draws on mount)
// ──────────────────────────────────────────────────────────────
function AnimatedCheck({ size = 22, color = '#fff', stroke = 2.4 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <path d="m5 12 5 5L20 7"
        stroke={color} strokeWidth={stroke} strokeLinecap="round" strokeLinejoin="round"
        strokeDasharray="24" strokeDashoffset="24"
        style={{ animation: 'drawCheck 360ms cubic-bezier(0,0,0.2,1) forwards' }}/>
    </svg>
  );
}

// ──────────────────────────────────────────────────────────────
// Pulsing record button — three states: idle / recording / processing / done
// ──────────────────────────────────────────────────────────────
function RecordButton({ state = 'idle', onClick, size = 124 }) {
  const isRecording = state === 'recording';
  const isProcessing = state === 'processing';
  const isDone = state === 'done';

  const bg = isRecording
    ? 'linear-gradient(135deg, #FF5D6C, #FF8A5C)'
    : isDone
      ? 'linear-gradient(135deg, #4DD17C, #2DAA66)'
      : 'linear-gradient(135deg, #6B5BFF, #4F8EFF)';

  const pulse = isRecording
    ? { animation: 'recPulse 900ms ease-out infinite' }
    : isProcessing
      ? {}
      : { animation: 'pulseRing 2200ms ease-out infinite' };

  return (
    <button onClick={onClick}
      style={{
        position: 'relative',
        width: size, height: size, borderRadius: '50%',
        border: 'none', cursor: onClick ? 'pointer' : 'default',
        background: bg,
        boxShadow:
          '0 1px 0 rgba(255,255,255,0.25) inset, 0 -10px 18px rgba(0,0,0,0.18) inset, 0 16px 32px -4px rgba(107,91,255,0.4)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        color: '#fff',
        transition: 'all 240ms cubic-bezier(0,0,0.2,1)',
        ...pulse,
      }}>
      {/* outer ring */}
      <div style={{
        position: 'absolute', inset: -8, borderRadius: '50%',
        border: '1px solid rgba(255,255,255,0.08)',
        pointerEvents: 'none',
      }}/>
      {/* rotating ring during processing */}
      {isProcessing && (
        <svg width={size + 12} height={size + 12} viewBox="0 0 100 100"
          style={{ position: 'absolute', inset: -6, animation: 'spin 1.2s linear infinite' }}>
          <circle cx="50" cy="50" r="48" fill="none"
            stroke="rgba(255,255,255,0.85)" strokeWidth="1.5"
            strokeDasharray="40 260" strokeLinecap="round"/>
        </svg>
      )}
      {isRecording
        ? <IcStop size={36}/>
        : isDone
          ? <AnimatedCheck size={44}/>
          : <IcMicSolid size={42} solid="#fff"/>}
    </button>
  );
}

// ──────────────────────────────────────────────────────────────
// Real-time-looking waveform (animated bars)
// ──────────────────────────────────────────────────────────────
function Waveform({ active = true, bars = 28, height = 64, color = 'url(#waveGrad)' }) {
  const phases = useMemo(
    () => Array.from({ length: bars }, (_, i) => ({
      seed: Math.random() * Math.PI * 2,
      speed: 0.7 + Math.random() * 0.6,
      offset: i,
    })),
    [bars]
  );
  const [tick, setTick] = useState(0);

  useEffect(() => {
    if (!active) return;
    let raf;
    let start = performance.now();
    const loop = (t) => {
      setTick((t - start) / 1000);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, [active]);

  return (
    <svg width="100%" height={height} viewBox={`0 0 ${bars * 8} ${height}`} preserveAspectRatio="none">
      {phases.map((p, i) => {
        const mid = height / 2;
        const amp = active
          ? 6 + Math.abs(Math.sin(tick * p.speed * 2 + p.seed)) * (height/2 - 4) * (0.55 + 0.45 * Math.sin(tick + p.offset * 0.4))
          : 4;
        return (
          <rect key={i}
            x={i * 8 + 1.5}
            y={mid - amp/2}
            width="5"
            height={Math.max(4, amp)}
            rx="2.5"
            fill={color}
            opacity={active ? 0.95 : 0.4}/>
        );
      })}
    </svg>
  );
}

// Compact static waveform (for cards / hints)
function MiniWave({ width = 60, height = 18, color = '#9A8BFF' }) {
  const heights = [4, 8, 12, 16, 12, 10, 14, 6, 9, 12];
  return (
    <svg width={width} height={height} viewBox="0 0 60 18">
      {heights.map((h, i) => (
        <rect key={i} x={i * 6 + 1} y={(18 - h) / 2} width="3" height={h} rx="1.5" fill={color}/>
      ))}
    </svg>
  );
}

// ──────────────────────────────────────────────────────────────
// Confetti burst (one-shot)
// ──────────────────────────────────────────────────────────────
function Confetti({ count = 28 }) {
  const pieces = useMemo(() => Array.from({ length: count }, () => {
    const a = Math.random() * Math.PI * 2;
    const r = 140 + Math.random() * 90;
    return {
      cx: Math.cos(a) * r,
      cy: Math.sin(a) * r - 30,
      cr: (Math.random() - 0.5) * 720,
      delay: Math.random() * 100,
      color: ['#6B5BFF','#4F8EFF','#4DD17C','#F5A524','#FF8A5C'][Math.floor(Math.random()*5)],
      size: 6 + Math.random() * 8,
      shape: Math.random() > 0.5 ? '50%' : '2px',
    };
  }), [count]);
  return (
    <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none', overflow: 'visible' }}>
      {pieces.map((p, i) => (
        <span key={i} style={{
          position: 'absolute', left: '50%', top: '50%',
          width: p.size, height: p.size, background: p.color, borderRadius: p.shape,
          '--cx': p.cx + 'px', '--cy': p.cy + 'px', '--cr': p.cr + 'deg',
          animation: `confettiUp 900ms ${p.delay}ms cubic-bezier(0,0,0.2,1) forwards`,
          opacity: 0,
        }}/>
      ))}
    </div>
  );
}

// ──────────────────────────────────────────────────────────────
// Bottom tab bar
// ──────────────────────────────────────────────────────────────
function TabBar({ tab, setTab }) {
  const items = [
    { id: 'home',  icon: IcHome,     label: 'Home' },
    { id: 'tasks', icon: IcList,     label: 'Tasks' },
    { id: 'settings', icon: IcSettings, label: 'Settings' },
  ];
  return (
    <div className="tabbar">
      {items.map(it => {
        const I = it.icon;
        const active = tab === it.id;
        return (
          <button key={it.id} className={'tab' + (active ? ' active' : '')} onClick={() => setTab(it.id)}>
            <I size={22} stroke={active ? 'url(#tabGrad)' : '#7A7E99'}/>
            <span>{it.label}</span>
          </button>
        );
      })}
    </div>
  );
}

// ──────────────────────────────────────────────────────────────
// App header (avatar + bell)
// ──────────────────────────────────────────────────────────────
function AppHeader({ unread = 2 }) {
  return (
    <div style={{
      display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      padding: '6px 20px 0',
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
        <div style={{
          width: 34, height: 34, borderRadius: '50%',
          background: 'linear-gradient(135deg, #FFC4CA, #FF8A5C)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontWeight: 700, fontSize: 13, color: '#3A1A20',
          boxShadow: '0 0 0 2px rgba(255,255,255,0.06)',
        }}>AM</div>
        <div>
          <div style={{ fontSize: 13.5, fontWeight: 600 }}>TaskFlow</div>
          <div className="tf-cap">Premium</div>
        </div>
      </div>
      <button style={{
        position: 'relative',
        width: 38, height: 38, borderRadius: 12,
        border: '1px solid var(--border)', background: 'rgba(255,255,255,0.03)',
        color: 'var(--text-2)', cursor: 'pointer',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
      }}>
        <IcBell size={18}/>
        {unread > 0 && (
          <span style={{
            position: 'absolute', top: 6, right: 6,
            width: 8, height: 8, borderRadius: '50%',
            background: 'var(--danger)',
            boxShadow: '0 0 0 2px #161A2A',
          }}/>
        )}
      </button>
    </div>
  );
}

// ──────────────────────────────────────────────────────────────
// Task card
// ──────────────────────────────────────────────────────────────
const CATEGORY_COLORS = {
  Work: '#4F8EFF',
  Personal: '#A88BFF',
  Health: '#4DD17C',
  Errands: '#F5A524',
  Family: '#FF8AB5',
};

function TaskCard({ task, onToggle, onOpen, onDelete, dim = false, animateIn = true }) {
  const [closing, setClosing] = useState(false);

  const handleToggle = (e) => {
    e.stopPropagation();
    onToggle && onToggle(task.id);
  };
  const handleDelete = (e) => {
    e.stopPropagation();
    setClosing(true);
    setTimeout(() => onDelete && onDelete(task.id), 260);
  };

  const catColor = CATEGORY_COLORS[task.category] || '#7A7E99';
  const done = task.done;

  return (
    <div
      onClick={() => !done && onOpen && onOpen(task)}
      style={{
        position: 'relative',
        display: 'flex', gap: 12, alignItems: 'flex-start',
        padding: '14px 14px 14px 18px',
        borderRadius: 16,
        background: done
          ? 'rgba(255,255,255,0.02)'
          : 'linear-gradient(180deg, rgba(255,255,255,0.045), rgba(255,255,255,0.015))',
        border: '1px solid ' + (done ? 'rgba(255,255,255,0.05)' : 'var(--border)'),
        boxShadow: done ? 'none' : '0 4px 12px rgba(0,0,0,0.25)',
        overflow: 'hidden',
        transition: 'transform 220ms var(--ease-out), box-shadow 220ms var(--ease-out), opacity 260ms var(--ease-in), background 260ms',
        cursor: done ? 'default' : 'pointer',
        opacity: closing ? 0 : (dim ? 0.55 : 1),
        transform: closing ? 'translateX(40px)' : 'translateX(0)',
        animation: animateIn ? 'fadeIn 360ms var(--ease-out) both' : undefined,
      }}
      onMouseEnter={(e) => { if (!done) { e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.boxShadow = '0 10px 24px rgba(0,0,0,0.35)'; }}}
      onMouseLeave={(e) => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = done ? 'none' : '0 4px 12px rgba(0,0,0,0.25)'; }}
    >
      {/* left accent bar */}
      <div style={{
        position: 'absolute', left: 0, top: 0, bottom: 0, width: 4,
        background: done ? 'transparent' : catColor,
        boxShadow: done ? 'none' : `0 0 16px ${catColor}55`,
      }}/>

      <div className={'check' + (done ? ' checked' : '')} onClick={handleToggle}>
        {done && <AnimatedCheck size={14} stroke={3}/>}
      </div>

      <div style={{ flex: 1, minWidth: 0 }}>
        <div className={'strike-anim' + (done ? ' done' : '')}
             style={{
               fontSize: 14.5, fontWeight: 600, lineHeight: 1.35,
               color: done ? 'var(--text-3)' : 'var(--text)',
               marginBottom: task.due || task.priority || task.category ? 6 : 0,
               display: 'inline-block',
               maxWidth: '100%',
             }}>{task.title}</div>

        {!done && (task.due || task.priority || task.category) && (
          <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', alignItems: 'center', marginTop: 2 }}>
            {task.priority && (
              <span className={`pill pill-${task.priority}`}>
                <span className="dot"/>
                {task.priority === 'high' ? 'P1' : task.priority === 'medium' ? 'P2' : 'P3'}
              </span>
            )}
            {task.due && (
              <span style={{
                display: 'inline-flex', alignItems: 'center', gap: 4,
                fontSize: 11.5, color: task.overdue ? '#FFC4CA' : 'var(--text-3)',
              }}>
                <IcClock size={12}/>
                {task.due}
              </span>
            )}
            {task.category && (
              <span style={{
                display: 'inline-flex', alignItems: 'center', gap: 4,
                fontSize: 11.5, color: 'var(--text-3)',
              }}>
                <span style={{ width: 7, height: 7, borderRadius: 9999, background: catColor }}/>
                {task.category}
              </span>
            )}
          </div>
        )}
        {done && task.completedAt && (
          <div className="tf-cap" style={{ marginTop: 4 }}>Completed {task.completedAt}</div>
        )}
      </div>

      <button onClick={(e) => { e.stopPropagation(); /* menu */ }}
        style={{
          background: 'transparent', border: 'none', cursor: 'pointer',
          width: 28, height: 28, borderRadius: 8, color: 'var(--text-3)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
        }}>
        <IcMore size={16}/>
      </button>
    </div>
  );
}

// ──────────────────────────────────────────────────────────────
// Filter chip row
// ──────────────────────────────────────────────────────────────
function FilterChips({ value, onChange, options }) {
  return (
    <div style={{
      display: 'flex', gap: 8, overflowX: 'auto', padding: '6px 20px 8px',
      scrollbarWidth: 'none',
    }}>
      {options.map(opt => (
        <button key={opt.id}
          className={'chip' + (value === opt.id ? ' active' : '')}
          onClick={() => onChange(opt.id)}>
          {opt.icon}
          {opt.label}
          {opt.count !== undefined && <span style={{ opacity: 0.6, marginLeft: 2 }}>{opt.count}</span>}
        </button>
      ))}
    </div>
  );
}

// ──────────────────────────────────────────────────────────────
// Toast
// ──────────────────────────────────────────────────────────────
function Toast({ message, icon, kind = 'success', onDone }) {
  useEffect(() => {
    const t = setTimeout(() => onDone && onDone(), 2400);
    return () => clearTimeout(t);
  }, [onDone]);
  const accent = kind === 'success' ? 'var(--success)' : kind === 'error' ? 'var(--danger)' : 'var(--accent)';
  return (
    <div style={{
      position: 'absolute', left: '50%', bottom: 110,
      transform: 'translateX(-50%)',
      background: 'rgba(20,22,36,0.9)',
      backdropFilter: 'blur(20px) saturate(180%)',
      WebkitBackdropFilter: 'blur(20px) saturate(180%)',
      border: '1px solid ' + accent + '44',
      borderRadius: 14,
      padding: '12px 18px',
      display: 'flex', alignItems: 'center', gap: 10,
      color: 'var(--text)', fontSize: 13.5, fontWeight: 500,
      boxShadow: '0 16px 40px rgba(0,0,0,0.5), 0 0 0 1px rgba(255,255,255,0.03) inset',
      whiteSpace: 'nowrap',
      animation: 'fadeIn 280ms var(--ease-out) both',
      zIndex: 20,
    }}>
      <span style={{ color: accent, display: 'inline-flex' }}>{icon}</span>
      {message}
    </div>
  );
}

// ──────────────────────────────────────────────────────────────
// Section header
// ──────────────────────────────────────────────────────────────
function SectionHeader({ title, action }) {
  return (
    <div style={{
      display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      padding: '10px 20px 8px',
    }}>
      <div style={{ fontSize: 13.5, fontWeight: 600, color: 'var(--text-2)' }}>{title}</div>
      {action && <button style={{
        background: 'transparent', border: 'none', cursor: 'pointer',
        color: 'var(--accent-2)', fontSize: 12.5, fontWeight: 600,
        letterSpacing: 0.02,
      }}>{action}</button>}
    </div>
  );
}

Object.assign(window, {
  AnimatedCheck, RecordButton, Waveform, MiniWave, Confetti,
  TabBar, AppHeader, TaskCard, FilterChips, Toast, SectionHeader,
  CATEGORY_COLORS,
});
