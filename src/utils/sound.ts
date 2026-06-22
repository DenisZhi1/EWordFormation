export function playTone(enabled: boolean, kind: 'click' | 'success' | 'error' | 'reward' = 'click') {
  if (!enabled || typeof AudioContext === 'undefined') return;
  const context = new AudioContext();
  const oscillator = context.createOscillator();
  const gain = context.createGain();
  const frequencies = { click: 360, success: 620, error: 160, reward: 880 };
  oscillator.frequency.value = frequencies[kind];
  oscillator.type = kind === 'error' ? 'sawtooth' : 'sine';
  gain.gain.setValueAtTime(0.06, context.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.001, context.currentTime + 0.12);
  oscillator.connect(gain).connect(context.destination);
  oscillator.start();
  oscillator.stop(context.currentTime + 0.12);
  oscillator.addEventListener('ended', () => context.close());
}
