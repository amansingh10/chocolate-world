import * as THREE from 'three';

function createNoiseSeed(x: number, y: number) {
  const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453123;
  return s - Math.floor(s);
}

/**
 * Generates subtle satin-tempered chocolate micro-grain bump and roughness maps.
 */
export function createChocolateSurfaceMaps(): {
  bumpMap: THREE.CanvasTexture;
  roughnessMap: THREE.CanvasTexture;
} {
  const size = 256;

  const bumpCanvas = document.createElement('canvas');
  bumpCanvas.width = size;
  bumpCanvas.height = size;
  const bCtx = bumpCanvas.getContext('2d')!;
  const bImg = bCtx.createImageData(size, size);

  const roughCanvas = document.createElement('canvas');
  roughCanvas.width = size;
  roughCanvas.height = size;
  const rCtx = roughCanvas.getContext('2d')!;
  const rImg = rCtx.createImageData(size, size);

  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const idx = (y * size + x) * 4;
      const n1 = createNoiseSeed(x * 0.6, y * 0.6);
      const n2 = Math.sin(x * 0.08 + Math.cos(y * 0.06) * 2.5) * 0.5 + 0.5;
      const bVal = Math.floor(118 + n1 * 18 + n2 * 14);
      const rVal = Math.floor(48 + n1 * 26 + n2 * 22);

      bImg.data[idx] = bVal;
      bImg.data[idx + 1] = bVal;
      bImg.data[idx + 2] = bVal;
      bImg.data[idx + 3] = 255;

      rImg.data[idx] = rVal;
      rImg.data[idx + 1] = rVal;
      rImg.data[idx + 2] = rVal;
      rImg.data[idx + 3] = 255;
    }
  }

  bCtx.putImageData(bImg, 0, 0);
  rCtx.putImageData(rImg, 0, 0);

  const bumpMap = new THREE.CanvasTexture(bumpCanvas);
  bumpMap.wrapS = bumpMap.wrapT = THREE.RepeatWrapping;
  bumpMap.repeat.set(2, 3);

  const roughnessMap = new THREE.CanvasTexture(roughCanvas);
  roughnessMap.wrapS = roughnessMap.wrapT = THREE.RepeatWrapping;
  roughnessMap.repeat.set(2, 3);

  return { bumpMap, roughnessMap };
}

/**
 * Generates veined roasted cacao bean bump texture.
 */
export function createCacaoBeanTexture(): THREE.CanvasTexture {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = '#7b7b7b';
  ctx.fillRect(0, 0, size, size);

  // Organic longitudinal cacao veins
  for (let i = 0; i < 42; i++) {
    const startX = (i / 42) * size;
    ctx.beginPath();
    ctx.strokeStyle = i % 2 === 0 ? 'rgba(30,30,30,0.45)' : 'rgba(205,205,205,0.28)';
    ctx.lineWidth = 1.2 + createNoiseSeed(i, 3.1) * 2.4;
    ctx.moveTo(startX, 0);
    for (let y = 0; y <= size; y += 24) {
      const sway = Math.sin(y * 0.04 + i) * 6;
      ctx.lineTo(startX + sway, y);
    }
    ctx.stroke();
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  return tex;
}

/**
 * Generates a delicate gold embossed brand / custom engraving plaque texture.
 */
export function createEngravingTexture(text: string, cocoaText: string): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 192;
  const ctx = canvas.getContext('2d')!;

  ctx.clearRect(0, 0, canvas.width, canvas.height);

  // Subtle metallic parchment gradient band
  const grad = ctx.createLinearGradient(0, 0, 512, 192);
  grad.addColorStop(0, '#1B0D09');
  grad.addColorStop(0.5, '#29140E');
  grad.addColorStop(1, '#160906');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 512, 192);

  // Double hairline champagne border
  ctx.strokeStyle = '#C58A48';
  ctx.lineWidth = 3;
  ctx.strokeRect(10, 10, 492, 172);
  ctx.strokeStyle = 'rgba(245, 233, 213, 0.35)';
  ctx.lineWidth = 1;
  ctx.strokeRect(18, 18, 476, 156);

  // Top label
  ctx.fillStyle = '#C58A48';
  ctx.font = '600 18px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('CHOCOLATÉ · ATELIER', 256, 56);

  // Main engraved line
  const display = (text.trim() || 'BESPOKE EDITION').toUpperCase().slice(0, 18);
  ctx.fillStyle = '#F5E9D5';
  ctx.font = '500 34px Georgia, serif';
  ctx.fillText(display, 256, 108);

  // Bottom cacao percentage
  ctx.fillStyle = 'rgba(197, 138, 72, 0.9)';
  ctx.font = '500 16px sans-serif';
  ctx.fillText(`${cocoaText} · SMALL BATCH`, 256, 150);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

/**
 * Generates an extruded beveled trapezoidal chocolate pip geometry for authentic molded bar squares.
 */
export function createChocolatePipGeometry(width = 0.62, height = 0.62, depth = 0.16): THREE.ExtrudeGeometry {
  const r = 0.08;
  const hw = width / 2;
  const hh = height / 2;

  const shape = new THREE.Shape();
  shape.moveTo(-hw + r, -hh);
  shape.lineTo(hw - r, -hh);
  shape.quadraticCurveTo(hw, -hh, hw, -hh + r);
  shape.lineTo(hw, hh - r);
  shape.quadraticCurveTo(hw, hh, hw - r, hh);
  shape.lineTo(-hw + r, hh);
  shape.quadraticCurveTo(-hw, hh, -hw, hh - r);
  shape.lineTo(-hw, -hh + r);
  shape.quadraticCurveTo(-hw, -hh, -hw + r, -hh);

  const geom = new THREE.ExtrudeGeometry(shape, {
    depth,
    bevelEnabled: true,
    bevelThickness: 0.065,
    bevelSize: 0.065,
    bevelSegments: 5,
    curveSegments: 8,
  });

  geom.center();
  geom.computeVertexNormals();
  return geom;
}

/**
 * Generates a realistic almond-shaped roasted cacao bean geometry with natural flattened ridges.
 */
export function createCacaoBeanGeometry(): THREE.BufferGeometry {
  const geom = new THREE.SphereGeometry(0.18, 22, 16);
  const pos = geom.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    let x = pos.getX(i);
    let y = pos.getY(i);
    let z = pos.getZ(i);

    // Taper ends slightly into almond silhouette
    const yNorm = y / 0.18;
    const taper = 1 - Math.pow(Math.abs(yNorm), 2.1) * 0.42;
    x *= taper * 0.92;
    y *= 1.48;
    // Slightly flatten one axis with subtle longitudinal ridges
    const ridge = Math.sin(Math.atan2(z, x) * 6) * 0.009;
    z = z * 0.56 * taper + ridge * Math.sign(z || 1);

    pos.setXYZ(i, x, y, z);
  }
  geom.computeVertexNormals();
  return geom;
}
