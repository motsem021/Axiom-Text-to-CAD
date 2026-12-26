import * as THREE from "three";
import { AMBER } from "../constants.js";

export function createDimensionMarker(reg) {
  const group = new THREE.Group();
  const pts = [-2, 0, 0, 2, 0, 0, -2, -0.3, 0, -2, 0.3, 0, 2, -0.3, 0, 2, 0.3, 0];
  const geo = reg.track(new THREE.BufferGeometry());
  geo.setAttribute("position", new THREE.Float32BufferAttribute(pts, 3));
  group.add(new THREE.LineSegments(geo, reg.lineMat(AMBER, 0.8)));
  return group;
}
