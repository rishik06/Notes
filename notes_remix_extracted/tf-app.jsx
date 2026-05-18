// TaskFlow main app

const { useState: useStateA, useEffect: useEffectA, useRef: useRefA, useMemo: useMemoA } = React;

const SAMPLE_TASKS = [
  { id: 't1', title: 'Finalize Q3 Marketing Report',  priority: 'high',   category: 'Work',     due: 'Today, 5:00 PM', overdue: false,
    notes: 'Pull final numbers from analytics, cross-check with finance, and send to Priya for review before EOD.',
    subtasks: ['Pull last quarter\'s data', 'Draft executive summary', 'Share preview with team']},
  { id: 't2', title: 'Review new design system components', priority: 'medium', category: 'Work', due: 'Tomorrow' },
  { id: 't3', title: 'Update team wiki with onboarding docs', priority: 'low', category: 'Work', due: 'Friday' },
  { id: 't4', title: 'Buy groceries for the week',         priority: 'low',   category: 'Errands', due: 'Today' },
  { id: 't5', title: 'Call Dr. Patel about test results',   priority: 'high',   category: 'Health',  due: 'Today, 3:00 PM' },
  { id: 't6', title: 'Weekly sync with engineering',        done: true, completedAt: '10:30 AM', category: 'Work' },
  { id: 't7', title: 'Draft weekly update email',          done: true, completedAt: '2h ago', category: 'Work' },
];

function App() {
  const [t, setTweak] = useTweaks(window.__TF_DEFAULTS__);
  const [tab, setTab] = useStateA('home');
  const [screen, setScreen] = useStateA('welcome'); // welcome|home|recording|processing|success|tasks|detail|settings
  const [activeTask, setActiveTask] = useStateA(null);
  const [tasks, setTasks] = useStateA(SAMPLE_TASKS);
  const [toast, setToast] = useStateA(null);

  // apply accent
  useEffectA(() => {
    if (t.accent) {
      document.documentElement.style.setProperty('--accent', t.accent);
      // derived
      const soft = t.accent + '28';
      document.documentElement.style.setProperty('--accent-soft', soft);
    }
  }, [t.accent]);

  useEffectA(() => {
    window.__TF_CELEBRATE__ = t.celebrate !== false;
  }, [t.celebrate]);

  // sync external screen tweak
  useEffectA(() => {
    if (t.screen && t.screen !== screen) {
      setScreen(t.screen);
      if (t.screen === 'home') setTab('home');
      if (t.screen === 'tasks' || t.screen === 'detail') setTab('tasks');
      if (t.screen === 'settings') setTab('settings');
    }
  }, [t.screen]);

  // listen for sidekick / keyboard jumps
  useEffectA(() => {
    const onJump = (e) => {
      const s = e.detail;
      // task detail needs an active task
      if (s === 'detail' && !activeTask) setActiveTask(SAMPLE_TASKS[0]);
      setTweak('screen', s);
      setScreen(s);
      if (s === 'home') setTab('home');
      if (s === 'tasks' || s === 'detail') setTab('tasks');
      if (s === 'settings') setTab('settings');
    };
    window.addEventListener('tf-local-screen', onJump);
    return () => window.removeEventListener('tf-local-screen', onJump);
  }, [activeTask]);

  const go = (next, task) => {
    if (task) setActiveTask(task);
    setScreen(next);
    if (next === 'home') setTab('home');
    if (next === 'tasks' || next === 'detail') setTab('tasks');
    if (next === 'settings') setTab('settings');
    setTweak('screen', next);
  };

  const toggleTask = (id) => {
    setTasks(ts => ts.map(t => t.id === id ? { ...t, done: !t.done, completedAt: !t.done ? 'just now' : undefined } : t));
    const task = tasks.find(x => x.id === id);
    if (task && !task.done) {
      setToast({ msg: 'Task completed', icon: <IcCheck size={16}/>, kind: 'success' });
    }
  };

  const deleteTask = (id) => {
    setTasks(ts => ts.filter(t => t.id !== id));
    setToast({ msg: 'Task deleted', icon: <IcTrash size={16}/>, kind: 'error' });
  };

  const addTasks = (newOnes) => {
    const toAdd = newOnes.map(t => ({ ...t, id: 'n' + Math.random().toString(36).slice(2,8) }));
    setTasks(ts => [...toAdd, ...ts]);
  };

  // map tab to screen on tap (unless we're in a sub-screen the tab owns)
  const onTab = (id) => {
    setTab(id);
    if (id === 'home')     go('home');
    if (id === 'tasks')    go('tasks');
    if (id === 'settings') go('settings');
  };

  const renderScreen = () => {
    switch (screen) {
      case 'welcome':    return <ScreenWelcome go={go}/>;
      case 'home':       return <ScreenHome go={go} tasks={tasks} onToggle={toggleTask}/>;
      case 'recording':  return <ScreenRecording go={go}/>;
      case 'processing': return <ScreenProcessing go={go} addTasks={addTasks}/>;
      case 'success':    return <ScreenSuccess go={go}/>;
      case 'tasks':      return <ScreenTasks go={go} tasks={tasks} onToggle={toggleTask} onDelete={deleteTask}/>;
      case 'detail':     return <ScreenDetail go={go} task={activeTask} onToggle={toggleTask} onDelete={deleteTask}/>;
      case 'settings':   return <ScreenSettings go={go}/>;
      default:           return <ScreenWelcome go={go}/>;
    }
  };

  // tab bar shown only on main app screens (not welcome/recording/processing/success)
  const showTab = ['home','tasks','settings','detail'].includes(screen);

  return (
    <div style={{ position: 'relative', width: '100%', height: '100%' }}>
      <div className="tf-app">
        {/* status bar overlay so it sits over screen content */}
        <div style={{ position: 'absolute', top: 0, left: 0, right: 0, zIndex: 30, pointerEvents: 'none' }}>
          <IOSStatusBar dark={true}/>
        </div>

        <div key={screen} className="anim-fade-in" style={{ position: 'absolute', inset: 0 }}>
          {renderScreen()}
        </div>

        {showTab && <TabBar tab={tab} setTab={onTab}/>}

      <TweakUI t={t} setTweak={setTweak}/>

        {toast && (
          <Toast {...toast} onDone={() => setToast(null)}
            message={toast.msg} icon={toast.icon}/>
        )}

        {/* home indicator */}
        <div style={{
          position: 'absolute', bottom: 0, left: 0, right: 0, zIndex: 60,
          height: 28, display: 'flex', justifyContent: 'center', alignItems: 'flex-end',
          paddingBottom: 8, pointerEvents: 'none',
        }}>
          <div style={{ width: 139, height: 5, borderRadius: 100, background: 'rgba(255,255,255,0.6)' }}/>
        </div>
      </div>

    </div>
  );
}

function TweakUI({ t, setTweak }) {
  return (
    <TweaksPanel title="Tweaks">
      <TweakSection label="Screen">
        <TweakSelect label="Show screen" value={t.screen} onChange={(v) => setTweak('screen', v)}
          options={[
            { value: 'welcome',    label: '01 · Welcome' },
            { value: 'home',       label: '02 · Home / Voice capture' },
            { value: 'recording',  label: '03 · Recording (in progress)' },
            { value: 'processing', label: '04 · Processing / Review' },
            { value: 'success',    label: '05 · Success confirmation' },
            { value: 'tasks',      label: '06 · Task list' },
            { value: 'detail',     label: '07 · Task detail' },
            { value: 'settings',   label: '08 · Settings' },
          ]}/>
      </TweakSection>
      <TweakSection label="Accent">
        <TweakColor label="Brand accent" value={t.accent} onChange={(v) => setTweak('accent', v)}
          options={['#6B5BFF','#4F8EFF','#FF8A5C','#4DD17C','#F5A524','#FF5D8F']}/>
      </TweakSection>
      <TweakSection label="Behavior">
        <TweakToggle label="Confetti on save" value={t.celebrate} onChange={(v) => setTweak('celebrate', v)}/>
      </TweakSection>
    </TweaksPanel>
  );
}

// ──────────────────────────────────────────────────────────────
// Mount inside an iPhone frame, with a side rail
// ──────────────────────────────────────────────────────────────
function Page() {
  // dynamic scale for small viewports
  const wrapRef = useRefA(null);
  const [scale, setScale] = useStateA(1);
  useEffectA(() => {
    const onResize = () => {
      const w = window.innerWidth, h = window.innerHeight;
      const targetW = 402 + 32 + 320 + 64; // phone + gap + side + margins
      const targetH = 874 + 80;
      const s = Math.min(1, w / targetW, h / targetH);
      setScale(Math.max(0.55, s));
    };
    onResize();
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  return (
    <div className="stage" style={{ transformOrigin: 'center center' }}>
      <div className="stage-side" data-screen-label="Side rail">
        <div className="sidekick-eyebrow">TaskFlow</div>
        <div className="sidekick-title">Premium voice-first task capture.</div>
        <div className="sidekick-body">
          A complete interactive prototype following the design + animation brief — five core principles, ten quick wins, premium motion, and a full happy path from voice to saved task.
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 6, marginTop: 6 }}>
          <div className="sidekick-eyebrow" style={{ marginBottom: 4 }}>Try the flow</div>
          {[
            { id: 'welcome',    label: 'Welcome',        k: '1' },
            { id: 'home',       label: 'Voice capture',  k: '2' },
            { id: 'recording',  label: 'Recording',      k: '3' },
            { id: 'processing', label: 'Processing',     k: '4' },
            { id: 'success',    label: 'Success',        k: '5' },
            { id: 'tasks',      label: 'Task list',      k: '6' },
            { id: 'detail',     label: 'Task detail',    k: '7' },
            { id: 'settings',   label: 'Settings',       k: '8' },
          ].map(item => (
            <div key={item.id} className="nav-tile"
              onClick={() => window.dispatchEvent(new CustomEvent('tf-local-screen', { detail: item.id }))}>
              <span className="dot"/>
              {item.label}
              <span className="kbd">{item.k}</span>
            </div>
          ))}
        </div>

        <div className="sidekick-body" style={{ marginTop: 10, fontSize: 12, opacity: 0.7 }}>
          Tip: open Tweaks (top-right toolbar) for accent &amp; screen variations.
        </div>
      </div>

      <div style={{ width: 402 * scale, height: 874 * scale, flexShrink: 0 }}>
        <div className="phone-shell" style={{ transform: `scale(${scale})`, transformOrigin: 'top left' }} data-screen-label="iPhone preview" ref={wrapRef}>
          <IOSDevice width={402} height={874} dark={true}>
            <App/>
          </IOSDevice>
        </div>
      </div>
    </div>
  );
}

// keyboard shortcuts
window.addEventListener('keydown', (e) => {
  if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return;
  const map = { '1':'welcome','2':'home','3':'recording','4':'processing','5':'success','6':'tasks','7':'detail','8':'settings' };
  if (map[e.key]) window.dispatchEvent(new CustomEvent('tf-local-screen', { detail: map[e.key] }));
});

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<Page/>);
