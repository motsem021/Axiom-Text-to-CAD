import * as THREE from "three";
import { PALE, AMBER } from "../constants.js";

const FLOORS = 6;

export function createTower(reg) {
  const tower = new THREE.Group();

  for (let i = 0; i < FLOORS; i++) {
    const s = 1 - i * 0.07;
    const box = reg.track(new THREE.BoxGeometry(2 * s, 0.7, 2 * s));
    const floor = new THREE.LineSegments(reg.track(new THREE.EdgesGeometry(box)), reg.lineMat(PALE, 0.85));
    floor.position.y = i * 0.8;
    tower.add(floor);
  }

  const roofGeo = reg.track(new THREE.ConeGeometry(1.1, 1.2, 4));
  const roof = new THREE.LineSegments(reg.track(new THREE.EdgesGeometry(roofGeo)), reg.lineMat(AMBER, 0.9));
  roof.position.y = (FLOORS - 1) * 0.8 + 1.0;
  roof.rotation.y = Math.PI / 4;
  tower.add(roof);

  tower.position.y = -2.2;
  return tower;
}
