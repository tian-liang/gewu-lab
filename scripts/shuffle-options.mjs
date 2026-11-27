/**
 * 题库选项乱序：消除"正确答案集中在某个选项位"的分布偏差
 * 用法：node scripts/shuffle-options.mjs [file-substring...]
 * 默认处理 math-supplement（其余文件先跑分布检查）
 * 洗牌可复现：种子取题目 id 的哈希
 */
import { execFileSync } from 'child_process'
import { readFileSync, writeFileSync, readdirSync, mkdirSync } from 'fs'

const ROOT = new URL('..', import.meta.url).pathname
const contentDir = ROOT + 'src/data/content'
const targets = process.argv.slice(2).length ? process.argv.slice(2) : ['math-supplement']

// ── 载入内容 ──────────────────────────────────────
const files = readdirSync(contentDir)
  .filter((f) => f.endsWith('.ts') && f !== '_spec.ts')
  .map((f) => `${contentDir}/${f}`)
mkdirSync('/tmp/qa', { recursive: true })
writeFileSync(
  '/tmp/qa/entry.ts',
  files.map((f, i) => `import { knowledgePoints as k${i}, questions as q${i} } from '${f}'`).join('\n') +
    `\nexport const all = [${files.map((_, i) => `{ file: '${files[i]}', knowledgePoints: k${i}, questions: q${i} }`).join(', ')}]\n`
)
execFileSync(ROOT + 'node_modules/.bin/esbuild', [
  '/tmp/qa/entry.ts', '--bundle', '--format=esm', '--outfile=/tmp/qa/bundle.mjs',
])
const { all } = await import('/tmp/qa/bundle.mjs')

// ── 分布检查 ──────────────────────────────────────
console.log('当前 answerIndex 分布：')
for (const mod of all) {
  const dist = [0, 0, 0, 0]
  for (const q of mod.questions) dist[q.answerIndex]++
  console.log(`  ${mod.file.split('/').pop().padEnd(26)} A=${dist[0]} B=${dist[1]} C=${dist[2]} D=${dist[3]}`)
}

// ── 可复现洗牌 ────────────────────────────────────
function hashId(s) {
  let h = 2166136261
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i)
    h = Math.imul(h, 16777619)
  }
  return h >>> 0
}
function mulberry32(a) {
  return () => {
    a |= 0
    a = (a + 0x6d2b79f5) | 0
    let t = Math.imul(a ^ (a >>> 15), 1 | a)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

const LET = ['A', 'B', 'C', 'D']
let total = 0
for (const mod of all) {
  const name = mod.file.split('/').pop()
  if (!targets.some((t) => name.includes(t))) continue

  for (const q of mod.questions) {
    const rnd = mulberry32(hashId(q.id))
    const idx = [0, 1, 2, 3]
    for (let i = 3; i > 0; i--) {
      const j = Math.floor(rnd() * (i + 1))
      ;[idx[i], idx[j]] = [idx[j], idx[i]]
    }
    // idx[newPos] = oldPos；旧正确项 oldPos=q.answerIndex 的新位置：
    const newOptions = idx.map((oldPos) => q.options[oldPos])
    const newAnswer = idx.indexOf(q.answerIndex)
    // 解析文本不动（几何点名 A/B/C 与选项字母同形，不安全；解析本身不含选项引用）
    q.options = newOptions
    q.answerIndex = newAnswer
    total++
  }

  // ── 回写文件：保留知识点段落，只重建题库段落 ────
  const filePath = mod.file
  const text = readFileSync(filePath, 'utf8')
  const cut = text.indexOf('export const questions')
  const prefix = text.slice(0, cut)
  const ser = JSON.stringify(mod.questions, null, 2).replace(/"([^"]+)":/g, '$1:')
  const out = prefix + 'export const questions: Question[] = ' + ser + '\n'
  writeFileSync(filePath, out)
  console.log(`\n已乱序 ${mod.questions.length} 题（${name}），答案新分布：`)
  const dist = [0, 0, 0, 0]
  for (const q of mod.questions) dist[q.answerIndex]++
  console.log(`  A=${dist[0]} B=${dist[1]} C=${dist[2]} D=${dist[3]}`)
}
console.log(`\n共处理 ${total} 题`)
