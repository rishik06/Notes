import { create } from 'zustand';

const API_BASE = 'http://localhost:3000/api';

const SAMPLE_TASKS = [
  {
    id: 't1', title: 'Finalize Q3 Marketing Report', priority: 'high', category: 'Work',
    due: 'Today, 5:00 PM', overdue: false,
    notes: 'Pull final numbers from analytics, cross-check with finance, and send to Priya for review before EOD.',
    subtasks: ["Pull last quarter's data", 'Draft executive summary', 'Share preview with team'],
  },
  { id: 't2', title: 'Review new design system components', priority: 'medium', category: 'Work', due: 'Tomorrow' },
  { id: 't3', title: 'Update team wiki with onboarding docs', priority: 'low', category: 'Work', due: 'Friday' },
  { id: 't4', title: 'Buy groceries for the week', priority: 'low', category: 'Errands', due: 'Today' },
  { id: 't5', title: 'Call Dr. Patel about test results', priority: 'high', category: 'Health', due: 'Today, 3:00 PM' },
  { id: 't6', title: 'Weekly sync with engineering', done: true, completedAt: '10:30 AM', category: 'Work' },
  { id: 't7', title: 'Draft weekly update email', done: true, completedAt: '2h ago', category: 'Work' },
];

const loadLocalTasks = () => {
  try {
    const stored = localStorage.getItem('tf-tasks');
    if (stored) return JSON.parse(stored);
  } catch {}
  return SAMPLE_TASKS;
};

const saveLocalTasks = (tasks) => {
  try { localStorage.setItem('tf-tasks', JSON.stringify(tasks)); } catch {}
};

const getHeaders = (token) => ({
  'Content-Type': 'application/json',
  ...(token ? { 'Authorization': `Bearer ${token}` } : {})
});

export const useTaskStore = create((set, get) => ({
  tasks: loadLocalTasks(),
  user: null,
  token: localStorage.getItem('tf-token') || null,
  loading: false,
  error: null,
  celebrate: true,
  toast: null, // Holds { message, kind } or null

  showToast: (message, kind = 'success') => {
    set({ toast: { message, kind } });
  },

  hideToast: () => {
    set({ toast: null });
  },

  // Initialize and check user details if token is active on startup
  initAuth: async () => {
    const { token } = get();
    if (!token) return;
    try {
      set({ loading: true });
      const res = await fetch(`${API_BASE}/auth/me`, { headers: getHeaders(token) });
      if (res.ok) {
        const user = await res.json();
        set({ user, loading: false });
        // Automatically fetch user's tasks
        get().fetchTasks();
      } else {
        // Token expired/invalid
        get().logout();
      }
    } catch (e) {
      set({ loading: false });
      console.warn('Network error checking token, offline caching active.');
    }
  },

  signup: async (email, password, name) => {
    set({ loading: true, error: null });
    try {
      const res = await fetch(`${API_BASE}/auth/signup`, {
        method: 'POST',
        headers: getHeaders(),
        body: JSON.stringify({ email, password, name })
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Registration failed');

      localStorage.setItem('tf-token', data.token);
      set({ token: data.token, user: data.user, loading: false });
      get().showToast('Account created successfully!', 'success');
      
      // Batch sync offline tasks up to user's remote DB account
      await get().syncOfflineTasks();
    } catch (err) {
      set({ error: err.message, loading: false });
      get().showToast(err.message, 'error');
      throw err;
    }
  },

  login: async (email, password) => {
    set({ loading: true, error: null });
    try {
      const res = await fetch(`${API_BASE}/auth/login`, {
        method: 'POST',
        headers: getHeaders(),
        body: JSON.stringify({ email, password })
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Authentication failed');

      localStorage.setItem('tf-token', data.token);
      set({ token: data.token, user: data.user, loading: false });
      get().showToast('Welcome back!', 'success');
      
      // Batch sync offline tasks up to user's remote DB account
      await get().syncOfflineTasks();
    } catch (err) {
      set({ error: err.message, loading: false });
      get().showToast(err.message, 'error');
      throw err;
    }
  },

  logout: () => {
    localStorage.removeItem('tf-token');
    localStorage.removeItem('tf-tasks');
    set({ token: null, user: null, tasks: SAMPLE_TASKS });
    get().showToast('Signed out successfully.', 'success');
  },

  fetchTasks: async () => {
    const { token } = get();
    if (!token) return;
    try {
      set({ loading: true });
      const res = await fetch(`${API_BASE}/tasks`, { headers: getHeaders(token) });
      if (res.ok) {
        const tasks = await res.json();
        saveLocalTasks(tasks);
        set({ tasks, loading: false });
      }
    } catch (e) {
      set({ loading: false });
    }
  },

  syncOfflineTasks: async () => {
    const { token, tasks } = get();
    if (!token) return;
    try {
      const res = await fetch(`${API_BASE}/tasks/sync`, {
        method: 'POST',
        headers: getHeaders(token),
        body: JSON.stringify({ tasks })
      });
      if (res.ok) {
        const synced = await res.json();
        saveLocalTasks(synced);
        set({ tasks: synced });
        get().showToast('Tasks synchronized with Cloud!', 'success');
      }
    } catch (e) {
      console.warn('Sync offline tasks failed:', e);
    }
  },

  addTasks: async (newOnes) => {
    const { token } = get();
    const mapped = newOnes.map(t => ({
      ...t,
      id: t.id || 'n' + Math.random().toString(36).slice(2, 8),
      done: t.done || false,
      subtasks: t.subtasks || []
    }));

    // Optimistic UI update
    const updatedTasks = [...mapped, ...get().tasks];
    saveLocalTasks(updatedTasks);
    set({ tasks: updatedTasks });
    get().showToast(`Added ${newOnes.length} task${newOnes.length > 1 ? 's' : ''}!`, 'success');

    // Sync to backend if logged in
    if (token) {
      for (const t of mapped) {
        try {
          await fetch(`${API_BASE}/tasks`, {
            method: 'POST',
            headers: getHeaders(token),
            body: JSON.stringify(t)
          });
        } catch (e) {
          console.warn('Background task push failed:', e);
        }
      }
      // Reload final state from server
      get().fetchTasks();
    }
  },

  toggleTask: async (id) => {
    const { token } = get();
    const tasks = get().tasks.map(t =>
      t.id === id ? { ...t, done: !t.done, completedAt: !t.done ? 'just now' : undefined } : t
    );
    saveLocalTasks(tasks);
    set({ tasks });

    const target = tasks.find(t => t.id === id);
    if (target) {
      get().showToast(target.done ? 'Task marked complete! 🎉' : 'Task marked incomplete.', 'success');
    }

    if (token) {
      try {
        await fetch(`${API_BASE}/tasks/${id}`, {
          method: 'PUT',
          headers: getHeaders(token),
          body: JSON.stringify(target)
        });
      } catch (e) {
        console.warn('Background toggle failed:', e);
      }
    }
  },

  deleteTask: async (id) => {
    const { token } = get();
    const tasks = get().tasks.filter(t => t.id !== id);
    saveLocalTasks(tasks);
    set({ tasks });
    get().showToast('Task deleted successfully.', 'success');

    if (token) {
      try {
        await fetch(`${API_BASE}/tasks/${id}`, {
          method: 'DELETE',
          headers: getHeaders(token)
        });
      } catch (e) {
        console.warn('Background delete failed:', e);
      }
    }
  },

  updateTask: async (id, patch) => {
    const { token } = get();
    const tasks = get().tasks.map(t => t.id === id ? { ...t, ...patch } : t);
    saveLocalTasks(tasks);
    set({ tasks });

    if (token) {
      const target = tasks.find(t => t.id === id);
      try {
        await fetch(`${API_BASE}/tasks/${id}`, {
          method: 'PUT',
          headers: getHeaders(token),
          body: JSON.stringify(target)
        });
      } catch (e) {
        console.warn('Background update failed:', e);
      }
    }
  },

  resetTasks: () => {
    saveLocalTasks(SAMPLE_TASKS);
    set({ tasks: SAMPLE_TASKS });
    get().showToast('Tasks reset to default demo set.', 'success');
  },
}));
