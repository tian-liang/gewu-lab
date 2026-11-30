/**
 * 合并几何配图：figures/*.json（{ questionId: svgInnerMarkup }）→ 写入各内容文件的 figure 字段
 * 用法：node scripts/merge-figures.mjs
 * 约定：JSON 放在 src/data/content/figures/<name>.json，键为题目 id，值为 SVG 内层标记（不含 <svg> 根）
 * 已有 figure 字段默认保留；加 --overwrite 可覆盖
 */
import { execFileSync } from 'child_process'
import { readFileSync, writeFileSync, readdirSync, mkdirSync, existsSync } from 'fs'

const ROOT = new URL('..', import.meta.url).pathname
const contentDir = ROOT + 'src/data/content'
const figDir = contentDir + '/figures'
const overwrite = process.argv.includes('--overwrite')

// ── 收集配图包 ──────────────────────────────────
if (!existsSync(figDir)) {
  console.log('无 figures 目录，退出')
  process.exit(0)
}
const figFiles = readdirSync(figDir).filter((f) => f.endsWith('.json'))
const figures = {}
for (const f of figFiles) {
  const data = JSON.parse(readFileSync(`${figDir}/${f}`, 'utf8'))
  Object.assign(figures, data)
}
console.log(`配图包 ${figFiles.length} 个，共 ${Object.keys(figures).length} 张图`)

// ── 载入内容 ──────────────────────────────────────
const files = readdirSync(contentDir)
  .filter((f) => f.endsWith('.ts') && f !== '_spec.ts')
  .map((f) => `${contentDir}/${f}`)
mkdirSync('/tmp/qa', { recursive: true })
writeFileSync(
  '/tmp/qa/entry.ts',
  files
    .map((f, i) => `import { knowledgePoints as k${i}, questions as q${i} } from '${f}'`)
    .join('\n') +
    `\nexport const all = [${files
      .map((_, i) => `{ file: '${files[i]}', knowledgePoints: k${i}, questions: q${i} }`)
      .join(', ')}]\n`
)
execFileSync(ROOT + 'node_modules/.bin/esbuild', [
  '/tmp/qa/entry.ts', '--bundle', '--format=esm', '--outfile=/tmp/qa/bundle.mjs',
])
const { all } = await import('/tmp/qa/bundle.mjs')

// ── 校验 ──────────────────────────────────────
let applied = 0
let kept = 0
const unknown = []

function checkFig(key, fig) {
  if (typeof fig !== 'string' || !fig.trim()) {
    console.error(`✗ ${key}: figure 为空`)
    process.exit(1)
  }
  if (fig.includes('<svg') || /<script|xlink:href|url\(/.test(fig)) {
    console.error(`✗ ${key}: figure 含禁用内容`)
    process.exit(1)
  }
  if (fig.length > 3000) {
    console.error(`✗ ${key}: figure 超长 ${fig.length}`)
    process.exit(1)
  }
}

const knownQ = new Set()
const knownKp = new Set()
for (const mod of all) {
  for (const q of mod.questions) knownQ.add(q.id)
  for (const k of mod.knowledgePoints) knownKp.add(k.id)
}

for (const [key, fig] of Object.entries(figures)) {
  if (key.includes('::')) {
    // 例题图：kpId::exN → knowledgePoints 的 examples[N]
    const [kpId, exPart] = key.split('::')
    const idx = Number(exPart.replace(/^ex/, ''))
    let target = null
    for (const mod of all) {
      const kp = mod.knowledgePoints.find((k) => k.id === kpId)
      if (kp && kp.examples[idx]) { target = kp.examples[idx]; break }
    }
    if (!target) { unknown.push(key); continue }
    if (target.figure && !overwrite) { kept++; continue }
    checkFig(key, fig)
    target.figure = fig
    applied++
  } else if (knownQ.has(key)) {
    // 题目图
    let target = null
    for (const mod of all) {
      target = mod.questions.find((q) => q.id === key)
      if (target) break
    }
    if (target.figure && !overwrite) { kept++; continue }
    checkFig(key, fig)
    target.figure = fig
    applied++
  } else if (knownKp.has(key)) {
    // 概念图：knowledgePoint.figure
    let target = null
    for (const mod of all) {
      target = mod.knowledgePoints.find((k) => k.id === key)
      if (target) break
    }
    if (target.figure && !overwrite) { kept++; continue }
    checkFig(key, fig)
    target.figure = fig
    applied++
  } else {
    unknown.push(key)
  }
}
if (unknown.length) {
  console.error(`✗ 配图包中有未知题目 id: ${unknown.slice(0, 10).join(', ')}`)
  process.exit(1)
}

// ── 回写各文件（知识点段 + 题库段整体重建，保持可读格式）──
for (const mod of all) {
  const filePath = mod.file
  const text = readFileSync(filePath, 'utf8')
  const head = text.slice(0, text.indexOf('export const knowledgePoints'))
  const serKp = JSON.stringify(mod.knowledgePoints, null, 2).replace(/"([^"]+)":/g, '$1:')
  const serQ = JSON.stringify(mod.questions, null, 2).replace(/"([^"]+)":/g, '$1:')
  writeFileSync(
    filePath,
    head +
      'export const knowledgePoints: KnowledgePoint[] = ' + serKp + '\n\n' +
      'export const questions: Question[] = ' + serQ + '\n'
  )
}
console.log(`写入 ${applied} 张新图，保留 ${kept} 张已有图`)
const withFig = all.reduce((s, m) => s + m.questions.filter((q) => q.figure).length, 0)
console.log(`全库含图题目: ${withFig} / ${all.reduce((s, m) => s + m.questions.length, 0)}`)
