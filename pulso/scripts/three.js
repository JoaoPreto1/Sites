// Só as partes do three.js que o telemóvel e o relógio 3D usam (npm run vendor gera public/vendor/three.min.js)
export {
  WebGLRenderer, Scene, PerspectiveCamera, PlaneGeometry, SphereGeometry, CylinderGeometry, TubeGeometry, BufferGeometry, BufferAttribute,
  Mesh, Group, Points, PointsMaterial, MeshStandardMaterial, MeshBasicMaterial, CanvasTexture, DirectionalLight, AmbientLight, PointLight,
  Vector3, CatmullRomCurve3, SRGBColorSpace, AdditiveBlending,
} from 'three';
export { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
