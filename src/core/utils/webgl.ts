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
