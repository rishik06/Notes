import { useState, useEffect } from 'react';
import { useNavigate, useLocation, useParams } from 'react-router-dom';
import { useTaskStore } from '../store/useTaskStore';
import { AnimatedCheck } from '../components/Animated';
import { CATEGORY_COLORS } from '../components/TaskCard';
import { IcChevronL, IcCalendar, IcTrash, IcCheck, IcMicSolid, IcEdit, IcBell } from '../icons/Icons';

export default function ScreenDetail() {
  const navigate = useNavigate();
  const { id } = useParams();
  const { state } = useLocation();
  const { tasks, toggleTask, deleteTask, updateTask } = useTaskStore();

  const storeTask = tasks.find(t => t.id === id);
  const task = storeTask || state?.task;

  // Edit states
  const [title, setTitle] = useState('');
  const [priority, setPriority] = useState('medium');
  const [category, setCategory] = useState('Work');
  const [notes, setNotes] = useState('');
  const [subtasks, setSubtasks] = useState([]);
  const [newSubtask, setNewSubtask] = useState('');
  const [showAddSubtask, setShowAddSubtask] = useState(false);

  useEffect(() => {
    if (task) {
      setTitle(task.title || '');
      setPriority(task.priority || 'medium');
      setCategory(task.category || 'Work');
      setNotes(task.notes || '');
      setSubtasks(task.subtasks || []);
    }
  }, [task]);

  if (!task) {
    return (
      <div className="tf-screen" style={{ alignItems: 'center', justifyContent: 'center' }}>
        <div className="tf-body" style={{ textAlign: 'center' }}>
          Task not found.<br/>
          <button className="btn btn-secondary" style={{ marginTop: 16 }} onClick={() => navigate('/tasks')}>
            ← Back to tasks
          </button>
        </div>
      </div>
    );
  }

  const catColor = CATEGORY_COLORS[category] || '#7A7E99';

  // Subtask helper functions
  const isSubDone = (s) => s.startsWith('[x] ');
  const getSubText = (s) => s.replace(/^\[x\]\s?/, '');

  const handleToggleSub = (index) => {
    const updated = subtasks.map((s, idx) => {
      if (idx === index) {
        return s.startsWith('[x] ') ? s.replace(/^\[x\]\s?/, '') : `[x] ${s}`;
      }
      return s;
    });
    setSubtasks(updated);
    updateTask(task.id, { subtasks: updated });
  };

  const handleAddSub = (e) => {
    e.preventDefault();
    if (!newSubtask.trim()) return;
    const updated = [...subtasks, newSubtask.trim()];
    setSubtasks(updated);
    setNewSubtask('');
    setShowAddSubtask(false);
    updateTask(task.id, { subtasks: updated });
  };

  const handleDeleteSub = (index) => {
    const updated = subtasks.filter((_, idx) => idx !== index);
    setSubtasks(updated);
    updateTask(task.id, { subtasks: updated });
  };

  const handleSaveNotes = (e) => {
    const val = e.target.value;
    setNotes(val);
    updateTask(task.id, { notes: val });
  };

  const handleSaveTitle = (e) => {
    const val = e.target.value;
    setTitle(val);
    updateTask(task.id, { title: val });
  };

  const handleSavePriority = (prio) => {
    setPriority(prio);
    updateTask(task.id, { priority: prio });
  };

  const handleSaveCategory = (cat) => {
    setCategory(cat);
    updateTask(task.id, { category: cat });
  };

  return (
    <div className="tf-screen tf-scroll" style={{ paddingBottom: 160 }}>
      {/* Nav */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '12px 20px' }}>
        <button onClick={() => navigate(-1)} aria-label="Back" style={{ width: 36, height: 36, borderRadius: 12, background: 'rgba(255,255,255,0.04)', border: '1px solid var(--border)', color: 'var(--text)', cursor: 'pointer', display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}><IcChevronL size={18}/></button>
        <div className="tf-cap">Interactive Detail</div>
        <div style={{ width: 36 }}/> {/* spacer */}
      </div>

      <div style={{ padding: '6px 20px 0' }}>
        {/* Priority Picker */}
        <div style={{ display: 'flex', gap: 6, marginBottom: 12 }}>
          {['low', 'medium', 'high'].map(p => {
            const active = priority === p;
            return (
              <button
                key={p}
                onClick={() => handleSavePriority(p)}
                className={`pill pill-${p}`}
                style={{
                  border: active ? '1.5px solid #fff' : '1px solid transparent',
                  opacity: active ? 1 : 0.45,
                  cursor: 'pointer',
                  fontWeight: 600,
                  fontSize: 10,
                  textTransform: 'uppercase'
                }}
              >
                {p}
              </button>
            );
          })}
        </div>

        {/* Category Picker */}
        <div style={{ display: 'flex', gap: 6, marginBottom: 16, overflowX: 'auto', paddingBottom: 4 }}>
          {['Work', 'Personal', 'Health', 'Errands'].map(cat => {
            const active = category === cat;
            const color = CATEGORY_COLORS[cat] || '#7A7E99';
            return (
              <button
                key={cat}
                onClick={() => handleSaveCategory(cat)}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 5,
                  padding: '4px 10px',
                  borderRadius: 9999,
                  background: active ? color + '44' : 'rgba(255,255,255,0.03)',
                  color: active ? '#fff' : 'var(--text-3)',
                  border: active ? '1px solid ' + color : '1px solid var(--border)',
                  fontSize: 11,
                  fontWeight: 600,
                  cursor: 'pointer'
                }}
              >
                <span style={{ width: 6, height: 6, borderRadius: 9999, background: color }}/>
                {cat}
              </button>
            );
          })}
        </div>

        {/* Title Input */}
        <input
          value={title}
          onChange={handleSaveTitle}
          placeholder="Task title…"
          style={{
            width: '100%',
            background: 'transparent',
            border: 'none',
            outline: 'none',
            color: '#fff',
            fontFamily: 'inherit',
            fontWeight: 700,
            fontSize: 24,
            lineHeight: 1.25,
            padding: 0
          }}
        />

        {task.due && (
          <div style={{ marginTop: 14, display: 'inline-flex', alignItems: 'center', gap: 8, padding: '8px 12px', borderRadius: 10, background: 'rgba(79,142,255,0.10)', border: '1px solid rgba(79,142,255,0.2)', color: '#C9DDFF', fontSize: 13, fontWeight: 500 }}>
            <IcCalendar size={14}/>{task.due}
          </div>
        )}
      </div>

      {/* Notes Section */}
      <div style={{ padding: '20px 20px 0' }}>
        <div className="tf-label">Notes</div>
        <textarea
          value={notes}
          onChange={handleSaveNotes}
          placeholder="Add context or notes for this task…"
          rows={3}
          style={{
            marginTop: 8,
            width: '100%',
            padding: 12,
            background: 'rgba(255,255,255,0.03)',
            border: '1px solid var(--border)',
            borderRadius: 14,
            fontSize: 13.5,
            color: 'var(--text-2)',
            lineHeight: 1.5,
            resize: 'none',
            outline: 'none',
            fontFamily: 'inherit'
          }}
        />
      </div>

      {/* Subtasks Section */}
      <div style={{ padding: '18px 20px 0' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 8 }}>
          <div className="tf-label">Subtasks</div>
          <button
            onClick={() => setShowAddSubtask(!showAddSubtask)}
            style={{ background: 'transparent', border: 'none', color: 'var(--accent-2)', fontSize: 12.5, fontWeight: 600, cursor: 'pointer' }}
          >
            {showAddSubtask ? 'Cancel' : '+ Add'}
          </button>
        </div>

        {showAddSubtask && (
          <form onSubmit={handleAddSub} style={{ display: 'flex', gap: 8, marginBottom: 10 }}>
            <input
              autoFocus
              type="text"
              placeholder="Add a subtask…"
              value={newSubtask}
              onChange={e => setNewSubtask(e.target.value)}
              style={{
                flex: 1,
                padding: '8px 12px',
                background: 'rgba(255,255,255,0.04)',
                border: '1px solid var(--border)',
                borderRadius: 10,
                color: '#fff',
                fontSize: 13,
                outline: 'none'
              }}
            />
            <button type="submit" className="btn btn-primary" style={{ padding: '0 12px', height: 34, borderRadius: 10, fontSize: 12.5 }}>Add</button>
          </form>
        )}

        {subtasks.length > 0 ? (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {subtasks.map((s, i) => {
              const done = isSubDone(s);
              const text = getSubText(s);
              return (
                <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '10px 12px', background: 'rgba(255,255,255,0.03)', border: '1px solid var(--border)', borderRadius: 12 }}>
                  <button
                    onClick={() => handleToggleSub(i)}
                    style={{ background: 'transparent', border: 'none', padding: 0, cursor: 'pointer', display: 'flex', alignItems: 'center' }}
                  >
                    <div className={'check' + (done ? ' checked' : '')} style={{ width: 18, height: 18, border: '1px solid rgba(255,255,255,0.2)', borderRadius: 4, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      {done && <AnimatedCheck size={11} stroke={3}/>}
                    </div>
                  </button>
                  <div
                    onClick={() => handleToggleSub(i)}
                    style={{ fontSize: 13, color: done ? 'var(--text-3)' : 'var(--text)', textDecoration: done ? 'line-through' : 'none', flex: 1, cursor: 'pointer' }}
                  >
                    {text}
                  </div>
                  <button
                    onClick={() => handleDeleteSub(i)}
                    style={{ background: 'transparent', border: 'none', color: 'var(--text-4)', cursor: 'pointer', opacity: 0.6 }}
                  >
                    <IcTrash size={12}/>
                  </button>
                </div>
              );
            })}
          </div>
        ) : (
          <div style={{ padding: '14px 16px', background: 'rgba(255,255,255,0.02)', border: '1px dashed var(--border)', borderRadius: 12, color: 'var(--text-4)', fontSize: 13, textAlign: 'center' }}>
            No subtasks yet. Click "+ Add" to break this down.
          </div>
        )}
      </div>

      {/* Action Footer */}
      <div style={{ position: 'absolute', left: 16, right: 16, bottom: 20, display: 'flex', gap: 10 }}>
        <button className="btn btn-secondary" style={{ flex: 1 }} onClick={() => { deleteTask(task.id); navigate('/tasks'); }}>
          <IcTrash size={16}/> Delete
        </button>
        <button className="btn btn-primary" style={{ flex: 2 }} onClick={() => { toggleTask(task.id); navigate('/tasks'); }}>
          <IcCheck size={18}/> {task.done ? 'Mark incomplete' : 'Mark complete'}
        </button>
      </div>
    </div>
  );
}
