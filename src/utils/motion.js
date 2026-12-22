export const EASE_PREMIUM = [0.22, 1, 0.36, 1]

export const VIEWPORT_CONFIG = {
  once: true,
  amount: 0.16,
}

export function handleSpotlightMove(event) {
  const rect = event.currentTarget.getBoundingClientRect()
  const x = event.clientX - rect.left
  const y = event.clientY - rect.top
  event.currentTarget.style.setProperty('--spot-x', `${x}px`)
  event.currentTarget.style.setProperty('--spot-y', `${y}px`)
}
