import * as THREE from "three";
import { PALE } from "../constants.js";

export function createTorus(reg) {
  const geo = reg.track(new THREE.TorusGeometry(1.3, 0.38, 12, 36));
  const wire = reg.track(new THREE.WireframeGeometry(geo));
  return new THREE.LineSegments(wire, reg.lineMat(PALE, 0.5));
}
