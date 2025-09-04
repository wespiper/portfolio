#!/usr/bin/env node
const { execSync } = require('child_process')
const fs = require('fs')
const path = require('path')

function extractXML(docxPath) {
  try {
    return execSync(`unzip -p ${JSON.stringify(docxPath)} word/document.xml`, { encoding: 'utf8' })
  } catch (e) {
    console.error('Failed to read document.xml from docx. Ensure `unzip` is available.')
    process.exit(1)
  }
}

function textFromXml(xml) {
  const parts = []
  const regex = /<w:t[^>]*>([\s\S]*?)<\/w:t>/g
  let m
  while ((m = regex.exec(xml))) {
    parts.push(m[1].replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&'))
  }
  const text = parts.join('\n')
  const paras = text
    .split(/\r?\n+/)
    .map((s) => s.trim())
    .filter(Boolean)
  return paras
}

function loadTitles() {
  const ts = fs.readFileSync(path.join(__dirname, '..', 'lib', 'caseStudies.ts'), 'utf8')
  const re = /title:\s*'([^']+)'/g
  const titles = []
  let m
  while ((m = re.exec(ts))) titles.push(m[1])
  return titles
}

function chunkByTitles(paras, titles) {
  // Heuristic: titles include key phrases; start a new chunk when a line contains a known title keyword
  const keys = [
    'ElectionGuard',
    'PBS Distribution',
    'Foreign Policy',
    'Signal Box',
    'Scribe Tree',
  ]
  const chunks = []
  let current = null
  for (const line of paras) {
    const isTitleLine = keys.some((k) => line.toLowerCase().startsWith(k.toLowerCase()))
    if (isTitleLine) {
      if (current) chunks.push(current)
      current = { title: line.trim(), lines: [] }
    } else if (current) {
      current.lines.push(line)
    }
  }
  if (current) chunks.push(current)
  if (chunks.length === 0) return [{ title: 'Document', text: paras.join('\n') }]
  return chunks.map((c) => ({ title: c.title, text: c.lines.join('\n') }))
}

function extractStar(text) {
  const map = {
    situation: /(situation|context)/i,
    task: /(task|challenge)/i,
    action: /(action|solution)/i,
    result: /(result|impact|outcome)/i,
  }
  const sections = { situation: '', task: '', action: '', result: '' }
  const lines = text.split(/\n+/).map((l) => l.trim()).filter(Boolean)
  let buf = { situation: [], task: [], action: [], result: [] }
  let mode = 'situation'
  for (const l of lines) {
    if (/^the result\b/i.test(l)) { mode = 'result'; buf[mode].push(l.replace(/^the result\s*[:\-]?\s*/i, '')); continue }
    if (/^as\b/i.test(l)) { mode = 'task'; buf[mode].push(l); continue }
    if (/^[-•]/.test(l)) { mode = 'action'; buf[mode].push(l.replace(/^[-•]\s*/, '')); continue }
    // Fallback: first non-bullet becomes situation until we see "As ..."
    if (mode === 'situation') { buf.situation.push(l); continue }
    // Otherwise append to current mode
    buf[mode].push(l)
  }
  sections.situation = buf.situation.join('\n').trim()
  sections.task = buf.task.join('\n').trim()
  sections.action = buf.action.join('\n').trim()
  sections.result = buf.result.join('\n').trim()
  return sections
}

function main() {
  const docxPath = path.join(__dirname, '..', 'assets', 'Portfolio_Case_Studies_Wesley_Piper.docx')
  const xml = extractXML(docxPath)
  const paras = textFromXml(xml)
  const titles = loadTitles()
  const chunks = chunkByTitles(paras, titles)
  const out = chunks.map((c) => ({ title: c.title, sections: extractStar(c.text) }))
  const outDir = path.join(__dirname, '..', 'content')
  if (!fs.existsSync(outDir)) fs.mkdirSync(outDir)
  fs.writeFileSync(path.join(outDir, 'caseStudies.json'), JSON.stringify(out, null, 2))
  console.log('Wrote content/caseStudies.json with', out.length, 'entries')
}

main()
