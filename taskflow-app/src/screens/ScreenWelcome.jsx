import { useNavigate } from 'react-router-dom';
import { IcMicSolid, IcSparkle } from '../icons/Icons';

export default function ScreenWelcome() {
  const navigate = useNavigate();
  return (
    <div className="tf-screen" style={{ paddingTop: 0 }}>
      {/* Blobs */}
      <div style={{ position: 'absolute', inset: 0, overflow: 'hidden', pointerEvents: 'none' }}>
        <div style={{ position: 'absolute', top: '8%', left: '-15%', width: 320, height: 320, borderRadius: '50%', background: 'radial-gradient(circle, rgba(107,91,255,0.42), transparent 60%)', filter: 'blur(20px)', animation: 'floatY 6s ease-in-out infinite' }}/>
        <div style={{ position: 'absolute', bottom: '12%', right: '-20%', width: 360, height: 360, borderRadius: '50%', background: 'radial-gradient(circle, rgba(79,142,255,0.32), transparent 60%)', filter: 'blur(20px)', animation: 'floatY 8s ease-in-out infinite reverse' }}/>
        <svg width="100%" height="100%" style={{ position: 'absolute', inset: 0, opacity: 0.18 }}>
          <defs><pattern id="dotgrid" x="0" y="0" width="24" height="24" patternUnits="userSpaceOnUse"><circle cx="1" cy="1" r="1" fill="rgba(255,255,255,0.4)"/></pattern></defs>
          <rect width="100%" height="100%" fill="url(#dotgrid)"/>
        </svg>
      </div>

      <div style={{ position: 'relative', flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', padding: '50px 32px 40px' }}>
        {/* Logo orb */}
        <div className="anim-pop" style={{ marginTop: 60, width: 96, height: 96, borderRadius: 28, background: 'linear-gradient(135deg, #6B5BFF 0%, #4F8EFF 100%)', display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative', boxShadow: '0 1px 0 rgba(255,255,255,0.25) inset, 0 -10px 24px rgba(0,0,0,0.18) inset, 0 24px 60px -8px rgba(107,91,255,0.55)' }}>
          <IcMicSolid size={48} solid="#fff"/>
          <div style={{ position: 'absolute', inset: -10, borderRadius: 32, border: '1px solid rgba(107,91,255,0.25)', animation: 'pulseRing 2.4s ease-out infinite' }}/>
        </div>

        <div className="anim-fade-in" style={{ animationDelay: '120ms', marginTop: 28, textAlign: 'center' }}>
          <div className="display" style={{ fontWeight: 800, fontSize: 36, letterSpacing: '-0.02em' }}>TaskFlow</div>
          <div style={{ fontSize: 12, color: 'var(--text-3)', fontWeight: 600, letterSpacing: '0.18em', textTransform: 'uppercase', marginTop: 4 }}>Voice-first task capture</div>
        </div>

        <div className="anim-fade-in" style={{ animationDelay: '220ms', marginTop: 40, textAlign: 'center' }}>
          <div className="display" style={{ fontWeight: 700, fontSize: 28, lineHeight: 1.15, letterSpacing: '-0.02em', background: 'linear-gradient(180deg, #FFF, #B7BAD0)', WebkitBackgroundClip: 'text', backgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
            Capture tasks<br/>as fast as you think.
          </div>
          <div className="tf-body" style={{ marginTop: 12, maxWidth: 280, margin: '12px auto 0' }}>
            The premium voice-first assistant for high-output professionals.
          </div>
        </div>

        {/* Social proof */}
        <div className="anim-fade-in" style={{ animationDelay: '320ms', marginTop: 28, display: 'flex', alignItems: 'center', gap: 10 }}>
          <div style={{ display: 'flex' }}>
            {['#FFC4CA','#A88BFF','#4DD17C','#F5A524'].map((c, i) => (
              <div key={i} style={{ width: 26, height: 26, borderRadius: '50%', background: `linear-gradient(135deg, ${c}, ${c}88)`, border: '2px solid #0B0D17', marginLeft: i ? -8 : 0 }}/>
            ))}
          </div>
          <div className="tf-cap">Trusted by 12,000+ pros</div>
        </div>

        <div style={{ flex: 1 }}/>

        <div className="anim-fade-in" style={{ animationDelay: '380ms', width: '100%', display: 'flex', flexDirection: 'column', gap: 10 }}>
          <button className="btn btn-primary btn-block" onClick={() => navigate('/home')}><IcSparkle size={16}/>Create account</button>
          <button className="btn btn-secondary btn-block" onClick={() => navigate('/home')}>Log in</button>
        </div>
        <div className="tf-cap" style={{ marginTop: 16, opacity: 0.7 }}>By continuing you agree to our Terms &amp; Privacy.</div>
      </div>
    </div>
  );
}
