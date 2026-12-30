import { siteConfig } from '../data/config'

/** Preference options for the guided custom-blend request. */
export const SCENT_FAMILIES = [
  'Fresh & citrus',
  'Floral',
  'Sweet & gourmand',
  'Woody & oud',
  'Warm & spicy',
  'Soft & musky',
  'Not sure — guide me',
] as const

export const OCCASIONS = [
  'Everyday wear',
  'Work / office',
  'Evening & dates',
  'Special occasion',
  'A gift',
  'Other',
] as const

export const INTENSITIES = ['Soft, close to the skin', 'Balanced', 'Bold and noticeable'] as const

export const CUSTOM_BLEND_SIZES = [30, 50] as const
export type CustomBlendSize = (typeof CUSTOM_BLEND_SIZES)[number]

export type CustomBlendRequest = {
  name: string
  families: string[]
  /** Perfumes or notes the customer already knows they love. */
  loves: string
  occasion: string
  intensity: string
  size: CustomBlendSize | null
  /** Dislikes, sensitivities or anything else to know. */
  notes: string
  offerCode?: string
}

/** Compose the WhatsApp request message. No prices are invented — S & N confirms them. */
export function buildCustomBlendMessage(r: CustomBlendRequest) {
  const out: string[] = [`Hello ${siteConfig.name}!`, '', 'I would like to request a custom blend.', '']
  out.push(`Bottle size: ${r.size ? `${r.size}ml` : 'Not chosen yet'}`)
  out.push(`Scent families: ${r.families.length ? r.families.join(', ') : 'Not specified'}`)
  out.push(`Occasion: ${r.occasion}`)
  out.push(`Intensity: ${r.intensity}`)
  if (r.name.trim()) out.push(`Name: ${r.name.trim()}`)
  if (r.loves.trim()) out.push('', 'Scents or notes I already love:', r.loves.trim())
  if (r.notes.trim()) out.push('', 'Other notes, dislikes or sensitivities:', r.notes.trim())
  if (r.offerCode?.trim()) out.push('', `Website offer code: ${r.offerCode.trim()}`)
  out.push(
    '',
    'Please let me know what you can create, the price and availability. I understand nothing is confirmed until you reply and that payment comes after confirmation.',
    '',
    'Thank you!',
  )
  return out.join('\n')
}
