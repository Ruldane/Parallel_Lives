import { useEffect, useState } from "react";
import { Wall } from "./wall";

/** The slider goes a little beyond both ends of the wall, so every picture can turn completely. */
const fromSlider = (place: number) => (place / 100) * 2 - 0.5;

/** The wall follows the mouse, or the slider for a keyboard and a finger. */
export function useWalk() {
  const [wall] = useState(() => new Wall());
  const [place, setPlace] = useState(50);

  useEffect(() => {
    const calm = matchMedia("(prefers-reduced-motion: reduce)");
    const follow = (event: PointerEvent) => {
      if (event.pointerType === "mouse" && !calm.matches) wall.stand(event.clientX / innerWidth);
    };
    window.addEventListener("pointermove", follow, { passive: true });
    window.addEventListener("scroll", wall.turn, { passive: true });
    return () => {
      window.removeEventListener("pointermove", follow);
      window.removeEventListener("scroll", wall.turn);
    };
  }, [wall]);

  const walk = (next: number) => {
    setPlace(next);
    wall.stand(fromSlider(next));
  };
  return { wall, place, walk };
}
