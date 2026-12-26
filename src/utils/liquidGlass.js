/**
 * Liquid Glass optical refraction engine matching ybouane/liquidglass (MIT) shaders.
 *
 * Uses the exact rounded-rectangle SDF (rrSDF) and biconvex pill bevel height field
 * (bevelHeight) with the tuned crystal-clear preset:
 *   blurAmount: 0, refraction: 0.69, chromAberration: 0.05, edgeHighlight: 0.05,
 *   specular: 0, fresnel: 1, distortion: 0, cornerRadius: 40, zRadius: 40,
 *   opacity: 1, saturation: 0, brightness: 0, shadowOpacity: 0.3, shadowSpread: 10, bevelMode: 0
 */

const SVG_ID = 'bjm-liquid-glass-defs'

export const LIQUID_GLASS_PRESET = Object.freeze({
  blurAmount: 0,
  refraction: 0.69,
  chromAberration: 0.05,
  edgeHighlight: 0.05,
  specular: 0,
  fresnel: 1,
  distortion: 0,
  cornerRadius: 40,
  zRadius: 40,
  opacity: 1,
  saturation: 0,
  brightness: 0,
  shadowOpacity: 0.3,
  shadowSpread: 10,
  bevelMode: 0,
})

/** Signed distance to a rounded rectangle centered at origin (half-extents bx, by, corner radius r). */
export function rrSDF(px, py, bx, by, r) {
  const qx = Math.abs(px) - bx + r
  const qy = Math.abs(py) - by + r
  const outside = Math.hypot(Math.max(qx, 0), Math.max(qy, 0))
  return Math.min(Math.max(qx, qy), 0) + outside - r
}

/** Biconvex pill bevel height field from ybouane/liquidglass/src/shaders.ts. */
export function bevelHeight(d, zR) {
  if (d <= 0) return 0
  if (d >= zR) return zR
  return Math.sqrt(d * (2 * zR - d))
}

/**
 * Compute biconvex dual-surface refraction vector matching ybouane/liquidglass FS_GLASS (bevelMode = 0).
 * Returns { gx, gy } normalized in [-1, 1] suitable for encoding into RG displacement channels.
 */
export function computeBevelGradient(
  px,
  py,
  halfW,
  halfH,
  radius = LIQUID_GLASS_PRESET.cornerRadius,
  zRadius = LIQUID_GLASS_PRESET.zRadius,
  eps = 2.0
) {
  const inside = -rrSDF(px, py, halfW, halfH, radius)
  if (inside <= 0) return { gx: 0, gy: 0 }

  const hC = bevelHeight(inside, zRadius)
  const dR = -rrSDF(px + eps, py, halfW, halfH, radius)
  const dL = -rrSDF(px - eps, py, halfW, halfH, radius)
  const dU = -rrSDF(px, py + eps, halfW, halfH, radius)
  const dD = -rrSDF(px, py - eps, halfW, halfH, radius)

  const hR = bevelHeight(dR, zRadius)
  const hL = bevelHeight(dL, zRadius)
  const hU = bevelHeight(dU, zRadius)
  const hD = bevelHeight(dD, zRadius)

  const gradX = (hR - hL) / (2 * eps)
  const gradY = (hU - hD) / (2 * eps)

  // Biconvex dual-surface refraction (IOR = 1.5, entry + exit + through-thickness)
  const refrPow = 1 - 1 / 1.5
  const thickNorm = (hC * 2) / Math.max(zRadius * 2, 1)
  const biconvexMult = refrPow * (2 + 0.5 * thickNorm)

  const depth = Math.min(1, inside / Math.max(zRadius, 1))
  const smoothDepth = depth * depth * (3 - 2 * depth)
  const centerX = -px / Math.max(halfW, 1)
  const centerY = -py / Math.max(halfH, 1)

  // Combine rim bevel refraction + subtle center lens pull
  const rx = gradX * biconvexMult + centerX * 0.13 * smoothDepth
  const ry = gradY * biconvexMult + centerY * 0.13 * smoothDepth

  const mag = Math.hypot(rx, ry)
  const scale = mag > 1 ? 1 / mag : 1
  return { gx: rx * scale, gy: ry * scale }
}

/** Renders the biconvex pill refraction displacement map onto an offscreen canvas PNG data URL. */
function buildDisplacementDataUrl(
  width = 240,
  height = 88,
  radius = LIQUID_GLASS_PRESET.cornerRadius,
  zRadius = LIQUID_GLASS_PRESET.zRadius
) {
  if (typeof document === 'undefined') return ''
  const canvas = document.createElement('canvas')
  canvas.width = width
  canvas.height = height
  const ctx = canvas.getContext('2d')
  if (!ctx) return ''

  const img = ctx.createImageData(width, height)
  const data = img.data
  const halfW = width * 0.5
  const halfH = height * 0.5
  const r = Math.min(radius, halfW, halfH)
  const zR = Math.min(zRadius, halfW, halfH)

  for (let y = 0; y < height; y++) {
    const py = y + 0.5 - halfH
    for (let x = 0; x < width; x++) {
      const px = x + 0.5 - halfW
      const { gx, gy } = computeBevelGradient(px, py, halfW, halfH, r, zR)
      const idx = (y * width + x) * 4
      data[idx] = Math.round(128 + gx * 127)
      data[idx + 1] = Math.round(128 + gy * 127)
      data[idx + 2] = 128
      data[idx + 3] = 255
    }
  }
  ctx.putImageData(img, 0, 0)
  return canvas.toDataURL('image/png')
}

let mounted = false

/**
 * Mounts the shared SVG liquid-glass refraction filters into document.body using
 * the exact crystal-clear preset (blur 0, refraction 0.69, chroma 0.05, corner/zRadius 40).
 */
export function initLiquidGlass() {
  if (mounted || typeof document === 'undefined') return
  mounted = true

  const { refraction, chromAberration, cornerRadius, zRadius } = LIQUID_GLASS_PRESET
  const pillMap = buildDisplacementDataUrl(240, 88, cornerRadius, zRadius)
  const panelMap = buildDisplacementDataUrl(200, 200, cornerRadius, zRadius)

  // Scale displacement & chromatic aberration directly from preset values
  const pillScale = +(refraction * 46).toFixed(1) // ~31.7 px strong crystal bevel refraction
  const panelScale = +(refraction * 16).toFixed(1)
  const caX = +(chromAberration * 28).toFixed(2) // ~1.4 px RGB dispersion
  const caY = +(chromAberration * 10).toFixed(2) // ~0.5 px

  if (pillMap && panelMap && !document.getElementById(SVG_ID)) {
    const ns = 'http://www.w3.org/2000/svg'
    const svg = document.createElementNS(ns, 'svg')
    svg.id = SVG_ID
    svg.setAttribute('aria-hidden', 'true')
    svg.style.cssText =
      'position:fixed;width:0;height:0;overflow:hidden;pointer-events:none;opacity:0'

    svg.innerHTML = `
      <defs>
        <filter id="lg-refract-pill" x="-12%" y="-12%" width="124%" height="124%" color-interpolation-filters="sRGB">
          <feImage href="${pillMap}" preserveAspectRatio="none" result="dispMap" />
          <feDisplacementMap in="SourceGraphic" in2="dispMap" scale="${pillScale}" xChannelSelector="R" yChannelSelector="G" result="refracted" />
          <feColorMatrix in="refracted" type="matrix" values="1 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1 0" result="chR" />
          <feOffset in="chR" dx="${caX}" dy="${caY}" result="chRShift" />
          <feColorMatrix in="refracted" type="matrix" values="0 0 0 0 0  0 1 0 0 0  0 0 0 0 0  0 0 0 1 0" result="chG" />
          <feColorMatrix in="refracted" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 1 0 0  0 0 0 1 0" result="chB" />
          <feOffset in="chB" dx="${-caX}" dy="${-caY}" result="chBShift" />
          <feBlend in="chRShift" in2="chG" mode="screen" result="chRG" />
          <feBlend in="chRG" in2="chBShift" mode="screen" />
        </filter>
        <filter id="lg-refract-panel" x="-6%" y="-6%" width="112%" height="112%" color-interpolation-filters="sRGB">
          <feImage href="${panelMap}" preserveAspectRatio="none" result="dispMap" />
          <feDisplacementMap in="SourceGraphic" in2="dispMap" scale="${panelScale}" xChannelSelector="R" yChannelSelector="G" />
        </filter>
      </defs>
    `
    document.body.appendChild(svg)
  }
}
