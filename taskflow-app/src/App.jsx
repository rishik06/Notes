import React, { useState, useEffect, useRef } from 'react';
import { Routes, Route, useNavigate, useLocation } from 'react-router-dom';
import { IOSDevice } from './components/IOSFrame';
import { TabBar, Toast } from './components/UI';

// Screen Imports
import ScreenWelcome from './screens/ScreenWelcome';
import ScreenHome from './screens/ScreenHome';
import ScreenRecording from './screens/ScreenRecording';
import ScreenProcessing from './screens/ScreenProcessing';
import ScreenSuccess from './screens/ScreenSuccess';
import ScreenTasks from './screens/ScreenTasks';
import ScreenDetail from './screens/ScreenDetail';
import ScreenSettings from './screens/ScreenSettings';
import { useTaskStore } from './store/useTaskStore';

export default function App() {
  const navigate = useNavigate();
  const location = useLocation();
  const [scale, setScale] = useState(1);
  const wrapRef = useRef(null);
  const initAuth = useTaskStore(state => state.initAuth);
  const { toast, hideToast } = useTaskStore();

  // Auto-login if token exists
  useEffect(() => {
    initAuth();
  }, [initAuth]);

  // Dynamic scaling for responsiveness
  useEffect(() => {
    const onResize = () => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      const targetW = 402 + 64; // phone width + margins
      const targetH = 874 + 80; // phone height + vertical padding
      const s = Math.min(1, w / targetW, h / targetH);
      setScale(Math.max(0.55, s));
    };
    onResize();
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  // Keyboard Shortcuts: 1-8 to jump routes
  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return;
      const map = {
        '1': '/welcome',
        '2': '/home',
        '3': '/recording',
        '4': '/processing',
        '5': '/success',
        '6': '/tasks',
        '7': '/tasks/t1', // default high prio task for detail
        '8': '/settings',
      };
      if (map[e.key]) {
        navigate(map[e.key]);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [navigate]);

  // Tab bar is shown only on main app screens
  const showTab = ['/home', '/tasks', '/settings'].some(path => location.pathname.startsWith(path));

  return (
    <div className="stage" style={{ transformOrigin: 'center center' }}>
      {/* iPhone Device Simulator */}
      <div style={{ width: 402 * scale, height: 874 * scale, flexShrink: 0 }}>
        <div 
          className="phone-shell" 
          style={{ transform: `scale(${scale})`, transformOrigin: 'top left' }} 
          data-screen-label="iPhone preview" 
          ref={wrapRef}
        >
          <IOSDevice dark={true}>
            <div key={location.pathname} className="anim-fade-in" style={{ position: 'absolute', inset: 0 }}>
              <Routes>
                <Route path="/" element={<ScreenWelcome />} />
                <Route path="/welcome" element={<ScreenWelcome />} />
                <Route path="/home" element={<ScreenHome />} />
                <Route path="/recording" element={<ScreenRecording />} />
                <Route path="/processing" element={<ScreenProcessing />} />
                <Route path="/success" element={<ScreenSuccess />} />
                <Route path="/tasks" element={<ScreenTasks />} />
                <Route path="/tasks/:id" element={<ScreenDetail />} />
                <Route path="/settings" element={<ScreenSettings />} />
              </Routes>
            </div>
            
            {toast && <Toast message={toast.message} kind={toast.kind} onDone={hideToast} />}
            {showTab && <TabBar />}
          </IOSDevice>
        </div>
      </div>
    </div>
  );
}
