import * as THREE from 'three';

function evaluateRawHeight(x: number, z: number): number {
  // Camada 1: colinas amplas e suaves (ondulações naturais do campo)
  const broad =
    Math.sin(x * 0.023 + 0.4) * Math.cos(z * 0.019 - 0.3) * 2.5 +
    Math.sin((x * 0.71 + z * 0.69) * 0.017) * 1.45;

  // Camada 2: irregularidades médias (depressões, lombas e sulcos do terreno)
  const medium =
    Math.sin(x * 0.068 - z * 0.052 + 1.1) * 0.62 +
    Math.cos(x * 0.047 + z * 0.079 - 0.7) * 0.48;

  // Camada 3: micro-relevo local para o chão não parecer liso sob os pés
  const fine =
    Math.sin(x * 0.19 + z * 0.14) * 0.14 +
    Math.cos(x * 0.15 - z * 0.21 + 0.8) * 0.11;

  return broad + medium + fine;
}

const ORIGIN_HEIGHT_OFFSET = evaluateRawHeight(0, 0);

/**
 * Altura determinística do terreno em qualquer coordenada (x, z) do mundo.
 * Normalizada para que a origem (0, 0) comece próxima a y = 0.
 */
export function getTerrainHeight(x: number, z: number): number {
  const base = evaluateRawHeight(x, z) - ORIGIN_HEIGHT_OFFSET;

  // Suavização leve nos primeiros metros ao redor do spawn inicial
  const distSq = x * x + z * z;
  if (distSq < 100) {
    const t = Math.sqrt(distSq) / 10;
    const smooth = t * t * (3 - 2 * t);
    return base * (0.25 + 0.75 * smooth);
  }

  return base;
}

const _lowSoil = new THREE.Color('#393f30');
const _meadow = new THREE.Color('#4f593c');
const _dryGrass = new THREE.Color('#636446');
const _ridgeEarth = new THREE.Color('#6c5e4a');
const _slopeDirt = new THREE.Color('#574d42');

/**
 * Calcula a cor natural do solo/gramado por vértice com base em altura,
 * inclinação e variação orgânica contínua.
 */
export function writeTerrainVertexColor(
  x: number,
  z: number,
  height: number,
  slope: number,
  out: THREE.Color
): void {
  const patch =
    0.5 +
    0.32 * Math.sin(x * 0.041 + z * 0.037) +
    0.18 * Math.cos(x * 0.095 - z * 0.083);

  // Interpola entre solo úmido nas baixadas, pasto nos planos e terra seca nos altos
  const heightNorm = THREE.MathUtils.clamp((height + 3.2) / 6.8, 0, 1);

  if (heightNorm < 0.35) {
    out.copy(_lowSoil).lerp(_meadow, heightNorm / 0.35);
  } else if (heightNorm < 0.72) {
    out.copy(_meadow).lerp(_dryGrass, (heightNorm - 0.35) / 0.37);
  } else {
    out.copy(_dryGrass).lerp(_ridgeEarth, (heightNorm - 0.72) / 0.28);
  }

  // Manchas orgânicas de terra/vegetação
  if (patch < 0.38) {
    out.lerp(_lowSoil, (0.38 - patch) * 0.75);
  } else if (patch > 0.72) {
    out.lerp(_ridgeEarth, (patch - 0.72) * 0.85);
  }

  // Encostas levemente mais inclinadas expõem mais terra batida
  const slopeBlend = THREE.MathUtils.clamp((slope - 0.05) * 4.2, 0, 0.72);
  if (slopeBlend > 0) {
    out.lerp(_slopeDirt, slopeBlend);
  }
}

export interface TerrainTextures {
  colorMap: THREE.CanvasTexture;
  normalMap: THREE.CanvasTexture;
  roughnessMap: THREE.CanvasTexture;
}

function periodicNoise(
  u: number,
  v: number,
  freqX: number,
  freqY: number,
  phase: number
): number {
  const ax = u * Math.PI * 2 * freqX;
  const ay = v * Math.PI * 2 * freqY;
  return Math.sin(ax + phase) * Math.cos(ay - phase * 0.7);
}

/**
 * Gera texturas PBR seamless (albedo, normalMap e roughnessMap) em código
 * sem dependências externas.
 */
export function createTerrainTextures(
  groundSize: number,
  maxAnisotropy: number
): TerrainTextures {
  const size = 256;
  const heightField = new Float32Array(size * size);

  const colorCanvas = document.createElement('canvas');
  colorCanvas.width = size;
  colorCanvas.height = size;
  const colorCtx = colorCanvas.getContext('2d')!;
  const colorImg = colorCtx.createImageData(size, size);

  const roughCanvas = document.createElement('canvas');
  roughCanvas.width = size;
  roughCanvas.height = size;
  const roughCtx = roughCanvas.getContext('2d')!;
  const roughImg = roughCtx.createImageData(size, size);

  for (let y = 0; y < size; y += 1) {
    const v = y / size;
    for (let x = 0; x < size; x += 1) {
      const u = x / size;
      const idx = y * size + x;

      // Ruído periódico em múltiplas frequências para tiling perfeito sem emendas
      const macro =
        periodicNoise(u, v, 2, 2, 0.4) * 0.35 +
        periodicNoise(u, v, 3, 5, 1.7) * 0.25;
      const mid =
        periodicNoise(u, v, 7, 6, 2.3) * 0.2 +
        periodicNoise(u, v, 11, 13, 0.9) * 0.12;
      const grain =
        periodicNoise(u, v, 23, 19, 3.1) * 0.08 +
        (((Math.sin(x * 12.9898 + y * 78.233) * 43758.5453) % 1 + 1) % 1 -
          0.5) *
          0.14;

      const h = macro + mid + grain;
      heightField[idx] = h;

      // Albedo neutro claro (multiplicado pelas vertexColors do terreno)
      const lum = THREE.MathUtils.clamp(Math.round(212 + h * 34), 155, 245);
      const p = idx * 4;
      colorImg.data[p] = lum;
      colorImg.data[p + 1] = THREE.MathUtils.clamp(lum - 2, 150, 244);
      colorImg.data[p + 2] = THREE.MathUtils.clamp(lum - 8, 142, 236);
      colorImg.data[p + 3] = 255;

      // Rugosidade orgânica: sulcos mais úmidos (0.78) e cristas secas (0.96)
      const roughVal = THREE.MathUtils.clamp(
        Math.round((0.88 - h * 0.1) * 255),
        192,
        248
      );
      roughImg.data[p] = roughVal;
      roughImg.data[p + 1] = roughVal;
      roughImg.data[p + 2] = roughVal;
      roughImg.data[p + 3] = 255;
    }
  }

  colorCtx.putImageData(colorImg, 0, 0);
  roughCtx.putImageData(roughImg, 0, 0);

  // Normal map tangente via gradiente toroidal
  const normalCanvas = document.createElement('canvas');
  normalCanvas.width = size;
  normalCanvas.height = size;
  const normalCtx = normalCanvas.getContext('2d')!;
  const normalImg = normalCtx.createImageData(size, size);
  const strength = 2.6;

  for (let y = 0; y < size; y += 1) {
    const yPrev = (y - 1 + size) % size;
    const yNext = (y + 1) % size;
    for (let x = 0; x < size; x += 1) {
      const xPrev = (x - 1 + size) % size;
      const xNext = (x + 1) % size;

      const dx =
        (heightField[y * size + xNext] - heightField[y * size + xPrev]) *
        strength;
      const dy =
        (heightField[yNext * size + x] - heightField[yPrev * size + x]) *
        strength;

      const invLen = 1 / Math.sqrt(dx * dx + dy * dy + 1);
      const nx = -dx * invLen;
      const ny = -dy * invLen;
      const nz = invLen;

      const p = (y * size + x) * 4;
      normalImg.data[p] = Math.round((nx * 0.5 + 0.5) * 255);
      normalImg.data[p + 1] = Math.round((ny * 0.5 + 0.5) * 255);
      normalImg.data[p + 2] = Math.round((nz * 0.5 + 0.5) * 255);
      normalImg.data[p + 3] = 255;
    }
  }
  normalCtx.putImageData(normalImg, 0, 0);

  const repeatCount = groundSize / 5;
  const anisotropy = Math.min(maxAnisotropy, 8);

  const configureTex = (
    canvas: HTMLCanvasElement,
    isColor: boolean
  ): THREE.CanvasTexture => {
    const tex = new THREE.CanvasTexture(canvas);
    tex.colorSpace = isColor ? THREE.SRGBColorSpace : THREE.NoColorSpace;
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(repeatCount, repeatCount);
    tex.anisotropy = anisotropy;
    tex.needsUpdate = true;
    return tex;
  };

  return {
    colorMap: configureTex(colorCanvas, true),
    normalMap: configureTex(normalCanvas, false),
    roughnessMap: configureTex(roughCanvas, false),
  };
}
