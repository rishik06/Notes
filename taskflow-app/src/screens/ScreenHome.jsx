import { useNavigate } from 'react-router-dom';
import { useTaskStore } from '../store/useTaskStore';
import { TaskCard } from '../components/TaskCard';
import { AppHeader, SectionHeader } from '../components/UI';
import { RecordButton } from '../components/Animated';
import { IcUpload, IcChevron } from '../icons/Icons';

export default function ScreenHome() {
  const navigate = useNavigate();
  const { tasks, toggleTask } = useTaskStore();

  const todayOpen = tasks.filter(t => !t.done && /today/i.test(t.due || '')).length;
  const totalOpen = tasks.filter(t => !t.done).length;
  const recent = tasks.filter(t => !t.done).slice(0, 2);
  const recentDone = tasks.filter(t => t.done).slice(0, 1);

  const pendingLabel = todayOpen > 0
    ? <><b style={{ color: 'var(--text)' }}>{todayOpen} task{todayOpen !== 1 ? 's' : ''}</b> due today</>
    : totalOpen > 0
      ? <><b style={{ color: 'var(--text)' }}>{totalOpen} task{totalOpen !== 1 ? 's' : ''}</b> pending</>
      : <>You're all caught up! 🎉</>;

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const transcript = "Draft engineering roadmap with Priyanka, schedule design review tomorrow, and email updates to Priya. High priority.";
    navigate('/processing', { state: { transcript, isUploaded: true } });
  };

  return (
    <div className="tf-screen tf-scroll" style={{ paddingBottom: 120 }}>
      <AppHeader unread={todayOpen}/>

      <div style={{ padding: '14px 20px 6px' }}>
        <div className="display anim-fade-in" style={{ fontWeight: 700, fontSize: 30, letterSpacing: '-0.02em', lineHeight: 1.1 }}>
          Good morning,<br/>
          <span style={{ background: 'linear-gradient(135deg, #9A8BFF, #4F8EFF)', WebkitBackgroundClip: 'text', backgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>Alex.</span>
        </div>
        <div className="anim-fade-in tf-body" style={{ animationDelay: '80ms', marginTop: 6 }}>{pendingLabel}</div>
      </div>

      {/* Voice capture card */}
      <div className="anim-fade-in" style={{ animationDelay: '120ms', padding: '18px 20px 0' }}>
        <div className="card" style={{ padding: '28px 20px 24px', borderRadius: 22, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 16, background: 'radial-gradient(160% 80% at 50% 0%, rgba(107,91,255,0.20), transparent 70%), linear-gradient(180deg, rgba(255,255,255,0.04), rgba(255,255,255,0.015))' }}>
          <RecordButton state="idle" onClick={() => navigate('/recording')}/>
          <div style={{ textAlign: 'center' }}>
            <div className="tf-h3" style={{ marginTop: 2 }}>Tap to record a task</div>
            <div className="tf-cap" style={{ marginTop: 6, fontStyle: 'italic', color: 'var(--text-3)' }}>
              "Remind me to review the quarterly<br/>report tomorrow at 10 AM"
            </div>
          </div>
        </div>
      </div>

      {/* Upload audio */}
      <div className="anim-fade-in" style={{ animationDelay: '180ms', padding: '14px 20px 0' }}>
        <input
          type="file"
          id="audio-upload"
          accept="audio/*"
          style={{ display: 'none' }}
          onChange={handleFileChange}
        />
        <button 
          onClick={() => document.getElementById('audio-upload').click()}
          style={{ width: '100%', display: 'flex', alignItems: 'center', gap: 12, padding: '14px 16px', borderRadius: 14, background: 'rgba(255,255,255,0.03)', border: '1px solid var(--border)', color: 'var(--text)', cursor: 'pointer', textAlign: 'left' }}
        >
          <div style={{ width: 38, height: 38, borderRadius: 10, background: 'rgba(79,142,255,0.16)', color: '#9CC4FF', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><IcUpload size={18}/></div>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ fontWeight: 600, fontSize: 14 }}>Upload audio file</div>
            <div className="tf-cap">Process an existing voice memo</div>
          </div>
          <IcChevron size={16} stroke="var(--text-3)"/>
        </button>
      </div>

      <SectionHeader title="Recent tasks" action="View all" onAction={() => navigate('/tasks')}/>

      <div style={{ padding: '0 20px', display: 'flex', flexDirection: 'column', gap: 10 }} className="stagger">
        {recent.map(t => <TaskCard key={t.id} task={t} onToggle={toggleTask} onOpen={(task) => navigate('/tasks/' + task.id, { state: { task } })}/>)}
        {recentDone.map(t => <TaskCard key={t.id} task={t} onToggle={toggleTask} dim/>)}
      </div>
    </div>
  );
}
