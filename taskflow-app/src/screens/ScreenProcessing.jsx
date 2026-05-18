import { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useTaskStore } from '../store/useTaskStore';
import { extractTasks } from '../lib/extractTasks';
import { IcSparkle, IcChevronL, IcGrip, IcClock, IcTrash, IcPlus, IcCheck } from '../icons/Icons';
import { CATEGORY_COLORS } from '../components/TaskCard';

export default function ScreenProcessing() {
  const navigate = useNavigate();
  const { state } = useLocation();
  const { addTasks } = useTaskStore();

  const transcript = state?.transcript || '';
  const [extracted, setExtracted] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showTasks, setShowTasks] = useState(false);
  const [removed, setRemoved] = useState(new Set());

  useEffect(() => {
    setLoading(true);
    extractTasks(transcript).then(tasks => {
      setExtracted(tasks.length > 0 ? tasks : FALLBACK_TASKS);
      setLoading(false);
      setTimeout(() => setShowTasks(true), 300);
    });
  }, [transcript]);

  const visibleTasks = extracted.filter((_, i) => !removed.has(i));

  const handleSave = () => {
    addTasks(visibleTasks);
    navigate('/success', { state: { count: visibleTasks.length } });
  };

  const displayTranscript = transcript || FALLBACK_TRANSCRIPT;
  const words = displayTranscript.split(/(\s+)/);

  // Highlight words that appear in extracted task titles
  const highlightSet = new Set(
    extracted.flatMap(t => t.title.toLowerCase().split(/\s+/))
  );
  const isHighlighted = (word) => highlightSet.has(word.toLowerCase().replace(/[^a-z]/g, ''));

  return (
    <div className="tf-screen tf-scroll" style={{ paddingBottom: 110 }}>
      {/* Header */}
      <div style={{ padding: '14px 20px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderBottom: '1px solid var(--border)' }}>
        <button onClick={() => navigate('/home')} style={{ background: 'transparent', border: 'none', color: 'var(--text-2)', cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: 6, fontWeight: 600, fontSize: 14 }}><IcChevronL size={18}/> Review</button>
        <div className="tf-cap">{transcript ? `${(transcript.length / 20).toFixed(1)}s · AI extracted` : 'Sample transcript'}</div>
      </div>

      {/* Transcript */}
      <div style={{ padding: '20px 20px 0' }}>
        <div className="tf-label" style={{ color: 'var(--text-3)' }}>Transcription</div>
        <div style={{ marginTop: 10, padding: '14px 16px', background: 'rgba(255,255,255,0.03)', border: '1px solid var(--border)', borderLeft: '3px solid var(--accent)', borderRadius: 12, fontSize: 14, lineHeight: 1.55, color: 'var(--text)', fontStyle: 'italic' }}>
          {words.map((tok, i) => {
            if (/^\s+$/.test(tok)) return tok;
            const hl = isHighlighted(tok);
            return (
              <span key={i} style={{ color: hl ? '#DDD6FF' : 'inherit', background: hl ? 'rgba(107,91,255,0.16)' : 'transparent', padding: hl ? '1px 3px' : 0, borderRadius: 4, fontWeight: hl ? 600 : 400, animation: `fadeIn 320ms ${i * 12}ms var(--ease-out) both`, display: 'inline-block' }}>{tok}</span>
            );
          })}
        </div>
      </div>

      {/* Extracted tasks label */}
      <div style={{ padding: '20px 20px 0', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div className="tf-label" style={{ color: 'var(--text-3)' }}>Extracted tasks</div>
        <div className="chip" style={{ pointerEvents: 'none' }}>
          {loading ? '⏳ Extracting…' : <><IcSparkle size={11}/> {visibleTasks.length} found</>}
        </div>
      </div>

      {/* Task rows */}
      <div style={{ padding: '12px 20px 0', display: 'flex', flexDirection: 'column', gap: 10 }}>
        {extracted.map((t, i) => !removed.has(i) && (
          <div key={i} style={{ opacity: showTasks ? 1 : 0, transform: showTasks ? 'translateY(0)' : 'translateY(10px)', transition: `opacity 360ms ${i * 120}ms var(--ease-out), transform 360ms ${i * 120}ms var(--ease-out)` }}>
            <ReviewRow task={t} onRemove={() => setRemoved(r => new Set([...r, i]))}/>
          </div>
        ))}

        <button style={{ marginTop: 4, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8, padding: '14px', borderRadius: 14, background: 'transparent', border: '1.5px dashed rgba(255,255,255,0.14)', color: 'var(--text-2)', cursor: 'pointer', fontSize: 14, fontWeight: 500 }}>
          <IcPlus size={16}/> Add task manually
        </button>
      </div>

      {/* Action buttons */}
      <div style={{ padding: '20px 20px 0', display: 'flex', flexDirection: 'column', gap: 10 }}>
        <button className="btn btn-primary btn-block" onClick={handleSave} disabled={visibleTasks.length === 0}>
          <IcCheck size={18}/> Save {visibleTasks.length} task{visibleTasks.length !== 1 ? 's' : ''}
        </button>
        <button className="btn btn-ghost btn-block" onClick={() => navigate('/home')}>Cancel</button>
      </div>
    </div>
  );
}

function ReviewRow({ task, onRemove }) {
  const catColor = CATEGORY_COLORS[task.category] || '#7A7E99';
  return (
    <div style={{ position: 'relative', display: 'flex', alignItems: 'center', gap: 10, padding: '12px 12px 12px 16px', background: 'linear-gradient(180deg, rgba(255,255,255,0.045), rgba(255,255,255,0.015))', border: '1px solid var(--border)', borderRadius: 14, overflow: 'hidden' }}>
      <div style={{ position: 'absolute', left: 0, top: 0, bottom: 0, width: 4, background: catColor, boxShadow: `0 0 14px ${catColor}55` }}/>
      <IcGrip size={14} stroke="var(--text-4)"/>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ fontWeight: 600, fontSize: 14 }}>{task.title}</div>
        <div style={{ display: 'flex', gap: 6, marginTop: 5, flexWrap: 'wrap' }}>
          {task.due && <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4, fontSize: 11.5, color: 'var(--text-3)' }}><IcClock size={11}/>{task.due}</span>}
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4, fontSize: 11.5, color: 'var(--text-3)' }}><span style={{ width: 6, height: 6, borderRadius: 9999, background: catColor }}/>{task.category}</span>
        </div>
      </div>
      <button onClick={onRemove} aria-label="Remove task" style={{ background: 'transparent', border: 'none', color: 'var(--text-3)', width: 28, height: 28, borderRadius: 8, cursor: 'pointer', display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}><IcTrash size={15}/></button>
    </div>
  );
}

const FALLBACK_TRANSCRIPT = `Okay, I need to remember to buy milk on the way home, and then make sure to call Mom at 5pm. Oh, and schedule that team meeting for tomorrow morning.`;
const FALLBACK_TASKS = [
  { title: 'Buy milk', category: 'Errands', priority: 'low', due: null },
  { title: 'Call Mom', category: 'Family', priority: 'medium', due: 'Today, 5:00 PM' },
  { title: 'Schedule team meeting', category: 'Work', priority: 'medium', due: 'Tomorrow morning' },
];
