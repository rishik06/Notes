import { useState, useRef, useCallback, useEffect } from 'react';

export function useSpeechToText() {
  const [transcript, setTranscript] = useState('');
  const [interimTranscript, setInterimTranscript] = useState('');
  const [listening, setListening] = useState(false);
  const [confidence, setConfidence] = useState(null);
  const [supported, setSupported] = useState(true);
  const recognitionRef = useRef(null);
  const finalRef = useRef('');

  useEffect(() => {
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SR) { setSupported(false); return; }
    const recognition = new SR();
    recognition.continuous = true;
    recognition.interimResults = true;
    recognition.lang = 'en-US';
    recognitionRef.current = recognition;

    recognition.onresult = (e) => {
      let interim = '';
      let conf = null;
      for (let i = e.resultIndex; i < e.results.length; i++) {
        const r = e.results[i];
        if (r.isFinal) {
          finalRef.current += r[0].transcript + ' ';
          conf = r[0].confidence;
        } else {
          interim += r[0].transcript;
        }
      }
      setTranscript(finalRef.current.trim());
      setInterimTranscript(interim);
      if (conf !== null) setConfidence(Math.round(conf * 100));
    };
    recognition.onerror = (e) => { if (e.error !== 'aborted') console.warn('Speech error:', e.error); setListening(false); };
    recognition.onend = () => setListening(false);
    return () => { recognition.abort(); };
  }, []);

  const start = useCallback(() => {
    if (!recognitionRef.current) return;
    finalRef.current = '';
    setTranscript(''); setInterimTranscript(''); setConfidence(null);
    try { recognitionRef.current.start(); setListening(true); } catch {}
  }, []);

  const stop = useCallback(() => { recognitionRef.current?.stop(); setListening(false); }, []);
  const reset = useCallback(() => { finalRef.current = ''; setTranscript(''); setInterimTranscript(''); setConfidence(null); }, []);

  return { transcript, interimTranscript, fullTranscript: (transcript + ' ' + interimTranscript).trim(), listening, confidence, supported, start, stop, reset };
}
