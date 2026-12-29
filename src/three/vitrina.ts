import * as THREE from "three";

// El mueble en 3D usa como piel la foto real del trabajo, proyectada desde el
// mismo punto en que se sacó. Hay dos versiones de esa foto: ropero-despues.webp
// (la original) y ropero-antes.webp (recreación: los vidrios pasan a ser paneles
// de madera). Al final del recorrido la cámara queda en ese punto y se ve la foto.

export type VitrinaScene = {
  setProgress: (value: number) => void;
  setVisible: (visible: boolean) => void;
  dispose: () => void;
};

// Cámara de la foto, calculada a partir de las esquinas de las puertas.
// Unidades aproximadas en metros; el frente del mueble está en z = 0.
const PHOTO = { width: 1185, height: 1580, cx: 600, cy: 800, focal: 1193.37 };
const PHOTO_ROTATION = [0.953472, -0.086026, -0.288948, 0.020536, 0.974731, -0.222434, 0.300782, 0.206151, 0.931146];
const PHOTO_POSITION = new THREE.Vector3(0.70159, 1.35754, 1.76541);

const LEFT = -0.8839;
const RIGHT = 0.8786;
const FLOOR = -0.2;
const CORNICE_Y = 1.7457;
const TOP = 1.9134;
const OUT = 0.071;
const WALL = -0.547;

// Contorno de cada vidrio, medido sobre la foto
const OPENINGS: number[][][] = [[[-0.7713, 1.5987], [-0.7354, 1.6113], [-0.7096, 1.6361], [-0.6904, 1.6501], [-0.6542, 1.6492], [-0.6381, 1.6697], [-0.6203, 1.6787], [-0.5946, 1.6789], [-0.5693, 1.668], [-0.5513, 1.6501], [-0.5285, 1.6475], [-0.502, 1.635], [-0.47, 1.6111], [-0.4456, 1.599], [-0.4418, 0.0767], [-0.7514, 0.0848], [-0.7654, 0.0965]],
  [[-0.2522, 1.5929], [-0.2213, 1.6105], [-0.1943, 1.6283], [-0.1644, 1.6439], [-0.1387, 1.6438], [-0.1292, 1.6382], [-0.1043, 1.66], [-0.072, 1.6762], [-0.033, 1.6841], [0.003, 1.6851], [0.0478, 1.682], [0.082, 1.6747], [0.1032, 1.6664], [0.1189, 1.6518], [0.1351, 1.6413], [0.1575, 1.6482], [0.1851, 1.6474], [0.2085, 1.6362], [0.2282, 1.6185], [0.2437, 1.6055], [0.2685, 1.5969], [0.2722, 0.0911], [-0.2571, 0.0823], [-0.2676, 0.0955]],
  [[0.4356, 1.6006], [0.4501, 1.6081], [0.4649, 1.6234], [0.4793, 1.6346], [0.495, 1.6456], [0.5116, 1.6498], [0.5374, 1.6502], [0.5415, 1.6509], [0.5527, 1.6622], [0.5693, 1.6765], [0.5895, 1.6851], [0.6157, 1.6851], [0.635, 1.6785], [0.6527, 1.6647], [0.6639, 1.6481], [0.6794, 1.6509], [0.7035, 1.65], [0.7223, 1.6412], [0.7397, 1.6288], [0.7557, 1.6129], [0.7767, 1.5989], [0.7769, 0.0941], [0.4458, 0.0874], [0.4365, 0.0994]]];

const VERTEX = /* glsl */ `
  uniform mat4 photoMatrix;
  varying vec4 vPhoto;
  varying vec3 vWorld;
  void main() {
    vWorld = position;
    vPhoto = photoMatrix * vec4(position, 1.0);
    gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.0);
  }
`;

const FRAGMENT = /* glsl */ `
  uniform sampler2D before;
  uniform sampler2D after;
  uniform sampler2D room;
  uniform sampler2D mask;
  uniform float cut;
  uniform float glow;
  uniform float orbit;
  uniform float fade;
  uniform int kind; // 0 ambiente, 1 mueble, 2 panel de madera, 3 detrás del vidrio
  varying vec4 vPhoto;
  varying vec3 vWorld;

  void main() {
    vec2 uv = vPhoto.xy / vPhoto.w * 0.5 + 0.5;
    vec3 color;
    if (kind == 0) {
      float behind = smoothstep(0.02, 0.35, texture2D(mask, uv).r) * smoothstep(0.004, 0.03, orbit);
      color = mix(texture2D(after, uv).rgb, texture2D(room, uv).rgb, behind);
    } else {
      // El borde del corte ondula apenas, como una viruta que se levanta
      float edge = cut + sin(vWorld.y * 21.0) * 0.004 + sin(vWorld.y * 57.0) * 0.002;
      float d = vWorld.x - edge;
      if (kind == 2 && d < 0.0) discard;
      color = kind == 3 ? texture2D(after, uv).rgb
            : kind == 2 ? texture2D(before, uv).rgb
            : mix(texture2D(after, uv).rgb, texture2D(before, uv).rgb, smoothstep(-0.004, 0.004, d));
      float line = exp(-abs(d) * 150.0);
      float warm = d < 0.0 ? exp(d * 9.0) : exp(-d * 45.0);
      color += (vec3(1.0, 0.72, 0.36) * line * 0.7 + color * vec3(1.0, 0.66, 0.3) * warm * 0.55) * glow;
    }
    gl_FragColor = vec4(color * fade, 1.0);
  }
`;

const smooth = (x: number, a: number, b: number) => THREE.MathUtils.smoothstep(x, a, b);

function quad(points: number[][]) {
  // Subdividido para que la proyección de la foto no se deforme
  const n = 12;
  const [a, b, c, d] = points.map((p) => new THREE.Vector3(...p));
  const pos: number[] = [];
  const index: number[] = [];
  for (let j = 0; j <= n; j++) {
    for (let i = 0; i <= n; i++) {
      const low = a.clone().lerp(b, i / n);
      const high = d.clone().lerp(c, i / n);
      low.lerp(high, j / n);
      pos.push(low.x, low.y, low.z);
      if (i < n && j < n) {
        const k = j * (n + 1) + i;
        index.push(k, k + 1, k + n + 2, k, k + n + 2, k + n + 1);
      }
    }
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
  geo.setIndex(index);
  return geo;
}

export async function createVitrina(canvas: HTMLCanvasElement): Promise<VitrinaScene> {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
  renderer.setClearColor("#1c1917");

  const loader = new THREE.TextureLoader();
  const files = ["ropero-antes", "ropero-despues", "ropero-fondo", "ropero-mascara"];
  let textures: THREE.Texture[];
  try {
    textures = await Promise.all(files.map((name) => loader.loadAsync(`/images/${name}.webp`)));
  } catch (error) {
    renderer.dispose();
    throw error;
  }
  textures.forEach((t) => {
    t.wrapS = t.wrapT = THREE.MirroredRepeatWrapping;
    t.anisotropy = 4;
  });

  // ---------- Cámara ----------
  const near = 0.05;
  const far = 20;
  const camera = new THREE.PerspectiveCamera();
  const f = PHOTO.focal;
  camera.projectionMatrix.set(
    (2 * f) / PHOTO.width, 0, 1 - (2 * PHOTO.cx) / PHOTO.width, 0,
    0, (2 * f) / PHOTO.height, (2 * PHOTO.cy) / PHOTO.height - 1, 0,
    0, 0, -(far + near) / (far - near), (-2 * far * near) / (far - near),
    0, 0, -1, 0,
  );
  camera.projectionMatrixInverse.copy(camera.projectionMatrix).invert();
  const r = PHOTO_ROTATION;
  const photoPose = new THREE.Quaternion().setFromRotationMatrix(
    new THREE.Matrix4().set(r[0], r[3], r[6], 0, r[1], r[4], r[7], 0, r[2], r[5], r[8], 0, 0, 0, 0, 1),
  );
  const pivot = new THREE.Vector3(0.12, 0.85, -0.1);
  const placeCamera = (yaw: number, pitch: number) => {
    const turn = new THREE.Quaternion().setFromEuler(new THREE.Euler(pitch, yaw, 0, "YXZ"));
    const closer = 1 - Math.min(Math.abs(yaw) * 0.42, 0.13);
    camera.position.copy(PHOTO_POSITION).sub(pivot).multiplyScalar(closer).applyQuaternion(turn).add(pivot);
    camera.quaternion.copy(turn).multiply(photoPose);
    camera.updateMatrixWorld();
  };
  placeCamera(0, 0);
  const photoMatrix = camera.projectionMatrix.clone().multiply(camera.matrixWorldInverse);

  // ---------- Escena ----------
  const shared = {
    photoMatrix: { value: photoMatrix },
    before: { value: textures[0] },
    after: { value: textures[1] },
    room: { value: textures[2] },
    mask: { value: textures[3] },
    cut: { value: -2 },
    glow: { value: 0 },
    orbit: { value: 0 },
    fade: { value: 0 },
  };
  const scene = new THREE.Scene();
  const add = (geometry: THREE.BufferGeometry, kind: number) => {
    const mesh = new THREE.Mesh(
      geometry,
      new THREE.ShaderMaterial({
        vertexShader: VERTEX,
        fragmentShader: FRAGMENT,
        uniforms: { ...shared, kind: { value: kind } },
        side: THREE.DoubleSide,
      }),
    );
    mesh.frustumCulled = false;
    scene.add(mesh);
  };

  // Pared y piso
  add(quad([[-4, FLOOR, WALL], [3.4, FLOOR, WALL], [3.4, 4, WALL], [-4, 4, WALL]]), 0);
  add(quad([[-4, FLOOR, 1.3], [3.4, FLOOR, 1.3], [3.4, FLOOR, WALL], [-4, FLOOR, WALL]]), 0);

  // Frente con los huecos de las puertas
  const front = new THREE.Shape([
    new THREE.Vector2(LEFT, FLOOR),
    new THREE.Vector2(RIGHT, FLOOR),
    new THREE.Vector2(RIGHT, CORNICE_Y),
    new THREE.Vector2(LEFT, CORNICE_Y),
  ]);
  OPENINGS.forEach((outline) => {
    const points = outline.map(([x, y]) => new THREE.Vector2(x, y));
    front.holes.push(new THREE.Path(points));
    const panel = new THREE.ShapeGeometry(new THREE.Shape(points));
    panel.translate(0, 0, -0.006);
    add(panel, 2);
    // Canto interior de la puerta
    outline.forEach(([x, y], i) => {
      const [x2, y2] = outline[(i + 1) % outline.length];
      add(quad([[x, y, 0], [x2, y2, 0], [x2, y2, -0.022], [x, y, -0.022]]), 1);
    });
  });
  add(new THREE.ShapeGeometry(front), 1);
  add(quad([[LEFT, 0, -0.09], [RIGHT, 0, -0.09], [RIGHT, CORNICE_Y, -0.09], [LEFT, CORNICE_Y, -0.09]]), 3);

  // Laterales y cornisa
  add(quad([[RIGHT, FLOOR, 0], [RIGHT, FLOOR, WALL], [RIGHT, CORNICE_Y, WALL], [RIGHT, CORNICE_Y, 0]]), 1);
  add(quad([[LEFT, FLOOR, WALL], [LEFT, FLOOR, 0], [LEFT, CORNICE_Y, 0], [LEFT, CORNICE_Y, WALL]]), 1);
  add(quad([[LEFT, CORNICE_Y, 0], [RIGHT, CORNICE_Y, 0], [RIGHT + OUT, TOP, OUT], [LEFT - OUT, TOP, OUT]]), 1);
  add(quad([[RIGHT, CORNICE_Y, 0], [RIGHT, CORNICE_Y, WALL], [RIGHT + OUT, TOP, WALL], [RIGHT + OUT, TOP, OUT]]), 1);
  add(quad([[LEFT, CORNICE_Y, WALL], [LEFT, CORNICE_Y, 0], [LEFT - OUT, TOP, OUT], [LEFT - OUT, TOP, WALL]]), 1);

  // ---------- Virutas ----------
  scene.add(new THREE.HemisphereLight("#dfe3ff", "#7a5230", 2.2));
  const sun = new THREE.DirectionalLight("#fff1dc", 2.4);
  sun.position.set(3, 3, 2.5);
  scene.add(sun);
  const COUNT = 220;
  const chips = new THREE.InstancedMesh(
    new THREE.TorusGeometry(0.0105, 0.0032, 5, 12, 4.6),
    new THREE.MeshStandardMaterial({ color: "#d9a066", roughness: 0.85 }),
    COUNT,
  );
  chips.frustumCulled = false;
  scene.add(chips);
  const parts = Array.from({ length: COUNT }, () => ({
    p: new THREE.Vector3(0, -9, 0),
    v: new THREE.Vector3(),
    r: new THREE.Euler(),
    size: 1,
    life: 0,
  }));
  const dummy = new THREE.Object3D();
  let next = 0;

  // ---------- Movimiento ----------
  let target = 0;
  let current = 0;
  let glow = 0;
  let fade = 0;
  let dragYaw = 0;
  let dragPitch = 0;
  let yaw = -0.2;
  let pitch = 0;
  let grab: { x: number; y: number } | null = null;
  let frame = 0;
  let last = 0;

  const resize = () => {
    const w = canvas.clientWidth;
    const h = canvas.clientHeight;
    if (!w || !h) return;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(w, h, false);
  };

  const tick = (now: number) => {
    frame = requestAnimationFrame(tick);
    const dt = Math.min((now - last) / 1000, 0.05);
    last = now;
    const ease = (speed: number) => 1 - Math.exp(-dt * speed);

    const previous = current;
    current += (target - current) * ease(9);
    if (Math.abs(target - current) < 0.0004) current = target;
    const speed = Math.abs(current - previous) / Math.max(dt, 0.001);
    const x = LEFT - 0.12 + current * (RIGHT - LEFT + 0.24);
    const inside = x > LEFT && x < RIGHT;

    // Arranca de costado y termina exactamente donde se sacó la foto
    if (!grab) {
      dragYaw += -dragYaw * ease(2.2);
      dragPitch += -dragPitch * ease(2.2);
    }
    const base = -0.2 * (1 - smooth(current, 0.05, 1));
    yaw += (THREE.MathUtils.clamp(base + dragYaw, -0.24, 0.1) - yaw) * ease(7);
    pitch += (dragPitch - pitch) * ease(7);
    if (Math.abs(yaw) + Math.abs(pitch) < 0.0004) yaw = pitch = 0;
    placeCamera(yaw, pitch);

    glow += ((inside ? Math.min(0.35 + speed * 3, 1) : 0) - glow) * ease(7);
    fade += (1 - fade) * ease(3);
    shared.cut.value = current >= 1 ? 9 : current <= 0 ? -9 : x;
    shared.glow.value = glow;
    shared.orbit.value = Math.abs(yaw) + Math.abs(pitch);
    shared.fade.value = fade > 0.995 ? 1 : fade;

    if (inside && speed > 0.03) {
      for (let i = 0; i < 4; i++) {
        const s = parts[next++ % COUNT];
        s.p.set(x, FLOOR + 0.15 + Math.random() * 1.85, 0.015);
        s.v.set((Math.random() - 0.25) * 0.55, Math.random() * 0.6, 0.12 + Math.random() * 0.4);
        s.size = 0.5 + Math.random();
        s.life = 2.2;
      }
    }
    parts.forEach((s, i) => {
      if (s.life > 0) {
        s.life -= dt;
        s.v.y -= 2.6 * dt;
        s.p.addScaledVector(s.v, dt);
        if (s.p.y < FLOOR + 0.006) {
          s.p.y = FLOOR + 0.006;
          s.v.set(0, 0, 0);
        } else {
          s.r.x += dt * 6;
          s.r.y += dt * 4;
        }
      }
      dummy.position.copy(s.p);
      dummy.rotation.copy(s.r);
      dummy.scale.setScalar(THREE.MathUtils.clamp(s.life * 2, 0, 1) * s.size);
      dummy.updateMatrix();
      chips.setMatrixAt(i, dummy.matrix);
    });
    chips.instanceMatrix.needsUpdate = true;
    renderer.render(scene, camera);
  };

  const down = (e: PointerEvent) => {
    grab = { x: e.clientX, y: e.clientY };
    canvas.setPointerCapture(e.pointerId);
  };
  const move = (e: PointerEvent) => {
    if (!grab) return;
    dragYaw = THREE.MathUtils.clamp(dragYaw - (e.clientX - grab.x) * 0.0012, -0.14, 0.3);
    if (e.pointerType === "mouse") {
      dragPitch = THREE.MathUtils.clamp(dragPitch - (e.clientY - grab.y) * 0.0008, -0.07, 0.07);
    }
    grab = { x: e.clientX, y: e.clientY };
  };
  const up = () => {
    grab = null;
  };
  canvas.addEventListener("pointerdown", down);
  canvas.addEventListener("pointermove", move);
  canvas.addEventListener("pointerup", up);
  canvas.addEventListener("pointercancel", up);
  const observer = new ResizeObserver(resize);
  observer.observe(canvas);
  resize();

  return {
    setProgress: (value) => {
      target = THREE.MathUtils.clamp(value, 0, 1);
    },
    setVisible: (visible) => {
      cancelAnimationFrame(frame);
      if (visible) {
        last = performance.now();
        frame = requestAnimationFrame(tick);
      }
    },
    dispose: () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      canvas.removeEventListener("pointerdown", down);
      canvas.removeEventListener("pointermove", move);
      canvas.removeEventListener("pointerup", up);
      canvas.removeEventListener("pointercancel", up);
      scene.traverse((o) => {
        if (o instanceof THREE.Mesh) {
          o.geometry.dispose();
          (o.material as THREE.Material).dispose();
        }
      });
      textures.forEach((t) => t.dispose());
      renderer.dispose();
    },
  };
}
