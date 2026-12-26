import * as THREE from "three";

export function gearShape(teeth, outer, inner) {
  const shape = new THREE.Shape();
  const step = (Math.PI * 2) / teeth;

  for (let i = 0; i < teeth; i++) {
    const a = i * step;
    const pts = [
      [inner, a],
      [outer, a + step * 0.15],
      [outer, a + step * 0.35],
      [inner, a + step * 0.5],
    ];
    pts.forEach(([r, ang], j) => {
      const x = Math.cos(ang) * r;
      const y = Math.sin(ang) * r;
      if (i === 0 && j === 0) shape.moveTo(x, y);
      else shape.lineTo(x, y);
    });
  }
  shape.closePath();

  const hole = new THREE.Path();
  hole.absarc(0, 0, inner * 0.35, 0, Math.PI * 2, true);
  shape.holes.push(hole);
  return shape;
}
