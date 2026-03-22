export default function parseCoords(input) {
  if (typeof input !== 'string') {
    throw new TypeError('Координаты должны быть строкой')
  }

  const normalized = input
    .trim()
    .replace(/^\[/, '')
    .replace(/\]$/, '')
    .replace(/[−–—]/g, '-')

  const match = normalized.match(
    /^\s*(-?\d+(?:\.\d+)?)\s*,\s*(-?\d+(?:\.\d+)?)\s*$/,
  )

  if (!match) {
    throw new Error('Неверный формат координат')
  }

  const lat = Number(match[1])
  const lng = Number(match[2])

  if (Number.isNaN(lat) || Number.isNaN(lng)) {
    throw new TypeError('Неверный формат координат')
  }

  return { lat, lng }
}
