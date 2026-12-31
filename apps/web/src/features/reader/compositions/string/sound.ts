/** A small piano string made of sine waves. Nothing is loaded, and nothing plays before a touch. */

type Ringing = { set: (detune: number) => void; stop: () => void };

const LA = 440;
const PARTIALS = [1, 0.42, 0.24, 0.12, 0.06];
/** A piano has three strings per note. When they disagree, the ear hears them beat. */
const UNISON = [0, 1, -0.6];

let audio: AudioContext | undefined;
let ringing: Ringing | undefined;

const cents = (detune: number, string: number) => detune * 62 + string * Math.abs(detune) * 11;

function partial(context: AudioContext, out: AudioNode, n: number, string: number, length: number) {
  const wave = context.createOscillator();
  const level = context.createGain();
  const now = context.currentTime;
  wave.frequency.value = LA * n * (1 + 0.0004 * n * n);
  level.gain.setValueAtTime(0, now);
  level.gain.linearRampToValueAtTime(((PARTIALS[n - 1] ?? 0) * 0.5) / UNISON.length, now + 0.006);
  level.gain.exponentialRampToValueAtTime(0.0001, now + length / Math.sqrt(n));
  wave.connect(level).connect(out);
  wave.start(now);
  wave.stop(now + length);
  return { wave, string };
}

export function strike(detune: number, volume: number): void {
  if (typeof AudioContext === "undefined") return;
  audio ??= new AudioContext();
  const context = audio;
  void context.resume();
  ringing?.stop();
  const out = context.createGain();
  out.gain.value = volume;
  out.connect(context.destination);
  const waves = PARTIALS.flatMap((_, i) => UNISON.map((s) => partial(context, out, i + 1, s, 4.2)));
  ringing = {
    set: (d) =>
      waves.forEach(({ wave, string }) =>
        wave.detune.setTargetAtTime(cents(d, string), context.currentTime, 0.02),
      ),
    stop: () => out.gain.setTargetAtTime(0, context.currentTime, 0.04),
  };
  waves.forEach(({ wave, string }) => (wave.detune.value = cents(detune, string)));
}

/** The pitch follows the key while the note still rings. */
export function retune(detune: number): void {
  ringing?.set(detune);
}
