import { SIDES, type Side } from "../../domain/types";
import { pleatCount, rightFace } from "./geometry";

export type Print = (context: CanvasRenderingContext2D, side: Side, width: number, height: number) => void;
type Faces = Record<Side, HTMLCanvasElement>;
type Strip = { from: number; to: number; start: number; end: number };
type Options = { pleat: number; density?: number; onView?: (view: number) => void };

const calm = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

/** One sheet of pleated paper on a canvas. It turns only when somebody moves. */
export class Sheet {
  private faces: Faces | null = null;
  private shown: number[] = [];
  private view = 0.5;
  private target = 0.5;
  private speed = 9;
  private frame = 0;
  private last = 0;

  constructor(
    readonly canvas: HTMLCanvasElement,
    private print: Print,
    private readonly options: Options,
  ) {}

  /** Prints both pictures again, for a new size or a new drawing. */
  refit(print = this.print): void {
    this.print = print;
    const { clientWidth: width, clientHeight: height } = this.canvas;
    if (!width || !height) return;
    const ratio = Math.min(devicePixelRatio, this.options.density ?? 2);
    this.canvas.width = Math.round(width * ratio);
    this.canvas.height = Math.round(height * ratio);
    this.faces = Object.fromEntries(SIDES.map((side) => [side, this.printed(side, width, height)])) as Faces;
    this.shown = [];
    this.draw();
  }

  /** Gives the memory back while nobody can see the sheet. */
  release(): void {
    cancelAnimationFrame(this.frame);
    this.frame = 0;
    this.faces = null;
    this.canvas.width = this.canvas.height = 0;
  }

  look(target: number, speed = 9): void {
    this.target = target;
    this.speed = speed;
    if (target === this.view && !this.frame) return;
    if (calm() || !this.faces) {
      this.view = target;
      this.draw();
    } else if (!this.frame) {
      this.last = performance.now();
      this.frame = requestAnimationFrame(this.step);
    }
  }

  private readonly step = (now: number) => {
    const passed = Math.min(0.05, (now - this.last) / 1000);
    this.last = now;
    this.view += (this.target - this.view) * (1 - Math.exp(-this.speed * passed));
    const settled = Math.abs(this.target - this.view) < 0.0008;
    if (settled) this.view = this.target;
    this.draw();
    this.frame = settled ? 0 : requestAnimationFrame(this.step);
  };

  private printed(side: Side, width: number, height: number): HTMLCanvasElement {
    const page = document.createElement("canvas");
    page.width = this.canvas.width;
    page.height = this.canvas.height;
    const context = page.getContext("2d");
    if (!context) return page;
    context.scale(page.width / width, page.height / height);
    this.print(context, side, width, height);
    return page;
  }

  /** Only the pleats that turned are drawn again. Most of them are flat and stay as they are. */
  private draw(): void {
    this.options.onView?.(this.view);
    const context = this.canvas.getContext("2d");
    if (!this.faces || !context) return;
    const { width, height } = this.canvas;
    const count = pleatCount(this.canvas.clientWidth, this.options.pleat);
    for (let i = 0; i < count; i++) {
      const right = rightFace(this.view, (i + 0.5) / count);
      if (this.shown[i] === right) continue;
      this.shown[i] = right;
      const from = Math.round((i * width) / count);
      const to = Math.round(((i + 1) * width) / count);
      const ridge = from + (1 - right) * (to - from);
      context.setTransform(1, 0, 0, 1, 0, 0);
      context.clearRect(from, 0, to - from, height);
      this.face(context, "A", { from, to, start: from, end: ridge });
      this.face(context, "B", { from, to, start: ridge, end: to });
    }
  }

  /** One face of a pleat: a strip of its picture, squeezed by the angle and lower at the ridge. */
  private face(context: CanvasRenderingContext2D, side: Side, { from, to, start, end }: Strip): void {
    const pleat = to - from;
    const open = (end - start) / pleat;
    if (open < 0.004 || !this.faces) return;
    const rises = side === "A";
    const drop = pleat * 0.3 * Math.sqrt(open * (2 - open)) * Math.min(1, 3 * (1 - open) + 0.05);
    context.setTransform(open, (rises ? drop : -drop) / pleat, 0, 1, start, rises ? 0 : drop);
    const { height } = this.canvas;
    const tall = height - pleat * 0.34;
    const under = rises && open < 1 ? Math.min(0.6 / open, (to - end) / open) : 0;
    context.drawImage(this.faces[side], from, 0, pleat, height, 0, 0, pleat + under, tall);
    const shade = (rises ? 0 : 0.05) + 0.2 * (1 - open);
    if (shade > 0.01) {
      context.fillStyle = `rgba(27, 26, 34, ${shade.toFixed(3)})`;
      context.fillRect(0, 0, pleat, tall);
    }
    if (rises && open < 0.98) return;
    context.fillStyle = "rgba(27, 26, 34, 0.1)";
    context.fillRect(pleat - 1 / open, 0, 1 / open, tall);
  }
}
