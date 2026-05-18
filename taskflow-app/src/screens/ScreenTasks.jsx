import { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTaskStore } from '../store/useTaskStore';
import { TaskCard } from '../components/TaskCard';
import { AppHeader, FilterChips, SectionHeader } from '../components/UI';
import { IcSearch, IcX, IcFlag, IcClock, IcMicSolid } from '../icons/Icons';

export default function ScreenTasks() {
  const navigate = useNavigate();
  const { tasks, toggleTask, deleteTask } = useTaskStore();
  const [filter, setFilter] = useState('all');
  const [query, setQuery] = useState('');

  const counts = useMemo(() => ({
    all:   tasks.length,
    open:  tasks.filter(t => !t.done).length,
    high:  tasks.filter(t => t.priority === 'high' && !t.done).length,
    today: tasks.filter(t => /today/i.test(t.due || '') && !t.done).length,
    done:  tasks.filter(t => t.done).length,
  }), [tasks]);

  const filtered = useMemo(() => {
    let list = tasks;
    if (filter === 'open')  list = list.filter(t => !t.done);
    if (filter === 'done')  list = list.filter(t => t.done);
    if (filter === 'high')  list = list.filter(t => t.priority === 'high' && !t.done);
    if (filter === 'today') list = list.filter(t => /today/i.test(t.due || '') && !t.done);
    if (query) {
      const q = query.toLowerCase();
      list = list.filter(t => t.title.toLowerCase().includes(q));
    }
    return list;
  }, [tasks, filter, query]);

  const open = filtered.filter(t => !t.done);
  const done = filtered.filter(t => t.done);

  return (
    <div className="tf-screen tf-scroll" style={{ paddingBottom: 120 }}>
      <AppHeader unread={counts.today}/>

      <div style={{ padding: '14px 20px 4px' }}>
        <div className="display" style={{ fontWeight: 700, fontSize: 28, letterSpacing: '-0.02em' }}>Your tasks</div>
        <div className="tf-body" style={{ marginTop: 4 }}>
          <b style={{ color: 'var(--text)' }}>{counts.open}</b> open · {counts.done} completed
        </div>
      </div>

      {/* Search */}
      <div style={{ padding: '12px 20px 0' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '10px 14px', background: 'rgba(255,255,255,0.04)', border: '1px solid var(--border)', borderRadius: 12 }}>
          <IcSearch size={16} stroke="var(--text-3)"/>
          <input
            value={query} onChange={e => setQuery(e.target.value)}
            placeholder="Search tasks…"
            style={{ flex: 1, background: 'transparent', border: 'none', outline: 'none', color: 'var(--text)', fontSize: 14, fontFamily: 'inherit' }}
          />
          {query && <button onClick={() => setQuery('')} style={{ background: 'transparent', border: 'none', color: 'var(--text-3)', cursor: 'pointer' }}><IcX size={14}/></button>}
        </div>
      </div>

      <FilterChips value={filter} onChange={setFilter} options={[
        { id: 'all',   label: 'All',           count: counts.all },
        { id: 'open',  label: 'Open',          count: counts.open },
        { id: 'high',  label: 'High priority', icon: <IcFlag size={11}/>, count: counts.high },
        { id: 'today', label: 'Today',         icon: <IcClock size={11}/>, count: counts.today },
        { id: 'done',  label: 'Completed',     count: counts.done },
      ]}/>

      {filtered.length === 0 && <EmptyState query={query} filter={filter} onRecord={() => navigate('/recording')}/>}

      {open.length > 0 && (
        <div style={{ padding: '8px 20px 0', display: 'flex', flexDirection: 'column', gap: 10 }} className="stagger">
          {open.map(t => (
            <TaskCard key={t.id} task={t}
              onToggle={toggleTask}
              onOpen={task => navigate('/tasks/' + task.id, { state: { task } })}
              onDelete={deleteTask}/>
          ))}
        </div>
      )}

      {done.length > 0 && (
        <>
          <SectionHeader title={`Completed (${done.length})`}/>
          <div style={{ padding: '0 20px', display: 'flex', flexDirection: 'column', gap: 8 }}>
            {done.map(t => <TaskCard key={t.id} task={t} onToggle={toggleTask} onDelete={deleteTask} dim animateIn={false}/>)}
          </div>
        </>
      )}

      <button className="fab" onClick={() => navigate('/recording')} aria-label="New voice recording">
        <IcMicSolid size={22} solid="#fff"/>
      </button>
    </div>
  );
}

function EmptyState({ query, onRecord }) {
  return (
    <div style={{ padding: '60px 32px 0', display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center' }}>
      <div style={{ width: 120, height: 120, borderRadius: 30, background: 'radial-gradient(60% 60% at 50% 40%, rgba(107,91,255,0.25), transparent 70%), rgba(255,255,255,0.03)', border: '1px solid var(--border)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 22 }}>
        <IcSearch size={42} stroke="#A88BFF"/>
      </div>
      <div className="tf-h2">{query ? 'No tasks matched' : 'No tasks here yet'}</div>
      <div className="tf-body" style={{ marginTop: 8, maxWidth: 260 }}>
        {query ? 'Try a different keyword or clear the filter.' : 'Tap the microphone to capture your first task by voice.'}
      </div>
      {!query && <button className="btn btn-primary" style={{ marginTop: 24 }} onClick={onRecord}><IcMicSolid size={16} solid="#fff"/> Record a task</button>}
    </div>
  );
}
