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
for (const mod of all) {
  const known = new Set(mod.questions.map((q) => q.id))
  for (const q of mod.questions) {
    const fig = figures[q.id]
    if (fig !== undefined) {
      if (q.figure && !overwrite) {
        kept++
        continue
      }
      // 基本校验
      if (typeof fig !== 'string' || !fig.trim()) {
        console.error(`✗ ${q.id}: figure 为空`)
        process.exit(1)
      }
      if (fig.includes('<svg') || /<script|xlink:href|url\(/.test(fig)) {
        console.error(`✗ ${q.id}: figure 含禁用内容`)
        process.exit(1)
      }
      if (fig.length > 3000) {
        console.error(`✗ ${q.id}: figure 超长 ${fig.length}`)
        process.exit(1)
      }
      q.figure = fig
      applied++
    }
  }
}
for (const id of Object.keys(figures)) {
  if (!all.some((m) => m.questions.some((q) => q.id === id))) unknown.push(id)
}
if (unknown.length) {
  console.error(`✗ 配图包中有未知题目 id: ${unknown.slice(0, 10).join(', ')}`)
  process.exit(1)
}

// ── 回写各文件题库段落 ────────────────────────────
for (const mod of all) {
  const filePath = mod.file
  const text = readFileSync(filePath, 'utf8')
  const cut = text.indexOf('export const questions')
  const prefix = text.slice(0, cut)
  const ser = JSON.stringify(mod.questions, null, 2).replace(/"([^"]+)":/g, '$1:')
  writeFileSync(filePath, prefix + 'export const questions: Question[] = ' + ser + '\n')
}
console.log(`写入 ${applied} 张新图，保留 ${kept} 张已有图`)
const withFig = all.reduce((s, m) => s + m.questions.filter((q) => q.figure).length, 0)
console.log(`全库含图题目: ${withFig} / ${all.reduce((s, m) => s + m.questions.length, 0)}`)
