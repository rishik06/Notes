import { useRealWaveform } from '../hooks/useRealWaveform';

export function AnimatedCheck({ size = 22, color = '#fff', stroke = 2.4 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <path d="m5 12 5 5L20 7"
        stroke={color} strokeWidth={stroke} strokeLinecap="round" strokeLinejoin="round"
        strokeDasharray="24" strokeDashoffset="24"
        style={{ animation: 'drawCheck 360ms cubic-bezier(0,0,0.2,1) forwards' }}/>
    </svg>
  );
}

export function RecordButton({ state = 'idle', onClick, size = 124 }) {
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
    : isProcessing ? {}
      : { animation: 'pulseRing 2200ms ease-out infinite' };

  const icon = isRecording
    ? <rect x="6" y="6" width="12" height="12" rx="2" fill="white" stroke="none"/>
    : isDone
      ? null
      : <path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z" fill="white" stroke="none"/>;

  return (
    <button onClick={onClick}
      aria-label={isRecording ? 'Stop recording' : 'Start recording'}
      style={{
        position: 'relative',
        width: size, height: size, borderRadius: '50%',
        border: 'none', cursor: onClick ? 'pointer' : 'default',
        background: bg,
        boxShadow: '0 1px 0 rgba(255,255,255,0.25) inset, 0 -10px 18px rgba(0,0,0,0.18) inset, 0 16px 32px -4px rgba(107,91,255,0.4)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        color: '#fff',
        transition: 'all 240ms cubic-bezier(0,0,0.2,1)',
        ...pulse,
      }}>
      <div style={{ position: 'absolute', inset: -8, borderRadius: '50%', border: '1px solid rgba(255,255,255,0.08)', pointerEvents: 'none' }}/>
      {isProcessing && (
        <svg width={size + 12} height={size + 12} viewBox="0 0 100 100"
          style={{ position: 'absolute', inset: -6, animation: 'spin 1.2s linear infinite' }}>
          <circle cx="50" cy="50" r="48" fill="none" stroke="rgba(255,255,255,0.85)" strokeWidth="1.5" strokeDasharray="40 260" strokeLinecap="round"/>
        </svg>
      )}
      {isDone
        ? <AnimatedCheck size={44}/>
        : <svg width={size * 0.36} height={size * 0.36} viewBox="0 0 24 24" fill="none">{icon}
            {!isRecording && !isDone && <><path d="M5 11a7 7 0 0 0 14 0" stroke="white" strokeWidth="1.6" strokeLinecap="round"/><path d="M12 18v3" stroke="white" strokeWidth="1.6" strokeLinecap="round"/><path d="M8 21h8" stroke="white" strokeWidth="1.6" strokeLinecap="round"/></>}
          </svg>
      }
    </button>
  );
}

export function Waveform({ stream = null, active = true, bars = 28, height = 64 }) {
  const barData = useRealWaveform(active ? stream : null, bars);
  const mid = height / 2;

  return (
    <svg width="100%" height={height} viewBox={`0 0 ${bars * 8} ${height}`} preserveAspectRatio="none">
      <defs>
        <linearGradient id="waveGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#6B5BFF"/>
          <stop offset="1" stopColor="#4F8EFF"/>
        </linearGradient>
      </defs>
      {Array.from({ length: bars }, (_, i) => {
        const amp = Math.max(4, barData[i] * (height - 8));
        return (
          <rect key={i}
            x={i * 8 + 1.5} y={mid - amp / 2}
            width="5" height={amp} rx="2.5"
            fill="url(#waveGrad)"
            opacity={active ? 0.95 : 0.4}/>
        );
      })}
    </svg>
  );
}

export function Confetti({ count = 28 }) {
  const pieces = Array.from({ length: count }, () => {
    const a = Math.random() * Math.PI * 2;
    const r = 140 + Math.random() * 90;
    return {
      cx: Math.cos(a) * r, cy: Math.sin(a) * r - 30,
      cr: (Math.random() - 0.5) * 720,
      delay: Math.random() * 100,
      color: ['#6B5BFF','#4F8EFF','#4DD17C','#F5A524','#FF8A5C'][Math.floor(Math.random() * 5)],
      size: 6 + Math.random() * 8,
      shape: Math.random() > 0.5 ? '50%' : '2px',
    };
  });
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
