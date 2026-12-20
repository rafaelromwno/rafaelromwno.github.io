import { z } from 'zod'

export const languages = ['pt', 'en'] as const
export type Language = (typeof languages)[number]

const localized = z.object({ pt: z.string().min(1), en: z.string().min(1) })
export type Localized = z.infer<typeof localized>

const url = z.string().url()

export const profileSchema = z.object({
  name: z.string(),
  handle: z.string(),
  email: z.string().email(),
  links: z.array(z.object({ label: z.string(), url })).min(1),
  cv: z.object({ pt: z.string(), en: z.string() }),
  metrics: z
    .array(z.object({ value: z.string(), label: localized }))
    .length(3),
})

export const experienceSchema = z.object({
  role: localized,
  organization: z.string(),
  period: localized,
  highlights: z.array(localized),
  tags: z.array(z.string()),
})

export const researchSchema = z.object({
  title: localized,
  venue: localized,
  note: localized.optional(),
  link: url.optional(),
})

export const projectSchema = z.object({
  title: localized,
  description: localized,
  tags: z.array(z.string()),
  github: url.optional(),
  link: url.optional(),
})

export const skillGroupSchema = z.object({
  group: localized,
  items: z.array(z.string()).min(1),
})

export const educationSchema = z.object({
  title: localized,
  institution: z.string(),
  period: localized,
  note: localized.optional(),
})

export const languageSkillSchema = z.object({
  name: localized,
  level: localized,
})

export type Profile = z.infer<typeof profileSchema>
export type Experience = z.infer<typeof experienceSchema>
export type Research = z.infer<typeof researchSchema>
export type Project = z.infer<typeof projectSchema>
export type SkillGroup = z.infer<typeof skillGroupSchema>
export type Education = z.infer<typeof educationSchema>
export type LanguageSkill = z.infer<typeof languageSkillSchema>
