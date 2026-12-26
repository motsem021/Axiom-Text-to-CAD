import * as THREE from "three";
import { createRegistry } from "./registry.js";
import { createFloorGrid } from "./objects/floorGrid.js";
import { createDust } from "./objects/dust.js";

export function createWorld(container, sceneDef) {
  const reg = createRegistry();

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(50, 1, 0.1, 100);
  camera.position.set(0, 1.5, 10);

  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.setClearColor(0x000000, 0);
  container.appendChild(renderer.domElement);

  const objects = sceneDef.create(reg);
  scene.add(createFloorGrid(reg), createDust(reg), ...Object.values(objects));

  function resize() {
    const w = container.clientWidth || 1;
    const h = container.clientHeight || 1;
    renderer.setSize(w, h, false);
    renderer.domElement.style.width = "100%";
    renderer.domElement.style.height = "100%";
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    sceneDef.layout(objects, w, h);
  }
  resize();

  const mouse = { x: 0, y: 0 };

  function frame(t, animate) {
    reg.setFade(animate ? Math.min(1, t / 3) : 1);

    if (animate) {
      sceneDef.animate(objects, t);
      // ease the camera toward the mouse instead of snapping
      camera.position.x += (mouse.x * 1.4 - camera.position.x) * 0.04;
      camera.position.y += (1.5 + mouse.y * 0.9 - camera.position.y) * 0.04;
    } else {
      sceneDef.pose(objects);
    }

    camera.lookAt(0, 0, 0);
    renderer.render(scene, camera);
  }

  return {
    resize,
    frame,
    mouse,
    dispose() {
      reg.dispose();
      renderer.dispose();
      renderer.domElement.remove();
    },
  };
}
