import { useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { PerspectiveCamera } from '@react-three/drei';
import * as THREE from 'three';
import frontBuildingPoints from '../../data/parsedBuildingPointsFront.json';
import backBuildingPoints from '../../data/parsedBuildingPointsBack.json';

const POINT_COUNT_DESKTOP = 1400;
const POINT_COUNT_MOBILE = 820;
const MODEL_OPACITY = 0.9;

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
  const wireframeData = getBlueprintWireframeData();
  const targetSegments = wireframeData.pointSegments;

  for (let i = 0; i < count; i += 1) {
    const i3 = i * 3;
    const r1 = seededRandom(i + 3);
    const r2 = seededRandom(i + 17);
    const r3 = seededRandom(i + 41);
    const centeredX = r1 * 2 - 1;
    const centeredY = r2 * 2 - 1;
    const distributedX = Math.sign(centeredX) * Math.pow(Math.abs(centeredX), 0.82);
    const distributedY = Math.sign(centeredY) * Math.pow(Math.abs(centeredY), 0.86);

    start[i3] = distributedX * 3.1 - 0.08;
    start[i3 + 1] = distributedY * 2.4;
    start[i3 + 2] = (r3 - 0.5) * 3.4;

    const segmentCount = targetSegments.length / 6;
    const segment = Math.floor(seededRandom(i + 71) * segmentCount) * 6;
    const t = seededRandom(i + 83);
    const tx = THREE.MathUtils.lerp(targetSegments[segment], targetSegments[segment + 3], t);
    const ty = THREE.MathUtils.lerp(targetSegments[segment + 1], targetSegments[segment + 4], t);
    const tz = THREE.MathUtils.lerp(targetSegments[segment + 2], targetSegments[segment + 5], t);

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
  secondaryOpacity: 0.6,
  backLayerOpacityScale: 0.42,
  frontFacadeMaskOpacity: 0,
  backFacadeMaskOpacity: 0,
  guideOpacity: 0.035,
  depthConnectorOpacity: 0.05,
  outerDepthConnectorOpacity: 0.28,
  primaryLineWidth: 1,
  secondaryLineWidth: 0.7,
  guideLineWidth: 0.7,
  depthConnectorLineWidth: 0.7,
  outerDepthConnectorLineWidth: 1,
};

function createLineGeometry(vertices) {
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(vertices, 3));
  return geometry;
}

function createFacadeMaskGeometry(groups, z) {
  const mainGroups = groups.filter((group) => group.type === 'main-facade' && group.points?.length > 3);
  const outlineGroup = mainGroups.reduce((largest, group) => {
    if (!largest) return group;
    return group.points.length > largest.points.length ? group : largest;
  }, null);

  if (!outlineGroup) {
    return new THREE.BufferGeometry();
  }

  const shape = new THREE.Shape();
  outlineGroup.points.forEach(([x, y], index) => {
    if (index === 0) {
      shape.moveTo(x, y);
      return;
    }
    shape.lineTo(x, y);
  });
  shape.closePath();

  const geometry = new THREE.ShapeGeometry(shape);
  geometry.translate(0, 0, z);
  return geometry;
}

let blueprintWireframeData;

function getBlueprintWireframeData() {
  if (!blueprintWireframeData) {
    blueprintWireframeData = createBlueprintWireframeData();
  }

  return blueprintWireframeData;
}

function createBlueprintWireframeGeometries() {
  return getBlueprintWireframeData().geometries;
}

function createBlueprintWireframeData() {
  const primary = [];
  const secondary = [];
  const backPrimary = [];
  const backSecondary = [];
  const guide = [];
  const depthConnectors = [];
  const outerDepthConnectors = [];
  const frontZ = 0.86;
  const backZ = -1.08;
  const recessZ = -0.3;

  const pushLine = (store, a, b) => {
    if (!store) return;
    store.push(...a, ...b);
  };

  const pushRectZ = (store, x1, y1, x2, y2, z) => {
    if (!store) return;
    pushLine(store, [x1, y1, z], [x2, y1, z]);
    pushLine(store, [x2, y1, z], [x2, y2, z]);
    pushLine(store, [x2, y2, z], [x1, y2, z]);
    pushLine(store, [x1, y2, z], [x1, y1, z]);
  };

  const pushCuboid = (store, { x1, x2, y1, y2, z1 = frontZ, z2 = backZ, connectorStore = guide, drawFront = true }) => {
    if (drawFront) {
      pushRectZ(store, x1, y1, x2, y2, z1);
    }
    const frontCorners = [[x1, y1], [x2, y1], [x2, y2], [x1, y2]];
    frontCorners.forEach(([x, y]) => {
      pushLine(connectorStore, [x, y, z1], [x, y, z2]);
    });
  };

  const pushInsetCuboid = (store, x1, y1, x2, y2, z1, z2, inset = 0.035) => {
    pushCuboid(store, { x1, x2, y1, y2, z1, z2 });
    pushRectZ(secondary, x1 + inset, y1 + inset, x2 - inset, y2 - inset, z1 + 0.035);
  };

  const pushRecessedWindow = (cx, cy, width = 0.22, height = 0.3) => {
    const x1 = cx - width / 2;
    const x2 = cx + width / 2;
    const y1 = cy - height / 2;
    const y2 = cy + height / 2;
    const innerZ = frontZ - 0.16;

    pushRectZ(secondary, x1, y1, x2, y2, frontZ + 0.035);
    [[x1, y1], [x2, y1], [x2, y2], [x1, y2]].forEach(([x, y]) => {
      pushLine(guide, [x, y, frontZ + 0.035], [x, y, innerZ]);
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

  const as3 = ([x, y], z) => [x, y, z];
  const groupBounds = (points) => {
    const xs = points.map(([x]) => x);
    const ys = points.map(([, y]) => y);
    return {
      minX: Math.min(...xs),
      maxX: Math.max(...xs),
      minY: Math.min(...ys),
      maxY: Math.max(...ys),
    };
  };
  const isCrestZoneGroup = (group) => {
    const { minX, maxX, minY, maxY } = groupBounds(group.points);
    const centerX = (minX + maxX) / 2;
    const centerY = (minY + maxY) / 2;
    const width = maxX - minX;
    const height = maxY - minY;

    return (
      group.type === 'crest' ||
      (Math.abs(centerX) < 0.86 && centerY > 0.04 && centerY < 0.72 && width < 1.15 && height < 0.86)
    );
  };
  const nearestPoint = (points, target) =>
    points.reduce((nearest, point) => {
      const distance = Math.hypot(point[0] - target[0], point[1] - target[1]);
      if (!nearest || distance < nearest.distance) {
        return { point, distance };
      }
      return nearest;
    }, null)?.point;
  const getCornerAnchors = (points) => {
    const { minX, maxX, minY, maxY } = groupBounds(points);
    return [
      [minX, maxY],
      [maxX, maxY],
      [maxX, minY],
      [minX, minY],
    ].map((corner) => nearestPoint(points, corner));
  };
  const pushPolyline = (store, points, z, close = false) => {
    if (!store) return;
    for (let i = 0; i < points.length - 1; i += 1) {
      pushLine(store, as3(points[i], z), as3(points[i + 1], z));
    }

    if (close && points.length > 2) {
      pushLine(store, as3(points[points.length - 1], z), as3(points[0], z));
    }
  };
  const segmentTouchesBackCrestCutout = (a, b) => {
    const dx = b[0] - a[0];
    const dy = b[1] - a[1];
    const length = Math.hypot(dx, dy);
    const isLongVertical = Math.abs(dx) < 0.035 && Math.abs(dy) > 0.24;

    if (isLongVertical) return false;

    const midX = (a[0] + b[0]) / 2;
    const midY = (a[1] + b[1]) / 2;
    const minX = Math.min(a[0], b[0]);
    const maxX = Math.max(a[0], b[0]);
    const minY = Math.min(a[1], b[1]);
    const maxY = Math.max(a[1], b[1]);

    return (
      maxX > -0.72 &&
      minX < 0.72 &&
      maxY > -0.24 &&
      minY < 0.72 &&
      Math.abs(midX) < 0.72 &&
      midY > -0.24 &&
      midY < 0.74 &&
      length < 0.55
    );
  };
  const pushBackPolylineWithoutCrestCutout = (store, points, z, close = false) => {
    for (let i = 0; i < points.length - 1; i += 1) {
      if (!segmentTouchesBackCrestCutout(points[i], points[i + 1])) {
        pushLine(store, as3(points[i], z), as3(points[i + 1], z));
      }
    }

    if (close && points.length > 2) {
      const first = points[0];
      const last = points[points.length - 1];
      if (!segmentTouchesBackCrestCutout(last, first)) {
        pushLine(store, as3(last, z), as3(first, z));
      }
    }
  };
  const pushDepthConnectors = (store, points, z1, z2, step = 8) => {
    points.forEach((point, index) => {
      if (index % step === 0 || index === points.length - 1) {
        pushLine(store, as3(point, z1), as3(point, z2));
      }
    });
  };
  const pushCornerDepthConnectors = (store, points, z1, z2) => {
    const frontAnchors = getCornerAnchors(points);
    frontAnchors.forEach((point) => {
      if (point) pushLine(store, as3(point, z1), as3(point, z2));
    });
  };
  const pushAnchoredDepthConnectors = (store, points, z1, z2, mode = 'sampled', step = 8) => {
    if (mode === 'corners') {
      pushCornerDepthConnectors(store, points, z1, z2);
      return;
    }

    pushDepthConnectors(store, points, z1, z2, step);
  };
  const pushPathWithDepth = (
    frontStore,
    rearStore,
    points,
    z1,
    z2,
    connectorStep = 8,
    connectorStore = depthConnectors,
    connectorMode = 'sampled',
    drawFront = true,
  ) => {
    if (drawFront) {
      pushPolyline(frontStore, points, z1, true);
    }
    pushAnchoredDepthConnectors(connectorStore, points, z1, backZ, connectorMode, connectorStep);

    if (Math.abs(z2 - backZ) > 0.001) {
      pushAnchoredDepthConnectors(guide, points, z1, z2, connectorMode, connectorStep * 2);
    }
  };
  const depthTierKeys = new Set();
  const shouldExtrudeTier = (points, minSeparation = 0.12) => {
    const { minY, maxY } = groupBounds(points);
    const centerY = (minY + maxY) / 2;
    const key = Math.round(centerY / minSeparation);
    if (depthTierKeys.has(key)) return false;
    depthTierKeys.add(key);
    return true;
  };
  const backTierKeys = new Set();
  const shouldDrawBackTier = (points, minSeparation = 0.14) => {
    const { minY, maxY } = groupBounds(points);
    const centerY = (minY + maxY) / 2;
    const key = Math.round(centerY / minSeparation);
    if (backTierKeys.has(key)) return false;
    backTierKeys.add(key);
    return true;
  };
  const pushDerivedBackLayerGroup = (group) => {
    const { points, type } = group;
    if (!points || points.length < 2) return;

    const { minX, maxX, minY, maxY } = groupBounds(points);
    const width = maxX - minX;
    const height = maxY - minY;
    const isOuterFacade = type === 'main-facade' && (width > 4 || height > 3);
    const isMajorArch = type === 'arch' && width > 0.45 && height > 0.35;
    const isMajorCornice = type === 'cornice' && width > 2.4 && shouldDrawBackTier(points);
    const isFullColumn = type === 'column' && height > 1.8;
    const isBlockMerlon = type === 'merlon' && height >= 0.08 && width >= 0.05;

    if (!isOuterFacade && !isMajorArch && !isMajorCornice && !isFullColumn && !isBlockMerlon) return;

    pushPolyline(backPrimary, points, backZ, true);
  };
  const pushTracedWindow = (points) => {
    const { minX, maxX, minY, maxY } = groupBounds(points);
    const width = maxX - minX;
    const height = maxY - minY;

    if (isTinyWindowTrace(width, height)) {
      return;
    }

    if (width <= 0 || height <= 0 || width > 0.5 || height > 0.9) {
      pushPolyline(secondary, points, frontZ + 0.035, true);
      return;
    }

    pushRecessedWindow((minX + maxX) / 2, (minY + maxY) / 2, width, height);
  };
  const isTinyWindowTrace = (width, height) => width < 0.08 || height < 0.08 || (width < 0.14 && height < 0.14);
  const pushTracedMerlon = (group) => {
    const { points } = group;
    const { minX, maxX, minY, maxY } = groupBounds(points);
    const width = maxX - minX;
    const height = maxY - minY;

    if (height < 0.08 || width < 0.05) {
      pushPolyline(primary, points, frontZ + 0.02, true);
      return;
    }

    const pad = 0.015;
    pushCuboid(primary, {
      x1: minX - pad,
      x2: maxX + pad,
      y1: minY - pad,
      y2: maxY + pad,
      z1: frontZ + 0.02,
      z2: backZ,
      connectorStore: outerDepthConnectors,
    });
  };
  const pushTracedArch = (points, index) => {
    const frontDepth = frontZ + 0.07 + Math.min(index % 3, 2) * 0.01;
    const rearDepth = recessZ + Math.min(index % 3, 2) * 0.025;
    pushPathWithDepth(primary, secondary, points, frontDepth, rearDepth, 5);
  };
  const pushTracedGroup = (group, index, drawFront = true) => {
    const { points, type } = group;
    if (!points || points.length < 2) return;

    if (type === 'main-facade') {
      const { minX, maxX, minY, maxY } = groupBounds(points);
      const width = maxX - minX;
      const height = maxY - minY;

      if (width > 4 || height > 3) {
        pushPathWithDepth(primary, secondary, points, frontZ, backZ, 10, outerDepthConnectors, 'corners', drawFront);
        return;
      }

      if (drawFront) pushPolyline(primary, points, frontZ + 0.018, true);
      return;
    }

    if (type === 'window') {
      if (drawFront) pushTracedWindow(points);
      return;
    }

    if (type === 'arch') {
      const frontDepth = frontZ + 0.07 + Math.min(index % 3, 2) * 0.01;
      const rearDepth = recessZ + Math.min(index % 3, 2) * 0.025;
      pushPathWithDepth(primary, secondary, points, frontDepth, rearDepth, 5, depthConnectors, 'sampled', drawFront);
      return;
    }

    if (type === 'merlon') {
      if (drawFront) {
        pushTracedMerlon(group);
        return;
      }

      const { minX, maxX, minY, maxY } = groupBounds(points);
      const width = maxX - minX;
      const height = maxY - minY;
      if (height >= 0.08 && width >= 0.05) {
        const pad = 0.015;
        pushCuboid(primary, {
          x1: minX - pad,
          x2: maxX + pad,
          y1: minY - pad,
          y2: maxY + pad,
          z1: frontZ + 0.02,
          z2: backZ,
          connectorStore: outerDepthConnectors,
          drawFront: false,
        });
      }
      return;
    }

    if (type === 'cornice' || type === 'column') {
      const { minX, maxX, minY, maxY } = groupBounds(points);
      const width = maxX - minX;
      const height = maxY - minY;
      const isMajorCornice = type === 'cornice' && width > 2.4 && shouldExtrudeTier(points);
      const isFullColumn = type === 'column' && height > 1.8;

      if (isMajorCornice || isFullColumn) {
        pushPathWithDepth(primary, secondary, points, frontZ + 0.02, -0.16, 7, outerDepthConnectors, 'corners', drawFront);
        return;
      }

      if (drawFront) pushPolyline(primary, points, frontZ + 0.02, true);
      return;
    }

    if (drawFront) pushPolyline(secondary, points, frontZ + 0.018, false);
  };
  const pushFrontOverlayGroup = (group) => {
    const { points, type } = group;
    if (!points || points.length < 2) return;

    if (type === 'window') {
      const { minX, maxX, minY, maxY } = groupBounds(points);
      if (isTinyWindowTrace(maxX - minX, maxY - minY)) return;
    }

    const isPrimaryInk =
      type === 'main-facade' ||
      type === 'arch' ||
      type === 'cornice' ||
      type === 'column' ||
      type === 'merlon' ||
      type === 'crest';
    const z = type === 'crest' ? frontZ + 0.075 : frontZ + 0.055;
    pushPolyline(isPrimaryInk ? primary : secondary, points, z, true);
  };

  backBuildingPoints.groups.forEach((group, index) => pushTracedGroup(group, index, false));
  frontBuildingPoints.groups.forEach(pushFrontOverlayGroup);
  backBuildingPoints.groups.forEach(pushDerivedBackLayerGroup);

  const pointSegments = new Float32Array([
    ...primary,
    ...secondary,
    ...backPrimary,
    ...backSecondary,
    ...guide,
    ...depthConnectors,
    ...outerDepthConnectors,
  ]);

  return {
    pointSegments,
    geometries: {
      frontMask: createFacadeMaskGeometry(frontBuildingPoints.groups, frontZ - 0.018),
      backMask: createFacadeMaskGeometry(backBuildingPoints.groups, backZ + 0.018),
      primary: createLineGeometry(primary),
      secondary: createLineGeometry(secondary),
      backPrimary: createLineGeometry(backPrimary),
      backSecondary: createLineGeometry(backSecondary),
      guide: createLineGeometry(guide),
      depthConnectors: createLineGeometry(depthConnectors),
      outerDepthConnectors: createLineGeometry(outerDepthConnectors),
    },
  };

  const pushArchPortal = () => {
    const springY = -0.96;
    const frontOuter = pushArchCurve(primary, 1.02, 1.18, springY, frontZ + 0.14, 64);
    const frontMiddle = pushArchCurve(primary, 0.84, 0.98, springY, frontZ + 0.18, 64);
    const frontInner = pushArchCurve(primary, 0.66, 0.78, springY, frontZ + 0.22, 64);
    const rearOuter = pushArchCurve(secondary, 1.02, 1.18, springY, recessZ - 0.2, 64);
    const rearMiddle = pushArchCurve(secondary, 0.84, 0.98, springY, recessZ - 0.08, 64);
    const rearInner = pushArchCurve(guide, 0.66, 0.78, springY, recessZ + 0.04, 64);

    [
      [-1.02, 1.02, frontZ + 0.14],
      [-0.84, 0.84, frontZ + 0.18],
      [-0.66, 0.66, frontZ + 0.22],
    ].forEach(([left, right, z]) => {
      [left, right].forEach((x) => {
        pushLine(primary, [x, -1.62, z], [x, springY, z]);
        pushLine(secondary, [x, -1.62, z], [x, -1.62, recessZ - 0.2]);
      });
      pushLine(primary, [left, -1.62, z], [right, -1.62, z]);
    });

    [-1.02, 1.02].forEach((x) => pushLine(secondary, [x, -1.62, recessZ - 0.2], [x, springY, recessZ - 0.2]));
    [-0.66, 0.66].forEach((x) => pushLine(guide, [x, -1.62, recessZ + 0.04], [x, springY, recessZ + 0.04]));

    [0, 9, 18, 28, 36, 46, 55, 64].forEach((index) => {
      pushLine(secondary, frontOuter[index], rearOuter[index]);
      pushLine(secondary, frontMiddle[index], rearMiddle[index]);
      pushLine(guide, frontInner[index], rearInner[index]);
    });
  };

  const pushColumn = (x, y1 = 0.2, y2 = 0.98) => {
    const z = frontZ + 0.1;
    const capTop = y2 + 0.08;
    const capBottom = y1 - 0.07;
    [-0.052, 0.052].forEach((offset) => {
      pushLine(primary, [x + offset, y1, z], [x + offset, y2, z]);
      pushLine(secondary, [x + offset, y1, z], [x + offset, y1, z - 0.16]);
      pushLine(secondary, [x + offset, y2, z], [x + offset, y2, z - 0.16]);
    });
    pushRectZ(primary, x - 0.1, capBottom - 0.035, x + 0.1, capBottom + 0.035, z);
    pushRectZ(primary, x - 0.12, capTop - 0.04, x + 0.12, capTop + 0.04, z);
    pushLine(guide, [x - 0.025, y1, z + 0.02], [x - 0.025, y2, z + 0.02]);
    pushLine(guide, [x + 0.025, y1, z + 0.02], [x + 0.025, y2, z + 0.02]);
  };

  const pushSideArch = (side) => {
    const cx = side * 1.78;
    const springY = -1.16;
    const outer = [];
    const inner = [];
    for (let i = 0; i <= 28; i += 1) {
      const angle = Math.PI - (i / 28) * Math.PI;
      outer.push([cx + Math.cos(angle) * 0.26, springY + Math.sin(angle) * 0.36, frontZ + 0.06]);
      inner.push([cx + Math.cos(angle) * 0.2, springY + Math.sin(angle) * 0.28, frontZ + 0.08]);
    }
    for (let i = 0; i < outer.length - 1; i += 1) {
      pushLine(primary, outer[i], outer[i + 1]);
      pushLine(secondary, inner[i], inner[i + 1]);
    }
    outer.forEach((point, index) => {
      if (index % 7 === 0) pushLine(secondary, point, [point[0] + side * 0.12, point[1], frontZ - 0.3]);
    });
    [cx - 0.26, cx + 0.26, cx - 0.2, cx + 0.2].forEach((x) => {
      pushLine(primary, [x, -1.62, frontZ + 0.06], [x, springY, frontZ + 0.06]);
    });
  };

  const pushShield = () => {
    const z = frontZ + 0.24;
    const outline = [
      [0, 0.37, z],
      [0.23, 0.28, z],
      [0.18, -0.04, z],
      [0, -0.2, z],
      [-0.18, -0.04, z],
      [-0.23, 0.28, z],
      [0, 0.37, z],
    ];
    for (let i = 0; i < outline.length - 1; i += 1) {
      pushLine(primary, outline[i], outline[i + 1]);
    }
    [-0.14, -0.05, 0.05, 0.14].forEach((x, index) => {
      const nextX = [-0.05, 0.05, 0.14, 0.21][index];
      pushLine(primary, [x, 0.1, z + 0.02], [nextX, 0.18, z + 0.02]);
    });
    for (let i = 0; i < 18; i += 1) {
      const angle = (i / 18) * Math.PI * 2;
      const r1 = 0.28;
      const r2 = i % 2 === 0 ? 0.34 : 0.3;
      pushLine(secondary, [Math.cos(angle) * r1, 0.12 + Math.sin(angle) * r1, z - 0.02], [Math.cos(angle) * r2, 0.12 + Math.sin(angle) * r2, z - 0.02]);
    }
  };

  const pushFacadeGrid = () => {
    [-1.46, -0.95, -0.5, -0.04, 0.48, 1.02, 1.42, 1.68].forEach((y) => {
      pushLine(guide, [-2.22, y, frontZ + 0.018], [2.22, y, frontZ + 0.018]);
    });

    [-2.18, -1.84, -1.52, -1.22, -0.94, -0.62, -0.31, 0, 0.31, 0.62, 0.94, 1.22, 1.52, 1.84, 2.18].forEach((x) => {
      pushLine(guide, [x, -1.58, frontZ + 0.02], [x, 1.64, frontZ + 0.02]);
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
    centralGate: { x1: -1.32, x2: 1.32, y1: -1.62, y2: 1.1, z1: frontZ, z2: backZ },
    leftTower: { x1: -2.28, x2: -1.32, y1: -1.62, y2: 1.24, z1: frontZ - 0.02, z2: -0.84 },
    rightTower: { x1: 1.32, x2: 2.28, y1: -1.62, y2: 1.24, z1: frontZ - 0.02, z2: -0.84 },
    leftReturn: { x1: -2.28, x2: -1.76, y1: -1.62, y2: 1.16, z1: -0.84, z2: -1.22 },
    rightReturn: { x1: 1.76, x2: 2.28, y1: -1.62, y2: 1.16, z1: -0.84, z2: -1.22 },
    colonnadeBand: { x1: -1.12, x2: 1.12, y1: 0.05, y2: 1.08, z1: frontZ + 0.08, z2: -0.52 },
    lowerCornice: { x1: -2.42, x2: 2.42, y1: 1.08, y2: 1.2, z1: frontZ + 0.12, z2: -0.88 },
    middleCornice: { x1: -2.34, x2: 2.34, y1: 1.42, y2: 1.58, z1: frontZ + 0.12, z2: -0.94 },
    upperRoof: { x1: -2.14, x2: 2.14, y1: 1.58, y2: 1.76, z1: frontZ + 0.16, z2: -0.84 },
  };

  Object.values(blocks).forEach((block) => pushCuboid(primary, block));

  [-1.95, -1.35, -0.72, 0, 0.72, 1.35, 1.95].forEach((x) => {
    pushCuboid(primary, { x1: x - 0.08, x2: x + 0.08, y1: 1.76, y2: 2.08, z1: frontZ + 0.08, z2: -0.04 });
  });

  pushFacadeGrid();
  pushArchPortal();
  [-0.84, -0.56, -0.28, 0, 0.28, 0.56, 0.84].forEach((x) => pushColumn(x));
  [-1, 1].forEach((side) => pushSideArch(side));
  pushShield();

  const windowRows = Array.from({ length: BLUEPRINT_WIREFRAME.windowRows }, (_, row) => -1.1 + row * 0.52);
  const wingColumnOffsets = [1.92, 1.64].slice(0, BLUEPRINT_WIREFRAME.wingWindowColumns);
  [-1, 1].forEach((side) => {
    wingColumnOffsets.forEach((offset) => {
      windowRows.slice(1).forEach((y) => pushRecessedWindow(side * offset, y, 0.2, 0.3));
    });
  });

  [-0.84, -0.56, -0.28, 0, 0.28, 0.56, 0.84].forEach((x) => pushRecessedWindow(x, 0.58, 0.16, 0.34));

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

  const legacyPointSegments = new Float32Array([...primary, ...secondary, ...guide]);

  return {
    pointSegments: legacyPointSegments,
    geometries: {
    primary: createLineGeometry(primary),
    secondary: createLineGeometry(secondary),
    guide: createLineGeometry(guide),
    },
  };
}

function PointCloudBuilding({ progressRef, modelColor, isLightTheme }) {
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
    materialRef.current.opacity = 0.82 * MODEL_OPACITY * pointFade;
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
        color={modelColor}
        vertexColors
        transparent
        depthWrite={false}
        size={0.025}
        blending={isLightTheme ? THREE.NormalBlending : THREE.AdditiveBlending}
      />
    </points>
  );
}

function WireframeBuilding({ progressRef, modelColor, maskColor, isLightTheme }) {
  const groupRef = useRef(null);
  const frontMaskMaterialRef = useRef(null);
  const backMaskMaterialRef = useRef(null);
  const primaryMaterialRef = useRef(null);
  const secondaryMaterialRef = useRef(null);
  const backPrimaryMaterialRef = useRef(null);
  const backSecondaryMaterialRef = useRef(null);
  const guideMaterialRef = useRef(null);
  const depthConnectorMaterialRef = useRef(null);
  const outerDepthConnectorMaterialRef = useRef(null);
  const geometries = useMemo(() => createBlueprintWireframeGeometries(), []);

  useFrame(() => {
    if (
      !groupRef.current ||
      !frontMaskMaterialRef.current ||
      !backMaskMaterialRef.current ||
      !primaryMaterialRef.current ||
      !secondaryMaterialRef.current ||
      !backPrimaryMaterialRef.current ||
      !backSecondaryMaterialRef.current ||
      !guideMaterialRef.current ||
      !depthConnectorMaterialRef.current ||
      !outerDepthConnectorMaterialRef.current
    ) return;

    const progress = progressRef.current.value;
    const reveal = smoothstep(0.54, 0.86, progress);
    const detailReveal = smoothstep(0.6, 0.94, progress);
    const guideReveal = smoothstep(0.66, 0.98, progress);

    frontMaskMaterialRef.current.opacity = reveal * BLUEPRINT_WIREFRAME.frontFacadeMaskOpacity * MODEL_OPACITY;
    backMaskMaterialRef.current.opacity = reveal * BLUEPRINT_WIREFRAME.backFacadeMaskOpacity * MODEL_OPACITY;
    primaryMaterialRef.current.opacity = reveal * BLUEPRINT_WIREFRAME.primaryOpacity * MODEL_OPACITY;
    secondaryMaterialRef.current.opacity = detailReveal * BLUEPRINT_WIREFRAME.secondaryOpacity * MODEL_OPACITY;
    backPrimaryMaterialRef.current.opacity = Math.min(
      1,
      reveal * BLUEPRINT_WIREFRAME.primaryOpacity * BLUEPRINT_WIREFRAME.backLayerOpacityScale * MODEL_OPACITY,
    );
    backSecondaryMaterialRef.current.opacity = Math.min(
      1,
      detailReveal * BLUEPRINT_WIREFRAME.secondaryOpacity * BLUEPRINT_WIREFRAME.backLayerOpacityScale * MODEL_OPACITY,
    );
    guideMaterialRef.current.opacity = guideReveal * BLUEPRINT_WIREFRAME.guideOpacity * MODEL_OPACITY;
    depthConnectorMaterialRef.current.opacity = detailReveal * BLUEPRINT_WIREFRAME.depthConnectorOpacity * MODEL_OPACITY;
    outerDepthConnectorMaterialRef.current.opacity = reveal * BLUEPRINT_WIREFRAME.outerDepthConnectorOpacity * MODEL_OPACITY;
    groupRef.current.rotation.y = 0;
  });

  return (
    <group ref={groupRef}>
      <mesh geometry={geometries.backMask} renderOrder={0}>
        <meshBasicMaterial
          ref={backMaskMaterialRef}
          color={maskColor}
          transparent
          opacity={0}
          depthWrite={false}
          depthTest={false}
          side={THREE.DoubleSide}
        />
      </mesh>
      <mesh geometry={geometries.frontMask} renderOrder={0}>
        <meshBasicMaterial
          ref={frontMaskMaterialRef}
          color={maskColor}
          transparent
          opacity={0}
          depthWrite={false}
          depthTest={false}
          side={THREE.DoubleSide}
        />
      </mesh>
      <lineSegments geometry={geometries.backPrimary} renderOrder={1}>
        <lineBasicMaterial
          ref={backPrimaryMaterialRef}
          color={modelColor}
          transparent
          opacity={0}
          depthWrite={false}
          depthTest={false}
          linewidth={BLUEPRINT_WIREFRAME.primaryLineWidth}
        />
      </lineSegments>
      <lineSegments geometry={geometries.backSecondary} renderOrder={1}>
        <lineBasicMaterial
          ref={backSecondaryMaterialRef}
          color={isLightTheme ? modelColor : '#c8d8e2'}
          transparent
          opacity={0}
          depthWrite={false}
          depthTest={false}
          linewidth={BLUEPRINT_WIREFRAME.secondaryLineWidth}
        />
      </lineSegments>
      <lineSegments geometry={geometries.guide} renderOrder={1}>
        <lineBasicMaterial
          ref={guideMaterialRef}
          color={isLightTheme ? modelColor : '#8ba9b9'}
          transparent
          opacity={0}
          depthWrite={false}
          depthTest={false}
          linewidth={BLUEPRINT_WIREFRAME.guideLineWidth}
        />
      </lineSegments>
      <lineSegments geometry={geometries.depthConnectors} renderOrder={4}>
        <lineBasicMaterial
          ref={depthConnectorMaterialRef}
          color={isLightTheme ? modelColor : '#a9c4d2'}
          transparent
          opacity={0}
          depthWrite={false}
          depthTest={false}
          linewidth={BLUEPRINT_WIREFRAME.depthConnectorLineWidth}
        />
      </lineSegments>
      <lineSegments geometry={geometries.outerDepthConnectors} renderOrder={4}>
        <lineBasicMaterial
          ref={outerDepthConnectorMaterialRef}
          color={modelColor}
          transparent
          opacity={0}
          depthWrite={false}
          depthTest={false}
          linewidth={BLUEPRINT_WIREFRAME.outerDepthConnectorLineWidth}
        />
      </lineSegments>
      <lineSegments geometry={geometries.primary} renderOrder={5}>
        <lineBasicMaterial
          ref={primaryMaterialRef}
          color={modelColor}
          transparent
          opacity={0}
          depthWrite={false}
          depthTest={false}
          linewidth={BLUEPRINT_WIREFRAME.primaryLineWidth}
        />
      </lineSegments>
      <lineSegments geometry={geometries.secondary} renderOrder={5}>
        <lineBasicMaterial
          ref={secondaryMaterialRef}
          color={isLightTheme ? modelColor : '#c8d8e2'}
          transparent
          opacity={0}
          depthWrite={false}
          depthTest={false}
          linewidth={BLUEPRINT_WIREFRAME.secondaryLineWidth}
        />
      </lineSegments>
    </group>
  );
}

function ScanBeam({ progressRef, isLightTheme }) {
  const beamRef = useRef(null);
  const materialRef = useRef(null);

  useFrame(() => {
    if (!beamRef.current || !materialRef.current) return;

    const progress = progressRef.current.value;
    const beamProgress = smoothstep(0.42, 0.7, progress);
    const fadeOut = 1 - smoothstep(0.74, 0.9, progress);
    beamRef.current.position.x = THREE.MathUtils.lerp(-2.35, 2.35, beamProgress);
    const maxOpacity = isLightTheme ? 0.55 : 0.42;
    materialRef.current.opacity = smoothstep(0.36, 0.48, progress) * fadeOut * maxOpacity;
  });

  return (
    <mesh ref={beamRef} position={[-2.35, 0, 0.18]}>
      <planeGeometry args={[0.11, 4.9]} />
      <meshBasicMaterial
        ref={materialRef}
        color={isLightTheme ? '#d42612' : '#b61e00'}
        transparent
        opacity={0}
        depthWrite={false}
        blending={isLightTheme ? THREE.NormalBlending : THREE.AdditiveBlending}
      />
    </mesh>
  );
}

function ScrollProgressDriver({ progressRef, targetProgressRef, isMobile }) {
  useFrame((_, delta) => {
    if (!isMobile) return;

    progressRef.current.value = THREE.MathUtils.damp(
      progressRef.current.value,
      targetProgressRef.current.value,
      4,
      Math.min(delta, 0.1),
    );
  });

  return null;
}

function ArchitecturalScene({ progressRef, targetProgressRef, isLightTheme, isMobile, isTablet, isLandscapeTablet, isCompactDesktop, isWideDesktop }) {
  const groupRef = useRef(null);
  const finalYaw = -0.52;
  const initialYaw = finalYaw - Math.PI * 2;
  const backgroundColor = isLightTheme ? '#e8f4fd' : '#0b1220';
  const modelColor = isLightTheme ? '#051657' : '#f8fbff';
  const maskColor = isLightTheme ? '#e8f4fd' : '#0a142c';
  const cameraPosition = isMobile ? [0, 0.15, 6.4] : [0.45, 0.35, 6.4];
  const cameraFov = isMobile ? 43 : 39;
  const modelPosition = isTablet
    ? [0, 0.12, 0]
    : isMobile
      ? [0, 0.2, 0]
      : isLandscapeTablet
        ? [0.7, 0.17, 0]
      : isWideDesktop
        ? [1.15, 0.17, 0]
        : isCompactDesktop
          ? [1.2, 0.17, 0]
        : [2.15, 0.17, 0];
  // These values control only the rendered model framing. They remain
  // separate from the existing scroll timing and sticky-story behavior.
  const modelScale = isTablet ? 1 : isMobile ? 0.9 : isLandscapeTablet ? 0.37 : isWideDesktop ? 0.48 : isCompactDesktop ? 0.58 : 0.7;

  useFrame(() => {
    if (!groupRef.current) return;

    const progress = progressRef.current.value;
    const spinProgress = smoothstep(0.62, 0.94, progress);
    const yaw = THREE.MathUtils.lerp(initialYaw, finalYaw, spinProgress);
    groupRef.current.rotation.y = yaw;
    groupRef.current.rotation.x = -0.05;
  });

  return (
    <>
      <color attach="background" args={[backgroundColor]} />
      <PerspectiveCamera makeDefault position={cameraPosition} fov={cameraFov} />
      <ambientLight intensity={0.45} />
      <pointLight position={[2.5, 2.5, 3]} intensity={1.5} color="#178bc6" />
      <ScrollProgressDriver
        progressRef={progressRef}
        targetProgressRef={targetProgressRef}
        isMobile={isMobile}
      />
      <group ref={groupRef} position={modelPosition} scale={modelScale}>
        <PointCloudBuilding
          progressRef={progressRef}
          modelColor={modelColor}
          isLightTheme={isLightTheme}
        />
        <WireframeBuilding
          progressRef={progressRef}
          modelColor={modelColor}
          maskColor={maskColor}
          isLightTheme={isLightTheme}
        />
        <ScanBeam progressRef={progressRef} isLightTheme={isLightTheme} />
      </group>
    </>
  );
}

export default function ArchitecturalScanSection() {
  const sectionRef = useRef(null);
  const progressRef = useRef({ value: 0 });
  const targetProgressRef = useRef({ value: 0 });
  const [isLightTheme, setIsLightTheme] = useState(
    () =>
      typeof document !== 'undefined' &&
      document.documentElement.dataset.theme === 'light',
  );
  const [isMobile, setIsMobile] = useState(
    () => typeof window !== 'undefined' && window.matchMedia('(max-width: 900px)').matches,
  );
  const [isTablet, setIsTablet] = useState(
    () => typeof window !== 'undefined' && window.matchMedia('(min-width: 641px) and (max-width: 959px)').matches,
  );
  const [isLandscapeTablet, setIsLandscapeTablet] = useState(
    () => typeof window !== 'undefined' && window.matchMedia('(min-width: 960px) and (max-width: 1599px) and (orientation: landscape) and (pointer: coarse)').matches,
  );
  const [isCompactDesktop, setIsCompactDesktop] = useState(
    () => typeof window !== 'undefined' && window.matchMedia('(min-width: 960px) and (max-width: 1599px)').matches,
  );
  const [isWideDesktop, setIsWideDesktop] = useState(
    () => typeof window !== 'undefined' && window.matchMedia('(min-width: 1600px)').matches,
  );
  useEffect(() => {
    const root = document.documentElement;
    const updateTheme = () => setIsLightTheme(root.dataset.theme === 'light');
    const observer = new MutationObserver(updateTheme);

    updateTheme();
    observer.observe(root, { attributes: true, attributeFilter: ['data-theme'] });

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const query = window.matchMedia('(min-width: 641px) and (max-width: 959px)');
    const update = () => setIsTablet(query.matches);
    update();
    query.addEventListener('change', update);
    return () => query.removeEventListener('change', update);
  }, []);

  useEffect(() => {
    const query = window.matchMedia('(min-width: 960px) and (max-width: 1599px) and (orientation: landscape) and (pointer: coarse)');
    const update = () => setIsLandscapeTablet(query.matches);
    update();
    query.addEventListener('change', update);
    return () => query.removeEventListener('change', update);
  }, []);

  useEffect(() => {
    const query = window.matchMedia('(min-width: 960px) and (max-width: 1599px)');
    const update = () => setIsCompactDesktop(query.matches);
    update();
    query.addEventListener('change', update);
    return () => query.removeEventListener('change', update);
  }, []);

  useEffect(() => {
    const query = window.matchMedia('(min-width: 1600px)');
    const update = () => setIsWideDesktop(query.matches);
    update();
    query.addEventListener('change', update);
    return () => query.removeEventListener('change', update);
  }, []);

  useEffect(() => {
    const query = window.matchMedia('(max-width: 900px)');
    const update = () => setIsMobile(query.matches);
    update();
    query.addEventListener('change', update);
    return () => query.removeEventListener('change', update);
  }, []);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return undefined;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      progressRef.current.value = 1;
      targetProgressRef.current.value = 1;
      return undefined;
    }

    let frame = 0;

    const updateProgress = () => {
      frame = 0;
      const progressElement = isWideDesktop ? section.closest('.home-scan-stage') || section : section;
      const rect = progressElement.getBoundingClientRect();
      const navHeight = Number.parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--nav-height')) || 0;
      const compactTablet = window.matchMedia('(min-width: 641px) and (max-width: 767px)').matches;
      const stickyStartLine = isWideDesktop || compactTablet ? navHeight : 0;
      const visiblePinHeight = isWideDesktop || compactTablet
        ? Math.max(1, window.innerHeight - navHeight)
        : window.innerHeight;
      const naturalScrollRange = rect.height - visiblePinHeight;
      const compactScrollRange = Math.min(420, Math.max(280, rect.height * 0.32));
      const scrollRange = Math.max(1, naturalScrollRange, isMobile ? compactScrollRange : 0);
      const nextProgress = clamp01((stickyStartLine - rect.top) / scrollRange);
      const compactTabletStart = compactTablet ? 0.3 : 0.18;
      const stagedProgress = isMobile
        ? THREE.MathUtils.lerp(compactTabletStart, 0.98, smoothstep(0, 1, nextProgress))
        : isWideDesktop
          ? THREE.MathUtils.lerp(0.18, 0.98, nextProgress)
          : nextProgress;
      targetProgressRef.current.value = stagedProgress;

      if (!isMobile) {
        progressRef.current.value = stagedProgress;
      } else if (nextProgress <= 0.001) {
        progressRef.current.value = compactTabletStart;
      } else if (nextProgress >= 0.999) {
        progressRef.current.value = 0.98;
      }
    };

    const requestUpdate = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(updateProgress);
    };

    updateProgress();
    window.addEventListener('scroll', requestUpdate, { passive: true });
    window.addEventListener('resize', requestUpdate);

    return () => {
      if (frame) {
        window.cancelAnimationFrame(frame);
      }
      window.removeEventListener('scroll', requestUpdate);
      window.removeEventListener('resize', requestUpdate);
    };
  }, [isMobile, isWideDesktop]);

  return (
    <section className="archviz-section" ref={sectionRef} id="digital-twin">
      <div className="archviz-sticky">
        <div className="archviz-content-frame">
          <div className="archviz-canvas-wrap" aria-hidden="true">
            <Canvas
              className="archviz-canvas"
              dpr={[1, 1.5]}
              gl={{ alpha: false, antialias: true, powerPreference: 'high-performance' }}
            >
              <ArchitecturalScene
                progressRef={progressRef}
                targetProgressRef={targetProgressRef}
                isLightTheme={isLightTheme}
                isMobile={isMobile}
                isTablet={isTablet}
                isLandscapeTablet={isLandscapeTablet}
                isCompactDesktop={isCompactDesktop}
                isWideDesktop={isWideDesktop}
              />
            </Canvas>
          </div>

          <div className="archviz-copy">
            <div className="section-eyebrow">3D Laser Scanning</div>
            <h2 className="section-title archviz-title">
              Reality capture.<br />
              <span className="dim">Down to the millimetre.</span>
            </h2>
            <ul className="feature-list archviz-feature-list">
              <li>
                <strong>As-built documentation</strong>
                <span className="archviz-description--full">&mdash; accurate floor plans, sections, and elevations from point cloud data for existing structures with no reliable drawings.</span>
                <span className="archviz-description--compact">&mdash; accurate plans, sections, and elevations created from point-cloud data.</span>
              </li>
              <li>
                <strong>Scan-to-BIM</strong>
                <span className="archviz-description--full">&mdash; we convert point clouds to fully coordinated Revit or Bentley models, ready for design, clash detection, and FM.</span>
                <span className="archviz-description--compact">&mdash; coordinated Revit or Bentley models for design, clash detection, and FM.</span>
              </li>
              <li>
                <strong>Industrial & infrastructure</strong>
                <span className="archviz-description--full">&mdash; refineries, MEP systems, and confined spaces scanned safely without disrupting operations.</span>
                <span className="archviz-description--compact">&mdash; safe scanning of refineries, MEP systems, and confined spaces.</span>
              </li>
              <li>
                <strong>Ground Penetrating Radar</strong>
                <span className="archviz-description--full">&mdash; subsurface utility detection and concrete scanning for safe excavation and renovation.</span>
                <span className="archviz-description--compact">&mdash; utility detection and concrete scanning for safer excavation and renovation.</span>
              </li>
            </ul>
            <a href="/laser-scanning" className="btn-primary services-solid-btn btn-scan">
              Learn about Scanning &rarr;
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
