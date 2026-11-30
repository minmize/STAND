import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { createProceduralTextures, ProceduralTextures } from './textures';
import { buildStandModel, StandModelRig } from './buildStandModel';
import { buildStandPlusModel, StandPlusModelRig } from './buildStandPlusModel';
import {
  CameraPresetId,
  EditionMode,
  STAND_COMPONENTS,
  STAND_PLUS_COMPONENTS,
  StandAccessoryType,
  StandKitId,
} from '../data/componentsData';

export interface SceneStateInput {
  edition: EditionMode;
  explode: number; // 0..1 target
  fold: number; // 0..1 target
  sections: 3 | 4;
  accessory: StandAccessoryType;
  kit: StandKitId;
  solidified: boolean;
  autoRotate: boolean;
  hoveredId: string | null;
  isolatedId: string | null;
}

export interface AnchorProjection {
  visible: boolean;
  x: number;
  y: number;
  width: number;
  height: number;
  componentId: string | null;
}

export interface StandSceneCallbacks {
  onHoverChange: (componentId: string | null) => void;
  onSelectComponent: (componentId: string | null) => void;
  onAnchorFrame: (projection: AnchorProjection) => void;
  onWebGLError?: (message: string) => void;
}

interface ClonedMaterialMeta {
  material: THREE.MeshStandardMaterial;
  baseColor: THREE.Color;
  baseOpacity: number;
  baseTransparent: boolean;
  baseDepthWrite: boolean;
}

function isolateGroupMaterials(componentGroups: Map<string, THREE.Group>) {
  const registry = new Map<string, { meshes: ClonedMaterialMeta[]; edges: THREE.LineBasicMaterial[] }>();

  componentGroups.forEach((group, compId) => {
    const meshes: ClonedMaterialMeta[] = [];
    const edges: THREE.LineBasicMaterial[] = [];
    const clonedMatCache = new Map<THREE.Material, THREE.MeshStandardMaterial>();
    const clonedEdgeCache = new Map<THREE.Material, THREE.LineBasicMaterial>();

    group.traverse((obj) => {
      if ((obj as THREE.Mesh).isMesh) {
        const mesh = obj as THREE.Mesh;
        const origMat = mesh.material as THREE.MeshStandardMaterial;
        if (!origMat) return;
        let cloned = clonedMatCache.get(origMat);
        if (!cloned) {
          cloned = origMat.clone();
          clonedMatCache.set(origMat, cloned);
        }
        mesh.material = cloned;
        meshes.push({
          material: cloned,
          baseColor: cloned.color.clone(),
          baseOpacity: cloned.opacity,
          baseTransparent: cloned.transparent,
          baseDepthWrite: cloned.depthWrite,
        });
      } else if ((obj as THREE.LineSegments).isLineSegments) {
        const line = obj as THREE.LineSegments;
        const origEdge = line.material as THREE.LineBasicMaterial;
        if (!origEdge) return;
        let clonedEdge = clonedEdgeCache.get(origEdge);
        if (!clonedEdge) {
          clonedEdge = origEdge.clone();
          clonedEdgeCache.set(origEdge, clonedEdge);
        }
        line.material = clonedEdge;
        edges.push(clonedEdge);
      }
    });

    registry.set(compId, { meshes, edges });
  });

  return registry;
}

export class StandSceneController {
  private container: HTMLElement;
  private callbacks: StandSceneCallbacks;
  private renderer!: THREE.WebGLRenderer;
  private scene!: THREE.Scene;
  private camera!: THREE.PerspectiveCamera;
  private controls!: OrbitControls;
  private pmremGenerator?: THREE.PMREMGenerator;
  private envRenderTarget?: THREE.WebGLRenderTarget;
  private textures!: ProceduralTextures;
  private standRig!: StandModelRig;
  private standPlusRig!: StandPlusModelRig;
  private standMaterialMeta!: ReturnType<typeof isolateGroupMaterials>;
  private plusMaterialMeta!: ReturnType<typeof isolateGroupMaterials>;
  private floorMesh!: THREE.Mesh;

  private raycaster = new THREE.Raycaster();
  private pointerNdc = new THREE.Vector2(-99, -99);
  private pointerInside = false;
  private pointerDownPos = { x: 0, y: 0 };
  private isDragging = false;
  private lastHoveredFromRay: string | null = null;
  private hoverCooldownUntil = 0;

  private currentExplode = 0;
  private currentFold = 0;
  private state: SceneStateInput;

  // Smooth camera transition
  private cameraLerpActive = false;
  private desiredCamPos = new THREE.Vector3(6.6, 2.9, 7.6);
  private desiredTarget = new THREE.Vector3(0, 0.72, 0);

  private animFrameId = 0;
  private startTime = performance.now();
  private lastFrameTime = performance.now();
  private resizeObserver?: ResizeObserver;
  private disposed = false;

  // Reusable math vectors
  private tmpBox = new THREE.Box3();
  private tmpCenter = new THREE.Vector3();
  private tmpProj = new THREE.Vector3();
  private yAxis = new THREE.Vector3(0, 1, 0);
  private tmpOrbitOffset = new THREE.Vector3();

  constructor(
    container: HTMLElement,
    initialState: SceneStateInput,
    callbacks: StandSceneCallbacks
  ) {
    this.container = container;
    this.state = { ...initialState };
    this.currentExplode = initialState.explode;
    this.currentFold = initialState.fold;
    this.callbacks = callbacks;

    this.init();
  }

  private init() {
    const width = Math.max(this.container.clientWidth, 320);
    const height = Math.max(this.container.clientHeight, 320);

    try {
      this.renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: false,
        powerPreference: 'high-performance',
      });
    } catch (err) {
      this.callbacks.onWebGLError?.(
        err instanceof Error ? err.message : 'Unable to initialize WebGL context.'
      );
      return;
    }

    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    this.renderer.setSize(width, height);
    this.renderer.setClearColor(0x050507, 1);
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.08;
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    this.renderer.domElement.style.display = 'block';
    this.renderer.domElement.style.width = '100%';
    this.renderer.domElement.style.height = '100%';
    this.renderer.domElement.style.outline = 'none';
    this.container.appendChild(this.renderer.domElement);

    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color(0x050507);
    this.scene.fog = new THREE.FogExp2(0x050507, 0.042);

    const aspect = width / height;
    const baseFov = aspect < 1.1 ? 47 : 40;
    this.camera = new THREE.PerspectiveCamera(baseFov, aspect, 0.1, 60);
    this.camera.position.copy(this.desiredCamPos);

    // Subtle monochrome studio HDR reflection environment
    try {
      this.pmremGenerator = new THREE.PMREMGenerator(this.renderer);
      const roomEnv = new RoomEnvironment();
      this.envRenderTarget = this.pmremGenerator.fromScene(roomEnv, 0.04);
      this.scene.environment = this.envRenderTarget.texture;
      this.scene.environmentIntensity = 0.55;
      roomEnv.dispose();
    } catch {
      // Fallback safely to direct lights if PMREM fails on minimal GPU
    }

    // Precision 3-point monochrome studio lighting
    const ambient = new THREE.AmbientLight(0xdce2f0, 0.45);
    this.scene.add(ambient);

    const keyLight = new THREE.DirectionalLight(0xffffff, 2.1);
    keyLight.position.set(4.5, 7.5, 5.2);
    keyLight.castShadow = true;
    keyLight.shadow.mapSize.set(1024, 1024);
    keyLight.shadow.camera.near = 1;
    keyLight.shadow.camera.far = 20;
    keyLight.shadow.camera.left = -4;
    keyLight.shadow.camera.right = 4;
    keyLight.shadow.camera.top = 5;
    keyLight.shadow.camera.bottom = -4;
    keyLight.shadow.bias = -0.0005;
    this.scene.add(keyLight);

    // Crisp back-left rim light separating white geometry cleanly from #050507 background
    const rimLight = new THREE.DirectionalLight(0xf3f6ff, 2.3);
    rimLight.position.set(-5.0, 4.2, -4.5);
    this.scene.add(rimLight);

    const fillLight = new THREE.DirectionalLight(0xc9d2e3, 0.75);
    fillLight.position.set(0, -3.5, 4.0);
    this.scene.add(fillLight);

    this.textures = createProceduralTextures();

    // Subtle architectural floor reticle
    const floorGeo = new THREE.PlaneGeometry(14, 14);
    const floorMat = new THREE.MeshStandardMaterial({
      map: this.textures.floorGrid,
      roughness: 0.92,
      metalness: 0.05,
    });
    this.floorMesh = new THREE.Mesh(floorGeo, floorMat);
    this.floorMesh.rotation.x = -Math.PI / 2;
    this.floorMesh.position.y = -1.94;
    this.floorMesh.receiveShadow = true;
    this.floorMesh.raycast = () => {};
    this.scene.add(this.floorMesh);

    // Build both CAD rigs
    this.standRig = buildStandModel(this.textures);
    this.standMaterialMeta = isolateGroupMaterials(this.standRig.componentGroups);
    this.scene.add(this.standRig.root);

    this.standPlusRig = buildStandPlusModel(this.textures);
    this.plusMaterialMeta = isolateGroupMaterials(this.standPlusRig.componentGroups);
    this.scene.add(this.standPlusRig.root);

    this.controls = new OrbitControls(this.camera, this.renderer.domElement);
    this.controls.enableDamping = true;
    this.controls.dampingFactor = 0.065;
    this.controls.autoRotate = false;
    this.controls.enablePan = true;
    this.controls.minDistance = 2.0;
    this.controls.maxDistance = 22.0;
    this.controls.maxPolarAngle = Math.PI * 0.88;
    this.controls.target.copy(this.desiredTarget);
    this.controls.update();

    this.controls.addEventListener('start', () => {
      // Any direct user camera gesture overrides preset fly-to smoothly
      this.cameraLerpActive = false;
    });

    this.bindEvents();
    this.syncVisibility();
    this.animate();
  }

  private bindEvents() {
    const dom = this.renderer.domElement;

    const onPointerMove = (e: PointerEvent) => {
      const rect = dom.getBoundingClientRect();
      this.pointerNdc.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      this.pointerNdc.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
      this.pointerInside = true;

      if (this.isDragging) {
        const dx = e.clientX - this.pointerDownPos.x;
        const dy = e.clientY - this.pointerDownPos.y;
        if (dx * dx + dy * dy > 25) {
          // Orbit drag in progress
          dom.style.cursor = 'grabbing';
        }
      }
    };

    const onPointerDown = (e: PointerEvent) => {
      this.isDragging = true;
      this.pointerDownPos = { x: e.clientX, y: e.clientY };
    };

    const onPointerUp = (e: PointerEvent) => {
      const dx = e.clientX - this.pointerDownPos.x;
      const dy = e.clientY - this.pointerDownPos.y;
      const wasClick = dx * dx + dy * dy <= 25;
      this.isDragging = false;

      if (wasClick) {
        const rect = dom.getBoundingClientRect();
        this.pointerNdc.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
        this.pointerNdc.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
        const hitId = this.pickComponentId();
        this.callbacks.onSelectComponent(hitId);
      }
    };

    const onPointerLeave = () => {
      this.pointerInside = false;
      this.isDragging = false;
      if (this.lastHoveredFromRay !== null) {
        this.lastHoveredFromRay = null;
        this.callbacks.onHoverChange(null);
      }
      dom.style.cursor = 'grab';
    };

    dom.addEventListener('pointermove', onPointerMove);
    dom.addEventListener('pointerdown', onPointerDown);
    dom.addEventListener('pointerup', onPointerUp);
    dom.addEventListener('pointerleave', onPointerLeave);

    this.resizeObserver = new ResizeObserver(() => {
      if (this.disposed) return;
      const w = Math.max(this.container.clientWidth, 320);
      const h = Math.max(this.container.clientHeight, 320);
      const aspect = w / h;
      this.camera.fov = aspect < 1.1 ? 47 : 40;
      this.camera.aspect = aspect;
      this.camera.updateProjectionMatrix();
      this.renderer.setSize(w, h);
    });
    this.resizeObserver.observe(this.container);

    // Save cleanup closures on instance via private array
    this.cleanupListeners = () => {
      dom.removeEventListener('pointermove', onPointerMove);
      dom.removeEventListener('pointerdown', onPointerDown);
      dom.removeEventListener('pointerup', onPointerUp);
      dom.removeEventListener('pointerleave', onPointerLeave);
    };
  }

  private cleanupListeners?: () => void;

  public updateState(next: Partial<SceneStateInput>) {
    this.state = { ...this.state, ...next };
    this.syncVisibility();
  }

  private syncVisibility() {
    if (!this.standRig || !this.standPlusRig) return;
    const isPlus = this.state.edition === 'stand-plus';
    this.standRig.root.visible = !isPlus;
    this.standPlusRig.root.visible = isPlus;
  }

  public setCameraPreset(preset: CameraPresetId, explodeOverride?: number) {
    const e = explodeOverride !== undefined ? explodeOverride : this.state.explode;
    if (this.state.edition === 'stand-plus') {
      if (preset === 'reset' || preset === 'iso') {
        this.desiredCamPos.set(5.8 + e * 1.4, 2.2 + e * 0.5, 6.4 + e * 1.4);
        this.desiredTarget.set(0, 0.35 + e * 0.2, 0);
      } else {
        this.desiredCamPos.set(5.4 + e * 1.2, 2.0 + e * 0.4, 6.0 + e * 1.2);
        this.desiredTarget.set(0, 0.3 + e * 0.15, 0);
      }
      this.cameraLerpActive = true;
      return;
    }

    switch (preset) {
      case 'iso':
      case 'reset':
        this.desiredCamPos.set(6.6 + e * 2.2, 2.9 + e * 0.7, 7.6 + e * 2.4);
        this.desiredTarget.set(0, 0.72 + e * 0.25, 0);
        break;
      case 'four-sides':
        this.desiredCamPos.set(3.4 + e * 1.1, 0.75, 3.6 + e * 1.1);
        this.desiredTarget.set(0, 0.1, 0);
        break;
      case 'joints':
        this.desiredCamPos.set(2.9, 1.85 + e * 0.75, 3.2);
        this.desiredTarget.set(0, 1.25 + e * 0.6, 0);
        break;
      case 'tripod':
        this.desiredCamPos.set(3.9 + e * 1.0, -0.35, 4.1 + e * 1.0);
        this.desiredTarget.set(0, -1.35 - e * 0.15, 0);
        break;
      case 'folded':
        this.desiredCamPos.set(4.5, 1.2, 5.2);
        this.desiredTarget.set(-0.08, 0.05, 0);
        break;
    }
    this.cameraLerpActive = true;
  }

  public focusComponent(componentId: string) {
    const list =
      this.state.edition === 'stand-plus' ? STAND_PLUS_COMPONENTS : STAND_COMPONENTS;
    const def = list.find((c) => c.id === componentId);
    if (!def) return;
    const exploded = this.state.explode > 0.35;
    const pos = exploded ? def.cameraFocus.explodedPos : def.cameraFocus.assembledPos;
    const tgt =
      exploded && def.cameraFocus.explodedTarget
        ? def.cameraFocus.explodedTarget
        : def.cameraFocus.target;
    this.desiredCamPos.set(pos[0], pos[1], pos[2]);
    this.desiredTarget.set(tgt[0], tgt[1], tgt[2]);
    this.cameraLerpActive = true;
  }

  public zoomByFactor(factor: number) {
    if (!this.camera || !this.controls) return;
    this.cameraLerpActive = false;
    const offset = this.camera.position.clone().sub(this.controls.target);
    const len = offset.length();
    const nextLen = THREE.MathUtils.clamp(len * factor, 2.0, 22.0);
    offset.setLength(nextLen);
    this.camera.position.copy(this.controls.target).add(offset);
    this.controls.update();
  }

  private pickComponentId(): string | null {
    if (!this.pointerInside) return null;
    const activeRoot =
      this.state.edition === 'stand-plus' ? this.standPlusRig.root : this.standRig.root;
    this.raycaster.setFromCamera(this.pointerNdc, this.camera);
    const intersects = this.raycaster.intersectObject(activeRoot, true);
    for (const hit of intersects) {
      let cur: THREE.Object3D | null = hit.object;
      while (cur) {
        if (cur.userData && typeof cur.userData.componentId === 'string') {
          if (cur.visible) return cur.userData.componentId;
        }
        cur = cur.parent;
      }
    }
    return null;
  }

  private applyComponentVisualFocus(activeId: string | null, isolatedId: string | null) {
    const registry =
      this.state.edition === 'stand-plus' ? this.plusMaterialMeta : this.standMaterialMeta;
    const hasIsolation = isolatedId !== null;

    registry.forEach(({ meshes, edges }, compId) => {
      const isHighlighted = compId === activeId;
      const isDimmed = hasIsolation && compId !== isolatedId && compId !== activeId;

      for (const m of meshes) {
        if (isHighlighted) {
          m.material.emissive.setHex(0xffffff);
          m.material.emissiveIntensity = 0.2;
          m.material.opacity = m.baseOpacity;
          m.material.transparent = m.baseTransparent;
          m.material.depthWrite = m.baseDepthWrite;
        } else if (isDimmed) {
          m.material.emissive.setHex(0x000000);
          m.material.emissiveIntensity = 0;
          m.material.transparent = true;
          m.material.opacity = 0.16;
          m.material.depthWrite = false;
        } else {
          m.material.emissive.setHex(0x000000);
          m.material.emissiveIntensity = 0;
          m.material.opacity = m.baseOpacity;
          m.material.transparent = m.baseTransparent;
          m.material.depthWrite = m.baseDepthWrite;
        }
      }

      for (const e of edges) {
        if (isHighlighted) {
          e.opacity = 0.78;
        } else if (isDimmed) {
          e.opacity = 0.04;
        } else {
          e.opacity = 0.17;
        }
      }
    });
  }

  private animate = () => {
    if (this.disposed) return;
    this.animFrameId = requestAnimationFrame(this.animate);

    const nowSec = (performance.now() - this.startTime) * 0.001;

    // Smoothly interpolate explode and fold kinematics
    this.currentExplode = THREE.MathUtils.lerp(this.currentExplode, this.state.explode, 0.12);
    this.currentFold = THREE.MathUtils.lerp(this.currentFold, this.state.fold, 0.11);

    if (this.state.edition === 'stand-plus') {
      this.standPlusRig.updateKinematics({
        explode: this.currentExplode,
        solidified: this.state.solidified,
        time: nowSec,
      });
      this.floorMesh.position.y = -1.86 - this.currentExplode * 0.56;
    } else {
      const standKit: Exclude<StandKitId, 'stand-plus'> =
        this.state.kit === 'base' ? 'base' : 'pro';
      this.standRig.updateKinematics({
        explode: this.currentExplode,
        fold: this.currentFold,
        sections: this.state.sections,
        accessory: this.state.accessory,
        kit: standKit,
      });
      this.floorMesh.position.y = -1.88 - this.currentExplode * 0.64;
    }

    // Camera fly-to interpolation
    if (this.cameraLerpActive) {
      this.camera.position.lerp(this.desiredCamPos, 0.09);
      this.controls.target.lerp(this.desiredTarget, 0.09);
      if (
        this.camera.position.distanceToSquared(this.desiredCamPos) < 0.0005 &&
        this.controls.target.distanceToSquared(this.desiredTarget) < 0.0005
      ) {
        this.cameraLerpActive = false;
      }
    }

    const nowMs = performance.now();
    const dtSec = Math.min((nowMs - this.lastFrameTime) * 0.001, 0.05);
    this.lastFrameTime = nowMs;

    // Raycast hover detection BEFORE applying auto-rotation so hovering freezes immediately
    if (!this.isDragging && this.pointerInside) {
      const rayHover = this.pickComponentId();
      if (rayHover !== this.lastHoveredFromRay) {
        this.lastHoveredFromRay = rayHover;
        this.callbacks.onHoverChange(rayHover);
      }
      this.renderer.domElement.style.cursor = rayHover ? 'pointer' : 'grab';
    }

    const effectiveHover = this.lastHoveredFromRay ?? this.state.hoveredId;
    if (effectiveHover !== null) {
      this.hoverCooldownUntil = nowMs + 450;
    }
    const isHoverPaused = effectiveHover !== null || nowMs < this.hoverCooldownUntil;

    // Apply gentle Y-axis auto-rotation directly on camera offset so OrbitControls damping never coasts into a hover
    if (
      this.state.autoRotate &&
      !isHoverPaused &&
      !this.state.isolatedId &&
      !this.isDragging &&
      !this.cameraLerpActive
    ) {
      this.tmpOrbitOffset.copy(this.camera.position).sub(this.controls.target);
      this.tmpOrbitOffset.applyAxisAngle(this.yAxis, -dtSec * 0.14);
      this.camera.position.copy(this.controls.target).add(this.tmpOrbitOffset);
    }

    this.controls.update();

    // Visual highlight & dimming
    const activeId = effectiveHover ?? this.state.isolatedId;
    this.applyComponentVisualFocus(activeId, this.state.isolatedId);

    // Render scene
    this.renderer.render(this.scene, this.camera);

    // Project active component 3D anchor to 2D screen coordinates
    const width = this.container.clientWidth;
    const height = this.container.clientHeight;
    if (activeId && width > 0 && height > 0) {
      const groups =
        this.state.edition === 'stand-plus'
          ? this.standPlusRig.componentGroups
          : this.standRig.componentGroups;
      const targetGroup = groups.get(activeId);
      if (targetGroup && targetGroup.visible) {
        this.tmpBox.setFromObject(targetGroup);
        if (!this.tmpBox.isEmpty()) {
          this.tmpBox.getCenter(this.tmpCenter);
          this.tmpProj.copy(this.tmpCenter).project(this.camera);
          if (this.tmpProj.z <= 1) {
            const px = (this.tmpProj.x * 0.5 + 0.5) * width;
            const py = (-this.tmpProj.y * 0.5 + 0.5) * height;
            this.callbacks.onAnchorFrame({
              visible: true,
              x: px,
              y: py,
              width,
              height,
              componentId: activeId,
            });
            return;
          }
        }
      }
    }

    this.callbacks.onAnchorFrame({
      visible: false,
      x: 0,
      y: 0,
      width,
      height,
      componentId: null,
    });
  };

  public dispose() {
    this.disposed = true;
    cancelAnimationFrame(this.animFrameId);
    this.resizeObserver?.disconnect();
    this.cleanupListeners?.();
    this.controls?.dispose();
    this.standRig?.dispose();
    this.standPlusRig?.dispose();
    this.textures?.dispose();
    this.floorMesh?.geometry.dispose();
    (this.floorMesh?.material as THREE.Material)?.dispose();
    this.envRenderTarget?.dispose();
    this.pmremGenerator?.dispose();
    this.renderer?.dispose();
    if (this.renderer?.domElement && this.renderer.domElement.parentNode === this.container) {
      this.container.removeChild(this.renderer.domElement);
    }
  }
}
