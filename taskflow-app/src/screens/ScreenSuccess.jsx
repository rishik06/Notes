import { useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { AnimatedCheck, Confetti } from '../components/Animated';

export default function ScreenSuccess() {
  const navigate = useNavigate();
  const { state } = useLocation();
  const count = state?.count ?? 3;

  useEffect(() => {
    const t = setTimeout(() => navigate('/tasks'), 2400);
    return () => clearTimeout(t);
  }, [navigate]);

  return (
    <div className="tf-screen" style={{ paddingTop: 50 }}>
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', position: 'relative', padding: '0 32px' }}>
        <Confetti count={36}/>

        <div className="anim-pop" style={{ width: 110, height: 110, borderRadius: '50%', background: 'linear-gradient(135deg, #4DD17C, #2DAA66)', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 0 60px rgba(77,209,124,0.5), 0 1px 0 rgba(255,255,255,0.3) inset' }}>
          <AnimatedCheck size={56} stroke={3}/>
        </div>

        <div className="display anim-fade-in" style={{ marginTop: 28, fontSize: 28, fontWeight: 700, letterSpacing: '-0.02em', animationDelay: '120ms' }}>
          {count} task{count !== 1 ? 's' : ''} created
        </div>
        <div className="tf-body anim-fade-in" style={{ marginTop: 8, animationDelay: '180ms', textAlign: 'center' }}>
          Heading to your task list…
        </div>

        <button className="btn btn-secondary anim-fade-in" style={{ marginTop: 32, animationDelay: '280ms' }} onClick={() => navigate('/tasks')}>
          Go to tasks →
        </button>
      </div>
    </div>
  );
}
