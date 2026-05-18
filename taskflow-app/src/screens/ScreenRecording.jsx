import { useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { useVoiceRecorder } from '../hooks/useVoiceRecorder';
import { useSpeechToText } from '../hooks/useSpeechToText';
import { Waveform, RecordButton } from '../components/Animated';
import { IcX, IcPause, IcPlay } from '../icons/Icons';

export default function ScreenRecording() {
  const navigate = useNavigate();
  const recorder = useVoiceRecorder();
  const stt = useSpeechToText();
  const startedRef = useRef(false);

  // Auto-start on mount
  useEffect(() => {
    if (!startedRef.current) {
      startedRef.current = true;
      recorder.start();
      if (stt.supported) stt.start();
    }
  }, []);

  // When recording stops, go to processing with the transcript
  useEffect(() => {
    if (recorder.state === 'stopped') {
      stt.stop();
      const transcript = stt.fullTranscript || stt.transcript;
      navigate('/processing', { state: { transcript, audioBlob: recorder.audioBlob } });
    }
  }, [recorder.state]);

  const handleStop = () => { recorder.stop(); };
  const handleCancel = () => { recorder.reset(); stt.stop(); navigate('/home'); };
  const handlePauseResume = () => { recorder.state === 'recording' ? recorder.pause() : recorder.resume(); };

  const isRecording = recorder.state === 'recording';
  const isPaused = recorder.state === 'paused';
  const liveText = stt.fullTranscript;

  return (
    <div className="tf-screen" style={{ paddingTop: 50 }}>
      {/* Header */}
      <div style={{ padding: '12px 20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <button onClick={handleCancel} aria-label="Cancel" style={{ width: 36, height: 36, borderRadius: 12, background: 'rgba(255,255,255,0.04)', border: '1px solid var(--border)', color: 'var(--text)', cursor: 'pointer', display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}><IcX size={18}/></button>
        <div className="tf-label" style={{ color: '#FFC4CA' }}>
          {recorder.state === 'requesting' ? 'Requesting mic…' : (
            <>
              <span style={{ display: 'inline-block', width: 8, height: 8, borderRadius: 9999, background: isPaused ? '#F5A524' : '#FF5D6C', marginRight: 6, verticalAlign: 'middle', animation: isPaused ? 'none' : 'pulseRing 1.2s infinite' }}/>
              {isPaused ? 'Paused' : 'Recording'}
            </>
          )}
        </div>
        <div style={{ width: 36 }}/>
      </div>

      {/* Error state */}
      {recorder.state === 'error' && (
        <div style={{ margin: '0 20px', padding: '14px 16px', background: 'rgba(255,93,108,0.1)', border: '1px solid rgba(255,93,108,0.3)', borderRadius: 12, color: '#FFC4CA', fontSize: 13 }}>
          ⚠️ {recorder.error}<br/><span style={{ opacity: 0.7, fontSize: 11 }}>Make sure microphone access is allowed in your browser.</span>
        </div>
      )}

      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '0 28px', gap: 24 }}>
        <div className="anim-fade-in" style={{ textAlign: 'center' }}>
          <div className="display" style={{ fontSize: 28, fontWeight: 700, letterSpacing: '-0.02em' }}>
            {isPaused ? 'Paused' : 'Listening'}<span style={{ animation: 'fadeIn 1s infinite alternate' }}>...</span>
          </div>
          <div className="tf-body" style={{ marginTop: 6, color: 'var(--text-3)' }}>Speak naturally — I'll extract the tasks.</div>
        </div>

        {/* Timer */}
        <div className="display" style={{ fontSize: 48, fontWeight: 600, letterSpacing: '-0.04em', fontFeatureSettings: '"tnum"', color: '#fff', textShadow: '0 0 30px rgba(107,91,255,0.4)' }}>
          {recorder.formattedElapsed}
        </div>

        {/* Real waveform */}
        <div style={{ width: '100%', maxWidth: 320, height: 80 }}>
          <Waveform stream={recorder.stream} active={isRecording} height={80}/>
        </div>

        {/* Live transcript */}
        {liveText ? (
          <div style={{ padding: '12px 16px', borderRadius: 12, background: 'rgba(107,91,255,0.08)', border: '1px solid rgba(107,91,255,0.2)', color: 'var(--text-2)', fontSize: 13, fontStyle: 'italic', maxWidth: 300, textAlign: 'center', lineHeight: 1.55 }}>
            "{liveText}"
          </div>
        ) : (
          <div style={{ padding: '10px 14px', borderRadius: 12, background: 'rgba(255,255,255,0.03)', border: '1px solid var(--border)', color: 'var(--text-3)', fontSize: 12, fontStyle: 'italic', maxWidth: 280, textAlign: 'center' }}>
            {stt.supported ? '"Say something to start transcribing…"' : '"Speak your tasks out loud"'}
          </div>
        )}
      </div>

      {/* Controls */}
      <div style={{ padding: '0 32px 36px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 24 }}>
        <button onClick={handleCancel} aria-label="Cancel" style={{ width: 56, height: 56, borderRadius: '50%', background: 'rgba(255,255,255,0.05)', border: '1px solid var(--border-2)', color: 'var(--text-2)', cursor: 'pointer', display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}><IcX size={22}/></button>
        <RecordButton state={isRecording ? 'recording' : isPaused ? 'idle' : 'idle'} size={96} onClick={handleStop}/>
        <button onClick={handlePauseResume} aria-label={isPaused ? 'Resume' : 'Pause'} style={{ width: 56, height: 56, borderRadius: '50%', background: 'rgba(255,255,255,0.05)', border: '1px solid var(--border-2)', color: 'var(--text-2)', cursor: 'pointer', display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}>
          {isPaused ? <IcPlay size={22}/> : <IcPause size={22}/>}
        </button>
      </div>
    </div>
  );
}
