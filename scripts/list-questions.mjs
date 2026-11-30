/**
 * 列出题目（供配图生成时分批查看题干）：
 *   node scripts/list-questions.mjs <file-substring> [起始序号] [条数]
 * 例：node scripts/list-questions.mjs math-8 0 40
 */
import { execFileSync } from 'child_process'
import { readdirSync, writeFileSync, mkdirSync } from 'fs'

const ROOT = new URL('..', import.meta.url).pathname
const contentDir = ROOT + 'src/data/content'
const [, , pat = '', start = 0, count = 40] = process.argv

const files = readdirSync(contentDir)
  .filter((f) => f.endsWith('.ts') && f !== '_spec.ts' && f.includes(pat))
if (!files.length) {
  console.log('无匹配文件')
  process.exit(1)
}
const targets = files.map((f) => `${contentDir}/${f}`)
mkdirSync('/tmp/qa', { recursive: true })
writeFileSync(
  '/tmp/qa/entry.ts',
  targets.map((f, i) => `import { questions as q${i} } from '${f}'`).join('\n') +
    `\nexport const all = [${targets.map((_, i) => `q${i}`).join(', ')}]\n`
)
execFileSync(ROOT + 'node_modules/.bin/esbuild', [
  '/tmp/qa/entry.ts', '--bundle', '--format=esm', '--outfile=/tmp/qa/bundle.mjs',
])
const { all } = await import('/tmp/qa/bundle.mjs')
const qs = all.flat().slice(Number(start), Number(start) + Number(count))
for (const q of qs) {
  console.log(`--- ${q.id} [${q.difficulty}] 已有图:${q.figure ? '是' : '否'} ---`)
  console.log('题干:', q.stem)
  console.log('选项:', q.options.map((o, i) => `${'ABCD'[i]}. ${o}`).join('　'))
}
console.log(`\n共 ${qs.length} 条（起始 ${start}）`)
