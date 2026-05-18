import { useState, useRef, useCallback } from 'react';

/**
 * useVoiceRecorder — MediaRecorder state machine
 * States: idle → requesting → recording → paused → stopped → error
 */
export function useVoiceRecorder() {
  const [state, setState] = useState('idle'); // idle | requesting | recording | paused | stopped | error
  const [elapsed, setElapsed] = useState(0);
  const [audioBlob, setAudioBlob] = useState(null);
  const [stream, setStream] = useState(null);
  const [error, setError] = useState(null);

  const mediaRecorderRef = useRef(null);
  const chunksRef = useRef([]);
  const startTimeRef = useRef(null);
  const timerRef = useRef(null);

  const startTimer = () => {
    startTimeRef.current = performance.now() - elapsed * 1000;
    timerRef.current = setInterval(() => {
      setElapsed((performance.now() - startTimeRef.current) / 1000);
    }, 80);
  };

  const stopTimer = () => {
    clearInterval(timerRef.current);
    timerRef.current = null;
  };

  const start = useCallback(async () => {
    setState('requesting');
    setError(null);
    setAudioBlob(null);
    setElapsed(0);
    chunksRef.current = [];

    try {
      const s = await navigator.mediaDevices.getUserMedia({ audio: true });
      setStream(s);

      const mr = new MediaRecorder(s);
      mediaRecorderRef.current = mr;

      mr.ondataavailable = (e) => {
        if (e.data.size > 0) chunksRef.current.push(e.data);
      };

      mr.onstop = () => {
        const blob = new Blob(chunksRef.current, { type: mr.mimeType || 'audio/webm' });
        setAudioBlob(blob);
        s.getTracks().forEach(t => t.stop());
        setStream(null);
        stopTimer();
        setState('stopped');
      };

      mr.start(100); // collect chunks every 100ms
      setState('recording');
      startTimer();
    } catch (err) {
      setError(err.message || 'Microphone access denied');
      setState('error');
    }
  }, []);

  const stop = useCallback(() => {
    if (mediaRecorderRef.current && mediaRecorderRef.current.state !== 'inactive') {
      mediaRecorderRef.current.stop();
    }
  }, []);

  const pause = useCallback(() => {
    if (mediaRecorderRef.current?.state === 'recording') {
      mediaRecorderRef.current.pause();
      stopTimer();
      setState('paused');
    }
  }, []);

  const resume = useCallback(() => {
    if (mediaRecorderRef.current?.state === 'paused') {
      mediaRecorderRef.current.resume();
      startTimer();
      setState('recording');
    }
  }, []);

  const reset = useCallback(() => {
    stopTimer();
    if (mediaRecorderRef.current?.state !== 'inactive') {
      mediaRecorderRef.current?.stop();
    }
    stream?.getTracks().forEach(t => t.stop());
    setStream(null);
    setAudioBlob(null);
    setElapsed(0);
    setError(null);
    setState('idle');
    chunksRef.current = [];
  }, [stream]);

  const formatElapsed = (s) => {
    const m = Math.floor(s / 60);
    const ss = Math.floor(s % 60);
    const ms = Math.floor((s % 1) * 10);
    return `${String(m).padStart(2, '0')}:${String(ss).padStart(2, '0')}.${ms}`;
  };

  return { state, elapsed, formattedElapsed: formatElapsed(elapsed), audioBlob, stream, error, start, stop, pause, resume, reset };
}
