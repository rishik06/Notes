import { useState, useEffect } from 'react';
import { AnimatedCheck } from './Animated';
import { IcMore, IcClock } from '../icons/Icons';

export const CATEGORY_COLORS = {
  Work: '#4F8EFF', Personal: '#A88BFF', Health: '#4DD17C',
  Errands: '#F5A524', Family: '#FF8AB5',
};

export function TaskCard({ task, onToggle, onOpen, onDelete, dim = false, animateIn = true }) {
  const [closing, setClosing] = useState(false);

  const handleToggle = (e) => { e.stopPropagation(); onToggle?.(task.id); };
  const handleDelete = (e) => {
    e.stopPropagation();
    setClosing(true);
    setTimeout(() => onDelete?.(task.id), 260);
  };

  const catColor = CATEGORY_COLORS[task.category] || '#7A7E99';
  const done = task.done;

  return (
    <div
      onClick={() => !done && onOpen?.(task)}
      style={{
        position: 'relative', display: 'flex', gap: 12, alignItems: 'flex-start',
        padding: '14px 14px 14px 18px', borderRadius: 16,
        background: done ? 'rgba(255,255,255,0.02)' : 'linear-gradient(180deg, rgba(255,255,255,0.045), rgba(255,255,255,0.015))',
        border: '1px solid ' + (done ? 'rgba(255,255,255,0.05)' : 'var(--border)'),
        boxShadow: done ? 'none' : '0 4px 12px rgba(0,0,0,0.25)',
        overflow: 'hidden',
        transition: 'transform 220ms var(--ease-out), box-shadow 220ms var(--ease-out), opacity 260ms var(--ease-in)',
        cursor: done ? 'default' : 'pointer',
        opacity: closing ? 0 : (dim ? 0.55 : 1),
        transform: closing ? 'translateX(40px)' : 'translateX(0)',
        animation: animateIn ? 'fadeIn 360ms var(--ease-out) both' : undefined,
      }}
      onMouseEnter={e => { if (!done) { e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.boxShadow = '0 10px 24px rgba(0,0,0,0.35)'; }}}
      onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = done ? 'none' : '0 4px 12px rgba(0,0,0,0.25)'; }}
    >
      <div style={{ position: 'absolute', left: 0, top: 0, bottom: 0, width: 4, background: done ? 'transparent' : catColor, boxShadow: done ? 'none' : `0 0 16px ${catColor}55` }}/>

      <div className={'check' + (done ? ' checked'  : '')} onClick={handleToggle} aria-label={done ? 'Mark incomplete' : 'Mark complete'}>
        {done && <AnimatedCheck size={14} stroke={3}/>}
      </div>

      <div style={{ flex: 1, minWidth: 0 }}>
        <div className={'strike-anim' + (done ? ' done' : '')}
          style={{ fontSize: 14.5, fontWeight: 600, lineHeight: 1.35, color: done ? 'var(--text-3)' : 'var(--text)', marginBottom: (task.due || task.priority || task.category) ? 6 : 0, display: 'inline-block', maxWidth: '100%' }}>
          {task.title}
        </div>
        {!done && (task.due || task.priority || task.category) && (
          <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', alignItems: 'center', marginTop: 2 }}>
            {task.priority && <span className={`pill pill-${task.priority}`}><span className="dot"/>{task.priority === 'high' ? 'P1' : task.priority === 'medium' ? 'P2' : 'P3'}</span>}
            {task.due && <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4, fontSize: 11.5, color: task.overdue ? '#FFC4CA' : 'var(--text-3)' }}><IcClock size={12}/>{task.due}</span>}
            {task.category && <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4, fontSize: 11.5, color: 'var(--text-3)' }}><span style={{ width: 7, height: 7, borderRadius: 9999, background: catColor }}/>{task.category}</span>}
          </div>
        )}
        {done && task.completedAt && <div className="tf-cap" style={{ marginTop: 4 }}>Completed {task.completedAt}</div>}
      </div>

      <button
        onClick={handleDelete}
        aria-label="Delete task"
        style={{ background: 'transparent', border: 'none', cursor: 'pointer', width: 28, height: 28, borderRadius: 8, color: 'var(--text-3)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <IcMore size={16}/>
      </button>
    </div>
  );
}
