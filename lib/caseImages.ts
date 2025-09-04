import fs from 'fs'
import path from 'path'

type SectionMap = { situation?: string[]; task?: string[]; action?: string[]; result?: string[] }

const folderMap: Record<string, string> = {
  electionguard: 'electionGuard',
  'pbs-distribution-pim': 'pim',
  'foreign-policy': 'foreignPolicy',
}

export function getSectionImagesFor(slug: string): SectionMap | null {
  const folder = folderMap[slug]
  if (!folder) return null
  try {
    const dir = path.join(process.cwd(), 'public', 'assets', folder)
    const files = fs
      .readdirSync(dir)
      .filter((f) => !f.startsWith('.') && /\.(png|jpe?g|svg|webp)$/i.test(f))
      .sort()
      .map((f) => `/assets/${folder}/${f}`)
    if (files.length >= 16) {
      return {
        situation: files.slice(0, 4),
        task: files.slice(4, 8),
        action: files.slice(8, 12),
        result: files.slice(12, 16),
      }
    }
    if (files.length >= 4) {
      return {
        situation: [files[0]],
        task: [files[1]],
        action: [files[2]],
        result: [files[3]],
      }
    }
    return null
  } catch (e) {
    return null
  }
}
