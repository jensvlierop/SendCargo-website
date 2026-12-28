/** A computer without a graphics card draws 3D in software, which makes the whole page slow. It gets the picture. Tests and our own pictures ask for 3D with #3d in the address, or #box for the container without a floor. */
export function slow(): boolean {
  if (/^#(3d|box)$/.test(location.hash)) return false;
  const gl = document.createElement("canvas").getContext("webgl2"), info = gl?.getExtension("WEBGL_debug_renderer_info"); if (!gl) return true;
  const card = String(gl.getParameter(info ? info.UNMASKED_RENDERER_WEBGL : gl.RENDERER)); gl.getExtension("WEBGL_lose_context")?.loseContext();
  return /swiftshader|llvmpipe|softpipe|basic render/i.test(card);
}

