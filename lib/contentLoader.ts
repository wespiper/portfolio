import fs from 'fs'
import path from 'path'

export type StarSections = { situation: string; task: string; action: string; result: string }
export type ContentCase = { title: string; sections: StarSections }

export function tryLoadContent(): ContentCase[] | null {
  try {
    const p = path.join(process.cwd(), 'content', 'caseStudies.json')
    if (!fs.existsSync(p)) return null
    const data = JSON.parse(fs.readFileSync(p, 'utf8'))
    if (!Array.isArray(data)) return null
    return data
  } catch {
    return null
  }
}

export function toSlug(s: string) {
  return s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '')
}

