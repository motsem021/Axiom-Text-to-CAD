import * as THREE from "three";
import { gearShape } from "../gearShape.js";

export function createGear(reg, { teeth, outer, inner, depth, color, opacity }) {
  const group = new THREE.Group();
  const geo = reg.track(
    new THREE.ExtrudeGeometry(gearShape(teeth, outer, inner), { depth, bevelEnabled: false })
  );
  geo.translate(0, 0, -depth / 2); // center it on its own axis
  const edges = reg.track(new THREE.EdgesGeometry(geo));
  group.add(new THREE.LineSegments(edges, reg.lineMat(color, opacity)));
  return group;
}
