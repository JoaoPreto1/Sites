// Só as partes do three.js que o tabuleiro usa (npm run vendor gera public/vendor/three.min.js)
export {
  WebGLRenderer, Scene, PerspectiveCamera, PMREMGenerator, Group, Mesh, Vector2, Vector3, Shape, SplineCurve,
  LatheGeometry, BoxGeometry, SphereGeometry, PlaneGeometry, ExtrudeGeometry,
  MeshStandardMaterial, MeshPhysicalMaterial, ShadowMaterial, DirectionalLight,
  PCFShadowMap, ACESFilmicToneMapping, DoubleSide,
} from 'three';
export { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
