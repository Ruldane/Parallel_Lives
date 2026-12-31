// The reader walks in front of a wall of pleated pictures. Each one turns by its own angle.
import { createContext, use } from "react";
import type { Sheet } from "../../art/pleats/Sheet";

/** A step to the side is worth this part of the window. */
const REACH = 0.55;

export class Wall {
  private readonly visible = new Set<Sheet>();
  private readonly sheets = new Map<Element, Sheet>();
  private readonly watcher: IntersectionObserver;
  private place = 0.5;
  private readonly drifts = matchMedia("(hover: none) and (prefers-reduced-motion: no-preference)").matches;

  constructor() {
    this.watcher = new IntersectionObserver((entries) => entries.forEach((entry) => this.notice(entry)), {
      rootMargin: "120px",
    });
  }

  hang(sheet: Sheet): () => void {
    this.sheets.set(sheet.canvas, sheet);
    this.watcher.observe(sheet.canvas);
    return () => {
      this.watcher.unobserve(sheet.canvas);
      this.sheets.delete(sheet.canvas);
      this.visible.delete(sheet);
      sheet.release();
    };
  }

  /** The reader stands at `place`, from 0 (left edge of the window) to 1 (right edge). */
  stand(place: number): void {
    this.place = place;
    this.turn();
  }

  readonly turn = (): void => {
    for (const sheet of this.visible) sheet.look(this.viewOf(sheet.canvas));
  };

  private notice({ target, isIntersecting }: IntersectionObserverEntry): void {
    const sheet = this.sheets.get(target);
    if (!sheet) return;
    if (!isIntersecting) {
      this.visible.delete(sheet);
      sheet.release();
      return;
    }
    this.visible.add(sheet);
    sheet.refit();
    sheet.look(this.viewOf(sheet.canvas), 60);
  }

  /** On a phone there is no pointer: a picture turns as it climbs the screen. */
  private viewOf(canvas: HTMLCanvasElement): number {
    const box = canvas.getBoundingClientRect();
    const aside = this.place - (box.left + box.width / 2) / innerWidth;
    const climbed = this.drifts ? 0.5 - (box.top + box.height / 2) / innerHeight : 0;
    return Math.min(1, Math.max(0, 0.5 + aside / REACH + climbed * 1.3));
  }
}

export const OnWall = createContext<Wall | null>(null);

export function useWall(): Wall {
  const wall = use(OnWall);
  if (!wall) throw new Error("useWall needs OnWall");
  return wall;
}
