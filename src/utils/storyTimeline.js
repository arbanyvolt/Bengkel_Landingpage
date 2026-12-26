export const clamp = (v, min = 0, max = 1) => Math.min(max, Math.max(min, v))

export const smoothstep = (v) => {
  const x = clamp(v)
  return x * x * (3 - 2 * x)
}

/**
 * Computes normalized animation channels for the Collage Slide-In + Center Zoom stage.
 * @param {number} progress - Scroll progress in [0, 1]
 */
export function computeCollageFrame(progress) {
  const p = clamp(progress)
  const enter = smoothstep(p / 0.34)
  const zoom = smoothstep((p - 0.36) / 0.48)
  const titleOut = smoothstep((p - 0.58) / 0.14)
  const subtitleIn = smoothstep((p - 0.68) / 0.16)
  return { p, enter, zoom, titleOut, subtitleIn }
}

/**
 * Computes continuous X-ray scan-line wipe state across `chapterCount` chapters.
 * As scroll advances, a scan line rises bottom (100%) -> top (0%), revealing the next photo below it.
 * @param {number} progress - Scroll progress in [0, 1]
 * @param {number} chapterCount - Number of photos/chapters (default 4)
 */
export function computeXrayFrame(progress, chapterCount = 4) {
  const count = Math.max(2, chapterCount)
  const transitions = count - 1
  const p = clamp(progress)
  // Small hold at start and end so chapter 1 and last chapter settle comfortably
  const scaled = clamp((p - 0.05) / 0.9) * transitions
  const rawIdx = Math.min(transitions - 1, Math.floor(scaled))
  const local = clamp(scaled - rawIdx)
  // Smooth ease for the rising scan line while keeping linear responsiveness mid-wipe
  const wipe = local < 0.06 ? 0 : local > 0.94 ? 1 : smoothstep((local - 0.06) / 0.88)
  const scanTopPct = (1 - wipe) * 100
  const beamIntensity = Math.sin(wipe * Math.PI)
  const activeChapter = Math.min(count - 1, Math.round(scaled))
  const wipes = Array.from({ length: count }, (_, idx) => {
    if (idx === 0) return 1
    if (idx <= rawIdx) return 1
    if (idx === rawIdx + 1) return wipe
    return 0
  })

  return {
    p,
    fromIndex: rawIdx,
    toIndex: rawIdx + 1,
    activeChapter,
    wipe,
    scanTopPct,
    beamIntensity,
    wipes,
  }
}

export function scrollProgressForChapter(index, chapterCount = 4) {
  const count = Math.max(2, chapterCount)
  const clamped = clamp(index, 0, count - 1)
  if (clamped === 0) return 0.02
  if (clamped === count - 1) return 0.96
  return 0.05 + (clamped / (count - 1)) * 0.9
}
