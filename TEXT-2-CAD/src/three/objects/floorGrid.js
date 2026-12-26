import * as THREE from "three";
import { GRID } from "../constants.js";

export function createFloorGrid(reg) {
  const grid = new THREE.GridHelper(60, 60, GRID, GRID);
  grid.position.y = -3.6;
  reg.track(grid.geometry);
  reg.fadeIn(grid.material, 0.22);
  return grid;
}
