import { getProduct } from '../data/catalog'
import { siteConfig } from '../data/config'
import { applyVisitorDiscount } from './discounts'
import { cartTotals, fcfa, priceFor, today, type CartLine } from './pricing'

export type OrderDetails = {
  name: string
  location: string
  /** Delivery zone id from siteConfig.delivery.zones, or 'pickup'. */
  method: string
  instructions: string
  /** Optional visitor-offer code claimed on the website. */
  discountCode?: string | null
}

/**
 * Builds the WhatsApp order message.
 * The business confirms availability — the message says so explicitly so the
 * customer knows sending it is a request, not a confirmed order.
 */
export function buildOrderMessage(lines: CartLine[], d: OrderDetails, on = today()) {
  const t = cartTotals(lines, on)
  const discount = applyVisitorDiscount(t.subtotal, d.discountCode, on)
  const subtotal = discount ? discount.subtotalAfter : t.subtotal
  const zone = siteConfig.delivery.zones.find((z) => z.id === d.method)
  const out: string[] = [`Hello ${siteConfig.name}!`, '']
  if (d.name.trim()) out.push(`My name is ${d.name.trim()}.`)
  out.push('I would like to place the following order:', '')
  let n = 0
  lines.forEach((l) => {
    const p = getProduct(l.productId)
    if (!p) return
    n += 1
    out.push(
      `${n}. Product: ${p.name}`,
      `   Size: ${l.ml}ml`,
      `   Quantity: ${l.qty}`,
      `   Price: ${fcfa(priceFor(l.ml, on))} each`,
      '',
    )
  })
  if (t.savings > 0) {
    out.push(`Items: ${fcfa(t.listTotal)}`, `Multi-buy savings: −${fcfa(t.savings)}`)
  }
  out.push(`Subtotal: ${fcfa(t.subtotal)}`)
  if (discount) {
    out.push(
      `Website offer (${discount.code}, ${discount.percent}%): −${fcfa(discount.amount)}`,
      `Subtotal after offer: ${fcfa(subtotal)}`,
    )
  }
  if (zone) {
    out.push(`Delivery (${zone.label}): ${fcfa(zone.fee)}`, `Total: ${fcfa(subtotal + zone.fee)}`, '')
    out.push(`Delivery Location: ${d.location.trim() || 'To be shared'}`)
  } else if (d.method === 'pickup') {
    out.push(`Total: ${fcfa(subtotal)}`, '')
    out.push(
      `Collection: Pickup at ${siteConfig.pickup.location} (${siteConfig.pickup.days}, ${siteConfig.pickup.hours})`,
    )
  } else {
    out.push(`Total: ${fcfa(subtotal)}`, '')
  }
  if (d.instructions.trim()) out.push(`Instructions: ${d.instructions.trim()}`)
  out.push('', 'Please confirm availability and delivery arrangements.', '', 'Thank you!')
  return out.join('\n')
}

export const whatsappLink = (text: string) =>
  `https://wa.me/${siteConfig.contact.whatsappNumber}?text=${encodeURIComponent(text)}`

export const quickMessage = (text: string) => whatsappLink(`Hello ${siteConfig.name}! ${text}`)
