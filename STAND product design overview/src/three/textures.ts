import * as THREE from 'three';

export interface ProceduralTextures {
  anodizedBump: THREE.CanvasTexture;
  knurlBump: THREE.CanvasTexture;
  floorGrid: THREE.CanvasTexture;
  mptmNormal: THREE.CanvasTexture;
  dispose: () => void;
}

export function createProceduralTextures(): ProceduralTextures {
  // 1. Subtle micro-bead-blasted anodized aluminum texture
  const anodizedCanvas = document.createElement('canvas');
  anodizedCanvas.width = 256;
  anodizedCanvas.height = 256;
  const aCtx = anodizedCanvas.getContext('2d');
  if (aCtx) {
    const imgData = aCtx.createImageData(256, 256);
    const data = imgData.data;
    // Deterministic pseudo-random micro grain
    let seed = 1337;
    const rand = () => {
      seed = (seed * 16807) % 2147483647;
      return (seed - 1) / 2147483646;
    };
    for (let i = 0; i < data.length; i += 4) {
      const v = Math.floor(118 + rand() * 24);
      data[i] = v;
      data[i + 1] = v;
      data[i + 2] = v;
      data[i + 3] = 255;
    }
    aCtx.putImageData(imgData, 0, 0);
  }
  const anodizedBump = new THREE.CanvasTexture(anodizedCanvas);
  anodizedBump.wrapS = THREE.RepeatWrapping;
  anodizedBump.wrapT = THREE.RepeatWrapping;
  anodizedBump.repeat.set(3, 3);

  // 2. Fine axial/diamond knurling bump map for lock rings & dials
  const knurlCanvas = document.createElement('canvas');
  knurlCanvas.width = 256;
  knurlCanvas.height = 128;
  const kCtx = knurlCanvas.getContext('2d');
  if (kCtx) {
    kCtx.fillStyle = '#606060';
    kCtx.fillRect(0, 0, 256, 128);
    kCtx.strokeStyle = '#e8e8e8';
    kCtx.lineWidth = 2;
    const step = 8;
    for (let x = -128; x < 384; x += step) {
      kCtx.beginPath();
      kCtx.moveTo(x, 0);
      kCtx.lineTo(x + 128, 128);
      kCtx.stroke();

      kCtx.beginPath();
      kCtx.moveTo(x + 128, 0);
      kCtx.lineTo(x, 128);
      kCtx.stroke();
    }
  }
  const knurlBump = new THREE.CanvasTexture(knurlCanvas);
  knurlBump.wrapS = THREE.RepeatWrapping;
  knurlBump.wrapT = THREE.RepeatWrapping;
  knurlBump.repeat.set(4, 1);

  // 3. Architectural floor reticle & fine radial CAD grid fading into obsidian black
  const gridCanvas = document.createElement('canvas');
  gridCanvas.width = 1024;
  gridCanvas.height = 1024;
  const gCtx = gridCanvas.getContext('2d');
  if (gCtx) {
    gCtx.fillStyle = '#050507';
    gCtx.fillRect(0, 0, 1024, 1024);

    // Subtle square CAD grid
    gCtx.strokeStyle = 'rgba(255, 255, 255, 0.045)';
    gCtx.lineWidth = 1;
    const cell = 32;
    for (let i = 0; i <= 1024; i += cell) {
      gCtx.beginPath();
      gCtx.moveTo(i, 0);
      gCtx.lineTo(i, 1024);
      gCtx.stroke();

      gCtx.beginPath();
      gCtx.moveTo(0, i);
      gCtx.lineTo(1024, i);
      gCtx.stroke();
    }

    // Concentric precision target rings
    const cx = 512;
    const cy = 512;
    const radii = [90, 180, 290, 410];
    radii.forEach((r, idx) => {
      gCtx.strokeStyle = idx === 1 ? 'rgba(255, 255, 255, 0.14)' : 'rgba(255, 255, 255, 0.07)';
      gCtx.lineWidth = idx === 1 ? 1.5 : 1;
      gCtx.beginPath();
      gCtx.arc(cx, cy, r, 0, Math.PI * 2);
      gCtx.stroke();
    });

    // Crosshairs
    gCtx.strokeStyle = 'rgba(255, 255, 255, 0.09)';
    gCtx.beginPath();
    gCtx.moveTo(cx - 440, cy);
    gCtx.lineTo(cx + 440, cy);
    gCtx.moveTo(cx, cy - 440);
    gCtx.lineTo(cx, cy + 440);
    gCtx.stroke();

    // Radial vignette to fade smoothly into #050507
    const grad = gCtx.createRadialGradient(cx, cy, 120, cx, cy, 500);
    grad.addColorStop(0, 'rgba(5, 5, 7, 0)');
    grad.addColorStop(0.65, 'rgba(5, 5, 7, 0.35)');
    grad.addColorStop(1, 'rgba(5, 5, 7, 1)');
    gCtx.fillStyle = grad;
    gCtx.fillRect(0, 0, 1024, 1024);
  }
  const floorGrid = new THREE.CanvasTexture(gridCanvas);
  floorGrid.colorSpace = THREE.SRGBColorSpace;
  floorGrid.anisotropy = 8;

  // 4. MPTM liquid ripple height/bump map
  const mptmCanvas = document.createElement('canvas');
  mptmCanvas.width = 256;
  mptmCanvas.height = 256;
  const mCtx = mptmCanvas.getContext('2d');
  if (mCtx) {
    const imgData = mCtx.createImageData(256, 256);
    const d = imgData.data;
    for (let y = 0; y < 256; y++) {
      for (let x = 0; x < 256; x++) {
        const wave =
          Math.sin((x / 256) * Math.PI * 6) * 0.5 +
          Math.cos((y / 256) * Math.PI * 8 + x * 0.05) * 0.5;
        const val = Math.floor(128 + wave * 64);
        const idx = (y * 256 + x) * 4;
        d[idx] = val;
        d[idx + 1] = val;
        d[idx + 2] = val;
        d[idx + 3] = 255;
      }
    }
    mCtx.putImageData(imgData, 0, 0);
  }
  const mptmNormal = new THREE.CanvasTexture(mptmCanvas);
  mptmNormal.wrapS = THREE.RepeatWrapping;
  mptmNormal.wrapT = THREE.RepeatWrapping;
  mptmNormal.repeat.set(2, 4);

  return {
    anodizedBump,
    knurlBump,
    floorGrid,
    mptmNormal,
    dispose: () => {
      anodizedBump.dispose();
      knurlBump.dispose();
      floorGrid.dispose();
      mptmNormal.dispose();
    },
  };
}
