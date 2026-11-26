import { mkdirSync, writeFileSync } from 'node:fs';
import { pitch, pitchLength, namesPizzaAndTopping } from './pizza.ts';

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });

// The gate wants 1-200 characters of clean single-line UTF-8 text.
const n = pitchLength();
if (n < 1 || n > 200) {
  throw new Error(`pitch is ${n} characters, outside the 1-200 gate`);
}
if (pitch !== pitch.trim() || /[\r\n\u2028\u2029]/.test(pitch)) {
  throw new Error('pitch must be a single trimmed line');
}
if (/[\u0000-\u001f\u007f]/.test(pitch)) {
  throw new Error('pitch must carry no control characters');
}
if (!namesPizzaAndTopping()) {
  throw new Error('pitch must name pizza and a topping');
}
// Self-imposed punchiness ceiling: a pitch that runs long stops being a pitch.
if (n > 150) {
  throw new Error('pitch runs long; keep the turn inside one breath');
}
// The surprise is the email that still expects an answer; do not edit it out.
if (!/reply/i.test(pitch)) {
  throw new Error('pitch must keep its expecting-a-reply turn');
}

writeFileSync(`${outDir}/entry.txt`, pitch, 'utf8');
