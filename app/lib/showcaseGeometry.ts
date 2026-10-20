export const showcaseCount = 6
export const showcaseAngle = 360 / showcaseCount
export const dragThreshold = 8

export function wrapIndex(step: number, count = showcaseCount) { return ((Math.round(step) % count) + count) % count }

export function ringRadius(width: number, gap: number, count = showcaseCount) {
  return (width + gap) / (2 * Math.tan(Math.PI / count))
}

// Choose an equivalent position in the nearest revolution. In particular 5→0
// becomes 5→6, so the last-to-first transition is one step, never a reverse spin.
export function nearestStep(index: number, current: number, count = showcaseCount) {
  return index + count * Math.round((current - index) / count)
}

export function unwrapAngle(angle: number, near: number) { return angle + 360 * Math.round((near - angle) / 360) }
export function snapStep(angle: number) { return Math.round(-angle / showcaseAngle) }

export function gestureIntent(dx: number, dy: number): 'pending' | 'horizontal' | 'vertical' {
  if (Math.max(Math.abs(dx), Math.abs(dy)) < dragThreshold) return 'pending'
  return Math.abs(dx) > Math.abs(dy) * 1.2 ? 'horizontal' : 'vertical'
}

export function draggedAngle(startAngle: number, dx: number, cardWidth: number, gap: number) {
  return startAngle + dx * showcaseAngle / (cardWidth + gap)
}
