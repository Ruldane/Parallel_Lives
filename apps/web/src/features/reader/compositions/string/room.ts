import { THREADS, type Shape } from "../../../../art/note";
import type { Side } from "../../../../domain/types";
import { retune, strike } from "./sound";

export type Frame = Shape & { turns: Record<Side, number> };
type Listener = (frame: Frame) => void;

const WAIT = 1500;
const GLIDE = 1700;
/** After this much rotation the threads have changed places and the drawing is the same. */
const STEP = (2 * Math.PI) / THREADS;
const still = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
const other = (side: Side): Side => (side === "A" ? "B" : "A");
const ease = (t: number) => t * t * (3 - 2 * t);

/**
 * One string held by two keys. When a reader turns theirs, the other key brings the note back a moment later.
 * Alone, the reader sees the string move by itself. Side by side, they see the second key.
 */
export class Room {
  private listeners = new Set<Listener>();
  private frame: Frame;
  private clock = 0;
  private waiting = 0;
  private glide?: { side: Side; from: number; to: number; start: number };

  constructor(private readonly base: number) {
    this.frame = { detune: base, energy: 0, phase: 0, turns: { A: 0, B: 0 } };
  }

  join(listener: Listener): () => void {
    this.listeners.add(listener);
    listener(this.frame);
    return () => this.listeners.delete(listener);
  }

  /** A volume of 0 moves the string without a sound. */
  pluck(volume: number, energy = 1): void {
    if (volume) strike(this.frame.detune, volume);
    if (still()) return;
    this.frame.energy = Math.max(this.frame.energy, energy);
    this.run();
  }

  turn(side: Side, value: number): void {
    clearTimeout(this.waiting);
    this.glide = undefined;
    if (this.frame.energy < 0.12) this.pluck(0.32, 0.55);
    this.place(side, Math.max(-1, Math.min(1, value)));
    this.emit();
    this.waiting = window.setTimeout(() => this.answer(other(side)), WAIT);
  }

  private answer(side: Side): void {
    const to = -this.frame.turns[other(side)];
    if (Math.abs(to - this.frame.turns[side]) < 0.02) return;
    if (still()) {
      this.place(side, to);
      return this.emit();
    }
    this.glide = { side, from: this.frame.turns[side], to, start: performance.now() };
    this.pluck(0.14, 0.7);
  }

  private place(side: Side, value: number): void {
    this.frame.turns[side] = value;
    this.frame.detune = this.base + this.frame.turns.A + this.frame.turns.B;
    retune(this.frame.detune);
  }

  private emit(): void {
    this.listeners.forEach((listener) => listener(this.frame));
  }

  private run(): void {
    if (this.clock) return;
    let last = performance.now();
    const step = (now: number) => {
      const seconds = Math.min(0.05, (now - last) / 1000);
      last = now;
      this.move(now, seconds);
      this.emit();
      const alive = this.listeners.size > 0 && (this.glide || this.frame.energy > 0.012);
      this.clock = alive ? requestAnimationFrame(step) : 0;
    };
    this.clock = requestAnimationFrame(step);
  }

  /** The string always comes to rest on the drawing that is printed. */
  private settle(seconds: number): void {
    const rest = Math.round(this.frame.phase / STEP) * STEP;
    this.frame.phase += (rest - this.frame.phase) * Math.min(1, seconds * 3);
  }

  private move(now: number, seconds: number): void {
    this.frame.energy *= Math.exp(-seconds * 1.05);
    this.frame.phase += seconds * 7.5 * this.frame.energy;
    if (this.frame.energy < 0.25) this.settle(seconds);
    if (!this.glide) return;
    const { side, from, to, start } = this.glide;
    const t = Math.min(1, (now - start) / GLIDE);
    this.place(side, from + (to - from) * ease(t));
    if (t === 1) this.glide = undefined;
  }
}
