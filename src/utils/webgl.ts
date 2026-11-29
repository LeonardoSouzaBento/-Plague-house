import { useThree } from '@react-three/fiber';
import { useEffect } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';

export const isSoftwareGl: boolean = (() => {
  if (typeof document === 'undefined') return false;
  const probeCanvas = document.createElement('canvas');
  const gl = probeCanvas.getContext('webgl2') || probeCanvas.getContext('webgl');
  if (!gl) return true;

  const debugExt = gl.getExtension('WEBGL_debug_renderer_info');
  const param = debugExt ? debugExt.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
  const rendererString = String(gl.getParameter(param) || '');
  gl.getExtension('WEBGL_lose_context')?.loseContext();

  return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(
    rendererString
  );
})();

/**
 * Gera um environment map PBR procedural sem dependências externas.
 */
export function StudioEnvironment() {
  const { gl, scene } = useThree();

  useEffect(() => {
    const pmremGenerator = new THREE.PMREMGenerator(gl);
    const roomEnv = new RoomEnvironment();
    const target = pmremGenerator.fromScene(roomEnv, 0.04);
    scene.environment = target.texture;

    roomEnv.dispose();
    pmremGenerator.dispose();

    return () => {
      scene.environment = null;
      target.dispose();
    };
  }, [gl, scene]);

  return null;
}
