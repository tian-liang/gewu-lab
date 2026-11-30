/**
 * 配图语义复核（自动化）：
 *  1. 泄露检查：figure 里的数值/字母未出现在题干 → 可能画了答案
 *  2. 缺失检查：题干引用的几何标签（点/角/边）未出现在 figure → 可能漏标
 *  3. 结构检查：文本标签提取、空标签、重复标签
 * 用法：node scripts/audit-figures.mjs
 */
import { execFileSync } from 'child_process'
import { writeFileSync, readdirSync, mkdirSync } from 'fs'

const ROOT = new URL('..', import.meta.url).pathname
const contentDir = ROOT + 'src/data/content'
const files = readdirSync(contentDir)
  .filter((f) => f.endsWith('.ts') && f !== '_spec.ts')
  .map((f) => `${contentDir}/${f}`)
mkdirSync('/tmp/qa', { recursive: true })
writeFileSync(
  '/tmp/qa/entry.ts',
  files
    .map((f, i) => `import { knowledgePoints as k${i}, questions as q${i} } from '${f}'`)
    .join('\n') +
    `\nexport const all = [${files.map((_, i) => `{ file: '${files[i]}', kps: k${i}, qs: q${i} }`).join(', ')}]\n`
)
execFileSync(ROOT + 'node_modules/.bin/esbuild', [
  '/tmp/qa/entry.ts', '--bundle', '--format=esm', '--outfile=/tmp/qa/bundle.mjs',
])
const { all } = await import('/tmp/qa/bundle.mjs')

function extractTexts(fig) {
  const out = []
  const re = /<text[^>]*>([^<]*)<\/text>/g
  let m
  while ((m = re.exec(fig))) out.push(m[1].trim())
  return out
}
function nums(s) {
  return (s.match(/\d+(?:\.\d+)?/g) ?? []).map(Number)
}
function letters(s) {
  return s.match(/(?<![A-Za-z])[A-F](?![A-Za-z])/g) ?? []
}

const report = { leaks: [], missing: [], emptyText: [] }

for (const { kps, qs } of all) {
  // 题目配图
  for (const q of qs) {
    if (!q.figure) continue
    const texts = extractTexts(q.figure)
    if (texts.some((t) => !t)) report.emptyText.push(q.id)
    const figStr = texts.join(' ')
    const stemAll = q.stem + ' ' + q.options.join(' ')

    // 1. 泄露：figure 数值只应来自题干（已知条件），不应来自选项独有值
    const stemNums = new Set(nums(q.stem))
    const optNums = new Set(nums(q.options.join(' ')))
    for (const n of nums(figStr)) {
      if (!stemNums.has(n) && optNums.has(n)) {
        report.leaks.push(`${q.id}: 图中数值 ${n} 出现在选项但不在题干 → 疑似泄露答案`)
      }
    }
    // 2. 缺失：题干中「∠X」「△XYZ」「边X」「点X」等引用的标签应出现在图中
    const stemLabels = new Set()
    // ∠ABC / △ABC 等记号按单字母展开（图中字母是独立 text 元素）
    for (const m of q.stem.matchAll(/[∠△⊙]([A-Z]{1,3})/g)) {
      for (const ch of m[1]) stemLabels.add(ch)
    }
    for (const m of q.stem.matchAll(/\b(?:点|边|顶点)\s*([A-Z])\b|([A-Z])\s*(?:点|边)/g)) {
      const lab = m[1] || m[2]
      if (lab) stemLabels.add(lab)
    }
    // OA、AB 之类线段记号
    for (const m of q.stem.matchAll(/\b([A-Z])([A-Z])\b/g)) {
      stemLabels.add(m[1])
      stemLabels.add(m[2])
    }
    for (const lab of stemLabels) {
      if (!figStr.includes(lab)) {
        report.missing.push(`${q.id}: 题干引用「${lab}」但图中无此标签`)
      }
    }
  }
  // 知识点配图（概念图较宽松，仅查空标签）
  for (const kp of kps) {
    const figs = []
    if (kp.figure) figs.push(['concept', kp.figure])
    ;(kp.examples ?? []).forEach((ex, i) => {
      if (ex.figure) figs.push([`ex${i}`, ex.figure])
    })
    for (const [kind, fig] of figs) {
      const texts = extractTexts(fig)
      if (texts.some((t) => !t)) report.emptyText.push(`${kp.id}/${kind}`)
      if (kind.startsWith('ex')) {
        const ex = kp.examples[Number(kind.slice(2))]
        const stemNums = new Set(nums(ex.problem))
        const optNums = new Set(nums(ex.answer))
        for (const n of nums(texts.join(' '))) {
          if (!stemNums.has(n) && optNums.has(n) && !stemNums.has(n)) {
            report.leaks.push(`${kp.id}/${kind}: 图中数值 ${n} 疑似泄露答案`)
          }
        }
      }
    }
  }
}

console.log('=== 泄露疑似（图中含选项独有数值）:', report.leaks.length, '===')
report.leaks.slice(0, 25).forEach((s) => console.log(' ', s))
console.log('=== 标签缺失（题干引用但图中未标）:', report.missing.length, '===')
report.missing.slice(0, 25).forEach((s) => console.log(' ', s))
console.log('=== 空标签:', report.emptyText.length, report.emptyText.slice(0, 5))
writeFileSync(
  'scripts/figure-audit.json',
  JSON.stringify(report, null, 2)
)
console.log('明细写入 scripts/figure-audit.json')
