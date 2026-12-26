import * as THREE from "three";

export function createRegistry() {
  const geos = [];
  const fades = []; // [material, targetOpacity]

  return {
    track(geo) {
      geos.push(geo);
      return geo;
    },


    lineMat(color, opacity) {
      const m = new THREE.LineBasicMaterial({ color, transparent: true, opacity: 0 });
      fades.push([m, opacity]);
      return m;
    },

    fadeIn(material, opacity) {
      material.transparent = true;
      material.opacity = 0;
      fades.push([material, opacity]);
      return material;
    },

    setFade(amount) {
      fades.forEach(([m, o]) => (m.opacity = o * amount));
    },

    dispose() {
      geos.forEach((g) => g.dispose());
      fades.forEach(([m]) => m.dispose());
    },
  };
}
