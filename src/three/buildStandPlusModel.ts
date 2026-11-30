import * as THREE from 'three';
import { ProceduralTextures } from './textures';

export interface StandPlusKinematicsParams {
  explode: number; // 0..1
  solidified: boolean;
  time: number;
}

export interface StandPlusModelRig {
  root: THREE.Group;
  componentGroups: Map<string, THREE.Group>;
  updateKinematics: (params: StandPlusKinematicsParams) => void;
  dispose: () => void;
}

function tagPlusComponent(rootObj: THREE.Object3D, componentId: string) {
  rootObj.userData.componentId = componentId;
  rootObj.traverse((child) => {
    child.userData.componentId = componentId;
    if ((child as THREE.Mesh).isMesh) {
      child.castShadow = true;
      child.receiveShadow = true;
    }
  });
}

function addPlusEdges(mesh: THREE.Mesh, mat: THREE.LineBasicMaterial, angle = 32) {
  const edges = new THREE.EdgesGeometry(mesh.geometry, angle);
  const seg = new THREE.LineSegments(edges, mat);
  seg.raycast = () => {};
  mesh.add(seg);
}

/**
 * Builds the futuristic STAND+ (Liquid-Solid Transitional MPTM Metal Edition).
 * Features 4 interactive components:
 * - mptm-dock: Weighted electric induction power base + rear power conduit
 * - mptm-actuator: Capacitive illuminated touch phase-lock ring
 * - mptm-body: Sculptable liquid-solid MPTM spine that ripples subtly when liquid & locks crisp solid on command
 * - mptm-head: Adaptive contoured universal cradle crown
 */
export function buildStandPlusModel(textures: ProceduralTextures): StandPlusModelRig {
  const root = new THREE.Group();
  root.name = 'STAND_PLUS_MPTM_ASSEMBLY';

  const dockMat = new THREE.MeshStandardMaterial({
    color: 0xf0f2f6,
    roughness: 0.34,
    metalness: 0.25,
    bumpMap: textures.anodizedBump,
    bumpScale: 0.004,
  });

  const steelMat = new THREE.MeshStandardMaterial({
    color: 0xd4dbe4,
    roughness: 0.2,
    metalness: 0.88,
  });

  const darkMat = new THREE.MeshStandardMaterial({
    color: 0x13151b,
    roughness: 0.6,
    metalness: 0.35,
  });

  const mptmMaterial = new THREE.MeshStandardMaterial({
    color: 0xf4f7fc,
    roughness: 0.1,
    metalness: 0.94,
    bumpMap: textures.mptmNormal,
    bumpScale: 0.018,
  });

  const haloMat = new THREE.MeshStandardMaterial({
    color: 0xffffff,
    emissive: 0xffffff,
    emissiveIntensity: 0.9,
    roughness: 0.15,
    metalness: 0.1,
  });

  const edgeMat = new THREE.LineBasicMaterial({
    color: 0xffffff,
    transparent: true,
    opacity: 0.18,
  });

  const componentGroups = new Map<string, THREE.Group>();
  const reg = (id: string) => {
    const g = new THREE.Group();
    g.name = id;
    componentGroups.set(id, g);
    return g;
  };

  // =========================================================================
  // 1. PLUS-04: Electric Phase-Control Power Base
  // =========================================================================
  const dockGroup = reg('mptm-dock');
  {
    const basePlinth = new THREE.Mesh(
      new THREE.CylinderGeometry(0.95, 1.06, 0.22, 48),
      dockMat
    );
    basePlinth.position.y = -0.04;
    addPlusEdges(basePlinth, edgeMat, 36);
    dockGroup.add(basePlinth);

    const inductionRecess = new THREE.Mesh(
      new THREE.CylinderGeometry(0.62, 0.68, 0.08, 36),
      darkMat
    );
    inductionRecess.position.y = 0.08;
    dockGroup.add(inductionRecess);

    const powerHalo = new THREE.Mesh(
      new THREE.TorusGeometry(0.68, 0.018, 12, 48),
      haloMat
    );
    powerHalo.rotation.x = Math.PI / 2;
    powerHalo.position.y = 0.08;
    dockGroup.add(powerHalo);

    // Braided electric power conduit stub exiting rear
    const cordCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, -0.04, -0.98),
      new THREE.Vector3(0, -0.09, -1.36),
      new THREE.Vector3(0.28, -0.14, -1.72),
    ]);
    const powerCord = new THREE.Mesh(
      new THREE.TubeGeometry(cordCurve, 16, 0.042, 10, false),
      darkMat
    );
    dockGroup.add(powerCord);

    const plugCollar = new THREE.Mesh(
      new THREE.CylinderGeometry(0.068, 0.068, 0.14, 16),
      steelMat
    );
    plugCollar.rotation.x = Math.PI / 2;
    plugCollar.position.set(0, -0.04, -0.96);
    dockGroup.add(plugCollar);
  }
  tagPlusComponent(dockGroup, 'mptm-dock');
  root.add(dockGroup);

  // =========================================================================
  // 2. PLUS-03: Touch Solidification Control Ring
  // =========================================================================
  const actuatorGroup = reg('mptm-actuator');
  {
    const seat = new THREE.Mesh(
      new THREE.CylinderGeometry(0.36, 0.44, 0.24, 36),
      steelMat
    );
    addPlusEdges(seat, edgeMat, 35);
    actuatorGroup.add(seat);

    const touchRing = new THREE.Mesh(
      new THREE.TorusGeometry(0.38, 0.03, 14, 48),
      haloMat
    );
    touchRing.rotation.x = Math.PI / 2;
    touchRing.position.y = 0.03;
    actuatorGroup.add(touchRing);

    const touchButton = new THREE.Mesh(
      new THREE.CylinderGeometry(0.075, 0.075, 0.05, 24),
      haloMat
    );
    touchButton.rotation.x = Math.PI / 2;
    touchButton.position.set(0, 0.02, 0.39);
    actuatorGroup.add(touchButton);
  }
  tagPlusComponent(actuatorGroup, 'mptm-actuator');
  root.add(actuatorGroup);

  // =========================================================================
  // 3. PLUS-02: MPTM Liquid-Solid Transitional Spine
  // =========================================================================
  const bodyGroup = reg('mptm-body');
  const spineCurvePoints = [
    new THREE.Vector3(0, 0, 0),
    new THREE.Vector3(0.06, 0.65, 0.18),
    new THREE.Vector3(-0.22, 1.35, 0.24),
    new THREE.Vector3(-0.14, 2.1, -0.14),
    new THREE.Vector3(0.18, 2.75, 0.08),
    new THREE.Vector3(0.02, 3.22, 0.14),
  ];
  const spineCurve = new THREE.CatmullRomCurve3(spineCurvePoints);
  const spineGeo = new THREE.TubeGeometry(spineCurve, 64, 0.185, 24, false);
  const baseSpinePositions = new Float32Array(spineGeo.attributes.position.array);
  const spineMesh = new THREE.Mesh(spineGeo, mptmMaterial);
  bodyGroup.add(spineMesh);

  // Tapered organic phase collar nodes along spine
  [0.2, 0.55, 0.85].forEach((t) => {
    const pt = spineCurve.getPoint(t);
    const node = new THREE.Mesh(
      new THREE.SphereGeometry(0.215, 24, 24),
      mptmMaterial
    );
    node.position.copy(pt);
    node.scale.set(1.06, 0.85, 1.06);
    bodyGroup.add(node);
  });

  // Animated phase transition scan ring
  const scanRing = new THREE.Mesh(
    new THREE.TorusGeometry(0.28, 0.018, 12, 36),
    haloMat
  );
  scanRing.rotation.x = Math.PI / 2;
  bodyGroup.add(scanRing);

  tagPlusComponent(bodyGroup, 'mptm-body');
  root.add(bodyGroup);

  // =========================================================================
  // 4. PLUS-01: Adaptive MPTM Universal Crown
  // =========================================================================
  const headGroup = reg('mptm-head');
  {
    const stem = new THREE.Mesh(
      new THREE.CylinderGeometry(0.14, 0.18, 0.18, 24),
      mptmMaterial
    );
    headGroup.add(stem);

    // Molded three-finger adaptive cradle conforming around irregular hardware
    for (let i = 0; i < 3; i++) {
      const ang = (i * Math.PI * 2) / 3 + Math.PI / 6;
      const fingerCurve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(Math.cos(ang) * 0.08, 0.06, Math.sin(ang) * 0.08),
        new THREE.Vector3(Math.cos(ang) * 0.28, 0.2, Math.sin(ang) * 0.28),
        new THREE.Vector3(Math.cos(ang) * 0.26, 0.42, Math.sin(ang) * 0.26),
        new THREE.Vector3(Math.cos(ang) * 0.16, 0.52, Math.sin(ang) * 0.16),
      ]);
      const finger = new THREE.Mesh(
        new THREE.TubeGeometry(fingerCurve, 18, 0.055, 14, false),
        mptmMaterial
      );
      headGroup.add(finger);

      const tip = new THREE.Mesh(
        new THREE.SphereGeometry(0.062, 16, 16),
        mptmMaterial
      );
      tip.position.set(Math.cos(ang) * 0.16, 0.52, Math.sin(ang) * 0.16);
      headGroup.add(tip);
    }
  }
  tagPlusComponent(headGroup, 'mptm-head');
  root.add(headGroup);

  // Guide lines when exploded
  const guidePositions = new Float32Array(6 * 3);
  const guideGeo = new THREE.BufferGeometry();
  guideGeo.setAttribute('position', new THREE.BufferAttribute(guidePositions, 3));
  const guideMat = new THREE.LineBasicMaterial({
    color: 0xffffff,
    transparent: true,
    opacity: 0,
  });
  const guideLines = new THREE.LineSegments(guideGeo, guideMat);
  guideLines.raycast = () => {};
  root.add(guideLines);

  let phaseTransitionTime = 0;
  let lastSolidState = false;

  function updateKinematics(params: StandPlusKinematicsParams) {
    const e = THREE.MathUtils.clamp(params.explode, 0, 1);

    if (params.solidified !== lastSolidState) {
      lastSolidState = params.solidified;
      phaseTransitionTime = params.time;
    }

    // Vertical positioning & clean split-apart separation
    dockGroup.position.set(0, -1.65 - e * 0.5, 0);
    actuatorGroup.position.set(0, -1.42 - e * 0.15, 0);
    bodyGroup.position.set(0, -1.32 + e * 0.25, 0);
    headGroup.position.set(0.02, 1.92 + e * 0.82, 0.14);

    // Liquid vs Solidified material properties & organic micro-undulation
    if (params.solidified) {
      mptmMaterial.roughness = 0.34;
      mptmMaterial.metalness = 0.32;
      mptmMaterial.bumpScale = 0.004;
      haloMat.emissiveIntensity = 1.4;
      const elapsed = params.time - phaseTransitionTime;
      scanRing.visible = elapsed < 1.1;
      if (scanRing.visible) {
        const progress = elapsed / 1.1;
        scanRing.position.set(0, progress * 3.2, 0);
      }
    } else {
      mptmMaterial.roughness = 0.08;
      mptmMaterial.metalness = 0.94;
      mptmMaterial.bumpScale = 0.022;
      textures.mptmNormal.offset.y = params.time * 0.08;
      haloMat.emissiveIntensity = 0.55 + Math.sin(params.time * 2.5) * 0.25;
      scanRing.visible = false;
    }

    // Subtle vertex ripple in liquid state; frozen crisp in solidified state
    const posAttr = spineGeo.attributes.position as THREE.BufferAttribute;
    const arr = posAttr.array as Float32Array;
    const amp = params.solidified ? 0 : 0.024;
    for (let i = 0; i < arr.length; i += 3) {
      const bx = baseSpinePositions[i];
      const by = baseSpinePositions[i + 1];
      const bz = baseSpinePositions[i + 2];
      if (amp === 0) {
        arr[i] = bx;
        arr[i + 1] = by;
        arr[i + 2] = bz;
      } else {
        const wave = Math.sin(by * 3.2 - params.time * 2.2) * amp;
        arr[i] = bx + wave;
        arr[i + 1] = by;
        arr[i + 2] = bz + Math.cos(by * 2.6 - params.time * 1.8) * amp;
      }
    }
    posAttr.needsUpdate = true;

    // Guide lines
    guideMat.opacity = e * 0.32;
    guideLines.visible = e > 0.01;
    if (guideLines.visible) {
      guidePositions[0] = 0;
      guidePositions[1] = -1.65 - e * 0.5;
      guidePositions[2] = 0;
      guidePositions[3] = 0;
      guidePositions[4] = 2.15 + e * 0.82;
      guidePositions[5] = 0.14;
      (guideGeo.attributes.position as THREE.BufferAttribute).needsUpdate = true;
    }
  }

  updateKinematics({ explode: 0, solidified: false, time: 0 });

  function dispose() {
    root.traverse((obj) => {
      if ((obj as THREE.Mesh).isMesh || (obj as THREE.LineSegments).isLineSegments) {
        (obj as THREE.Mesh).geometry?.dispose();
      }
    });
    dockMat.dispose();
    steelMat.dispose();
    darkMat.dispose();
    mptmMaterial.dispose();
    haloMat.dispose();
    edgeMat.dispose();
    guideMat.dispose();
  }

  return {
    root,
    componentGroups,
    updateKinematics,
    dispose,
  };
}
