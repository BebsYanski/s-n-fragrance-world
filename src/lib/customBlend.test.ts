import { describe, expect, it } from 'vitest'
import { buildCustomBlendMessage } from './customBlend'

const base = {
  name: 'Ngozi',
  families: ['Floral', 'Sweet & gourmand'],
  loves: 'Vanilla and soft white florals',
  occasion: 'Evening & dates',
  intensity: 'Balanced',
  size: 50 as const,
  notes: 'Avoid very smoky scents',
  offerCode: 'SNWEB5',
}

describe('buildCustomBlendMessage', () => {
  it('includes every supplied preference and the chosen bottle size', () => {
    const msg = buildCustomBlendMessage(base)
    expect(msg).toContain('I would like to request a custom blend.')
    expect(msg).toContain('Bottle size: 50ml')
    expect(msg).toContain('Scent families: Floral, Sweet & gourmand')
    expect(msg).toContain('Occasion: Evening & dates')
    expect(msg).toContain('Intensity: Balanced')
    expect(msg).toContain('Name: Ngozi')
    expect(msg).toContain('Scents or notes I already love:\nVanilla and soft white florals')
    expect(msg).toContain('Other notes, dislikes or sensitivities:\nAvoid very smoky scents')
    expect(msg).toContain('Website offer code: SNWEB5')
  })

  it('asks for confirmation of price and availability without promising anything', () => {
    const msg = buildCustomBlendMessage(base)
    expect(msg).toContain('Please let me know what you can create, the price and availability.')
    expect(msg).toContain('nothing is confirmed until you reply')
    expect(msg).not.toMatch(/\d[\d,]*\s*FCFA/)
  })

  it('omits empty optional fields and handles an unchosen size in the preview', () => {
    const msg = buildCustomBlendMessage({
      name: ' ',
      families: [],
      loves: '',
      occasion: 'Everyday wear',
      intensity: 'Soft, close to the skin',
      size: null,
      notes: '',
    })
    expect(msg).toContain('Bottle size: Not chosen yet')
    expect(msg).toContain('Scent families: Not specified')
    expect(msg).not.toContain('Name:')
    expect(msg).not.toContain('Scents or notes I already love:')
    expect(msg).not.toContain('Other notes, dislikes or sensitivities:')
    expect(msg).not.toContain('Website offer code:')
  })

  it('supports the 30ml size', () => {
    expect(buildCustomBlendMessage({ ...base, size: 30 })).toContain('Bottle size: 30ml')
  })
})
