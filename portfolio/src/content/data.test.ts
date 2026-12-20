import { describe, expect, it } from 'vitest'
import { dictionary } from '@/i18n/dictionary'
import { education, experiences, profile, projects, research, skills } from './data'

describe('content', () => {
  it('parses against the schema and is not empty', () => {
    expect(profile.metrics).toHaveLength(3)
    for (const list of [experiences, research, projects, skills, education]) {
      expect(list.length).toBeGreaterThan(0)
    }
  })

  it('has no dashes used as separators in copy', () => {
    const copy = JSON.stringify([experiences, research, projects, education, dictionary])
    expect(copy).not.toMatch(/[\u2013\u2014]/)
  })
})

describe('dictionary', () => {
  it('has the same non-empty keys in both languages', () => {
    expect(Object.keys(dictionary.en).sort()).toEqual(Object.keys(dictionary.pt).sort())
    for (const lang of ['pt', 'en'] as const) {
      for (const value of Object.values(dictionary[lang])) {
        expect(value.length).toBeGreaterThan(0)
      }
    }
  })
})
