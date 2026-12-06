/**
 * Image helpers for the Unsplash CDN.
 * All photos are used under the Unsplash License (https://unsplash.com/license).
 * The CDN resizes, crops and serves modern formats (auto=format → AVIF/WebP).
 */

const BASE = 'https://images.unsplash.com/photo-'

export const PHOTOS = {
  heroTable: '1414235077428-338989a2e8c0',
  interiorModern: '1517248135467-4c7edcad34c4',
  interiorWarm: '1590846406792-0adc7f938f1d',
  interiorWindow: '1550966871-3ed3cdb5ed0c',
  interiorHall: '1555396273-367ea4eb4db5',
  terrace: '1559339352-11d035aa65de',
  freshPasta: '1498579150354-977475b7ea0b',
  pappardelle: '1611270629569-8b357cb88da9',
  carbonara: '1546549032-9571cd6b27df',
  cacioPepe: '1588013273468-315fd88ea34c',
  vongole: '1595295333158-4742f28fbd85',
  tagliatelle: '1551183053-bf91a1d81141',
  risotto: '1476124369491-e7addf5db371',
  margherita: '1574071318508-1cdbab80d002',
  pizzaRustic: '1513104890138-7c749659a591',
  pizzaProsciutto: '1600628421055-4d30de868b8f',
  bruschetta: '1572695157366-5e585ab2b69f',
  steak: '1529692236671-f1f6cf9683ba',
  tiramisu: '1571877227200-a0d98ea607e9',
  pannaCotta: '1488477181946-6428a0291777',
  spritz: '1560512823-829485b8bf24',
  negroni: '1514362545857-3bc16c4c7d1b',
  wineToast: '1510812431401-41d2bd2722f3',
  chefPlating: '1577219491135-ce391730fb2c',
  chefKitchen: '1581349485608-9469926a8e5e',
  chefHands: '1551218808-94e220e084d2',
  openKitchen: '1428515613728-6b4607e44363',
  guestsLaughing: '1592861956120-e524fc739696',
  guestsSharing: '1424847651672-bf20a4b0982b',
} as const

export type PhotoKey = keyof typeof PHOTOS

const DEFAULT_WIDTHS = [480, 640, 768, 1080, 1440, 1920]

export function photoUrl(key: PhotoKey, width: number, quality = 75, height?: number): string {
  const h = height ? `&h=${height}` : ''
  return `${BASE}${PHOTOS[key]}?w=${width}${h}&q=${quality}&auto=format&fit=crop`
}

export function photoSrcSet(key: PhotoKey, widths: number[] = DEFAULT_WIDTHS, quality = 75): string {
  return widths.map((w) => `${photoUrl(key, w, quality)} ${w}w`).join(', ')
}
