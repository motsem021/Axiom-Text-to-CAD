import * as THREE from "three";
import { PALE } from "../constants.js";

export function createDust(reg, count = 160) {
  const arr = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    arr[i * 3] = (Math.random() - 0.5) * 24;
    arr[i * 3 + 1] = (Math.random() - 0.5) * 12;
    arr[i * 3 + 2] = (Math.random() - 0.5) * 14 - 2;
  }
  const geo = reg.track(new THREE.BufferGeometry());
  geo.setAttribute("position", new THREE.BufferAttribute(arr, 3));
  const mat = reg.fadeIn(new THREE.PointsMaterial({ color: PALE, size: 0.04 }), 0.6);
  return new THREE.Points(geo, mat);
}
