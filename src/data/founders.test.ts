import { existsSync } from 'node:fs'
import path from 'node:path'

import { describe, expect, it } from 'vitest'

import { FOUNDERS } from './founders'

describe('FOUNDERS', () => {
  it('lists the founder and business partner from the supplied writeups', () => {
    expect(FOUNDERS.map((person) => [person.name, person.role])).toEqual([
      ['Melvis Yome Orenge Sakwe', 'Founder'],
      ['Bebongnchu Yannick Nkwetta', 'Business & Finance Partner'],
    ])
  })

  it('keeps the supplied founding date and milestones on the founder profile', () => {
    const founder = FOUNDERS[0]
    const copy = founder.bio.join(' ')
    expect(copy).toContain('12 December 2025')
    expect(copy).toContain('over 5,000 ml')
    expect(copy).toContain('more than 300 clients')
    expect(founder.stats?.map((stat) => stat.label)).toEqual(['Brand founded', 'Perfume oils sold', 'Clients served'])
  })

  it('points at deployed founder portraits and gives every image descriptive alt text', () => {
    for (const person of FOUNDERS) {
      expect(person.image).toMatch(/^\/images\/founders\/[a-z-]+\.webp$/)
      expect(existsSync(path.join(process.cwd(), 'public', person.image))).toBe(true)
      expect(person.alt).toContain(person.name)
      expect(person.imageWidth / person.imageHeight).toBeCloseTo(4 / 5, 5)
    }
  })
})
