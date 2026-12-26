import * as THREE from "three";

export function createCube(reg, { size, color, opacity }) {
  const group = new THREE.Group();
  [size, size * 0.5].forEach((s) => {
    const box = reg.track(new THREE.BoxGeometry(s, s, s));
    const edges = reg.track(new THREE.EdgesGeometry(box));
    group.add(new THREE.LineSegments(edges, reg.lineMat(color, opacity)));
  });
  return group;
}
