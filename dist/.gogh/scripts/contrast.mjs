import { pathToFileURL } from 'node:url'

// Only opaque sRGB colors. Composition, images and transparencies require rendered measurement.
function luminance(hex) {
  if (!/^#[0-9a-f]{6}$/i.test(hex)) throw Error('Use two opaque colors in #RRGGBB.')
  const [r,g,b] = hex.slice(1).match(/../g).map(pair => {
    const c = parseInt(pair,16)/255
    return c <= 0.04045 ? c/12.92 : ((c+0.055)/1.055)**2.4
  })
  return 0.2126*r + 0.7152*g + 0.0722*b
}

export function contrast(foreground, background) {
  const a = luminance(foreground), b = luminance(background)
  const ratio = (Math.max(a,b)+0.05)/(Math.min(a,b)+0.05)
  return {ratio, meets4_5:ratio>=4.5, meets3:ratio>=3}
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  try {
    console.log(JSON.stringify(contrast(...process.argv.slice(2))))
  } catch (error) {
    console.error(error.message)
    process.exitCode=2
  }
}
