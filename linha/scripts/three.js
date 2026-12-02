// Só as partes do three.js que o tecido 3D usa (npm run vendor gera public/vendor/three.min.js)
export {
  WebGLRenderer, Scene, PerspectiveCamera, PlaneGeometry, Mesh, MeshPhysicalMaterial, MeshStandardMaterial,
  CanvasTexture, DirectionalLight, AmbientLight, Color, Vector2, Vector3, Raycaster,
  SRGBColorSpace, RepeatWrapping, DoubleSide, ACESFilmicToneMapping,
} from 'three';
