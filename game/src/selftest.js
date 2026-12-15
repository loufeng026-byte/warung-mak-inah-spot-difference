// selftest.js — ?selftest=1 assertions, result in title + #selftest.
import { SCENES } from './scenes.js';
import { G, newRun, startScene, clickPanel, useHint, loadProgress, saveProgress, progress } from './state.js';
import { paintDapur } from './paint-dapur.js';
import { paintWarungPagi, paintWarungMalam } from './paint-warung.js';
import { paintGerobak } from './paint-gerobak.js';
import { paintKebun } from './paint-kebun.js';
import { paintRuangTamu } from './paint-ruangtamu.js';

export function runSelfTests() {
  let pass = 0, total = 0; const fails = [];
  const ok = (cond, name) => { total++; if (cond) pass++; else fails.push(name); };
  try {
    const counts = SCENES.map((s) => s.diffs.length);
    ok(SCENES.length === 6, '6 scenes');
    ok(counts.reduce((a, b) => a + b, 0) === 42, 'total 42 diffs: ' + counts);
    ok(JSON.stringify(counts) === JSON.stringify([5, 6, 7, 7, 8, 9]), 'counts 5,6,7,7,8,9: ' + counts);
    for (const s of SCENES) {
      for (const d of s.diffs) {
        ok(d.x >= 0 && d.x <= 596 && d.y >= 0 && d.y <= 500, `diff in bounds ${s.id || ''}/${d.id}`);
        ok((d.x2 ?? d.x) >= 0 && (d.x2 ?? d.x) <= 596 && (d.y2 ?? d.y) >= 0 && (d.y2 ?? d.y) <= 500, `diff2 in bounds ${d.id}`);
      }
      ok(s.diffs.some((d) => d.id === s.lostId), 'lostId exists ' + (s.id || ''));
    }
    // state simulation
    newRun('cerita'); startScene(0); G.screen = 'play';
    const d0 = SCENES[0].diffs[0];
    ok(clickPanel('L', d0.x, d0.y).type !== 'miss' && G.found.has(d0.id), 'click diff finds');
    // empty corner: find a point far from all diffs
    let corner = null;
    outer: for (const [cx, cy] of [[8, 8], [588, 8], [8, 492], [588, 492], [298, 8], [298, 492]]) {
      if (SCENES[0].diffs.every((d) => Math.hypot(cx - d.x, cy - d.y) > (d.r ?? 38) + 6)) { corner = [cx, cy]; break outer; }
    }
    ok(!!corner && clickPanel('L', corner[0], corner[1]).type === 'miss', 'empty corner misses');
    const hint = useHint();
    ok(!!hint && !G.found.has(hint.id), 'hint returns unfound');
    // painter smoke test, both variants
    const painters = [paintDapur, paintWarungPagi, paintGerobak, paintKebun, paintRuangTamu, paintWarungMalam];
    SCENES.forEach((s, i) => {
      for (const variant of [new Set(), new Set(s.diffs.map((d) => d.id))]) {
        const c = document.createElement('canvas'); c.width = 596; c.height = 500;
        let threw = false;
        try { painters[i](c.getContext('2d'), variant, 1.5); } catch (e) { threw = true; }
        ok(!threw, `painter ${i} variant ${variant.size}`);
      }
    });
    // progress roundtrip
    const before = progress.unlocked;
    progress.unlocked = 4; saveProgress(); loadProgress();
    ok(progress.unlocked === 4, 'progress roundtrip');
    progress.unlocked = before; saveProgress();
  } catch (e) { fails.push('exception: ' + e.message); }
  const msg = fails.length ? `SELFTEST FAIL ${pass}/${total} ${fails.join('; ')}` : `SELFTEST PASS ${pass}/${total}`;
  document.title = msg;
  const el = document.getElementById('selftest');
  if (el) el.textContent = msg;
  return msg;
}
