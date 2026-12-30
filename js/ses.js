// Bütün sesler anında üretilir. Yalnız kısa notalar; sürekli uğultu yok.
let c, out, mus, on = true, muz = true, song = null, next = 0, step = 0, hiz = 1;
const PENTA = [0, 2, 4, 7, 9], MIN = [0, 3, 5, 7, 10], f = m => 440 * 2 ** ((m - 69) / 12);
export function ses(a, b) { on = a; muz = b; if (out) out.gain.value = on ? .9 : 0; if (mus) mus.gain.value = muz ? .16 : 0; }
export function uyan() { if (!c) { try { c = new (window.AudioContext || window.webkitAudioContext)(); out = c.createGain(); mus = c.createGain(); const k = c.createDynamicsCompressor(); out.connect(k); mus.connect(k); k.connect(c.destination); ses(on, muz); } catch { return; } } if (c.state === 'suspended') c.resume(); }
function nota(fr, t, d, v, tip = 'sine', to, dst = out) { const o = c.createOscillator(), g = c.createGain(); o.type = tip; o.frequency.setValueAtTime(fr, t); if (to) o.frequency.exponentialRampToValueAtTime(to, t + d); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v, t + .006); g.gain.exponentialRampToValueAtTime(.0008, t + d); o.connect(g); g.connect(dst); o.start(t); o.stop(t + d + .02); }
let son = 0;
export const cal = {
  al(k) { if (!c || !on) return; const t = c.currentTime; if (t - son < .03) return; son = t; const m = 62 + PENTA[k % 5] + Math.min(2, k / 5 | 0) * 12; nota(f(m), t, .11, .2, 'triangle', f(m) * 1.02); nota(f(m + 12), t, .05, .07, 'square'); },
  ver(k) { if (!c || !on) return; const t = c.currentTime; if (t - son < .03) return; son = t; const m = 74 - PENTA[k % 5]; nota(f(m), t, .09, .17, 'triangle', f(m) * .97); },
  dilim(k) { if (!c || !on) return; const t = c.currentTime, m = 67 + PENTA[k % 5] + (k / 5 | 0) * 12; nota(f(m), t, .12, .2, 'triangle', f(m) * 1.015); nota(1900 + k * 90, t, .025, .06, 'square'); },
  tam(s) { if (!c || !on) return; const t = c.currentTime, k = 60 + Math.min(4, s - 1) * 2; nota(130, t, .16, .3, 'triangle', 65); [0, 4, 7, 12, 16].forEach((n, i) => { nota(f(k + 12 + n), t + .05 + i * .055, .34, .17, 'triangle'); nota(f(k + 24 + n), t + .05 + i * .055, .2, .05, 'sine'); }); },
  soguk() { if (!c || !on) return; nota(520, c.currentTime, .18, .08, 'sine', 330); },
  para(v) { if (!c || !on) return; const t = c.currentTime; for (let i = 0; i < Math.min(6, 2 + Math.log10(v + 1) * 1.4 | 0); i++) nota(f(79 + PENTA[i % 5] + (i > 4 ? 12 : 0)), t + i * .045, .13, .12, 'square'); },
  ode(k) { if (!c || !on) return; nota(240 + k * 26, c.currentTime, .05, .16, 'triangle'); },
  ac() { if (!c || !on) return; const t = c.currentTime; nota(150, t, .14, .32, 'triangle', 70);[0, 4, 7, 12, 16].forEach((n, i) => nota(f(67 + n), t + .08 + i * .06, .28, .16, 'triangle')); },
  zil() { if (!c || !on) return; const t = c.currentTime;[0, .16].forEach(q => { nota(1568, t + q, .3, .12, 'sine'); nota(2350, t + q, .2, .06, 'sine'); }); },
  kasa() { if (!c || !on) return; const t = c.currentTime; nota(1320, t, .05, .1, 'square'); nota(1980, t + .06, .16, .1, 'square'); },
  motor() { if (!c || !on) return; const t = c.currentTime; for (let i = 0; i < 8; i++) nota(80 + i * 9, t + i * .05, .05, .2, 'sawtooth', 60 + i * 9); },
  tik() { if (!c || !on) return; nota(980, c.currentTime, .06, .14, 'square'); },
  bitti() { if (!c || !on) return; const t = c.currentTime;[12, 7, 4, 0].forEach((n, i) => nota(f(60 + n), t + i * .12, .35, .2, 'triangle')); },
  zafer() { if (!c || !on) return; const t = c.currentTime;[0, 4, 7, 12, 7, 12, 16, 19, 24].forEach((n, i) => nota(f(60 + n), t + i * .1, .5, .18, 'triangle')); },
  satin() { if (!c || !on) return; const t = c.currentTime; nota(f(76), t, .1, .16, 'square'); nota(f(83), t + .07, .2, .16, 'square'); },
  yok() { if (!c || !on) return; nota(170, c.currentTime, .14, .16, 'triangle', 120); },
  dugme() { if (!c || !on) return; nota(420, c.currentTime, .07, .14, 'sine', 210); },
};
export function sarki(r, gece) { // tohumdan ezgi
  const dizi = gece ? MIN : PENTA, kok = 52 + (r() * 8 | 0), ak = [0, [3, 4, 2][r() * 3 | 0], [1, 5, 3][r() * 3 | 0], 4].map(x => x % 5), oz = Array.from({ length: 16 }, () => r() < .52 ? r() * 7 | 0 : -1); oz[0] = 2; song = { dizi, kok, ak, oz, bpm: 92 + r() * 34, tip: ['triangle', 'sine', 'triangle'][r() * 3 | 0] }; step = 0;
}
export const tempo = x => hiz = x;
export function vurus() { if (!c || !song || !muz || c.state !== 'running') return; const s = 60 / (song.bpm * hiz) / 4; if (next < c.currentTime - .3) next = c.currentTime + .05; while (next < c.currentTime + .12) { const b = step >> 4 & 3, i = step & 15, g = n => f(song.kok + song.dizi[((n % 5) + 5) % 5] + 12 * Math.floor(n / 5)); if (i % 8 === 0) nota(g(song.ak[b]) / 1, next, .5, .7, 'triangle', 0, mus); if (i % 8 === 4) { nota(g(song.ak[b] + 5), next, .2, .3, 'sine', 0, mus); nota(g(song.ak[b] + 7), next, .2, .3, 'sine', 0, mus); } const m = song.oz[(i + (b === 3 ? 5 : 0)) & 15]; if (m >= 0) nota(g(m + song.ak[b] % 3 + 10), next, .26, .42, song.tip, 0, mus); step++; next += s; } }
