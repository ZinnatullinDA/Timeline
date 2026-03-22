import parseCoords from '../js/parseCoords'

describe('parseCoords', () => {
  test.each([
    ['51.50851, -0.12572', { lat: 51.50851, lng: -0.12572 }],
    ['51.50851,-0.12572', { lat: 51.50851, lng: -0.12572 }],
    ['[51.50851, -0.12572]', { lat: 51.50851, lng: -0.12572 }],
    ['51.50851, −0.12572', { lat: 51.50851, lng: -0.12572 }],
    ['[51.50851, −0.12572]', { lat: 51.50851, lng: -0.12572 }],
  ])('parses "%s"', (input, expected) => {
    expect(parseCoords(input)).toEqual(expected)
  })

  test.each([
    '',
    'text',
    '51.50851 -0.12572',
    '[51.50851 -0.12572]',
    '[51.50851,]',
    '[, -0.12572]',
    '51,50851, -0.12572',
  ])('throws on invalid input "%s"', (input) => {
    expect(() => parseCoords(input)).toThrow('Неверный формат координат')
  })
})
