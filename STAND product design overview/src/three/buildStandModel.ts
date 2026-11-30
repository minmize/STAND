import * as THREE from 'three';
import { ProceduralTextures } from './textures';
import { StandAccessoryType, StandKitId } from '../data/componentsData';

export interface StandMaterials {
  ceramicWhite: THREE.MeshStandardMaterial;
  matteWhite: THREE.MeshStandardMaterial;
  brushedSteel: THREE.MeshStandardMaterial;
  darkRecess: THREE.MeshStandardMaterial;
  siliconeWhite: THREE.MeshStandardMaterial;
  puttyMat: THREE.MeshStandardMaterial;
  tapeMat: THREE.MeshStandardMaterial;
  edgeLine: THREE.LineBasicMaterial;
  guideLine: THREE.LineBasicMaterial;
}

export interface StandKinematicsParams {
  explode: number; // 0..1
  fold: number; // 0..1
  sections: 3 | 4;
  accessory: StandAccessoryType;
  kit: Exclude<StandKitId, 'stand-plus'>;
}

interface GuidePair {
  group: THREE.Object3D;
  originLocal: THREE.Vector3;
}

export interface StandModelRig {
  root: THREE.Group;
  componentGroups: Map<string, THREE.Group>;
  materials: StandMaterials;
  updateKinematics: (params: StandKinematicsParams) => void;
  dispose: () => void;
}

function tagComponent(rootObj: THREE.Object3D, componentId: string) {
  rootObj.userData.componentId = componentId;
  rootObj.traverse((child) => {
    child.userData.componentId = componentId;
    if ((child as THREE.Mesh).isMesh) {
      child.castShadow = true;
      child.receiveShadow = true;
    }
  });
}

function addCadEdges(
  targetMesh: THREE.Mesh,
  edgeMat: THREE.LineBasicMaterial,
  thresholdAngle = 30
) {
  const edges = new THREE.EdgesGeometry(targetMesh.geometry, thresholdAngle);
  const line = new THREE.LineSegments(edges, edgeMat);
  line.raycast = () => {}; // Keep raycasting exclusively on solid meshes
  targetMesh.add(line);
}

/**
 * Builds the precision monochrome CAD model of The STAND with 12 distinct interactive components:
 * - Upper/lower 3-prong hubs
 * - Extendable Section 4 bar (3 vs 4 sections)
 * - 180-deg full-range joint + 360-deg lockable ratchet joint
 * - Exposed aluminum-steel alloy core inside the 4-sided bar
 * - 4 distinct bar faces (+Z slide-in, +X screw, -Z flat suction, -X bent-nail)
 * - Tripod legs with silicone suction cups + mounting tape + reusable putty
 * - Modular phone clamp & hanger hook end-effectors
 */
export function buildStandModel(textures: ProceduralTextures): StandModelRig {
  const root = new THREE.Group();
  root.name = 'THE_STAND_ASSEMBLY';

  const materials: StandMaterials = {
    ceramicWhite: new THREE.MeshStandardMaterial({
      color: 0xf1f3f6,
      roughness: 0.34,
      metalness: 0.22,
      bumpMap: textures.anodizedBump,
      bumpScale: 0.004,
    }),
    matteWhite: new THREE.MeshStandardMaterial({
      color: 0xe2e5eb,
      roughness: 0.46,
      metalness: 0.14,
      bumpMap: textures.knurlBump,
      bumpScale: 0.012,
    }),
    brushedSteel: new THREE.MeshStandardMaterial({
      color: 0xd5dbe4,
      roughness: 0.22,
      metalness: 0.88,
      bumpMap: textures.anodizedBump,
      bumpScale: 0.002,
    }),
    darkRecess: new THREE.MeshStandardMaterial({
      color: 0x16181f,
      roughness: 0.62,
      metalness: 0.45,
    }),
    siliconeWhite: new THREE.MeshStandardMaterial({
      color: 0xf7f9fc,
      roughness: 0.56,
      metalness: 0.04,
      transparent: true,
      opacity: 0.94,
    }),
    puttyMat: new THREE.MeshStandardMaterial({
      color: 0xd7dbe2,
      roughness: 0.72,
      metalness: 0.02,
    }),
    tapeMat: new THREE.MeshStandardMaterial({
      color: 0xffffff,
      roughness: 0.28,
      metalness: 0.1,
    }),
    edgeLine: new THREE.LineBasicMaterial({
      color: 0xffffff,
      transparent: true,
      opacity: 0.16,
    }),
    guideLine: new THREE.LineBasicMaterial({
      color: 0xffffff,
      transparent: true,
      opacity: 0,
    }),
  };

  const componentGroups = new Map<string, THREE.Group>();
  const registerComp = (id: string): THREE.Group => {
    const g = new THREE.Group();
    g.name = id;
    componentGroups.set(id, g);
    return g;
  };

  // =========================================================================
  // 1. COMP-06: Aluminum-Steel Alloy Structural Spine (centered at y = 0)
  // =========================================================================
  const alloyCoreGroup = registerComp('alloy-core');
  {
    // Central octagonal steel shaft
    const shaftGeo = new THREE.CylinderGeometry(0.115, 0.115, 1.88, 8);
    const shaft = new THREE.Mesh(shaftGeo, materials.brushedSteel);
    addCadEdges(shaft, materials.edgeLine, 26);
    alloyCoreGroup.add(shaft);

    // Crossing I-beam reinforcement ribs running vertically inside the 4-sided bar
    const ribGeoA = new THREE.BoxGeometry(0.32, 1.62, 0.048);
    const ribA = new THREE.Mesh(ribGeoA, materials.brushedSteel);
    addCadEdges(ribA, materials.edgeLine);
    alloyCoreGroup.add(ribA);

    const ribGeoB = new THREE.BoxGeometry(0.048, 1.62, 0.32);
    const ribB = new THREE.Mesh(ribGeoB, materials.brushedSteel);
    addCadEdges(ribB, materials.edgeLine);
    alloyCoreGroup.add(ribB);

    // Upper & lower machined aluminum reinforcement bulkheads
    [-0.76, 0, 0.76].forEach((yPos) => {
      const collar = new THREE.Mesh(
        new THREE.BoxGeometry(0.37, 0.065, 0.37),
        materials.ceramicWhite
      );
      collar.position.y = yPos;
      addCadEdges(collar, materials.edgeLine);
      alloyCoreGroup.add(collar);
    });
  }
  tagComponent(alloyCoreGroup, 'alloy-core');
  root.add(alloyCoreGroup);

  // =========================================================================
  // 2. COMP-07..10: Four Specialized Bar Sides (around main column y = 0)
  // =========================================================================
  const barLength = 1.72;

  // COMP-07: Side A — Slide-In Attachment Rail (+Z)
  const slideFaceGroup = registerComp('bar-face-slide');
  {
    const basePlate = new THREE.Mesh(
      new THREE.BoxGeometry(0.46, barLength, 0.042),
      materials.ceramicWhite
    );
    basePlate.position.z = 0.21;
    addCadEdges(basePlate, materials.edgeLine);
    slideFaceGroup.add(basePlate);

    // Left & right raised dovetail track shoulders forming central slide channel
    [-0.145, 0.145].forEach((xOff) => {
      const rail = new THREE.Mesh(
        new THREE.BoxGeometry(0.11, barLength - 0.04, 0.036),
        materials.ceramicWhite
      );
      rail.position.set(xOff, 0, 0.244);
      addCadEdges(rail, materials.edgeLine);
      slideFaceGroup.add(rail);
    });

    // Dark recessed T-slot floor
    const slotBack = new THREE.Mesh(
      new THREE.BoxGeometry(0.18, barLength - 0.04, 0.012),
      materials.darkRecess
    );
    slotBack.position.set(0, 0, 0.232);
    slideFaceGroup.add(slotBack);

    // Detent lock notches along track
    [-0.55, 0, 0.55].forEach((yPos) => {
      const notch = new THREE.Mesh(
        new THREE.BoxGeometry(0.16, 0.03, 0.016),
        materials.brushedSteel
      );
      notch.position.set(0, yPos, 0.242);
      slideFaceGroup.add(notch);
    });

    // Seated quick-swap modular slide shoe inside the channel
    const sliderBlock = new THREE.Mesh(
      new THREE.BoxGeometry(0.17, 0.22, 0.045),
      materials.ceramicWhite
    );
    sliderBlock.position.set(0, 0.26, 0.262);
    addCadEdges(sliderBlock, materials.edgeLine);
    slideFaceGroup.add(sliderBlock);

    const sliderLatch = new THREE.Mesh(
      new THREE.BoxGeometry(0.08, 0.09, 0.025),
      materials.brushedSteel
    );
    sliderLatch.position.set(0, 0.26, 0.292);
    slideFaceGroup.add(sliderLatch);
  }
  tagComponent(slideFaceGroup, 'bar-face-slide');
  root.add(slideFaceGroup);

  // COMP-08: Side B — Threaded Screw Face (+X)
  const screwFaceGroup = registerComp('bar-face-screw');
  {
    const basePlate = new THREE.Mesh(
      new THREE.BoxGeometry(0.042, barLength, 0.46),
      materials.ceramicWhite
    );
    basePlate.position.x = 0.21;
    addCadEdges(basePlate, materials.edgeLine);
    screwFaceGroup.add(basePlate);

    // Longitudinal recessed spine groove
    const strip = new THREE.Mesh(
      new THREE.BoxGeometry(0.014, barLength - 0.14, 0.14),
      materials.darkRecess
    );
    strip.position.x = 0.232;
    screwFaceGroup.add(strip);

    // 5 countersunk hardened-steel threaded bosses
    [-0.64, -0.32, 0, 0.32, 0.64].forEach((yPos) => {
      const boss = new THREE.Mesh(
        new THREE.CylinderGeometry(0.072, 0.072, 0.032, 20),
        materials.brushedSteel
      );
      boss.rotation.z = Math.PI / 2;
      boss.position.set(0.232, yPos, 0);
      addCadEdges(boss, materials.edgeLine, 35);
      screwFaceGroup.add(boss);

      const bore = new THREE.Mesh(
        new THREE.CylinderGeometry(0.038, 0.038, 0.036, 16),
        materials.darkRecess
      );
      bore.rotation.z = Math.PI / 2;
      bore.position.set(0.234, yPos, 0);
      screwFaceGroup.add(bore);
    });
  }
  tagComponent(screwFaceGroup, 'bar-face-screw');
  root.add(screwFaceGroup);

  // COMP-09: Side C — Flat Suction-Cup Plate (-Z)
  const flatFaceGroup = registerComp('bar-face-flat');
  {
    const basePlate = new THREE.Mesh(
      new THREE.BoxGeometry(0.46, barLength, 0.042),
      materials.ceramicWhite
    );
    basePlate.position.z = -0.21;
    addCadEdges(basePlate, materials.edgeLine);
    flatFaceGroup.add(basePlate);

    // Micro-lapped ultra-smooth outer vacuum pad plate
    const planarPad = new THREE.Mesh(
      new THREE.BoxGeometry(0.41, barLength - 0.08, 0.02),
      new THREE.MeshStandardMaterial({
        color: 0xf9fafb,
        roughness: 0.14,
        metalness: 0.15,
      })
    );
    planarPad.position.z = -0.236;
    addCadEdges(planarPad, materials.edgeLine);
    flatFaceGroup.add(planarPad);

    // Subtle engraved planar alignment marks flush inside surface
    [-0.48, 0.48].forEach((yPos) => {
      const tick = new THREE.Mesh(
        new THREE.BoxGeometry(0.26, 0.012, 0.004),
        materials.brushedSteel
      );
      tick.position.set(0, yPos, -0.246);
      flatFaceGroup.add(tick);
    });
  }
  tagComponent(flatFaceGroup, 'bar-face-flat');
  root.add(flatFaceGroup);

  // COMP-10: Side D — Angled Nail-Capture Side (-X)
  const nailFaceGroup = registerComp('bar-face-nail');
  {
    const basePlate = new THREE.Mesh(
      new THREE.BoxGeometry(0.042, barLength, 0.46),
      materials.ceramicWhite
    );
    basePlate.position.x = -0.21;
    addCadEdges(basePlate, materials.edgeLine);
    nailFaceGroup.add(basePlate);

    // 3 precision angled nail-bending capture channels
    [-0.48, 0, 0.48].forEach((yPos, idx) => {
      const housing = new THREE.Mesh(
        new THREE.BoxGeometry(0.03, 0.24, 0.26),
        materials.brushedSteel
      );
      housing.position.set(-0.232, yPos, 0);
      addCadEdges(housing, materials.edgeLine);
      nailFaceGroup.add(housing);

      // Entry port
      const entry = new THREE.Mesh(
        new THREE.CylinderGeometry(0.036, 0.036, 0.034, 16),
        materials.darkRecess
      );
      entry.rotation.z = Math.PI / 2;
      entry.position.set(-0.236, yPos + 0.045, 0);
      nailFaceGroup.add(entry);

      // Curved lateral deflection channel showing sideways nail bend
      const channel = new THREE.Mesh(
        new THREE.BoxGeometry(0.022, 0.12, 0.04),
        materials.darkRecess
      );
      channel.rotation.x = 0.58;
      channel.position.set(-0.238, yPos - 0.025, 0.042);
      nailFaceGroup.add(channel);

      // On middle slot, render a bent stainless steel nail demo showing the locking principle
      if (idx === 1) {
        const nailHead = new THREE.Mesh(
          new THREE.CylinderGeometry(0.048, 0.048, 0.018, 16),
          materials.brushedSteel
        );
        nailHead.rotation.z = Math.PI / 2;
        nailHead.position.set(-0.268, yPos + 0.045, 0);
        nailFaceGroup.add(nailHead);

        const nailCurve = new THREE.CatmullRomCurve3([
          new THREE.Vector3(-0.268, yPos + 0.045, 0),
          new THREE.Vector3(-0.24, yPos + 0.035, 0.005),
          new THREE.Vector3(-0.242, yPos - 0.055, 0.085),
        ]);
        const nailShaft = new THREE.Mesh(
          new THREE.TubeGeometry(nailCurve, 12, 0.015, 8, false),
          materials.brushedSteel
        );
        nailFaceGroup.add(nailShaft);
      }
    });
  }
  tagComponent(nailFaceGroup, 'bar-face-nail');
  root.add(nailFaceGroup);

  // =========================================================================
  // 3. COMP-05: 360° Lockable Ratchet Rotation Joint (y = 1.03)
  // =========================================================================
  const joint360Group = registerComp('joint-360');
  {
    const lowerFlange = new THREE.Mesh(
      new THREE.CylinderGeometry(0.24, 0.25, 0.07, 24),
      materials.brushedSteel
    );
    lowerFlange.position.y = -0.11;
    addCadEdges(lowerFlange, materials.edgeLine, 32);
    joint360Group.add(lowerFlange);

    // Knurled 360° lockable ring
    const ratchetCollar = new THREE.Mesh(
      new THREE.CylinderGeometry(0.265, 0.265, 0.14, 32),
      materials.matteWhite
    );
    ratchetCollar.position.y = 0;
    addCadEdges(ratchetCollar, materials.edgeLine, 35);
    joint360Group.add(ratchetCollar);

    // 18 radial index notches around circumference for crisp visual reading
    for (let i = 0; i < 18; i++) {
      const ang = (i / 18) * Math.PI * 2;
      const tooth = new THREE.Mesh(
        new THREE.BoxGeometry(0.022, 0.145, 0.024),
        materials.darkRecess
      );
      tooth.position.set(Math.cos(ang) * 0.262, 0, Math.sin(ang) * 0.262);
      tooth.rotation.y = -ang;
      joint360Group.add(tooth);
    }

    const upperFlange = new THREE.Mesh(
      new THREE.CylinderGeometry(0.21, 0.24, 0.08, 24),
      materials.ceramicWhite
    );
    upperFlange.position.y = 0.11;
    addCadEdges(upperFlange, materials.edgeLine, 32);
    joint360Group.add(upperFlange);
  }
  tagComponent(joint360Group, 'joint-360');
  root.add(joint360Group);

  // =========================================================================
  // 4. COMP-04: 180° Full-Range-of-Motion Joint (y = 1.41)
  // =========================================================================
  const joint180Group = registerComp('joint-180');
  {
    const baseSeat = new THREE.Mesh(
      new THREE.CylinderGeometry(0.2, 0.21, 0.07, 24),
      materials.ceramicWhite
    );
    baseSeat.position.y = -0.13;
    addCadEdges(baseSeat, materials.edgeLine);
    joint180Group.add(baseSeat);

    // Twin vertical clevis cheeks
    [-0.125, 0.125].forEach((xPos) => {
      const cheek = new THREE.Mesh(
        new THREE.BoxGeometry(0.065, 0.24, 0.26),
        materials.ceramicWhite
      );
      cheek.position.set(xPos, -0.01, 0);
      addCadEdges(cheek, materials.edgeLine);
      joint180Group.add(cheek);

      const cap = new THREE.Mesh(
        new THREE.CylinderGeometry(0.13, 0.13, 0.065, 24),
        materials.ceramicWhite
      );
      cap.rotation.z = Math.PI / 2;
      cap.position.set(xPos, 0.11, 0);
      addCadEdges(cap, materials.edgeLine, 35);
      joint180Group.add(cap);
    });

    // Cross-axle hardened steel pivot pin
    const axle = new THREE.Mesh(
      new THREE.CylinderGeometry(0.072, 0.072, 0.36, 20),
      materials.brushedSteel
    );
    axle.rotation.z = Math.PI / 2;
    axle.position.set(0, 0.11, 0);
    addCadEdges(axle, materials.edgeLine, 35);
    joint180Group.add(axle);

    // Knurled high-torque lock dial on +X side
    const lockDial = new THREE.Mesh(
      new THREE.CylinderGeometry(0.11, 0.11, 0.06, 24),
      materials.matteWhite
    );
    lockDial.rotation.z = Math.PI / 2;
    lockDial.position.set(0.21, 0.11, 0);
    addCadEdges(lockDial, materials.edgeLine, 35);
    joint180Group.add(lockDial);

    const dialCore = new THREE.Mesh(
      new THREE.CylinderGeometry(0.045, 0.045, 0.068, 16),
      materials.darkRecess
    );
    dialCore.rotation.z = Math.PI / 2;
    dialCore.position.set(0.212, 0.11, 0);
    joint180Group.add(dialCore);
  }
  tagComponent(joint180Group, 'joint-180');
  root.add(joint180Group);

  // =========================================================================
  // 5. Upper Pivoting Arm Assembly (rotates at joint-180 axle for fold)
  // =========================================================================
  const upperArmPivot = new THREE.Group();
  upperArmPivot.name = 'upper-arm-pivot';
  root.add(upperArmPivot);

  // Upper knuckle tongue seated between joint-180 clevis cheeks
  const upperKnuckle = new THREE.Group();
  {
    const tongue = new THREE.Mesh(
      new THREE.CylinderGeometry(0.11, 0.11, 0.16, 24),
      materials.brushedSteel
    );
    tongue.rotation.z = Math.PI / 2;
    addCadEdges(tongue, materials.edgeLine, 35);
    upperKnuckle.add(tongue);

    const neck = new THREE.Mesh(
      new THREE.BoxGeometry(0.24, 0.16, 0.24),
      materials.ceramicWhite
    );
    neck.position.y = 0.12;
    addCadEdges(neck, materials.edgeLine);
    upperKnuckle.add(neck);
  }
  tagComponent(upperKnuckle, 'joint-180');
  upperArmPivot.add(upperKnuckle);

  // COMP-03: Extendable Section 4 Bar
  const section4Group = registerComp('section-4-bar');
  {
    const extLen = 0.92;
    const body = new THREE.Mesh(
      new THREE.BoxGeometry(0.32, extLen, 0.32),
      materials.ceramicWhite
    );
    addCadEdges(body, materials.edgeLine);
    section4Group.add(body);

    // Matching mini 4-sided detailing on section 4
    const frontRail = new THREE.Mesh(
      new THREE.BoxGeometry(0.11, extLen - 0.12, 0.025),
      materials.darkRecess
    );
    frontRail.position.z = 0.158;
    section4Group.add(frontRail);

    [-0.25, 0.25].forEach((yPos) => {
      const screwBoss = new THREE.Mesh(
        new THREE.CylinderGeometry(0.048, 0.048, 0.024, 16),
        materials.brushedSteel
      );
      screwBoss.rotation.z = Math.PI / 2;
      screwBoss.position.set(0.165, yPos, 0);
      section4Group.add(screwBoss);
    });

    // Lower quick-detent locking collar
    const detentCollar = new THREE.Mesh(
      new THREE.CylinderGeometry(0.195, 0.195, 0.09, 24),
      materials.brushedSteel
    );
    detentCollar.position.y = -extLen / 2 + 0.045;
    addCadEdges(detentCollar, materials.edgeLine, 35);
    section4Group.add(detentCollar);
  }
  tagComponent(section4Group, 'section-4-bar');
  upperArmPivot.add(section4Group);

  // COMP-02: Upper 3-Pronged Attachment Hub
  const upper3ProngGroup = registerComp('upper-3prong');
  {
    const hubDisk = new THREE.Mesh(
      new THREE.CylinderGeometry(0.21, 0.18, 0.11, 24),
      materials.ceramicWhite
    );
    addCadEdges(hubDisk, materials.edgeLine, 32);
    upper3ProngGroup.add(hubDisk);

    // 3 radial prongs (120 deg apart)
    for (let i = 0; i < 3; i++) {
      const ang = (i * Math.PI * 2) / 3;
      const prong = new THREE.Mesh(
        new THREE.BoxGeometry(0.08, 0.14, 0.24),
        materials.brushedSteel
      );
      prong.position.set(Math.sin(ang) * 0.16, 0.09, Math.cos(ang) * 0.16);
      prong.rotation.y = ang;
      addCadEdges(prong, materials.edgeLine);
      upper3ProngGroup.add(prong);
    }

    // Center threaded quick-lock stud
    const stud = new THREE.Mesh(
      new THREE.CylinderGeometry(0.055, 0.055, 0.15, 16),
      materials.darkRecess
    );
    stud.position.y = 0.09;
    upper3ProngGroup.add(stud);
  }
  tagComponent(upper3ProngGroup, 'upper-3prong');
  upperArmPivot.add(upper3ProngGroup);

  // COMP-01: Modular End Accessory (Phone Clamp / Hanger Hook)
  const accessoryGroup = registerComp('accessory-mount');
  const clampSubGroup = new THREE.Group();
  const hookSubGroup = new THREE.Group();

  // Phone clamp sub-assembly
  {
    const stem = new THREE.Mesh(
      new THREE.CylinderGeometry(0.075, 0.09, 0.14, 20),
      materials.brushedSteel
    );
    stem.position.y = 0.07;
    addCadEdges(stem, materials.edgeLine, 35);
    clampSubGroup.add(stem);

    const cradleBack = new THREE.Mesh(
      new THREE.BoxGeometry(0.56, 0.2, 0.065),
      materials.ceramicWhite
    );
    cradleBack.position.y = 0.24;
    addCadEdges(cradleBack, materials.edgeLine);
    clampSubGroup.add(cradleBack);

    // Dual spring jaws
    [-0.25, 0.25].forEach((xSide) => {
      const jaw = new THREE.Mesh(
        new THREE.BoxGeometry(0.065, 0.26, 0.19),
        materials.ceramicWhite
      );
      jaw.position.set(xSide, 0.28, 0.065);
      addCadEdges(jaw, materials.edgeLine);
      clampSubGroup.add(jaw);

      const pad = new THREE.Mesh(
        new THREE.BoxGeometry(0.02, 0.2, 0.12),
        materials.darkRecess
      );
      pad.position.set(xSide - Math.sign(xSide) * 0.032, 0.29, 0.07);
      clampSubGroup.add(pad);
    });

    const clampKnob = new THREE.Mesh(
      new THREE.CylinderGeometry(0.06, 0.06, 0.05, 18),
      materials.matteWhite
    );
    clampKnob.rotation.x = Math.PI / 2;
    clampKnob.position.set(0, 0.24, -0.055);
    clampSubGroup.add(clampKnob);
  }

  // Heavy-duty curved hanger hook sub-assembly
  {
    const stem = new THREE.Mesh(
      new THREE.CylinderGeometry(0.075, 0.09, 0.14, 20),
      materials.brushedSteel
    );
    stem.position.y = 0.07;
    addCadEdges(stem, materials.edgeLine, 35);
    hookSubGroup.add(stem);

    const hookCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, 0.14, 0),
      new THREE.Vector3(0, 0.34, 0),
      new THREE.Vector3(0, 0.44, 0.16),
      new THREE.Vector3(0, 0.34, 0.32),
      new THREE.Vector3(0, 0.18, 0.26),
    ]);
    const hookMesh = new THREE.Mesh(
      new THREE.TubeGeometry(hookCurve, 24, 0.046, 12, false),
      materials.ceramicWhite
    );
    addCadEdges(hookMesh, materials.edgeLine, 35);
    hookSubGroup.add(hookMesh);

    const tipCap = new THREE.Mesh(
      new THREE.SphereGeometry(0.052, 16, 16),
      materials.brushedSteel
    );
    tipCap.position.set(0, 0.18, 0.26);
    hookSubGroup.add(tipCap);
  }

  accessoryGroup.add(clampSubGroup);
  accessoryGroup.add(hookSubGroup);
  tagComponent(accessoryGroup, 'accessory-mount');
  upperArmPivot.add(accessoryGroup);

  // =========================================================================
  // 6. COMP-11: Lower 3-Pronged Universal Base Hub (y = -1.03)
  // =========================================================================
  const lower3ProngGroup = registerComp('lower-3prong');
  {
    const hubCore = new THREE.Mesh(
      new THREE.CylinderGeometry(0.22, 0.26, 0.18, 24),
      materials.ceramicWhite
    );
    addCadEdges(hubCore, materials.edgeLine, 32);
    lower3ProngGroup.add(hubCore);

    const lowerRing = new THREE.Mesh(
      new THREE.CylinderGeometry(0.29, 0.27, 0.08, 24),
      materials.brushedSteel
    );
    lowerRing.position.y = -0.11;
    addCadEdges(lowerRing, materials.edgeLine, 32);
    lower3ProngGroup.add(lowerRing);

    // 3 symmetrical radial prong brackets (aligned with tripod legs)
    for (let i = 0; i < 3; i++) {
      const ang = (i * Math.PI * 2) / 3;
      const prongBracket = new THREE.Mesh(
        new THREE.BoxGeometry(0.18, 0.15, 0.12),
        materials.ceramicWhite
      );
      prongBracket.position.set(Math.cos(ang) * 0.24, -0.05, Math.sin(ang) * 0.24);
      prongBracket.rotation.y = -ang;
      addCadEdges(prongBracket, materials.edgeLine);
      lower3ProngGroup.add(prongBracket);
    }
  }
  tagComponent(lower3ProngGroup, 'lower-3prong');
  root.add(lower3ProngGroup);

  // =========================================================================
  // 7. COMP-12: Tripod Legs, Suction Cups, Double-Sided Tape & Putty Kit
  // =========================================================================
  const tripodGroup = registerComp('tripod-mounts');
  const legContainers: THREE.Group[] = [];
  const legSwingPivots: THREE.Group[] = [];
  const suctionCups: THREE.Group[] = [];
  const roughMountPacks: THREE.Group[] = [];

  for (let i = 0; i < 3; i++) {
    const ang = (i * Math.PI * 2) / 3;
    const legContainer = new THREE.Group();
    legContainer.rotation.y = -ang;

    const swingPivot = new THREE.Group();
    swingPivot.position.set(0.22, -1.14, 0);

    // Folding clevis knuckle
    const clevis = new THREE.Mesh(
      new THREE.CylinderGeometry(0.058, 0.058, 0.12, 16),
      materials.brushedSteel
    );
    clevis.rotation.x = Math.PI / 2;
    addCadEdges(clevis, materials.edgeLine, 35);
    swingPivot.add(clevis);

    // Strut arm extending outward along +X, -Y at angle -0.58 rad
    const legLength = 0.92;
    const strutAngle = -0.58;
    const strutGroup = new THREE.Group();
    strutGroup.rotation.z = strutAngle;

    const strut = new THREE.Mesh(
      new THREE.BoxGeometry(legLength, 0.085, 0.095),
      materials.ceramicWhite
    );
    strut.position.x = legLength / 2;
    addCadEdges(strut, materials.edgeLine);
    strutGroup.add(strut);

    // Top strut rib
    const rib = new THREE.Mesh(
      new THREE.BoxGeometry(legLength - 0.14, 0.025, 0.045),
      materials.brushedSteel
    );
    rib.position.set(legLength / 2, 0.052, 0);
    strutGroup.add(rib);

    swingPivot.add(strutGroup);

    // Foot ball joint + Vacuum Suction Cup (keeps horizontal orientation relative to floor when deployed)
    const cupGroup = new THREE.Group();
    const tipX = Math.cos(strutAngle) * legLength;
    const tipY = Math.sin(strutAngle) * legLength;
    cupGroup.position.set(tipX, tipY, 0);

    const anklePin = new THREE.Mesh(
      new THREE.SphereGeometry(0.055, 16, 16),
      materials.brushedSteel
    );
    cupGroup.add(anklePin);

    const cupHousing = new THREE.Mesh(
      new THREE.CylinderGeometry(0.09, 0.14, 0.08, 24),
      materials.ceramicWhite
    );
    cupHousing.position.y = -0.07;
    addCadEdges(cupHousing, materials.edgeLine, 35);
    cupGroup.add(cupHousing);

    const suctionFlange = new THREE.Mesh(
      new THREE.CylinderGeometry(0.14, 0.25, 0.09, 28),
      materials.siliconeWhite
    );
    suctionFlange.position.y = -0.15;
    addCadEdges(suctionFlange, materials.edgeLine, 40);
    cupGroup.add(suctionFlange);

    // Release pull-tab
    const pullTab = new THREE.Mesh(
      new THREE.BoxGeometry(0.07, 0.018, 0.06),
      materials.siliconeWhite
    );
    pullTab.position.set(0.25, -0.18, 0);
    cupGroup.add(pullTab);

    swingPivot.add(cupGroup);

    // Double-Sided Mounting Tape square pad with peel-tab + Reusable Putty cushion
    const roughPack = new THREE.Group();
    roughPack.position.set(tipX, tipY - 0.14, 0);

    const tapePad = new THREE.Mesh(
      new THREE.BoxGeometry(0.28, 0.026, 0.28),
      materials.tapeMat
    );
    addCadEdges(tapePad, materials.edgeLine, 35);
    roughPack.add(tapePad);

    // Peel-liner corner tab so mounting tape is unmistakably readable
    const peelTab = new THREE.Mesh(
      new THREE.BoxGeometry(0.08, 0.012, 0.09),
      materials.brushedSteel
    );
    peelTab.position.set(0.15, 0.012, 0.11);
    roughPack.add(peelTab);

    // Molded reusable putty block directly beneath tape pad
    const puttyPad = new THREE.Mesh(
      new THREE.CylinderGeometry(0.16, 0.175, 0.058, 12),
      materials.puttyMat
    );
    puttyPad.position.y = -0.068;
    addCadEdges(puttyPad, materials.edgeLine, 35);
    roughPack.add(puttyPad);

    swingPivot.add(roughPack);

    legContainer.add(swingPivot);
    tripodGroup.add(legContainer);

    legContainers.push(legContainer);
    legSwingPivots.push(swingPivot);
    suctionCups.push(cupGroup);
    roughMountPacks.push(roughPack);
  }
  tagComponent(tripodGroup, 'tripod-mounts');
  root.add(tripodGroup);

  // =========================================================================
  // 8. Dynamic CAD Assembly Guide Lines (visible when Split Apart > 0)
  // =========================================================================
  const guidePairs: GuidePair[] = [
    { group: slideFaceGroup, originLocal: new THREE.Vector3(0, 0, 0.21) },
    { group: screwFaceGroup, originLocal: new THREE.Vector3(0.21, 0, 0) },
    { group: flatFaceGroup, originLocal: new THREE.Vector3(0, 0, -0.21) },
    { group: nailFaceGroup, originLocal: new THREE.Vector3(-0.21, 0, 0) },
    { group: joint360Group, originLocal: new THREE.Vector3(0, 1.03, 0) },
    { group: joint180Group, originLocal: new THREE.Vector3(0, 1.41, 0) },
    { group: lower3ProngGroup, originLocal: new THREE.Vector3(0, -1.03, 0) },
  ];
  const guidePositions = new Float32Array(guidePairs.length * 2 * 3);
  const guideGeo = new THREE.BufferGeometry();
  guideGeo.setAttribute('position', new THREE.BufferAttribute(guidePositions, 3));
  const guideLines = new THREE.LineSegments(guideGeo, materials.guideLine);
  guideLines.raycast = () => {};
  root.add(guideLines);

  // =========================================================================
  // 9. Kinematics Updater (Assembled / Split Apart / Folded / 3-4 Sec / Kit)
  // =========================================================================
  function updateKinematics(params: StandKinematicsParams) {
    const e = THREE.MathUtils.clamp(params.explode, 0, 1);
    const f = THREE.MathUtils.clamp(params.fold, 0, 1);
    const has4thSection = params.sections === 4;
    const isProKit = params.kit === 'pro';

    // 4 bar sides separate radially outward when exploded, exposing the alloy core
    const faceSpread = e * 0.72;
    slideFaceGroup.position.set(0, 0, faceSpread);
    screwFaceGroup.position.set(faceSpread, 0, 0);
    flatFaceGroup.position.set(0, 0, -faceSpread);
    nailFaceGroup.position.set(-faceSpread, 0, 0);

    // Axial column separation
    joint360Group.position.set(0, 1.03 + e * 0.45, 0);
    const joint180Y = 1.41 + e * 0.85;
    joint180Group.position.set(0, joint180Y, 0);
    lower3ProngGroup.position.set(0, -1.03 - e * 0.48, 0);

    // Upper Arm Pivot tracks joint-180's axle and folds inward alongside the column
    // Offset slightly on -X as it folds so it tucks cleanly parallel to the main bar without colliding
    upperArmPivot.position.set(-f * 0.24, joint180Y + 0.11, 0);
    upperArmPivot.rotation.z = f * 2.86; // ~164 deg inward compact fold

    // Section 4 visibility & position
    section4Group.visible = has4thSection;
    const sec4CenterY = 0.62 + e * 0.42;
    section4Group.position.set(0, sec4CenterY, 0);

    // Upper 3-Prong Hub & Accessory position adapt cleanly for 3- vs 4-section configuration
    const upperHubBaseY = has4thSection ? 1.13 : 0.23;
    const upperHubY = upperHubBaseY + e * (has4thSection ? 0.82 : 0.48);
    upper3ProngGroup.position.set(0, upperHubY, 0);

    // Base Kit hides Pro Kit end clamp/hook unless previewing Pro Kit
    accessoryGroup.visible = isProKit;
    clampSubGroup.visible = params.accessory === 'clamp';
    hookSubGroup.visible = params.accessory === 'hook';
    accessoryGroup.position.set(0, upperHubY + 0.14 + e * 0.48, 0);

    // Tripod legs: fold upward along main spine when f -> 1; separate radially when e -> 1
    legContainers.forEach((container, i) => {
      const ang = (i * Math.PI * 2) / 3;
      container.position.set(
        Math.cos(ang) * e * 0.68,
        -e * 0.12,
        Math.sin(ang) * e * 0.68
      );
    });

    legSwingPivots.forEach((pivot) => {
      pivot.rotation.z = f * 2.1; // Folds struts up parallel to main column
    });

    suctionCups.forEach((cup) => {
      // Suction cups are included in Pro Kit
      cup.visible = isProKit;
      cup.rotation.z = -f * 2.1; // Keep cup upright relative to strut fold
      cup.position.y = -0.504 - e * 0.18;
    });

    roughMountPacks.forEach((pack) => {
      // Mounting tape + reusable putty pads always sit safely above the exploded floor grid
      pack.visible = e > 0.05 || !isProKit;
      const baseDrop = isProKit ? -0.82 - e * 0.24 : -0.62 - e * 0.24;
      pack.position.y = baseDrop;
      pack.rotation.z = -f * 2.1;
    });

    // Update CAD guide lines connecting exploded faces/joints back to origin
    materials.guideLine.opacity = e * 0.3;
    guideLines.visible = e > 0.01;
    if (guideLines.visible) {
      const attr = guideGeo.getAttribute('position') as THREE.BufferAttribute;
      guidePairs.forEach((pair, idx) => {
        const i6 = idx * 6;
        // Origin reference
        guidePositions[i6] = pair.originLocal.x * 0.15;
        guidePositions[i6 + 1] = pair.originLocal.y;
        guidePositions[i6 + 2] = pair.originLocal.z * 0.15;
        // Current exploded position
        guidePositions[i6 + 3] = pair.group.position.x + pair.originLocal.x;
        guidePositions[i6 + 4] = pair.group.position.y;
        guidePositions[i6 + 5] = pair.group.position.z + pair.originLocal.z;
      });
      attr.needsUpdate = true;
    }
  }

  // Initialize assembled state
  updateKinematics({
    explode: 0,
    fold: 0,
    sections: 4,
    accessory: 'clamp',
    kit: 'pro',
  });

  function dispose() {
    root.traverse((obj) => {
      if ((obj as THREE.Mesh).isMesh || (obj as THREE.LineSegments).isLineSegments) {
        const m = obj as THREE.Mesh;
        m.geometry?.dispose();
      }
    });
    Object.values(materials).forEach((mat) => mat.dispose());
  }

  return {
    root,
    componentGroups,
    materials,
    updateKinematics,
    dispose,
  };
}
