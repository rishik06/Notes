// TaskFlow screens

const { useState: useStateS, useEffect: useEffectS, useRef: useRefS, useMemo: useMemoS } = React;

// ──────────────────────────────────────────────────────────────
// Welcome / Login
// ──────────────────────────────────────────────────────────────
function ScreenWelcome({ go }) {
  return (
    <div className="tf-screen" style={{ paddingTop: 0 }}>
      {/* animated background blobs */}
      <div style={{ position: 'absolute', inset: 0, overflow: 'hidden', pointerEvents: 'none' }}>
        <div style={{
          position: 'absolute', top: '8%', left: '-15%',
          width: 320, height: 320, borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(107,91,255,0.42), transparent 60%)',
          filter: 'blur(20px)',
          animation: 'floatY 6s ease-in-out infinite',
        }}/>
        <div style={{
          position: 'absolute', bottom: '12%', right: '-20%',
          width: 360, height: 360, borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(79,142,255,0.32), transparent 60%)',
          filter: 'blur(20px)',
          animation: 'floatY 8s ease-in-out infinite reverse',
        }}/>
        {/* dotted grid */}
        <svg width="100%" height="100%" style={{ position: 'absolute', inset: 0, opacity: 0.18 }}>
          <defs>
            <pattern id="dotgrid" x="0" y="0" width="24" height="24" patternUnits="userSpaceOnUse">
              <circle cx="1" cy="1" r="1" fill="rgba(255,255,255,0.4)"/>
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#dotgrid)"/>
        </svg>
      </div>

      <div style={{
        position: 'relative', flex: 1,
        display: 'flex', flexDirection: 'column', alignItems: 'center',
        padding: '50px 32px 40px',
      }}>
        {/* logo orb */}
        <div className="anim-pop" style={{
          marginTop: 60,
          width: 96, height: 96, borderRadius: 28,
          background: 'linear-gradient(135deg, #6B5BFF 0%, #4F8EFF 100%)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          position: 'relative',
          boxShadow:
            '0 1px 0 rgba(255,255,255,0.25) inset, 0 -10px 24px rgba(0,0,0,0.18) inset, 0 24px 60px -8px rgba(107,91,255,0.55)',
        }}>
          <IcMicSolid size={48} solid="#fff"/>
          {/* mini wave next to it */}
          <div style={{
            position: 'absolute', inset: -10, borderRadius: 32,
            border: '1px solid rgba(107,91,255,0.25)',
            animation: 'pulseRing 2.4s ease-out infinite',
          }}/>
        </div>

        <div className="anim-fade-in" style={{ animationDelay: '120ms', marginTop: 28, textAlign: 'center' }}>
          <div className="display" style={{ fontWeight: 800, fontSize: 36, letterSpacing: '-0.02em' }}>
            TaskFlow
          </div>
          <div style={{
            fontSize: 12, color: 'var(--text-3)', fontWeight: 600,
            letterSpacing: '0.18em', textTransform: 'uppercase', marginTop: 4,
          }}>Voice-first task capture</div>
        </div>

        <div className="anim-fade-in" style={{ animationDelay: '220ms', marginTop: 40, textAlign: 'center' }}>
          <div className="display" style={{
            fontWeight: 700, fontSize: 28, lineHeight: 1.15, letterSpacing: '-0.02em',
            background: 'linear-gradient(180deg, #FFF, #B7BAD0)',
            WebkitBackgroundClip: 'text', backgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
          }}>
            Capture tasks<br/>as fast as you think.
          </div>
          <div className="tf-body" style={{ marginTop: 12, maxWidth: 280, marginLeft: 'auto', marginRight: 'auto' }}>
            The premium voice-first assistant for high-output professionals.
          </div>
        </div>

        {/* social proof */}
        <div className="anim-fade-in" style={{ animationDelay: '320ms', marginTop: 28, display: 'flex', alignItems: 'center', gap: 10 }}>
          <div style={{ display: 'flex' }}>
            {['#FFC4CA','#A88BFF','#4DD17C','#F5A524'].map((c,i)=>(
              <div key={i} style={{
                width: 26, height: 26, borderRadius: '50%',
                background: `linear-gradient(135deg, ${c}, ${c}88)`,
                border: '2px solid #0B0D17',
                marginLeft: i ? -8 : 0,
              }}/>
            ))}
          </div>
          <div className="tf-cap">Trusted by 12,000+ pros</div>
        </div>

        <div style={{ flex: 1 }}/>

        <div className="anim-fade-in" style={{ animationDelay: '380ms', width: '100%', display: 'flex', flexDirection: 'column', gap: 10 }}>
          <button className="btn btn-primary btn-block" onClick={() => go('home')}>
            <IcSparkle size={16}/>
            Create account
          </button>
          <button className="btn btn-secondary btn-block" onClick={() => go('home')}>
            Log in
          </button>
        </div>

        <div className="tf-cap" style={{ marginTop: 16, opacity: 0.7 }}>
          By continuing you agree to our Terms & Privacy.
        </div>
      </div>
    </div>
  );
}

// ──────────────────────────────────────────────────────────────
// Home — voice capture
// ──────────────────────────────────────────────────────────────
function ScreenHome({ go, tasks, onToggle }) {
  const recentDone = tasks.filter(t => t.done).slice(0, 1);
  const recent = tasks.filter(t => !t.done).slice(0, 2);

  return (
    <div className="tf-screen tf-scroll" style={{ paddingBottom: 120 }}>
      <AppHeader unread={2}/>

      <div style={{ padding: '14px 20px 6px' }}>
        <div className="display anim-fade-in" style={{
          fontWeight: 700, fontSize: 30, letterSpacing: '-0.02em',
          lineHeight: 1.1,
        }}>
          Good morning,<br/>
          <span style={{
            background: 'linear-gradient(135deg, #9A8BFF, #4F8EFF)',
            WebkitBackgroundClip: 'text', backgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
          }}>Alex.</span>
        </div>
        <div className="anim-fade-in tf-body" style={{ animationDelay: '80ms', marginTop: 6 }}>
          You have <b style={{ color: 'var(--text)' }}>3 tasks</b> pending today.
        </div>
      </div>

      {/* recording orb card */}
      <div className="anim-fade-in" style={{ animationDelay: '120ms', padding: '18px 20px 0' }}>
        <div className="card" style={{
          padding: '28px 20px 24px',
          borderRadius: 22,
          display: 'flex', flexDirection: 'column', alignItems: 'center',
          gap: 16,
          background:
            'radial-gradient(160% 80% at 50% 0%, rgba(107,91,255,0.20), transparent 70%), linear-gradient(180deg, rgba(255,255,255,0.04), rgba(255,255,255,0.015))',
        }}>
          <div style={{ position: 'relative' }}>
            <RecordButton state="idle" onClick={() => go('recording')}/>
          </div>
          <div style={{ textAlign: 'center' }}>
            <div className="tf-h3" style={{ marginTop: 2 }}>Tap to record a task</div>
            <div className="tf-cap" style={{ marginTop: 6, fontStyle: 'italic', color: 'var(--text-3)' }}>
              "Remind me to review the quarterly<br/>report tomorrow at 10 AM"
            </div>
          </div>
        </div>
      </div>

      {/* upload audio */}
      <div className="anim-fade-in" style={{ animationDelay: '180ms', padding: '14px 20px 0' }}>
        <button style={{
          width: '100%', display: 'flex', alignItems: 'center', gap: 12,
          padding: '14px 16px',
          borderRadius: 14, background: 'rgba(255,255,255,0.03)',
          border: '1px solid var(--border)',
          color: 'var(--text)', cursor: 'pointer', textAlign: 'left',
        }}>
          <div style={{
            width: 38, height: 38, borderRadius: 10,
            background: 'rgba(79,142,255,0.16)',
            color: '#9CC4FF',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}><IcUpload size={18}/></div>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ fontWeight: 600, fontSize: 14 }}>Upload audio file</div>
            <div className="tf-cap">Process an existing voice memo</div>
          </div>
          <IcChevron size={16} stroke="var(--text-3)"/>
        </button>
      </div>

      <SectionHeader title="Recent tasks" action="View all"/>

      <div style={{ padding: '0 20px', display: 'flex', flexDirection: 'column', gap: 10 }} className="stagger">
        {recent.map(t => <TaskCard key={t.id} task={t} onToggle={onToggle} onOpen={(task)=>go('detail', task)}/>)}
        {recentDone.map(t => <TaskCard key={t.id} task={t} onToggle={onToggle} dim/>)}
      </div>
    </div>
  );
}

// ──────────────────────────────────────────────────────────────
// Recording in progress
// ──────────────────────────────────────────────────────────────
function ScreenRecording({ go }) {
  const [elapsed, setElapsed] = useStateS(0);
  useEffectS(() => {
    const t0 = performance.now();
    const id = setInterval(() => setElapsed((performance.now() - t0) / 1000), 80);
    return () => clearInterval(id);
  }, []);
  const fmt = (s) => {
    const m = Math.floor(s/60), ss = Math.floor(s%60);
    const ms = Math.floor((s % 1) * 10);
    return `${String(m).padStart(2,'0')}:${String(ss).padStart(2,'0')}.${ms}`;
  };

  return (
    <div className="tf-screen" style={{ paddingTop: 50 }}>
      {/* close */}
      <div style={{ padding: '12px 20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <button onClick={() => go('home')} style={{
          width: 36, height: 36, borderRadius: 12,
          background: 'rgba(255,255,255,0.04)', border: '1px solid var(--border)',
          color: 'var(--text)', cursor: 'pointer',
          display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
        }}><IcX size={18}/></button>
        <div className="tf-label" style={{ color: '#FFC4CA' }}>
          <span style={{ display: 'inline-block', width: 8, height: 8, borderRadius: 9999, background: '#FF5D6C', marginRight: 6, verticalAlign: 'middle', animation: 'pulseRing 1.2s infinite' }}/>
          Recording
        </div>
        <div style={{ width: 36 }}/>
      </div>

      <div style={{
        flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
        padding: '0 28px', gap: 28,
      }}>
        <div className="anim-fade-in" style={{ textAlign: 'center' }}>
          <div className="display" style={{ fontSize: 28, fontWeight: 700, letterSpacing: '-0.02em' }}>
            Listening<span style={{ animation: 'fadeIn 1s infinite alternate' }}>...</span>
          </div>
          <div className="tf-body" style={{ marginTop: 6, color: 'var(--text-3)' }}>
            Speak naturally — I'll extract the tasks.
          </div>
        </div>

        {/* timer */}
        <div className="display" style={{
          fontSize: 48, fontWeight: 600, letterSpacing: '-0.04em',
          fontFeatureSettings: '"tnum"',
          color: '#fff',
          textShadow: '0 0 30px rgba(107,91,255,0.4)',
        }}>{fmt(elapsed)}</div>

        {/* waveform */}
        <div style={{ width: '100%', maxWidth: 320, height: 80, padding: '0 4px' }}>
          <Waveform active height={80}/>
        </div>

        {/* hint phrases */}
        <div style={{
          padding: '10px 14px', borderRadius: 12,
          background: 'rgba(255,255,255,0.03)',
          border: '1px solid var(--border)',
          color: 'var(--text-3)', fontSize: 12, fontStyle: 'italic',
          maxWidth: 280, textAlign: 'center',
        }}>
          "Remind me to send the contract to Sarah by Thursday"
        </div>
      </div>

      <div style={{ padding: '0 32px 36px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 24 }}>
        <button onClick={() => go('home')} style={{
          width: 56, height: 56, borderRadius: '50%',
          background: 'rgba(255,255,255,0.05)', border: '1px solid var(--border-2)',
          color: 'var(--text-2)', cursor: 'pointer',
          display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
        }}><IcX size={22}/></button>

        <RecordButton state="recording" size={96} onClick={() => go('processing')}/>

        <button style={{
          width: 56, height: 56, borderRadius: '50%',
          background: 'rgba(255,255,255,0.05)', border: '1px solid var(--border-2)',
          color: 'var(--text-2)', cursor: 'pointer',
          display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
        }}><IcPause size={22}/></button>
      </div>
    </div>
  );
}

// ──────────────────────────────────────────────────────────────
// Processing / Review
// ──────────────────────────────────────────────────────────────
function ScreenProcessing({ go, addTasks }) {
  const transcript = `Okay, I need to remember to buy milk on the way home, and then make sure to call Mom at 5pm. Oh, and schedule that team meeting for tomorrow morning.`;
  const tokens = transcript.split(/(\s+)/);
  const highlightSpans = [
    { match: /buy milk/i },
    { match: /call mom/i },
    { match: /5pm/i },
    { match: /team meeting/i },
    { match: /tomorrow morning/i },
  ];

  const isHighlighted = (token) =>
    highlightSpans.some(s => s.match.test(token));

  const [showTasks, setShowTasks] = useStateS(false);
  useEffectS(() => {
    const t = setTimeout(() => setShowTasks(true), 1100);
    return () => clearTimeout(t);
  }, []);

  const extracted = [
    { id: 'x1', title: 'Buy milk',           category: 'Errands',  priority: 'low' },
    { id: 'x2', title: 'Call Mom',           category: 'Family',   priority: 'medium', due: 'Today, 5:00 PM' },
    { id: 'x3', title: 'Schedule team meeting', category: 'Work',  priority: 'medium', due: 'Tomorrow morning' },
  ];

  return (
    <div className="tf-screen tf-scroll" style={{ paddingBottom: 110 }}>
      <div style={{
        padding: '14px 20px',
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        borderBottom: '1px solid var(--border)',
      }}>
        <button onClick={() => go('home')} style={{
          background: 'transparent', border: 'none', color: 'var(--text-2)',
          cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: 6,
          fontWeight: 600, fontSize: 14,
        }}><IcChevronL size={18}/> Review</button>
        <div className="tf-cap">2.3s · 96% confidence</div>
      </div>

      <div style={{ padding: '20px 20px 0' }}>
        <div className="tf-label" style={{ color: 'var(--text-3)' }}>Transcription</div>
        <div style={{ marginTop: 10, padding: '14px 16px',
          background: 'rgba(255,255,255,0.03)',
          border: '1px solid var(--border)',
          borderLeft: '3px solid var(--accent)',
          borderRadius: 12,
          fontSize: 14, lineHeight: 1.55,
          color: 'var(--text)',
          fontStyle: 'italic',
        }}>
          {tokens.map((tok, i) => {
            if (/^\s+$/.test(tok)) return tok;
            const hl = isHighlighted(tok) || highlightSpans.some(s => s.match.test(tokens.slice(i, i+3).join('')));
            return (
              <span key={i} style={{
                color: hl ? '#DDD6FF' : 'inherit',
                background: hl ? 'rgba(107,91,255,0.16)' : 'transparent',
                padding: hl ? '1px 3px' : 0,
                borderRadius: 4,
                fontWeight: hl ? 600 : 400,
                animation: `fadeIn 320ms ${i * 18}ms var(--ease-out) both`,
                display: 'inline-block',
              }}>{tok}</span>
            );
          })}
        </div>
      </div>

      <div style={{ padding: '20px 20px 0', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div className="tf-label" style={{ color: 'var(--text-3)' }}>Extracted tasks</div>
        <div className="chip" style={{ pointerEvents: 'none' }}>
          <IcSparkle size={11}/> 3 found
        </div>
      </div>

      <div style={{ padding: '12px 20px 0', display: 'flex', flexDirection: 'column', gap: 10 }}>
        {extracted.map((t, i) => (
          <div key={t.id} style={{
            opacity: showTasks ? 1 : 0,
            transform: showTasks ? 'translateY(0)' : 'translateY(10px)',
            transition: `opacity 360ms ${i*120}ms var(--ease-out), transform 360ms ${i*120}ms var(--ease-out)`,
          }}>
            <ReviewTaskRow task={t}/>
          </div>
        ))}

        <button style={{
          marginTop: 4,
          display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
          padding: '14px',
          borderRadius: 14,
          background: 'transparent',
          border: '1.5px dashed rgba(255,255,255,0.14)',
          color: 'var(--text-2)', cursor: 'pointer',
          fontSize: 14, fontWeight: 500,
        }}>
          <IcPlus size={16}/> Add task manually
        </button>
      </div>

      <div style={{ padding: '20px 20px 0', display: 'flex', flexDirection: 'column', gap: 10 }}>
        <button className="btn btn-primary btn-block" onClick={() => { addTasks(extracted); go('success'); }}>
          <IcCheck size={18}/>
          Save 3 tasks
        </button>
        <button className="btn btn-ghost btn-block" onClick={() => go('home')}>Cancel</button>
      </div>
    </div>
  );
}

function ReviewTaskRow({ task }) {
  const catColor = CATEGORY_COLORS[task.category] || '#7A7E99';
  return (
    <div style={{
      position: 'relative', display: 'flex', alignItems: 'center', gap: 10,
      padding: '12px 12px 12px 16px',
      background: 'linear-gradient(180deg, rgba(255,255,255,0.045), rgba(255,255,255,0.015))',
      border: '1px solid var(--border)',
      borderRadius: 14,
      overflow: 'hidden',
    }}>
      <div style={{ position:'absolute', left:0, top:0, bottom:0, width:4, background: catColor, boxShadow: `0 0 14px ${catColor}55` }}/>
      <IcGrip size={14} stroke="var(--text-4)"/>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ fontWeight: 600, fontSize: 14 }}>{task.title}</div>
        <div style={{ display: 'flex', gap: 6, marginTop: 5, flexWrap: 'wrap' }}>
          {task.due && (
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4, fontSize: 11.5, color: 'var(--text-3)' }}>
              <IcClock size={11}/> {task.due}
            </span>
          )}
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4, fontSize: 11.5, color: 'var(--text-3)' }}>
            <span style={{ width: 6, height: 6, borderRadius: 9999, background: catColor }}/> {task.category}
          </span>
        </div>
      </div>
      <button style={{
        background: 'transparent', border: 'none', color: 'var(--text-3)',
        width: 28, height: 28, borderRadius: 8, cursor: 'pointer',
        display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
      }}><IcTrash size={15}/></button>
    </div>
  );
}

// ──────────────────────────────────────────────────────────────
// Success
// ──────────────────────────────────────────────────────────────
function ScreenSuccess({ go }) {
  useEffectS(() => {
    const t = setTimeout(() => go('tasks'), 2200);
    return () => clearTimeout(t);
  }, [go]);
  return (
    <div className="tf-screen" style={{ paddingTop: 50 }}>
      <div style={{
        flex: 1, display: 'flex', flexDirection: 'column',
        alignItems: 'center', justifyContent: 'center',
        position: 'relative', padding: '0 32px',
      }}>
        {window.__TF_CELEBRATE__ !== false && <Confetti count={36}/>}
        <div className="anim-pop" style={{
          width: 110, height: 110, borderRadius: '50%',
          background: 'linear-gradient(135deg, #4DD17C, #2DAA66)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          boxShadow: '0 0 60px rgba(77,209,124,0.5), 0 1px 0 rgba(255,255,255,0.3) inset',
        }}>
          <AnimatedCheck size={56} stroke={3}/>
        </div>
        <div className="display anim-fade-in" style={{
          marginTop: 28, fontSize: 28, fontWeight: 700, letterSpacing: '-0.02em',
          animationDelay: '120ms',
        }}>3 tasks created</div>
        <div className="tf-body anim-fade-in" style={{ marginTop: 8, animationDelay: '180ms', textAlign: 'center' }}>
          Done in <b style={{ color: 'var(--text)' }}>2.3 seconds</b>.<br/>
          Heading to your task list…
        </div>
      </div>
    </div>
  );
}

// ──────────────────────────────────────────────────────────────
// Task List
// ──────────────────────────────────────────────────────────────
function ScreenTasks({ go, tasks, onToggle, onDelete }) {
  const [filter, setFilter] = useStateS('all');
  const [query, setQuery] = useStateS('');

  const filtered = useMemoS(() => {
    let list = tasks;
    if (filter === 'open') list = list.filter(t => !t.done);
    if (filter === 'done') list = list.filter(t => t.done);
    if (filter === 'high') list = list.filter(t => t.priority === 'high' && !t.done);
    if (filter === 'today') list = list.filter(t => /today/i.test(t.due || '') && !t.done);
    if (query) {
      const q = query.toLowerCase();
      list = list.filter(t => t.title.toLowerCase().includes(q));
    }
    return list;
  }, [tasks, filter, query]);

  const open = filtered.filter(t => !t.done);
  const done = filtered.filter(t => t.done);

  const counts = useMemoS(() => ({
    all: tasks.length,
    open: tasks.filter(t => !t.done).length,
    high: tasks.filter(t => t.priority === 'high' && !t.done).length,
    today: tasks.filter(t => /today/i.test(t.due || '') && !t.done).length,
    done: tasks.filter(t => t.done).length,
  }), [tasks]);

  return (
    <div className="tf-screen tf-scroll" style={{ paddingBottom: 120 }}>
      <AppHeader/>

      <div style={{ padding: '14px 20px 4px' }}>
        <div className="display" style={{ fontWeight: 700, fontSize: 28, letterSpacing: '-0.02em' }}>
          Your tasks
        </div>
        <div className="tf-body" style={{ marginTop: 4 }}>
          <b style={{ color: 'var(--text)' }}>{counts.open}</b> open · {counts.done} completed
        </div>
      </div>

      {/* search */}
      <div style={{ padding: '12px 20px 0' }}>
        <div style={{
          display: 'flex', alignItems: 'center', gap: 10,
          padding: '10px 14px',
          background: 'rgba(255,255,255,0.04)',
          border: '1px solid var(--border)',
          borderRadius: 12,
        }}>
          <IcSearch size={16} stroke="var(--text-3)"/>
          <input value={query} onChange={e => setQuery(e.target.value)}
            placeholder="Search tasks…"
            style={{
              flex: 1, background: 'transparent', border: 'none', outline: 'none',
              color: 'var(--text)', fontSize: 14, fontFamily: 'inherit',
            }}/>
          {query && (
            <button onClick={() => setQuery('')} style={{
              background: 'transparent', border: 'none', color: 'var(--text-3)', cursor: 'pointer',
            }}><IcX size={14}/></button>
          )}
        </div>
      </div>

      <FilterChips value={filter} onChange={setFilter}
        options={[
          { id: 'all',   label: 'All',    count: counts.all },
          { id: 'open',  label: 'Open',   count: counts.open },
          { id: 'high',  label: 'High priority', icon: <IcFlag size={11}/>, count: counts.high },
          { id: 'today', label: 'Today',  icon: <IcClock size={11}/>, count: counts.today },
          { id: 'done',  label: 'Completed', count: counts.done },
        ]}/>

      {filtered.length === 0 && <EmptyState query={query} filter={filter}/>}

      {open.length > 0 && (
        <div style={{ padding: '8px 20px 0', display: 'flex', flexDirection: 'column', gap: 10 }} className="stagger">
          {open.map(t => <TaskCard key={t.id} task={t} onToggle={onToggle} onOpen={(task) => go('detail', task)} onDelete={onDelete}/>)}
        </div>
      )}

      {done.length > 0 && (
        <>
          <SectionHeader title={`Completed (${done.length})`}/>
          <div style={{ padding: '0 20px', display: 'flex', flexDirection: 'column', gap: 8 }}>
            {done.map(t => <TaskCard key={t.id} task={t} onToggle={onToggle} onDelete={onDelete} dim animateIn={false}/>)}
          </div>
        </>
      )}

      <button className="fab" onClick={() => go('recording')}>
        <IcMicSolid size={22} solid="#fff"/>
      </button>
    </div>
  );
}

function EmptyState({ query, filter }) {
  return (
    <div style={{
      padding: '60px 32px 0',
      display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center',
    }}>
      <div style={{
        width: 120, height: 120, borderRadius: 30,
        background:
          'radial-gradient(60% 60% at 50% 40%, rgba(107,91,255,0.25), transparent 70%), rgba(255,255,255,0.03)',
        border: '1px solid var(--border)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        marginBottom: 22,
      }}>
        <IcSparkle size={42} stroke="#A88BFF"/>
      </div>
      <div className="tf-h2">No tasks {query ? 'matched' : 'here yet'}</div>
      <div className="tf-body" style={{ marginTop: 8, maxWidth: 260 }}>
        {query
          ? <>Try a different keyword or clear the filter.</>
          : <>Tap the microphone to capture your first task by voice.</>}
      </div>
    </div>
  );
}

// ──────────────────────────────────────────────────────────────
// Task Detail
// ──────────────────────────────────────────────────────────────
function ScreenDetail({ go, task, onToggle, onDelete }) {
  if (!task) return (
    <div className="tf-screen" style={{ alignItems: 'center', justifyContent: 'center' }}>
      <div className="tf-body">No task selected.</div>
    </div>
  );
  const catColor = CATEGORY_COLORS[task.category] || '#7A7E99';

  return (
    <div className="tf-screen tf-scroll" style={{ paddingBottom: 120 }}>
      <div style={{
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        padding: '12px 20px',
      }}>
        <button onClick={() => go('tasks')} style={{
          width: 36, height: 36, borderRadius: 12,
          background: 'rgba(255,255,255,0.04)', border: '1px solid var(--border)',
          color: 'var(--text)', cursor: 'pointer',
          display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
        }}><IcChevronL size={18}/></button>
        <div className="tf-cap">Task detail</div>
        <button style={{
          width: 36, height: 36, borderRadius: 12,
          background: 'rgba(255,255,255,0.04)', border: '1px solid var(--border)',
          color: 'var(--text)', cursor: 'pointer',
          display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
        }}><IcMore size={18}/></button>
      </div>

      <div style={{ padding: '6px 20px 0' }}>
        <div style={{ display: 'flex', gap: 8, marginBottom: 12 }}>
          {task.priority && (
            <span className={`pill pill-${task.priority}`}>
              <span className="dot"/>
              {task.priority === 'high' ? 'P1 · High' : task.priority === 'medium' ? 'P2 · Medium' : 'P3 · Low'}
            </span>
          )}
          <span style={{
            display: 'inline-flex', alignItems: 'center', gap: 4,
            padding: '3px 8px', borderRadius: 9999,
            background: catColor + '22', color: '#fff',
            border: '1px solid ' + catColor + '55',
            fontSize: 10.5, fontWeight: 600,
          }}>
            <span style={{ width: 6, height: 6, borderRadius: 9999, background: catColor }}/>
            {task.category}
          </span>
        </div>

        <div className="display" style={{ fontWeight: 700, fontSize: 26, lineHeight: 1.2, letterSpacing: '-0.01em' }}>
          {task.title}
        </div>

        {task.due && (
          <div style={{
            marginTop: 14,
            display: 'inline-flex', alignItems: 'center', gap: 8,
            padding: '8px 12px', borderRadius: 10,
            background: 'rgba(79,142,255,0.10)', border: '1px solid rgba(79,142,255,0.2)',
            color: '#C9DDFF', fontSize: 13, fontWeight: 500,
          }}>
            <IcCalendar size={14}/> {task.due}
          </div>
        )}
      </div>

      <div style={{ padding: '20px 20px 0' }}>
        <div className="tf-label">Notes</div>
        <div className="card" style={{
          marginTop: 8, padding: 14,
          fontSize: 13.5, color: 'var(--text-2)', lineHeight: 1.55,
        }}>
          {task.notes || 'Captured by voice. Tap to add notes or context for this task.'}
        </div>
      </div>

      <div style={{ padding: '18px 20px 0' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div className="tf-label">Subtasks</div>
          <button style={{
            background: 'transparent', border: 'none', color: 'var(--accent-2)',
            fontSize: 12.5, fontWeight: 600, cursor: 'pointer',
          }}>+ Add</button>
        </div>
        <div style={{ marginTop: 8, display: 'flex', flexDirection: 'column', gap: 8 }}>
          {(task.subtasks || ['Pull last quarter\'s data', 'Draft executive summary', 'Share preview with team']).map((s, i) => (
            <div key={i} style={{
              display: 'flex', alignItems: 'center', gap: 10,
              padding: '10px 12px',
              background: 'rgba(255,255,255,0.03)',
              border: '1px solid var(--border)',
              borderRadius: 12,
            }}>
              <div className={'check' + (i === 0 ? ' checked' : '')} style={{ width: 18, height: 18 }}>
                {i === 0 && <AnimatedCheck size={11} stroke={3}/>}
              </div>
              <div style={{
                fontSize: 13, color: i === 0 ? 'var(--text-3)' : 'var(--text)',
                textDecoration: i === 0 ? 'line-through' : 'none',
                flex: 1,
              }}>{s}</div>
            </div>
          ))}
        </div>
      </div>

      <div style={{ padding: '18px 20px 0' }}>
        <div className="tf-label">Activity</div>
        <div style={{ marginTop: 10, paddingLeft: 4, display: 'flex', flexDirection: 'column', gap: 12 }}>
          {[
            { icon: <IcMicSolid size={12} solid="#fff"/>, text: 'Captured by voice', time: '8m ago', color: '#6B5BFF' },
            { icon: <IcEdit size={12}/>, text: 'Priority set to High', time: '7m ago', color: '#4F8EFF' },
            { icon: <IcBell size={12}/>, text: 'Reminder scheduled', time: '7m ago', color: '#F5A524' },
          ].map((a, i) => (
            <div key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: 12, position: 'relative' }}>
              <div style={{
                width: 24, height: 24, borderRadius: 8,
                background: a.color + '22', color: a.color,
                display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
              }}>{a.icon}</div>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 13, fontWeight: 500 }}>{a.text}</div>
                <div className="tf-cap">{a.time}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* sticky-ish action footer */}
      <div style={{
        position: 'absolute', left: 16, right: 16, bottom: 100,
        display: 'flex', gap: 10,
      }}>
        <button className="btn btn-secondary" style={{ flex: 1 }} onClick={() => { onDelete(task.id); go('tasks'); }}>
          <IcTrash size={16}/> Delete
        </button>
        <button className="btn btn-primary" style={{ flex: 2 }} onClick={() => { onToggle(task.id); go('tasks'); }}>
          <IcCheck size={18}/> Mark complete
        </button>
      </div>
    </div>
  );
}

// ──────────────────────────────────────────────────────────────
// Settings
// ──────────────────────────────────────────────────────────────
function ScreenSettings({ go }) {
  const [reminders, setReminders] = useStateS(true);
  const [dark, setDark] = useStateS(true);
  const [haptics, setHaptics] = useStateS(true);

  return (
    <div className="tf-screen tf-scroll" style={{ paddingBottom: 120 }}>
      <AppHeader/>

      <div style={{ padding: '14px 20px 4px' }}>
        <div className="display" style={{ fontWeight: 700, fontSize: 28, letterSpacing: '-0.02em' }}>
          Settings
        </div>
      </div>

      {/* profile card */}
      <div style={{ padding: '14px 20px 0' }}>
        <div className="card" style={{ padding: 16, display: 'flex', gap: 14, alignItems: 'center' }}>
          <div style={{
            width: 54, height: 54, borderRadius: '50%',
            background: 'linear-gradient(135deg, #FFC4CA, #FF8A5C)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontWeight: 700, color: '#3A1A20', fontSize: 18,
          }}>AM</div>
          <div style={{ flex: 1 }}>
            <div style={{ fontWeight: 600, fontSize: 15 }}>Alex Morgan</div>
            <div className="tf-cap">alex@taskflow.app · Pro plan</div>
            <div style={{ marginTop: 6, display: 'flex', gap: 14 }}>
              <Stat value="247" label="Done"/>
              <Stat value="12" label="Streak" icon={<IcFire size={11} stroke="#FF8A5C"/>}/>
              <Stat value="94%" label="Rate"/>
            </div>
          </div>
        </div>
      </div>

      <SettingsGroup title="Voice & capture">
        <Row icon={<IcMic size={16}/>} iconBg="#6B5BFF" title="Voice language" detail="English (US)" chev/>
        <Row icon={<IcSparkle size={16}/>} iconBg="#4F8EFF" title="Smart extraction" detail="Auto-detect tasks" chev/>
        <Row icon={<IcWaveSm size={16}/>} iconBg="#A88BFF" title="Audio quality" detail="High" chev/>
      </SettingsGroup>

      <SettingsGroup title="App">
        <Toggle icon={<IcBell size={16}/>} iconBg="#F5A524" title="Reminders" subtitle="Push & in-app" value={reminders} onChange={setReminders}/>
        <Toggle icon={<IcMoon size={16}/>} iconBg="#4F8EFF" title="Dark mode" value={dark} onChange={setDark}/>
        <Toggle icon={<IcWaveSm size={16}/>} iconBg="#4DD17C" title="Haptic feedback" value={haptics} onChange={setHaptics}/>
      </SettingsGroup>

      <SettingsGroup title="Account">
        <Row icon={<IcShield size={16}/>} iconBg="#4DD17C" title="Privacy & data" chev/>
        <Row icon={<IcChart size={16}/>} iconBg="#A88BFF" title="Productivity insights" chev/>
        <Row icon={<IcFolder size={16}/>} iconBg="#7A7E99" title="Export tasks" detail=".csv · .json" chev/>
      </SettingsGroup>

      <div style={{ padding: '18px 20px 0' }}>
        <button onClick={() => go('welcome')} style={{
          width: '100%', padding: '14px',
          background: 'rgba(255,93,108,0.08)',
          border: '1px solid rgba(255,93,108,0.25)',
          color: '#FFC4CA', fontWeight: 600, borderRadius: 12, cursor: 'pointer',
          fontSize: 14,
        }}>Sign out</button>
      </div>
      <div className="tf-cap" style={{ padding: '12px 20px 0', textAlign: 'center' }}>
        TaskFlow v2.4.0 · Made with ♥
      </div>
    </div>
  );
}

function Stat({ value, label, icon }) {
  return (
    <div>
      <div style={{ fontWeight: 700, fontSize: 14, display: 'flex', alignItems: 'center', gap: 4 }}>
        {icon}{value}
      </div>
      <div style={{ fontSize: 10.5, color: 'var(--text-3)', textTransform: 'uppercase', letterSpacing: 0.06 }}>{label}</div>
    </div>
  );
}

function SettingsGroup({ title, children }) {
  return (
    <div style={{ padding: '18px 20px 0' }}>
      <div className="tf-label" style={{ marginBottom: 8, paddingLeft: 4 }}>{title}</div>
      <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
        {children}
      </div>
    </div>
  );
}

function Row({ icon, iconBg, title, detail, chev }) {
  return (
    <div style={{
      display: 'flex', alignItems: 'center', gap: 12,
      padding: '12px 14px',
      borderBottom: '1px solid var(--border)',
      cursor: 'pointer',
    }}
      onMouseEnter={e => e.currentTarget.style.background = 'rgba(255,255,255,0.025)'}
      onMouseLeave={e => e.currentTarget.style.background = 'transparent'}>
      <div style={{
        width: 30, height: 30, borderRadius: 9,
        background: (iconBg || '#fff') + '22', color: iconBg || '#fff',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
      }}>{icon}</div>
      <div style={{ flex: 1, fontSize: 14, fontWeight: 500 }}>{title}</div>
      {detail && <div className="tf-cap">{detail}</div>}
      {chev && <IcChevron size={15} stroke="var(--text-3)"/>}
    </div>
  );
}

function Toggle({ icon, iconBg, title, subtitle, value, onChange }) {
  return (
    <div style={{
      display: 'flex', alignItems: 'center', gap: 12,
      padding: '12px 14px',
      borderBottom: '1px solid var(--border)',
    }}>
      <div style={{
        width: 30, height: 30, borderRadius: 9,
        background: (iconBg || '#fff') + '22', color: iconBg || '#fff',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
      }}>{icon}</div>
      <div style={{ flex: 1 }}>
        <div style={{ fontSize: 14, fontWeight: 500 }}>{title}</div>
        {subtitle && <div className="tf-cap" style={{ marginTop: 1 }}>{subtitle}</div>}
      </div>
      <button onClick={() => onChange(!value)} style={{
        width: 44, height: 26, borderRadius: 9999,
        border: 'none', cursor: 'pointer', padding: 2,
        background: value ? 'linear-gradient(135deg, #6B5BFF, #4F8EFF)' : 'rgba(255,255,255,0.10)',
        transition: 'background 220ms ease',
        boxShadow: value ? '0 0 0 1px rgba(107,91,255,0.4)' : 'inset 0 0 0 1px rgba(255,255,255,0.06)',
      }}>
        <div style={{
          width: 22, height: 22, borderRadius: '50%',
          background: '#fff',
          transform: value ? 'translateX(18px)' : 'translateX(0)',
          transition: 'transform 220ms cubic-bezier(0.68,-0.55,0.265,1.55)',
          boxShadow: '0 1px 4px rgba(0,0,0,0.3)',
        }}/>
      </button>
    </div>
  );
}

Object.assign(window, {
  ScreenWelcome, ScreenHome, ScreenRecording, ScreenProcessing,
  ScreenSuccess, ScreenTasks, ScreenDetail, ScreenSettings,
});
