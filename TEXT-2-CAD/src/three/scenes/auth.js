import { PALE, AMBER } from "../constants.js";
import { createGear } from "../objects/gear.js";
import { createTorus } from "../objects/torus.js";
import { createCube } from "../objects/cube.js";

const CUBE_BASE_Y = -1.5;

export const authScene = {
  create(reg) {
    return {
      gear: createGear(reg, { teeth: 12, outer: 1.7, inner: 1.4, depth: 0.55, color: PALE, opacity: 0.85 }),
      gear2: createGear(reg, { teeth: 7, outer: 1.0, inner: 0.8, depth: 0.45, color: AMBER, opacity: 0.9 }),
      cube: createCube(reg, { size: 1.7, color: AMBER, opacity: 0.85 }),
      torus: createTorus(reg),
    };
  },

  layout({ gear, gear2, cube, torus }, w, h) {
    const k = Math.min(1, w / h / 1.6);
    const s = 0.5 + 0.5 * k;

    gear.position.set(-6 * k - 0.9, -1.4, -2);
    gear.scale.setScalar(s);
    gear2.position.set(-6 * k - 0.9 + 2.2 * s, -1.4 + 1.7 * s, -2);
    gear2.scale.setScalar(s);
    cube.position.set(5.8 * k + 0.9, CUBE_BASE_Y, -1);
    cube.scale.setScalar(s);
    torus.position.set(5.2 * k + 0.7, 2.9, -3);
    torus.scale.setScalar(s * 0.8);
  },

  animate({ gear, gear2, cube, torus }, t) {
    gear.rotation.set(0.35, 0.5, t * 0.22);
    gear2.rotation.set(0.35, 0.5, -t * 0.22 * (12 / 7)); // 12 teeth vs 7 teeth
    cube.rotation.set(t * 0.3, t * 0.4, 0);
    cube.children[1].rotation.y = -t * 0.9;
    cube.position.y = CUBE_BASE_Y + Math.sin(t * 0.9) * 0.15;
    torus.rotation.x = t * 0.35;
    torus.rotation.y = t * 0.2;
  },

  pose({ gear, gear2, cube, torus }) {
    gear.rotation.set(0.35, 0.5, 0.4);
    gear2.rotation.set(0.35, 0.5, 0.2);
    cube.rotation.set(0.6, 0.8, 0);
    torus.rotation.set(0.8, 0.4, 0);
  },
};
