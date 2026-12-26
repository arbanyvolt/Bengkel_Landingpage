export const clamp01 = (v) => Math.min(1, Math.max(0, v))

export function smoothstep(v) {
  const x = clamp01(v)
  return x * x * (3 - 2 * x)
}

/**
 * Computes the choreographed state for one scroll position through the N main
 * motorcycle parts.
 *
 * Within each chapter (local in [0, 1]):
 *  - 0.00 -> 0.09 : Body panels quickly fade out and vanish ("langsung hilang").
 *  - 0.02 -> 0.21 : All non-focused mechanical parts disperse outward away from the bike.
 *  - 0.05 -> 0.23 : Focused assembly centers and scales cleanly into spotlight.
 *  - 0.15 -> 0.72 : Right-side description words light up one by one as you scroll.
 *  - 0.16 -> 0.76 : Focused assembly performs a smooth 360-degree showcase rotation.
 *  - 0.76 -> 0.92 : All dispersed parts fly back in and body panels reappear seamlessly.
 *  - 0.77 -> 0.93 : Right-side text fades out with blur+scale (non-final chapters),
 *                   then the next chapter's text enters cleanly on 0.00 -> 0.13.
 */
export function computeTourFrame(scrollProgress, count) {
  const safeCount = Math.max(1, count)
  const p = clamp01(scrollProgress)
  const raw = p * safeCount
  const index = Math.min(safeCount - 1, Math.floor(raw))
  const local = Math.min(1, raw - index)
  const isFirst = index === 0
  const isLast = index === safeCount - 1

  const bodyHide = smoothstep((local - 0.01) / 0.08)
  const bodyRestore = smoothstep((local - 0.86) / 0.09)
  const bodyAlpha = clamp01(1 - bodyHide + bodyRestore)

  const disperseOut = smoothstep((local - 0.02) / 0.19)
  const disperseBack = smoothstep((local - 0.75) / 0.13)
  const disperse = clamp01(disperseOut - disperseBack)

  const focusIn = smoothstep((local - 0.05) / 0.18)
  const focusOut = smoothstep((local - 0.75) / 0.13)
  const focusBlend = clamp01(focusIn - focusOut)

  const spinProgress = smoothstep((local - 0.16) / 0.60)
  const spinRadians = spinProgress * Math.PI * 2

  const textEnter = isFirst ? 1 : smoothstep(local / 0.13)
  const wordRead = clamp01((local - 0.15) / 0.57)
  const textExit = isLast ? 0 : smoothstep((local - 0.77) / 0.16)

  return {
    progress: p,
    index,
    local,
    isFirst,
    isLast,
    bodyAlpha,
    disperse,
    focusBlend,
    spinProgress,
    spinRadians,
    textEnter,
    wordRead,
    textExit,
  }
}

/**
 * Returns the scroll progress (0..1) that lands cleanly at the fully-lit,
 * isolated showcase moment of a given chapter.
 */
export function scrollProgressForStep(stepIndex, count) {
  const safeCount = Math.max(1, count)
  const clamped = Math.max(0, Math.min(safeCount - 1, stepIndex))
  return (clamped + 0.73) / safeCount
}

/**
 * Computes individual word light-up progress (0 = dim, 1 = fully lit)
 * so words illuminate smoothly one by one as wordRead advances.
 */
export function wordLightProgress(wordIndex, wordCount, wordRead) {
  if (wordCount <= 0) return 1
  const span = wordCount + 1.4
  const cursor = clamp01(wordRead) * span
  return clamp01((cursor - wordIndex) / 1.9)
}
