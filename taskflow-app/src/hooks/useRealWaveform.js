import { useEffect, useRef, useState } from 'react';

/**
 * useRealWaveform — connects an AudioContext AnalyserNode to a live mic stream.
 * Returns a Float32Array of normalised bar heights (0–1) updated at 60fps via rAF.
 * Falls back to animated random values if no stream is provided.
 */
export function useRealWaveform(stream, bars = 28) {
  const [barData, setBarData] = useState(() => new Float32Array(bars).fill(0.1));
  const analyserRef = useRef(null);
  const ctxRef = useRef(null);
  const sourceRef = useRef(null);
  const rafRef = useRef(null);

  useEffect(() => {
    if (!stream) {
      // Animated fallback — smooth sine-based bars
      let t = 0;
      const phases = Array.from({ length: bars }, (_, i) => ({
        speed: 0.7 + Math.random() * 0.6,
        seed: Math.random() * Math.PI * 2,
        offset: i,
      }));
      const loop = () => {
        t += 0.016;
        const data = new Float32Array(bars);
        for (let i = 0; i < bars; i++) {
          const p = phases[i];
          data[i] = 0.1 + Math.abs(Math.sin(t * p.speed + p.seed)) *
            (0.55 + 0.45 * Math.sin(t + p.offset * 0.4)) * 0.85;
        }
        setBarData(data);
        rafRef.current = requestAnimationFrame(loop);
      };
      rafRef.current = requestAnimationFrame(loop);
      return () => cancelAnimationFrame(rafRef.current);
    }

    // Real AnalyserNode path
    try {
      const ctx = new (window.AudioContext || window.webkitAudioContext)();
      ctxRef.current = ctx;

      const analyser = ctx.createAnalyser();
      analyser.fftSize = 256;
      analyser.smoothingTimeConstant = 0.75;
      analyserRef.current = analyser;

      const source = ctx.createMediaStreamSource(stream);
      sourceRef.current = source;
      source.connect(analyser);

      const freqData = new Uint8Array(analyser.frequencyBinCount);

      const loop = () => {
        analyser.getByteFrequencyData(freqData);
        // Sample `bars` buckets evenly across the frequency spectrum
        const step = Math.floor(freqData.length / bars);
        const data = new Float32Array(bars);
        for (let i = 0; i < bars; i++) {
          data[i] = freqData[i * step] / 255; // normalise 0–1
        }
        setBarData(data);
        rafRef.current = requestAnimationFrame(loop);
      };
      rafRef.current = requestAnimationFrame(loop);
    } catch (e) {
      console.warn('AudioContext failed, falling back:', e);
    }

    return () => {
      cancelAnimationFrame(rafRef.current);
      sourceRef.current?.disconnect();
      ctxRef.current?.close().catch(() => {});
    };
  }, [stream, bars]);

  return barData;
}
