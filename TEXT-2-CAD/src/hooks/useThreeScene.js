import { useEffect, useRef } from "react";
import { createWorld } from "../three/createWorld.js";


export default function useThreeScene(rootRef, sceneDef) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const root = rootRef.current;
    const box = canvasRef.current;
    if (!root || !box) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const world = createWorld(box, sceneDef);
    let raf = 0;
    const start = performance.now();

    const loop = (now) => {
      world.frame((now - start) / 1000, true);
      raf = requestAnimationFrame(loop);
    };
    if (reduce) world.frame(0, false);
    else raf = requestAnimationFrame(loop);

    const onMove = (e) => {
      const r = root.getBoundingClientRect();
      const x = e.clientX - r.left;
      const y = e.clientY - r.top;
      root.style.setProperty("--mx", `${x}px`);
      root.style.setProperty("--my", `${y}px`);
      world.mouse.x = (x / r.width) * 2 - 1;
      world.mouse.y = -((y / r.height) * 2 - 1);
    };
    root.addEventListener("pointermove", onMove);

    const ro = new ResizeObserver(() => {
      world.resize();
      if (reduce) world.frame(0, false);
    });
    ro.observe(box);

    return () => {
      cancelAnimationFrame(raf);
      root.removeEventListener("pointermove", onMove);
      ro.disconnect();
      world.dispose();
    };
  }, [rootRef, sceneDef]);

  return canvasRef;
}
