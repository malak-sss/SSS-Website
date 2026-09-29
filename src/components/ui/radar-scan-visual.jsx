import { useEffect, useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { PerspectiveCamera } from '@react-three/drei';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import * as THREE from 'three';

gsap.registerPlugin(ScrollTrigger);

const GPR_VISUAL = {
  // Higher = the blue scan line travels across the slab faster.
  scanSpeed: 0.72,
  // Higher = denser surface grid.
  gridDensity: 18,
  // Higher = more visible geological contour lines.
  layerOpacity: 0.82,
  // Higher = brighter orange hyperbola.
  anomalyVisibility: 0.95,
  // Higher = brighter white/blue blueprint lines.
  lineBrightness: 0.86,
  // Lower = fewer points/line segments on small screens.
  mobileQuality: 0.62,

  // Slab composition. This is intentionally wide and low, like the reference.
  slabWidth: 5.9,
  slabDepth: 2.75,
  slabHeight: 2.15,
  contourRows: 18,
  surfacePointCount: 190,
};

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

function getQuality() {
  if (typeof window !== 'undefined' && window.matchMedia('(max-width: 760px)').matches) {
    return GPR_VISUAL.mobileQuality;
  }

  return 1;
}

function getScanProgress(progress) {
  return clamp01((progress - 0.12) / (0.68 / GPR_VISUAL.scanSpeed));
}

function createLineGeometry(vertices) {
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(vertices, 3));
  return geometry;
}

function addLine(vertices, a, b) {
  vertices.push(...a, ...b);
}

function createBoxEdgesGeometry(width, height, depth) {
  const vertices = [];
  const x1 = -width / 2;
  const x2 = width / 2;
  const z1 = -depth / 2;
  const z2 = depth / 2;
  const yTop = 0;
  const yBottom = -height;

  const c = {
    backLeftTop: [x1, yTop, z1],
    backRightTop: [x2, yTop, z1],
    frontLeftTop: [x1, yTop, z2],
    frontRightTop: [x2, yTop, z2],
    backLeftBottom: [x1, yBottom, z1],
    backRightBottom: [x2, yBottom, z1],
    frontLeftBottom: [x1, yBottom, z2],
    frontRightBottom: [x2, yBottom, z2],
  };

  [
    [c.backLeftTop, c.backRightTop],
    [c.backRightTop, c.frontRightTop],
    [c.frontRightTop, c.frontLeftTop],
    [c.frontLeftTop, c.backLeftTop],
    [c.backLeftBottom, c.backRightBottom],
    [c.backRightBottom, c.frontRightBottom],
    [c.frontRightBottom, c.frontLeftBottom],
    [c.frontLeftBottom, c.backLeftBottom],
    [c.backLeftTop, c.backLeftBottom],
    [c.backRightTop, c.backRightBottom],
    [c.frontLeftTop, c.frontLeftBottom],
    [c.frontRightTop, c.frontRightBottom],
  ].forEach(([a, b]) => addLine(vertices, a, b));

  return createLineGeometry(vertices);
}

function createTopGridGeometry(density) {
  const vertices = [];
  const width = GPR_VISUAL.slabWidth;
  const depth = GPR_VISUAL.slabDepth;
  const xMin = -width / 2;
  const xMax = width / 2;
  const zMin = -depth / 2;
  const zMax = depth / 2;
  const y = 0.018;

  for (let i = 0; i <= density; i += 1) {
    const t = i / density;
    const x = THREE.MathUtils.lerp(xMin, xMax, t);
    const z = THREE.MathUtils.lerp(zMin, zMax, t);
    addLine(vertices, [x, y, zMin], [x, y, zMax]);
    addLine(vertices, [xMin, y, z], [xMax, y, z]);
  }

  return createLineGeometry(vertices);
}

function contourY(row, t, seed) {
  const height = GPR_VISUAL.slabHeight;
  const base = THREE.MathUtils.lerp(-0.34, -height + 0.18, row / (GPR_VISUAL.contourRows - 1));
  const waveA = Math.sin(t * Math.PI * 2.1 + seed) * (0.035 + row * 0.002);
  const waveB = Math.sin(t * Math.PI * 5.3 + seed * 0.45) * 0.018;
  const drift = Math.sin((row * 0.7) + t * Math.PI) * 0.018;
  return base + waveA + waveB + drift;
}

function createContourGeometries(quality = 1) {
  const major = [];
  const minor = [];
  const side = [];
  const width = GPR_VISUAL.slabWidth;
  const depth = GPR_VISUAL.slabDepth;
  const frontZ = depth / 2 + 0.018;
  const leftX = -width / 2 - 0.018;
  const segments = Math.max(58, Math.floor(116 * quality));

  for (let row = 0; row < GPR_VISUAL.contourRows; row += 1) {
    const target = row % 4 === 0 ? major : minor;
    const seed = row * 1.73 + 2.4;

    for (let i = 0; i < segments; i += 1) {
      const t1 = i / segments;
      const t2 = (i + 1) / segments;
      const x1 = THREE.MathUtils.lerp(-width / 2 + 0.04, width / 2 - 0.04, t1);
      const x2 = THREE.MathUtils.lerp(-width / 2 + 0.04, width / 2 - 0.04, t2);
      addLine(target, [x1, contourY(row, t1, seed), frontZ], [x2, contourY(row, t2, seed), frontZ]);
    }

    if (row % 3 === 0) {
      for (let i = 0; i < Math.floor(segments * 0.42); i += 1) {
        const t1 = i / Math.floor(segments * 0.42);
        const t2 = (i + 1) / Math.floor(segments * 0.42);
        const z1 = THREE.MathUtils.lerp(-depth / 2 + 0.04, depth / 2 - 0.04, t1);
        const z2 = THREE.MathUtils.lerp(-depth / 2 + 0.04, depth / 2 - 0.04, t2);
        const y1 = contourY(row, t1 * 0.72, seed + 0.6);
        const y2 = contourY(row, t2 * 0.72, seed + 0.6);
        addLine(side, [leftX, y1, z1], [leftX, y2, z2]);
      }
    }
  }

  return {
    major: createLineGeometry(major),
    minor: createLineGeometry(minor),
    side: createLineGeometry(side),
  };
}

function createSurfacePointCloud(count, quality = 1) {
  const particleCount = Math.max(70, Math.floor(count * quality));
  const positions = new Float32Array(particleCount * 3);
  const width = GPR_VISUAL.slabWidth;
  const depth = GPR_VISUAL.slabDepth;

  for (let i = 0; i < particleCount; i += 1) {
    const i3 = i * 3;
    positions[i3] = THREE.MathUtils.lerp(-width / 2 + 0.08, width / 2 - 0.08, seededRandom(i + 8));
    positions[i3 + 1] = 0.031;
    positions[i3 + 2] = THREE.MathUtils.lerp(-depth / 2 + 0.08, depth / 2 - 0.08, seededRandom(i + 26));
  }

  return { positions, count: particleCount };
}

function createHyperbolaGeometry(centerX, apexY, width, drop, z, quality = 1) {
  const vertices = [];
  const segments = Math.max(42, Math.floor(86 * quality));

  for (let i = 0; i < segments; i += 1) {
    const u1 = -1 + (i / segments) * 2;
    const u2 = -1 + ((i + 1) / segments) * 2;
    addLine(
      vertices,
      [centerX + u1 * width, apexY - drop * u1 * u1, z],
      [centerX + u2 * width, apexY - drop * u2 * u2, z],
    );
  }

  return createLineGeometry(vertices);
}

function createCartLineGeometry() {
  const vertices = [];

  const box = {
    x1: -0.28,
    x2: 0.28,
    y1: 0.08,
    y2: 0.26,
    z1: -0.18,
    z2: 0.18,
  };

  const p = (x, y, z) => [x, y, z];
  [
    [p(box.x1, box.y1, box.z1), p(box.x2, box.y1, box.z1)],
    [p(box.x2, box.y1, box.z1), p(box.x2, box.y1, box.z2)],
    [p(box.x2, box.y1, box.z2), p(box.x1, box.y1, box.z2)],
    [p(box.x1, box.y1, box.z2), p(box.x1, box.y1, box.z1)],
    [p(box.x1, box.y2, box.z1), p(box.x2, box.y2, box.z1)],
    [p(box.x2, box.y2, box.z1), p(box.x2, box.y2, box.z2)],
    [p(box.x2, box.y2, box.z2), p(box.x1, box.y2, box.z2)],
    [p(box.x1, box.y2, box.z2), p(box.x1, box.y2, box.z1)],
    [p(box.x1, box.y1, box.z1), p(box.x1, box.y2, box.z1)],
    [p(box.x2, box.y1, box.z1), p(box.x2, box.y2, box.z1)],
    [p(box.x1, box.y1, box.z2), p(box.x1, box.y2, box.z2)],
    [p(box.x2, box.y1, box.z2), p(box.x2, box.y2, box.z2)],
    [p(-0.18, 0.25, -0.16), p(-0.42, 0.66, -0.36)],
    [p(0.18, 0.25, -0.16), p(-0.42, 0.66, -0.36)],
    [p(-0.42, 0.66, -0.36), p(-0.62, 0.78, -0.42)],
    [p(-0.62, 0.78, -0.42), p(-0.54, 0.86, -0.28)],
  ].forEach(([a, b]) => addLine(vertices, a, b));

  return createLineGeometry(vertices);
}

function CutawaySlab({ progressRef }) {
  const edgeMatRef = useRef(null);
  const gridMatRef = useRef(null);
  const topMatRef = useRef(null);
  const frontMatRef = useRef(null);
  const sideMatRef = useRef(null);
  const pointMatRef = useRef(null);
  const quality = useMemo(getQuality, []);
  const edges = useMemo(() => createBoxEdgesGeometry(GPR_VISUAL.slabWidth, GPR_VISUAL.slabHeight, GPR_VISUAL.slabDepth), []);
  const grid = useMemo(() => createTopGridGeometry(Math.max(9, Math.floor(GPR_VISUAL.gridDensity * quality))), [quality]);
  const points = useMemo(() => createSurfacePointCloud(GPR_VISUAL.surfacePointCount, quality), [quality]);

  useFrame(() => {
    const progress = progressRef.current.value;
    const reveal = smoothstep(0, 0.16, progress);

    if (edgeMatRef.current) edgeMatRef.current.opacity = reveal * 0.56 * GPR_VISUAL.lineBrightness;
    if (gridMatRef.current) gridMatRef.current.opacity = reveal * 0.26 * GPR_VISUAL.lineBrightness;
    if (topMatRef.current) topMatRef.current.opacity = reveal * 0.06;
    if (frontMatRef.current) frontMatRef.current.opacity = reveal * 0.08;
    if (sideMatRef.current) sideMatRef.current.opacity = reveal * 0.045;
    if (pointMatRef.current) pointMatRef.current.opacity = reveal * 0.36;
  });

  return (
    <group>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.004, 0]}>
        <planeGeometry args={[GPR_VISUAL.slabWidth, GPR_VISUAL.slabDepth]} />
        <meshBasicMaterial ref={topMatRef} color="#0a2030" transparent opacity={0} depthWrite={false} side={THREE.DoubleSide} />
      </mesh>
      <mesh position={[0, -GPR_VISUAL.slabHeight / 2, GPR_VISUAL.slabDepth / 2 + 0.002]}>
        <planeGeometry args={[GPR_VISUAL.slabWidth, GPR_VISUAL.slabHeight]} />
        <meshBasicMaterial ref={frontMatRef} color="#0b2d42" transparent opacity={0} depthWrite={false} side={THREE.DoubleSide} />
      </mesh>
      <mesh rotation={[0, Math.PI / 2, 0]} position={[-GPR_VISUAL.slabWidth / 2 - 0.002, -GPR_VISUAL.slabHeight / 2, 0]}>
        <planeGeometry args={[GPR_VISUAL.slabDepth, GPR_VISUAL.slabHeight]} />
        <meshBasicMaterial ref={sideMatRef} color="#082235" transparent opacity={0} depthWrite={false} side={THREE.DoubleSide} />
      </mesh>
      <lineSegments geometry={edges}>
        <lineBasicMaterial ref={edgeMatRef} color="#d7edf6" transparent opacity={0} depthWrite={false} />
      </lineSegments>
      <lineSegments geometry={grid}>
        <lineBasicMaterial ref={gridMatRef} color="#87aebd" transparent opacity={0} depthWrite={false} />
      </lineSegments>
      <points>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[points.positions, 3]} />
        </bufferGeometry>
        <pointsMaterial
          ref={pointMatRef}
          color="#b9e4f0"
          transparent
          opacity={0}
          size={0.012}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </points>
    </group>
  );
}

function SubsurfaceContours({ progressRef }) {
  const majorMatRef = useRef(null);
  const minorMatRef = useRef(null);
  const sideMatRef = useRef(null);
  const quality = useMemo(getQuality, []);
  const contours = useMemo(() => createContourGeometries(quality), [quality]);

  useFrame(({ clock }) => {
    const progress = progressRef.current.value;
    const reveal = smoothstep(0.08, 0.36, progress);
    const shimmer = 0.9 + Math.sin(clock.elapsedTime * 0.9) * 0.06;

    if (majorMatRef.current) majorMatRef.current.opacity = reveal * 0.62 * GPR_VISUAL.layerOpacity * shimmer;
    if (minorMatRef.current) minorMatRef.current.opacity = reveal * 0.28 * GPR_VISUAL.layerOpacity * shimmer;
    if (sideMatRef.current) sideMatRef.current.opacity = reveal * 0.22 * GPR_VISUAL.layerOpacity;
  });

  return (
    <group>
      <lineSegments geometry={contours.minor}>
        <lineBasicMaterial ref={minorMatRef} color="#83b6c9" transparent opacity={0} depthWrite={false} blending={THREE.AdditiveBlending} />
      </lineSegments>
      <lineSegments geometry={contours.major}>
        <lineBasicMaterial ref={majorMatRef} color="#d8f4ff" transparent opacity={0} depthWrite={false} blending={THREE.AdditiveBlending} />
      </lineSegments>
      <lineSegments geometry={contours.side}>
        <lineBasicMaterial ref={sideMatRef} color="#7fb0c5" transparent opacity={0} depthWrite={false} blending={THREE.AdditiveBlending} />
      </lineSegments>
    </group>
  );
}

function ScanBeam({ progressRef }) {
  const coreRef = useRef(null);
  const glowRef = useRef(null);
  const pointRef = useRef(null);
  const coreMatRef = useRef(null);
  const glowMatRef = useRef(null);
  const pointMatRef = useRef(null);
  const startX = -1.9;
  const beamZ = -0.28;

  useFrame(({ clock }) => {
    const progress = progressRef.current.value;
    const scan = getScanProgress(progress);
    const reveal = smoothstep(0.1, 0.24, progress);
    const scanX = THREE.MathUtils.lerp(startX + 0.22, GPR_VISUAL.slabWidth / 2 - 0.32, scan);
    const length = Math.max(0.08, scanX - startX);
    const midpoint = startX + length / 2;
    const pulse = 0.86 + Math.sin(clock.elapsedTime * 5.2) * 0.12;

    [coreRef.current, glowRef.current].forEach((mesh) => {
      if (!mesh) return;
      mesh.position.x = midpoint;
      mesh.scale.x = length;
    });

    if (pointRef.current) pointRef.current.position.x = scanX;
    if (coreMatRef.current) coreMatRef.current.opacity = reveal * 0.72 * pulse;
    if (glowMatRef.current) glowMatRef.current.opacity = reveal * 0.28 * pulse;
    if (pointMatRef.current) pointMatRef.current.opacity = reveal * 0.42 * pulse;
  });

  return (
    <group>
      <mesh ref={glowRef} position={[startX + 0.3, 0.052, beamZ]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[1, 0.26]} />
        <meshBasicMaterial
          ref={glowMatRef}
          color="#75dcff"
          transparent
          opacity={0}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
          side={THREE.DoubleSide}
        />
      </mesh>
      <mesh ref={coreRef} position={[startX + 0.3, 0.061, beamZ]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[1, 0.035]} />
        <meshBasicMaterial
          ref={coreMatRef}
          color="#e9fbff"
          transparent
          opacity={0}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
          side={THREE.DoubleSide}
        />
      </mesh>
      <mesh ref={pointRef} position={[startX, 0.064, beamZ]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[0.08, 36]} />
        <meshBasicMaterial
          ref={pointMatRef}
          color="#e6fbff"
          transparent
          opacity={0}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </mesh>
    </group>
  );
}

function AnomalyReflection({ progressRef }) {
  const reflectionMatRef = useRef(null);
  const glowMatRef = useRef(null);
  const quality = useMemo(getQuality, []);
  const frontZ = GPR_VISUAL.slabDepth / 2 + 0.034;
  const reflection = useMemo(() => createHyperbolaGeometry(-0.56, -1.42, 0.58, 0.34, frontZ, quality), [frontZ, quality]);
  const glow = useMemo(() => createHyperbolaGeometry(-0.56, -1.42, 0.64, 0.37, frontZ + 0.006, quality), [frontZ, quality]);

  useFrame(({ clock }) => {
    const progress = progressRef.current.value;
    const reveal = smoothstep(0.48, 0.78, progress);
    const pulse = 0.88 + Math.sin(clock.elapsedTime * 3.6) * 0.12;

    if (reflectionMatRef.current) reflectionMatRef.current.opacity = reveal * 0.84 * GPR_VISUAL.anomalyVisibility * pulse;
    if (glowMatRef.current) glowMatRef.current.opacity = reveal * 0.34 * GPR_VISUAL.anomalyVisibility * pulse;
  });

  return (
    <group>
      <lineSegments geometry={glow}>
        <lineBasicMaterial ref={glowMatRef} color="#ff7c1f" transparent opacity={0} depthWrite={false} blending={THREE.AdditiveBlending} />
      </lineSegments>
      <lineSegments geometry={reflection}>
        <lineBasicMaterial ref={reflectionMatRef} color="#ff8a22" transparent opacity={0} depthWrite={false} blending={THREE.AdditiveBlending} />
      </lineSegments>
    </group>
  );
}

function WireCart({ progressRef }) {
  const groupRef = useRef(null);
  const lineMatRef = useRef(null);
  const wheelMatRef = useRef(null);
  const glowMatRef = useRef(null);
  const cartGeometry = useMemo(createCartLineGeometry, []);

  useFrame(({ clock }) => {
    const progress = progressRef.current.value;
    const reveal = smoothstep(0.02, 0.2, progress);

    if (groupRef.current) groupRef.current.position.y = 0.04 + Math.sin(clock.elapsedTime * 2.4) * 0.004;
    if (lineMatRef.current) lineMatRef.current.opacity = reveal * 0.62;
    if (wheelMatRef.current) wheelMatRef.current.opacity = reveal * 0.5;
    if (glowMatRef.current) glowMatRef.current.opacity = reveal * (0.13 + Math.sin(clock.elapsedTime * 4.8) * 0.03);
  });

  return (
    <group ref={groupRef} position={[-2.04, 0.04, -0.72]} scale={0.55}>
      <lineSegments geometry={cartGeometry}>
        <lineBasicMaterial ref={lineMatRef} color="#c9e5ee" transparent opacity={0} depthWrite={false} />
      </lineSegments>
      {[
        [-0.23, 0.05, 0.2],
        [0.23, 0.05, 0.2],
        [-0.23, 0.05, -0.2],
        [0.23, 0.05, -0.2],
      ].map(([x, y, z]) => (
        <mesh key={`${x}-${z}`} position={[x, y, z]} rotation={[0, Math.PI / 2, 0]}>
          <torusGeometry args={[0.09, 0.015, 8, 28]} />
          <meshBasicMaterial ref={wheelMatRef} color="#a9ccd8" transparent opacity={0} wireframe depthWrite={false} />
        </mesh>
      ))}
      <mesh position={[0, 0.012, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[0.54, 40]} />
        <meshBasicMaterial ref={glowMatRef} color="#65ccff" transparent opacity={0} depthWrite={false} blending={THREE.AdditiveBlending} />
      </mesh>
    </group>
  );
}

function GprCutawayScene({ progressRef }) {
  const sceneRef = useRef(null);

  useFrame(({ clock }) => {
    if (!sceneRef.current) return;

    sceneRef.current.rotation.x = -0.2;
    sceneRef.current.rotation.y = -0.44 + Math.sin(clock.elapsedTime * 0.14) * 0.008;
    sceneRef.current.rotation.z = 0.02;
  });

  return (
    <>
      <PerspectiveCamera makeDefault position={[0.12, 1.58, 6.15]} fov={38} />
      <ambientLight intensity={0.52} />
      <pointLight position={[1.6, 2.1, 2.8]} intensity={1.4} color="#83dfff" />
      <pointLight position={[-2.1, -1.2, 2.2]} intensity={0.55} color="#ff7c1f" />
      <group ref={sceneRef} position={[0.1, 0.55, 0]} scale={0.82}>
        <CutawaySlab progressRef={progressRef} />
        <SubsurfaceContours progressRef={progressRef} />
        <ScanBeam progressRef={progressRef} />
        <AnomalyReflection progressRef={progressRef} />
        <WireCart progressRef={progressRef} />
      </group>
    </>
  );
}

export default function RadarScanVisual({ isActive = false }) {
  const wrapperRef = useRef(null);
  const progressRef = useRef({ value: 0 });

  useEffect(() => {
    const wrapper = wrapperRef.current;
    if (!wrapper || !isActive) return undefined;

    progressRef.current.value = Math.max(progressRef.current.value, 0.08);

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
      progressRef.current.value = 1;
      return undefined;
    }

    const tween = gsap.to(progressRef.current, {
      value: 1,
      ease: 'none',
      scrollTrigger: {
        trigger: wrapper,
        start: 'top 78%',
        end: 'bottom 24%',
        scrub: 0.85,
      },
    });

    return () => {
      tween.scrollTrigger?.kill();
      tween.kill();
    };
  }, [isActive]);

  return (
    <div
      className={isActive ? 'radar-scan-visual is-active' : 'radar-scan-visual'}
      ref={wrapperRef}
      aria-hidden="true"
    >
      <Canvas
        className="radar-scan-canvas"
        dpr={[1, 1.5]}
        gl={{ alpha: true, antialias: true, powerPreference: 'high-performance' }}
      >
        <GprCutawayScene progressRef={progressRef} />
      </Canvas>
    </div>
  );
}
