// audio.js — WebAudio synth only, lazy context, all guarded.
let ac = null, muted = false, amb = null, ambTimer = 0;
export function setMuted(b) { muted = !!b; if (muted) stopAmbience(); }
export function isMuted() { return muted; }
function ctx() {
  try {
    if (!ac) ac = new (window.AudioContext || window.webkitAudioContext)();
    if (ac.state === 'suspended') ac.resume();
    return ac;
  } catch (e) { return null; }
}
function tone(freq, dur, type = 'sine', vol = 0.16, slideTo = null, delay = 0) {
  const a = ctx(); if (!a || muted) return;
  try {
    const t0 = a.currentTime + delay;
    const o = a.createOscillator(), g = a.createGain();
    o.type = type; o.frequency.setValueAtTime(freq, t0);
    if (slideTo) o.frequency.exponentialRampToValueAtTime(slideTo, t0 + dur);
    g.gain.setValueAtTime(vol, t0);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    o.connect(g).connect(a.destination); o.start(t0); o.stop(t0 + dur + 0.02);
  } catch (e) { /* ignore */ }
}
export function sfx(name, arg = 0) {
  if (muted) return;
  try {
    if (name === 'pop') tone(520, 0.12, 'sine', 0.18, 880);
    else if (name === 'chime') { const base = 660 * Math.pow(1.122, Math.min(arg, 8)); tone(base, 0.22, 'triangle', 0.18); tone(base * 1.5, 0.3, 'sine', 0.12, null, 0.07); }
    else if (name === 'thud') tone(140, 0.18, 'sine', 0.2, 70);
    else if (name === 'click') tone(760, 0.06, 'triangle', 0.1);
    else if (name === 'hint') { tone(1180, 0.16, 'sine', 0.1); tone(1560, 0.2, 'sine', 0.09, null, 0.1); }
    else if (name === 'stamp') { tone(180, 0.14, 'square', 0.12, 90); tone(880, 0.25, 'triangle', 0.14, null, 0.08); }
    else if (name === 'fanfare') [523, 659, 784, 1047].forEach((f, i) => tone(f, 0.32, 'triangle', 0.16, null, i * 0.13));
  } catch (e) { /* ignore */ }
}
export function startAmbience(sceneId) {
  stopAmbience();
  if (muted) return;
  const a = ctx(); if (!a) return;
  try {
    if (String(sceneId).includes('6') || String(sceneId).includes('malam') || String(sceneId).includes('hujan')) {
      const len = a.sampleRate * 2, buf = a.createBuffer(1, len, a.sampleRate), d = buf.getChannelData(0);
      let last = 0;
      for (let i = 0; i < len; i++) { const w = Math.random() * 2 - 1; last = (last + 0.04 * w) / 1.04; d[i] = last * 3.2; }
      const src = a.createBufferSource(); src.buffer = buf; src.loop = true;
      const f = a.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = 900;
      const g = a.createGain(); g.gain.value = 0.05;
      src.connect(f).connect(g).connect(a.destination); src.start();
      amb = { src, g };
    } else if (String(sceneId).includes('1') || String(sceneId).includes('dapur')) {
      const chirp = () => { if (!muted) { tone(2400 + Math.random() * 700, 0.09, 'sine', 0.035, 3100); tone(2700, 0.08, 'sine', 0.03, 2200, 0.13); } };
      chirp(); ambTimer = setInterval(chirp, 4200); amb = { timer: ambTimer };
    }
  } catch (e) { /* ignore */ }
}
export function stopAmbience() {
  try {
    if (ambTimer) clearInterval(ambTimer); ambTimer = 0;
    if (amb && amb.src) { amb.g.gain.value = 0; amb.src.stop(); }
  } catch (e) { /* ignore */ }
  amb = null;
}
