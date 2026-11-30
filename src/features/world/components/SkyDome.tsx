import { useFrame, useThree } from '@react-three/fiber';
import { useEffect, useMemo, useRef } from 'react';
import * as THREE from 'three';
import { HDRLoader } from 'three/examples/jsm/loaders/HDRLoader.js';
import { useGameStore } from '@/stores/gameStore';
import {
  SKY_ASSET_URLS,
  SKY_PRESETS,
  SKY_SPHERE_RADIUS,
  type SkyAssetId,
} from '../config/sky.config';

const SKY_VERTEX_SHADER = /* glsl */ `
  varying vec3 vWorldDir;

  void main() {
    vWorldDir = position;
    vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
    gl_Position = projectionMatrix * mvPosition;
  }
`;

const SKY_FRAGMENT_SHADER = /* glsl */ `
  #include <common>

  uniform sampler2D uTexA;
  uniform sampler2D uTexB;
  uniform float uBlend;
  uniform float uExposureA;
  uniform float uExposureB;
  uniform float uYawA;
  uniform float uYawB;
  uniform vec3 uTintA;
  uniform vec3 uTintB;
  uniform vec3 uFogColor;
  uniform float uReady;

  varying vec3 vWorldDir;

  vec2 skyEquirectUv(vec3 dir, float yaw) {
    float u = atan(dir.z, dir.x) * RECIPROCAL_PI2 + 0.5 + yaw * RECIPROCAL_PI2;
    float v = asin(clamp(dir.y, -1.0, 1.0)) * RECIPROCAL_PI + 0.5;
    return vec2(u, v);
  }

  void main() {
    vec3 dir = normalize(vWorldDir);

    float gradFactor = clamp(dir.y * 0.65 + 0.35, 0.0, 1.0);
    vec3 fallbackCol = mix(uFogColor, uFogColor * 1.25 + vec3(0.08, 0.06, 0.08), gradFactor);

    vec3 col = fallbackCol;
    if (uReady > 0.001) {
      vec2 uvA = skyEquirectUv(dir, uYawA);
      vec2 uvB = skyEquirectUv(dir, uYawB);
      vec3 hdrA = texture2D(uTexA, uvA).rgb * uExposureA * uTintA;
      vec3 hdrB = texture2D(uTexB, uvB).rgb * uExposureB * uTintB;
      vec3 skyCol = mix(hdrA, hdrB, uBlend);
      col = mix(fallbackCol, skyCol, uReady);
    }

    // Integra suavemente o horizonte inferior com a névoa do cenário
    float horizonFade = smoothstep(-0.14, 0.03, dir.y);
    col = mix(uFogColor, col, horizonFade);

    gl_FragColor = vec4(col, 1.0);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`;

const _targetFogColor = new THREE.Color(SKY_PRESETS.sunset.fogColor);
const _targetTint = new THREE.Color(SKY_PRESETS.sunset.skyTint);

export function SkyDome() {
  const { camera } = useThree();
  const skyPreset = useGameStore((s) => s.skyPreset);
  const preset = SKY_PRESETS[skyPreset];

  const meshRef = useRef<THREE.Mesh>(null);
  const activeTexRef = useRef<THREE.DataTexture | null>(null);
  const prevTexRef = useRef<THREE.DataTexture | null>(null);
  const loadedAssetIdRef = useRef<SkyAssetId | null>(null);
  const blendRef = useRef(1);
  const readyRef = useRef(0);
  const hasAnyTextureRef = useRef(false);

  const prevParamsRef = useRef({
    exposure: preset.skyExposure,
    yaw: preset.skyYawRad,
    tint: new THREE.Color(preset.skyTint),
  });
  const currParamsRef = useRef({
    exposure: preset.skyExposure,
    yaw: preset.skyYawRad,
    tint: new THREE.Color(preset.skyTint),
  });

  const placeholderTexture = useMemo(() => {
    const data = new Uint8Array([140, 108, 102, 255]);
    const tex = new THREE.DataTexture(data, 1, 1, THREE.RGBAFormat);
    tex.colorSpace = THREE.LinearSRGBColorSpace;
    tex.needsUpdate = true;
    return tex;
  }, []);

  const geometry = useMemo(
    () => new THREE.SphereGeometry(SKY_SPHERE_RADIUS, 48, 32),
    []
  );

  const material = useMemo(() => {
    const initial = SKY_PRESETS.sunset;
    return new THREE.ShaderMaterial({
      uniforms: {
        uTexA: { value: placeholderTexture },
        uTexB: { value: placeholderTexture },
        uBlend: { value: 1 },
        uExposureA: { value: initial.skyExposure },
        uExposureB: { value: initial.skyExposure },
        uYawA: { value: initial.skyYawRad },
        uYawB: { value: initial.skyYawRad },
        uTintA: { value: new THREE.Color(initial.skyTint) },
        uTintB: { value: new THREE.Color(initial.skyTint) },
        uFogColor: { value: new THREE.Color(initial.fogColor) },
        uReady: { value: 0 },
      },
      vertexShader: SKY_VERTEX_SHADER,
      fragmentShader: SKY_FRAGMENT_SHADER,
      side: THREE.BackSide,
      depthWrite: false,
      depthTest: true,
      fog: false,
      toneMapped: true,
    });
  }, [placeholderTexture]);

  useEffect(() => {
    let cancelled = false;
    const nextAssetId = preset.assetId;

    // Atualiza parâmetros alvo de exposição, rotação e tint
    if (loadedAssetIdRef.current === nextAssetId && activeTexRef.current) {
      // Mesmo arquivo HDR (ex.: pôr do sol <-> amanhecer), apenas ajusta rotação/exposição suavemente
      currParamsRef.current.exposure = preset.skyExposure;
      currParamsRef.current.yaw = preset.skyYawRad;
      currParamsRef.current.tint.set(preset.skyTint);
      return;
    }

    const loader = new HDRLoader();
    loader.setDataType(THREE.HalfFloatType);

    loader.load(
      SKY_ASSET_URLS[nextAssetId],
      (tex) => {
        if (cancelled) {
          tex.dispose();
          return;
        }

        tex.wrapS = THREE.RepeatWrapping;
        tex.wrapT = THREE.ClampToEdgeWrapping;
        tex.minFilter = THREE.LinearFilter;
        tex.magFilter = THREE.LinearFilter;
        tex.generateMipmaps = false;
        tex.needsUpdate = true;

        // Descarta textura anterior antiga caso haja troca consecutiva
        if (prevTexRef.current && prevTexRef.current !== activeTexRef.current) {
          prevTexRef.current.dispose();
        }

        prevTexRef.current = activeTexRef.current;
        prevParamsRef.current.exposure = currParamsRef.current.exposure;
        prevParamsRef.current.yaw = currParamsRef.current.yaw;
        prevParamsRef.current.tint.copy(currParamsRef.current.tint);

        activeTexRef.current = tex;
        loadedAssetIdRef.current = nextAssetId;
        currParamsRef.current.exposure = preset.skyExposure;
        currParamsRef.current.yaw = preset.skyYawRad;
        currParamsRef.current.tint.set(preset.skyTint);

        blendRef.current = prevTexRef.current ? 0 : 1;
        hasAnyTextureRef.current = true;
      },
      undefined,
      () => {
        // Em falha de carregamento, mantém o gradiente fallback para nunca gerar tela preta
      }
    );

    return () => {
      cancelled = true;
    };
  }, [preset]);

  useEffect(() => {
    return () => {
      if (activeTexRef.current) {
        activeTexRef.current.dispose();
        activeTexRef.current = null;
      }
      if (prevTexRef.current) {
        prevTexRef.current.dispose();
        prevTexRef.current = null;
      }
      geometry.dispose();
      material.dispose();
      placeholderTexture.dispose();
    };
  }, [geometry, material, placeholderTexture]);

  useFrame((_, rawDelta) => {
    const mesh = meshRef.current;
    if (!mesh) return;

    mesh.position.copy(camera.position);

    const dt = Math.min(rawDelta, 0.05);
    const activePreset = SKY_PRESETS[useGameStore.getState().skyPreset];

    if (hasAnyTextureRef.current) {
      readyRef.current = THREE.MathUtils.lerp(
        readyRef.current,
        1,
        1 - Math.exp(-5 * dt)
      );
    }

    if (blendRef.current < 1) {
      blendRef.current = Math.min(1, blendRef.current + dt * 1.4);
      if (blendRef.current >= 1 && prevTexRef.current) {
        if (prevTexRef.current !== activeTexRef.current) {
          prevTexRef.current.dispose();
        }
        prevTexRef.current = null;
      }
    }

    const uniforms = material.uniforms;
    uniforms.uTexA.value = prevTexRef.current ?? activeTexRef.current ?? placeholderTexture;
    uniforms.uTexB.value = activeTexRef.current ?? placeholderTexture;
    uniforms.uBlend.value = blendRef.current;

    const ease = 1 - Math.exp(-3.5 * dt);
    uniforms.uExposureA.value = prevParamsRef.current.exposure;
    uniforms.uExposureB.value = THREE.MathUtils.lerp(
      uniforms.uExposureB.value,
      currParamsRef.current.exposure,
      ease
    );
    uniforms.uYawA.value = prevParamsRef.current.yaw;
    uniforms.uYawB.value = THREE.MathUtils.lerp(
      uniforms.uYawB.value,
      currParamsRef.current.yaw,
      ease
    );
    uniforms.uTintA.value.copy(prevParamsRef.current.tint);
    _targetTint.set(activePreset.skyTint);
    uniforms.uTintB.value.lerp(_targetTint, ease);

    _targetFogColor.set(activePreset.fogColor);
    uniforms.uFogColor.value.lerp(_targetFogColor, ease);
    uniforms.uReady.value = readyRef.current;
  });

  return (
    <mesh
      ref={meshRef}
      geometry={geometry}
      material={material}
      renderOrder={-10}
      frustumCulled={false}
    />
  );
}
