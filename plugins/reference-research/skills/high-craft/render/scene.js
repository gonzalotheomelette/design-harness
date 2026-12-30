import * as T from 'three';
import { WebGLPathTracer, DenoiseMaterial } from 'three-gpu-pathtracer';
import { FullScreenQuad } from 'three/examples/jsm/postprocessing/Pass.js';

const q = window.CFG;
await document.fonts.load('500 40px "Cormorant Garamond"');

// Seeded, so every state of the scene is identical apart from what you change.
let seed = 7;
const rand = () => (seed = (seed * 16807) % 2147483647) / 2147483647;

const scene = new T.Scene();
const mat = o => new T.MeshPhysicalMaterial(o);
const add = (geometry, material, x = 0, y = 0, z = 0) => {
  const m = new T.Mesh(geometry, material);
  m.position.set(x, y, z);
  scene.add(m);
  return m;
};
const texture = (w, h, draw) => {
  const c = Object.assign(document.createElement('canvas'), { width: w, height: h });
  draw(c.getContext('2d'), w, h);
  const t = new T.CanvasTexture(c);
  t.colorSpace = T.SRGBColorSpace;
  t.anisotropy = 8;
  return t;
};

// ---- materials
const oak = texture(2048, 512, (g, w, h) => {
  g.fillStyle = '#c9ae8a';
  g.fillRect(0, 0, w, h);
  g.strokeStyle = '#6d4c2c';
  for (let i = 0; i < 900; i++) {
    const y = rand() * h, a = rand() * 3, p = rand() * 6;
    g.globalAlpha = 0.03 + rand() * 0.09;
    g.lineWidth = 0.5 + rand() * 1.8;
    g.beginPath();
    for (let x = 0; x <= w; x += 32) g.lineTo(x, y + Math.sin(x / 420 + p) * a * 2 + Math.sin(x / 130 + p * 2) * a * 0.5);
    g.stroke();
  }
});
const label = texture(1100, 520, (g, w, h) => {
  g.fillStyle = '#f3f1e8';
  g.fillRect(0, 0, w, h);
  g.fillStyle = '#3a2f22';
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  g.font = '500 170px "Cormorant Garamond"';
  g.fillText('Honey', w / 2, h / 2);
});

// ---- the object. Units are centimetres. An outline of [radius, height] is turned into a solid.
const turned = points => new T.LatheGeometry(points.map(([r, y]) => new T.Vector2(r, y)), 96);
const R = 4;
add(turned([[0.001, 0.4], [3.4, 0.2], [3.9, 0.5], [R, 1], [R, 8], [3.8, 8.8], [3.2, 9.5], [3.1, 10.6], [0.001, 10.6]]),
  mat({ color: '#fff', transmission: 1, ior: 1.5, roughness: 0.045, attenuationColor: '#e8dcc0', attenuationDistance: 20 }));
add(turned([[0.001, 0.8], [3.3, 0.8], [3.5, 1.2], [3.5, 8], [3.2, 8.6], [0.001, 8.6]]), mat({ color: '#a8691c', roughness: 0.9 }));
add(turned([[3.3, 9.6], [3.45, 9.7], [3.45, 11], [3.3, 11.2], [0.001, 11.2]]), mat({ color: '#bda371', metalness: 0.35, roughness: 0.38, side: T.DoubleSide }));
const wrap = 2.2;
add(new T.CylinderGeometry(R + 0.05, R + 0.05, 4.1, 64, 1, true, -wrap / 2, wrap), mat({ map: label, roughness: 0.72, side: T.DoubleSide }), 0, 4.5);

// ---- where it stands
add(new T.BoxGeometry(34, 1.6, 20), mat({ map: oak, roughness: 0.62 }), 0, -0.6);
add(new T.BoxGeometry(400, 1, 400), mat({ color: '#d8d2c6', roughness: 1 }), 0, -1.9);

// ---- light: a pale sky, and one large soft light from the side
const sky = new Float32Array(64 * 32 * 4);
for (let j = 0; j < 32; j++) for (let i = 0; i < 64; i++) {
  const b = 1.15 * (1 - j / 31) + 0.2;
  sky.set([b, b * 0.985, b * 0.95, 1], (j * 64 + i) * 4);
}
const env = new T.DataTexture(sky, 64, 32, T.RGBAFormat, T.FloatType);
env.mapping = T.EquirectangularReflectionMapping;
env.needsUpdate = true;
scene.environment = scene.background = env;
scene.environmentIntensity = q.warm ? 0.4 : 0.6;
const lamp = new T.RectAreaLight(q.warm ? '#ffc484' : '#fff3e2', q.warm ? 13 : 9, 30, 40);
lamp.position.set(-45, 50, 30);
lamp.lookAt(0, 4, 0);
scene.add(lamp);

// ---- camera: a long lens keeps objects from bending at the edges
const camera = new T.PerspectiveCamera(12, q.w / q.h, 1, 2000);
camera.position.set(0, 34, 105);
camera.lookAt(0, 4.6, 0);
if (q.crop) camera.setViewOffset(q.w, q.h, 0, 0, q.crop, q.h);
camera.updateProjectionMatrix();
camera.updateMatrixWorld();

const renderer = new T.WebGLRenderer({ preserveDrawingBuffer: true });
renderer.setSize(q.crop ?? q.w, q.h, false);
renderer.toneMapping = T.ACESFilmicToneMapping;
document.body.append(renderer.domElement);

const tracer = new WebGLPathTracer(renderer);
Object.assign(tracer, { bounces: 9, transmissiveBounces: 12, filterGlossyFactor: 0.4, minSamples: 0, fadeDuration: 0, rasterizeScene: false });
tracer.tiles.set(3, 2);
tracer.setScene(scene, camera);

(function step() {
  if (tracer.samples < q.s) {
    tracer.renderSample();
    return requestAnimationFrame(step);
  }
  const clean = new DenoiseMaterial({ map: tracer.target.texture, sigma: 3, threshold: 0.09, kSigma: 1.5, blending: T.NoBlending });
  renderer.setRenderTarget(null);
  new FullScreenQuad(clean).render(renderer);
  window.DONE = true;
})();
