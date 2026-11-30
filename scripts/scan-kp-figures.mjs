/**
 * 导出知识地图待配图清单：例题图 + 概念图候选
 * 用法：node scripts/scan-kp-figures.mjs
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
  files.map((f, i) => `import { knowledgePoints as k${i} } from '${f}'`).join('\n') +
    `\nexport const all = [${files.map((_, i) => `k${i}`).join(', ')}]\n`
)
execFileSync(ROOT + 'node_modules/.bin/esbuild', [
  '/tmp/qa/entry.ts', '--bundle', '--format=esm', '--outfile=/tmp/qa/bundle.mjs',
])
const { all } = await import('/tmp/qa/bundle.mjs')
const kps = all.flat()

const GEO_KP = /几何图形|相交线|三角形|全等|轴对称|勾股|平行四边形|圆|相似|投影|旋转|切线|函数/
const GEO_TXT = /△|∠|⊥|∥|⊙|三角形|四边形|圆|勾股|相似|全等|中位线|切线|对称|边|角|坐标/
const NEED = /如图|图中|求.*角|求.*边|面积|证明|全等|相似|中位线|切线长|位置|距离/

const exTargets = []
const conceptCandidates = []
for (const kp of kps) {
  const isGeo = GEO_KP.test(kp.chapter) || GEO_KP.test(kp.name)
  if (!isGeo) continue
  ;(kp.examples ?? []).forEach((ex, i) => {
    const t = ex.problem + ' ' + ex.title
    if (GEO_TXT.test(t) && NEED.test(t)) {
      exTargets.push({ key: `${kp.id}::ex${i}`, kp: kp.name, title: ex.title, problem: ex.problem })
    }
  })
  // 概念图候选：定理性知识点
  if (/定理|性质|判定|勾股|圆周角|垂径|切线|中位线|三角函数|函数的图像|成像/.test(kp.name + kp.chapter)) {
    conceptCandidates.push({ key: kp.id, kp: kp.name, chapter: kp.chapter, formulas: kp.formulas.length })
  }
}

console.log('=== 例题图目标:', exTargets.length, '道 ===')
for (const t of exTargets) console.log(t.key, '|', t.kp, '|', t.title, '|', t.problem.slice(0, 44))
console.log('\n=== 概念图候选:', conceptCandidates.length, '个 ===')
for (const t of conceptCandidates) console.log(t.key, '|', t.chapter, '|', t.kp)

writeFileSync(
  'scripts/kp-figure-targets.json',
  JSON.stringify({ examples: exTargets, concepts: conceptCandidates }, null, 2)
)
console.log('\n清单已写入 scripts/kp-figure-targets.json')
