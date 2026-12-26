import { PALE, AMBER } from "../constants.js";
import { createGear } from "../objects/gear.js";
import { createTower } from "../objects/tower.js";
import { createTorus } from "../objects/torus.js";
import { createDimensionMarker } from "../objects/dimensionMarker.js";

const DIM_BASE_Y = -2.8;

export const landingScene = {
  create(reg) {
    return {
      gear: createGear(reg, { teeth: 16, outer: 2.2, inner: 1.85, depth: 0.7, color: PALE, opacity: 0.85 }),
      gear2: createGear(reg, { teeth: 9, outer: 1.0, inner: 0.8, depth: 0.5, color: AMBER, opacity: 0.9 }),
      tower: createTower(reg),
      torus: createTorus(reg),
      dim: createDimensionMarker(reg),
    };
  },

  layout({ gear, gear2, tower, torus, dim }, w, h) {
    const k = Math.min(1, w / h / 1.6);
    const s = 0.55 + 0.45 * k;

    gear.position.set(-6.2 * k - 0.8, 2.2, -2);
    gear.scale.setScalar(s);
    gear2.position.set(-6.2 * k + 2.4 * s, 0.4, -2);
    gear2.scale.setScalar(s);
    tower.position.x = 6 * k + 0.8;
    tower.scale.setScalar(s);
    torus.position.set(5.2 * k + 0.6, 3.1, -3);
    torus.scale.setScalar(s);
    dim.position.set(-4.6 * k - 0.4, DIM_BASE_Y, 0);
    dim.scale.setScalar(s);
  },

  animate({ gear, gear2, tower, torus, dim }, t) {
    gear.rotation.set(0.35, 0.5, t * 0.25);
    gear2.rotation.set(0.35, 0.5, -t * 0.25 * (16 / 9)); // 16 teeth vs 9 teeth
    tower.rotation.y = t * 0.3;
    torus.rotation.x = t * 0.35;
    torus.rotation.y = t * 0.2;
    dim.position.y = DIM_BASE_Y + Math.sin(t) * 0.12;
    dim.rotation.y = Math.sin(t * 0.4) * 0.5;
  },

  pose({ gear, gear2, tower, torus }) {
    gear.rotation.set(0.35, 0.5, 0.4);
    gear2.rotation.set(0.35, 0.5, 0.2);
    tower.rotation.y = 0.6;
    torus.rotation.set(0.8, 0.4, 0);
  },
};
