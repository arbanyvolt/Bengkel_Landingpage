export const SCOOTER_WIDTH = 800
export const TIRE_RADIUS = 101

// No slip: arc length at the tread equals the distance travelled on screen.
export function scooterPose(progress, viewportWidth, scooterWidth) {
  const distance = progress * (viewportWidth + scooterWidth)
  const radius = TIRE_RADIUS * scooterWidth / SCOOTER_WIDTH
  return { x: distance - scooterWidth, radians: distance / radius }
}
