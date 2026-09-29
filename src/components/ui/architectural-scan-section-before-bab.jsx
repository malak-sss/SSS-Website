import { useEffect, useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, PerspectiveCamera } from '@react-three/drei';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import * as THREE from 'three';

gsap.registerPlugin(ScrollTrigger);

const POINT_COUNT_DESKTOP = 1400;
const POINT_COUNT_MOBILE = 820;

function clamp01(value) {
  return Math.min(1, Math.max(0, value));
}

function smoothstep(edge0, edge1, value) {
  const x = clamp01((value - edge0) / (edge1 - edge0));
  return x * x * (3 - 2 * x);
}

function seededRandom(seed) {
  const x = Math.sin(seed * 12.9898) * 43758.5453;
  return x - Math.floor(x);
}

function archTopY(x) {
  const halfWidth = 0.56;
  const springY = -0.94;
  const rise = 0.72;
  const normalizedX = clamp01(Math.abs(x) / halfWidth);
  return springY + Math.sqrt(Math.max(0, 1 - normalizedX * normalizedX)) * rise;
}

function isInsideMainArch(x, y) {
  if (Math.abs(x) > 0.6 || y < -1.78 || y > -0.22) return false;
  if (y <= -0.94) return true;
  return y < archTopY(x);
}

function createArchPoint(seed) {
  const frontZ = 0.84;
  const mode = seededRandom(seed + 5);

  if (mode < 0.64) {
    const angle = Math.PI - seededRandom(seed + 17) * Math.PI;
    return [
      Math.cos(angle) * 0.58,
      -0.94 + Math.sin(angle) * 0.74,
      frontZ + (seededRandom(seed + 31) - 0.5) * 0.05,
    ];
  }

  const side = seededRandom(seed + 43) < 0.5 ? -1 : 1;
  return [
    side * 0.58,
    -1.72 + seededRandom(seed + 59) * 0.82,
    frontZ + (seededRandom(seed + 71) - 0.5) * 0.05,
  ];
}

function createPointCloud(count) {
  const start = new Float32Array(count * 3);
  const target = new Float32Array(count * 3);
  const color = new Float32Array(count * 3);

  for (let i = 0; i < count; i += 1) {
    const i3 = i * 3;
    const r1 = seededRandom(i + 3);
    const r2 = seededRandom(i + 17);
    const r3 = seededRandom(i + 41);

    start[i3] = (r1 - 0.5) * 7.2;
    start[i3 + 1] = (r2 - 0.5) * 4.4;
    start[i3 + 2] = (r3 - 0.5) * 3.8;

    // Bab Al Bahrain-inspired placeholder facade:
    // Replace this block later with sampled vertices from a .glb landmark,
    // LiDAR point cloud, or BIM-derived architectural scan data.
    const feature = seededRandom(i + 71);
    const frontZ = 0.84;
    const backZ = -0.52;
    let tx = 0;
    let ty = 0;
    let tz = frontZ;

    if (feature < 0.16) {
      [tx, ty, tz] = createArchPoint(i + 101);
    } else if (feature < 0.28) {
      const towerSide = seededRandom(i + 131) < 0.5 ? -1 : 1;
      const windowColumn = Math.floor(seededRandom(i + 149) * 2);
      const windowRow = Math.floor(seededRandom(i + 167) * 5);
      const edge = Math.floor(seededRandom(i + 181) * 4);
      const cx = towerSide * (1.53 + windowColumn * 0.3);
      const cy = -1.12 + windowRow * 0.5;
      const w = 0.18;
      const h = 0.22;

      if (edge === 0) {
        tx = cx - w;
        ty = cy + (seededRandom(i + 191) - 0.5) * h * 2;
      } else if (edge === 1) {
        tx = cx + w;
        ty = cy + (seededRandom(i + 193) - 0.5) * h * 2;
      } else if (edge === 2) {
        tx = cx + (seededRandom(i + 197) - 0.5) * w * 2;
        ty = cy - h;
      } else {
        tx = cx + (seededRandom(i + 199) - 0.5) * w * 2;
        ty = cy + h;
      }
      tz = frontZ + 0.04;
    } else if (feature < 0.38) {
      const parapetIndex = Math.floor(seededRandom(i + 211) * 10);
      tx = -2.08 + parapetIndex * 0.46 + (seededRandom(i + 223) - 0.5) * 0.22;
      ty = 1.48 + seededRandom(i + 227) * 0.32;
      tz = frontZ + (seededRandom(i + 229) - 0.5) * 0.08;
    } else if (feature < 0.74) {
      const region = seededRandom(i + 239);
      if (region < 0.3) {
        tx = -2.02 + seededRandom(i + 251) * 0.72;
        ty = -1.72 + seededRandom(i + 263) * 3.38;
      } else if (region < 0.6) {
        tx = 1.3 + seededRandom(i + 269) * 0.72;
        ty = -1.72 + seededRandom(i + 277) * 3.38;
      } else {
        tx = -1.28 + seededRandom(i + 281) * 2.56;
        ty = -1.72 + seededRandom(i + 283) * 2.94;
      }

      if (isInsideMainArch(tx, ty)) {
        [tx, ty, tz] = createArchPoint(i + 307);
      } else {
        tz = frontZ + (seededRandom(i + 311) - 0.5) * 0.09;
      }
    } else {
      const side = seededRandom(i + 331) < 0.5 ? -1 : 1;
      tx = side * (1.98 + seededRandom(i + 337) * 0.08);
      ty = -1.68 + seededRandom(i + 347) * 3.18;
      tz = backZ + seededRandom(i + 353) * (frontZ - backZ);
    }

    target[i3] = tx + (seededRandom(i + 367) - 0.5) * 0.035;
    target[i3 + 1] = ty + (seededRandom(i + 373) - 0.5) * 0.035;
    target[i3 + 2] = tz + (seededRandom(i + 379) - 0.5) * 0.035;

    color[i3] = 1;
    color[i3 + 1] = 1;
    color[i3 + 2] = 1;
  }

  return { start, target, color };
}

const BLUEPRINT_WIREFRAME = {
  // Tuning knobs:
  // Increase windowRows/windowColumns for more facade detail.
  // Lower guideOpacity or secondaryOpacity if the drawing feels too busy.
  // linewidth is ignored by some WebGL drivers, so hierarchy also uses color/opacity.
  windowRows: 4,
  wingWindowColumns: 2,
  centerWindowColumns: 3,
  primaryOpacity: 0.88,
  secondaryOpacity: 0.34,
  guideOpacity: 0.12,
  primaryLineWidth: 1.7,
  secondaryLineWidth: 1,
  guideLineWidth: 1,
};

function createLineGeometry(vertices) {
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(vertices, 3));
  return geometry;
}

function createBlueprintWireframeGeometries() {
  const primary = [];
  const secondary = [];
  const guide = [];
  const frontZ = 0.86;
  const backZ = -0.58;
  const recessZ = 0.5;

  const pushLine = (store, a, b) => store.push(...a, ...b);

  const pushRectZ = (store, x1, y1, x2, y2, z) => {
    pushLine(store, [x1, y1, z], [x2, y1, z]);
    pushLine(store, [x2, y1, z], [x2, y2, z]);
    pushLine(store, [x2, y2, z], [x1, y2, z]);
    pushLine(store, [x1, y2, z], [x1, y1, z]);
  };

  const pushCuboid = (store, { x1, x2, y1, y2, z1 = frontZ, z2 = backZ }) => {
    const rearStore = store === primary ? secondary : store;
    pushRectZ(store, x1, y1, x2, y2, z1);
    pushRectZ(rearStore, x1, y1, x2, y2, z2);
    [[x1, y1], [x2, y1], [x2, y2], [x1, y2]].forEach(([x, y]) => {
      pushLine(store, [x, y, z1], [x, y, z2]);
    });
  };

  const pushRecessedWindow = (cx, cy, width = 0.22, height = 0.3) => {
    const x1 = cx - width / 2;
    const x2 = cx + width / 2;
    const y1 = cy - height / 2;
    const y2 = cy + height / 2;
    const innerZ = frontZ - 0.16;

    pushRectZ(secondary, x1, y1, x2, y2, frontZ + 0.035);
    pushRectZ(guide, x1 + 0.035, y1 + 0.035, x2 - 0.035, y2 - 0.035, innerZ);
    [[x1, y1], [x2, y1], [x2, y2], [x1, y2]].forEach(([x, y]) => {
      pushLine(secondary, [x, y, frontZ + 0.035], [x, y, innerZ]);
    });
    pushLine(guide, [cx, y1, frontZ + 0.04], [cx, y2, frontZ + 0.04]);
    pushLine(guide, [x1, cy, frontZ + 0.04], [x2, cy, frontZ + 0.04]);
  };

  const pushArchCurve = (store, radiusX, radiusY, springY, z, segments = 42) => {
    const points = [];
    for (let i = 0; i <= segments; i += 1) {
      const angle = Math.PI - (i / segments) * Math.PI;
      points.push([Math.cos(angle) * radiusX, springY + Math.sin(angle) * radiusY, z]);
    }

    for (let i = 0; i < points.length - 1; i += 1) {
      pushLine(store, points[i], points[i + 1]);
    }
    return points;
  };

  const pushArchPortal = () => {
    const springY = -0.96;
    const frontOuter = pushArchCurve(primary, 0.78, 0.96, springY, frontZ + 0.07);
    const frontMiddle = pushArchCurve(primary, 0.63, 0.78, springY, frontZ + 0.08);
    const frontInner = pushArchCurve(primary, 0.47, 0.58, springY, frontZ + 0.09);
    const rearOuter = pushArchCurve(secondary, 0.78, 0.96, springY, recessZ);
    const rearMiddle = pushArchCurve(secondary, 0.63, 0.78, springY, recessZ + 0.025);
    const rearInner = pushArchCurve(guide, 0.47, 0.58, springY, recessZ + 0.05);

    [-0.78, 0.78].forEach((x) => {
      pushLine(primary, [x, -1.62, frontZ + 0.07], [x, springY, frontZ + 0.07]);
      pushLine(secondary, [x, -1.62, frontZ + 0.07], [x, -1.62, recessZ]);
    });
    [-0.63, 0.63].forEach((x) => {
      pushLine(primary, [x, -1.62, frontZ + 0.08], [x, springY, frontZ + 0.08]);
    });
    [-0.47, 0.47].forEach((x) => {
      pushLine(primary, [x, -1.62, frontZ + 0.09], [x, springY, frontZ + 0.09]);
      pushLine(guide, [x, -1.62, frontZ + 0.09], [x, -1.62, recessZ + 0.05]);
    });
    pushLine(primary, [-0.78, -1.62, frontZ + 0.07], [0.78, -1.62, frontZ + 0.07]);
    pushLine(primary, [-0.47, -1.62, frontZ + 0.09], [0.47, -1.62, frontZ + 0.09]);
    pushLine(secondary, [-0.78, -1.62, recessZ], [0.78, -1.62, recessZ]);
    pushLine(guide, [-0.47, -1.62, recessZ + 0.05], [0.47, -1.62, recessZ + 0.05]);

    [-0.78, 0.78].forEach((x) => pushLine(secondary, [x, -1.62, recessZ], [x, springY, recessZ]));
    [-0.47, 0.47].forEach((x) => pushLine(guide, [x, -1.62, recessZ + 0.05], [x, springY, recessZ + 0.05]));

    [0, 8, 16, 24, 34, 42].forEach((index) => {
      pushLine(secondary, frontOuter[index], rearOuter[index]);
      pushLine(secondary, frontMiddle[index], rearMiddle[index]);
      pushLine(guide, frontInner[index], rearInner[index]);
    });
  };

  const pushFacadeGrid = () => {
    [-1.45, -0.95, -0.45, 0.05, 0.55, 1.05, 1.42].forEach((y) => {
      pushLine(guide, [-2.08, y, frontZ + 0.018], [2.08, y, frontZ + 0.018]);
    });

    [-1.84, -1.52, -1.22, -0.82, -0.42, 0.42, 0.82, 1.22, 1.52, 1.84].forEach((x) => {
      pushLine(guide, [x, -1.58, frontZ + 0.02], [x, 1.42, frontZ + 0.02]);
    });
  };

  const pushDimensionGuides = () => {
    const z = frontZ + 0.1;
    pushLine(guide, [-2.36, -1.62, z], [-2.36, 1.82, z]);
    pushLine(guide, [-2.46, -1.62, z], [-2.26, -1.62, z]);
    pushLine(guide, [-2.46, 1.82, z], [-2.26, 1.82, z]);
    pushLine(guide, [-2.08, -1.96, z], [2.08, -1.96, z]);
    pushLine(guide, [-2.08, -2.06, z], [-2.08, -1.86, z]);
    pushLine(guide, [2.08, -2.06, z], [2.08, -1.86, z]);
    [-1.15, -0.58, 0, 0.58, 1.15].forEach((x) => {
      pushLine(guide, [x, -1.86, z], [x, -2.02, z]);
    });
  };

  const blocks = {
    center: { x1: -1.15, x2: 1.15, y1: -1.62, y2: 1.05, z1: frontZ, z2: backZ },
    leftWing: { x1: -2.08, x2: -1.15, y1: -1.62, y2: 1.42, z1: frontZ - 0.04, z2: -0.36 },
    rightWing: { x1: 1.15, x2: 2.08, y1: -1.62, y2: 1.42, z1: frontZ - 0.04, z2: -0.36 },
    raisedCenter: { x1: -0.82, x2: 0.82, y1: 1.05, y2: 1.46, z1: frontZ + 0.02, z2: -0.45 },
    roofSlab: { x1: -2.18, x2: 2.18, y1: 1.42, y2: 1.58, z1: frontZ + 0.02, z2: -0.48 },
  };

  Object.values(blocks).forEach((block) => pushCuboid(primary, block));

  [-1.92, -1.55, -0.72, 0, 0.72, 1.55, 1.92].forEach((x) => {
    pushCuboid(primary, { x1: x - 0.08, x2: x + 0.08, y1: 1.58, y2: 1.82, z1: frontZ + 0.02, z2: 0.2 });
  });

  pushFacadeGrid();
  pushArchPortal();

  const windowRows = Array.from({ length: BLUEPRINT_WIREFRAME.windowRows }, (_, row) => -1.1 + row * 0.52);
  const wingColumnOffsets = [1.76, 1.47].slice(0, BLUEPRINT_WIREFRAME.wingWindowColumns);
  [-1, 1].forEach((side) => {
    wingColumnOffsets.forEach((offset) => {
      windowRows.forEach((y) => pushRecessedWindow(side * offset, y, 0.2, 0.28));
    });
  });

  [-0.7, 0, 0.7].slice(0, BLUEPRINT_WIREFRAME.centerWindowColumns).forEach((x) => {
    [0.26, 0.72].forEach((y) => pushRecessedWindow(x, y, 0.22, 0.3));
  });

  [-1.62, -1.36, 1.36, 1.62].forEach((x) => {
    [-1.4, -0.78, -0.16, 0.46, 1.08].forEach((y) => {
      pushLine(secondary, [x - 0.16, y, frontZ + 0.055], [x + 0.16, y, frontZ + 0.055]);
    });
  });

  [-1.96, -1.42, -0.72, 0, 0.72, 1.42, 1.96].forEach((x) => {
    pushLine(secondary, [x - 0.16, -1.62, frontZ + 0.06], [x + 0.16, -1.44, frontZ + 0.06]);
    pushLine(secondary, [x + 0.16, -1.62, frontZ + 0.06], [x - 0.16, -1.44, frontZ + 0.06]);
  });

  [-2.08, -1.15, -0.82, 0.82, 1.15, 2.08].forEach((x) => {
    [1.05, 1.42, 1.58, 1.82].forEach((y) => {
      pushLine(secondary, [x, y, frontZ + 0.03], [x, y, backZ + 0.18]);
    });
  });

  pushDimensionGuides();

  return {
    primary: createLineGeometry(primary),
    secondary: createLineGeometry(secondary),
    guide: createLineGeometry(guide),
  };
}

function PointCloudBuilding({ progressRef }) {
  const pointsRef = useRef(null);
  const materialRef = useRef(null);
  const count = useMemo(() => {
    if (typeof window !== 'undefined' && window.matchMedia('(max-width: 760px)').matches) {
      return POINT_COUNT_MOBILE;
    }
    return POINT_COUNT_DESKTOP;
  }, []);
  const cloud = useMemo(() => createPointCloud(count), [count]);
  const positions = useMemo(() => new Float32Array(cloud.start), [cloud.start]);

  useFrame(({ clock }) => {
    if (!pointsRef.current || !materialRef.current) return;

    const progress = progressRef.current.value;
    const assemble = smoothstep(0.18, 0.58, progress);
    const digital = smoothstep(0.68, 0.96, progress);
    const pointFade = 1 - smoothstep(0.56, 0.78, progress);
    const time = clock.elapsedTime;

    for (let i = 0; i < count; i += 1) {
      const i3 = i * 3;
      const drift = (1 - assemble) * 0.09;
      const wave = Math.sin(time * 0.8 + i * 0.013) * drift;

      positions[i3] = THREE.MathUtils.lerp(cloud.start[i3], cloud.target[i3], assemble) + wave;
      positions[i3 + 1] = THREE.MathUtils.lerp(cloud.start[i3 + 1], cloud.target[i3 + 1], assemble);
      positions[i3 + 2] = THREE.MathUtils.lerp(cloud.start[i3 + 2], cloud.target[i3 + 2], assemble) - wave * 0.5;
    }

    pointsRef.current.geometry.attributes.position.needsUpdate = true;
    materialRef.current.opacity = 0.82 * pointFade;
    materialRef.current.size = THREE.MathUtils.lerp(0.035, 0.018, digital);
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        <bufferAttribute attach="attributes-color" args={[cloud.color, 3]} />
      </bufferGeometry>
      <pointsMaterial
        ref={materialRef}
        vertexColors
        transparent
        depthWrite={false}
        size={0.025}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

function WireframeBuilding({ progressRef }) {
  const groupRef = useRef(null);
  const primaryMaterialRef = useRef(null);
  const secondaryMaterialRef = useRef(null);
  const guideMaterialRef = useRef(null);
  const geometries = useMemo(() => createBlueprintWireframeGeometries(), []);

  useFrame(() => {
    if (!groupRef.current || !primaryMaterialRef.current || !secondaryMaterialRef.current || !guideMaterialRef.current) return;

    const progress = progressRef.current.value;
    const reveal = smoothstep(0.54, 0.86, progress);
    const detailReveal = smoothstep(0.6, 0.94, progress);
    const guideReveal = smoothstep(0.66, 0.98, progress);

    primaryMaterialRef.current.opacity = reveal * BLUEPRINT_WIREFRAME.primaryOpacity;
    secondaryMaterialRef.current.opacity = detailReveal * BLUEPRINT_WIREFRAME.secondaryOpacity;
    guideMaterialRef.current.opacity = guideReveal * BLUEPRINT_WIREFRAME.guideOpacity;
    groupRef.current.rotation.y = 0;
  });

  return (
    <group ref={groupRef}>
      <lineSegments geometry={geometries.primary}>
        <lineBasicMaterial
          ref={primaryMaterialRef}
          color="#f8fbff"
          transparent
          opacity={0}
          depthWrite={false}
          linewidth={BLUEPRINT_WIREFRAME.primaryLineWidth}
        />
      </lineSegments>
      <lineSegments geometry={geometries.secondary}>
        <lineBasicMaterial
          ref={secondaryMaterialRef}
          color="#c8d8e2"
          transparent
          opacity={0}
          depthWrite={false}
          linewidth={BLUEPRINT_WIREFRAME.secondaryLineWidth}
        />
      </lineSegments>
      <lineSegments geometry={geometries.guide}>
        <lineBasicMaterial
          ref={guideMaterialRef}
          color="#8ba9b9"
          transparent
          opacity={0}
          depthWrite={false}
          linewidth={BLUEPRINT_WIREFRAME.guideLineWidth}
        />
      </lineSegments>
    </group>
  );
}

function ScanBeam({ progressRef }) {
  const beamRef = useRef(null);
  const materialRef = useRef(null);

  useFrame(() => {
    if (!beamRef.current || !materialRef.current) return;

    const progress = progressRef.current.value;
    const beamProgress = smoothstep(0.42, 0.7, progress);
    const fadeOut = 1 - smoothstep(0.74, 0.9, progress);
    beamRef.current.position.x = THREE.MathUtils.lerp(-2.35, 2.35, beamProgress);
    materialRef.current.opacity = smoothstep(0.36, 0.48, progress) * fadeOut * 0.42;
  });

  return (
    <mesh ref={beamRef} position={[-2.35, 0, 0.18]}>
      <planeGeometry args={[0.11, 4.9]} />
      <meshBasicMaterial
        ref={materialRef}
        color="#b61e00"
        transparent
        opacity={0}
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </mesh>
  );
}

function ArchitecturalScene({ progressRef }) {
  const groupRef = useRef(null);

  useFrame(({ clock }) => {
    if (!groupRef.current) return;

    const progress = progressRef.current.value;
    const revealSpin = smoothstep(0.62, 0.94, progress) * Math.PI * 2;
    groupRef.current.rotation.y = -0.42 + progress * 0.22 + revealSpin + Math.sin(clock.elapsedTime * 0.24) * 0.025;
    groupRef.current.rotation.x = -0.05 + Math.sin(clock.elapsedTime * 0.18) * 0.018;
  });

  return (
    <>
      <PerspectiveCamera makeDefault position={[0.45, 0.35, 6.4]} fov={39} />
      <ambientLight intensity={0.45} />
      <pointLight position={[2.5, 2.5, 3]} intensity={1.5} color="#178bc6" />
      <Float speed={0.75} rotationIntensity={0.06} floatIntensity={0.08}>
        <group ref={groupRef} position={[2.15, -0.03, 0]} scale={0.84}>
          {/* Replace this procedural group with a loaded .glb building later.
              Suggested path: useGLTF('/models/your-building.glb') from drei,
              then keep ScanBeam and the point cloud as overlay layers. */}
          <PointCloudBuilding progressRef={progressRef} />
          <WireframeBuilding progressRef={progressRef} />
          <ScanBeam progressRef={progressRef} />
        </group>
      </Float>
    </>
  );
}

export default function ArchitecturalScanSection() {
  const sectionRef = useRef(null);
  const progressRef = useRef({ value: 0 });

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return undefined;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
      progressRef.current.value = 1;
      return undefined;
    }

    const tween = gsap.to(progressRef.current, {
      value: 1,
      ease: 'none',
      scrollTrigger: {
        trigger: section,
        start: 'top top',
        end: 'bottom bottom',
        scrub: 0.85,
      },
    });

    return () => {
      tween.scrollTrigger?.kill();
      tween.kill();
    };
  }, []);

  return (
    <section className="archviz-section" ref={sectionRef} id="digital-twin">
      <div className="archviz-sticky">
        <div className="archviz-canvas-wrap" aria-hidden="true">
          <Canvas
            className="archviz-canvas"
            dpr={[1, 1.5]}
            gl={{ alpha: true, antialias: true, powerPreference: 'high-performance' }}
          >
            <ArchitecturalScene progressRef={progressRef} />
          </Canvas>
        </div>

        <div className="archviz-copy">
          <div className="section-eyebrow">Digital Twin Preview</div>
          <h2 className="section-title archviz-title">
            From scan noise<br />
            <span className="dim">to structured intelligence.</span>
          </h2>
          <p>
            A procedural placeholder for reality capture, architectural visualization, and BIM-ready spatial data.
          </p>
          <div className="archviz-steps" aria-label="Scroll-driven visualization stages">
            <span>Point cloud</span>
            <span>Assembly</span>
            <span>Scan pass</span>
            <span>Digital twin</span>
          </div>
        </div>
      </div>
    </section>
  );
}
