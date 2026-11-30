/**
 * 几何题识别：按章节 + 题面启发式统计需要配图的题目
 * 用法：node scripts/scan-geometry.mjs
 */
import { execFileSync } from 'child_process'
import { readdirSync, writeFileSync, mkdirSync } from 'fs'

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
    `\nexport const all = [${files
      .map((_, i) => `{ file: '${files[i]}', knowledgePoints: k${i}, questions: q${i} }`)
      .join(', ')}]\n`
)
execFileSync(ROOT + 'node_modules/.bin/esbuild', [
  '/tmp/qa/entry.ts', '--bundle', '--format=esm', '--outfile=/tmp/qa/bundle.mjs',
])
const { all } = await import('/tmp/qa/bundle.mjs')

// 几何章节名（含补充文件的短名）
const GEO_CHAPTER =
  /几何图形|相交线|平行线|三角形|全等|轴对称|勾股|平行四边形|圆|相似|投影|视图|旋转/
// 题面几何要素（含图形符号/图依赖表述）
const GEO_STEM =
  /△|∠|⊥|∥|≌|⊙|半径|直径|弦|切线|圆心|圆周|扇形|弧|梯形|菱形|矩形|正方形|平行|垂直|对称|全等|相似|勾股|中线|角平分|高线|边长|周长|面积|展开图|三视图|视图/

const GEO_FIGURE_HINT = /如图|图中|下图|图形|所示/

let totalGeo = 0
const rows = []
for (const mod of all) {
  const kpChapter = new Map(mod.knowledgePoints.map((k) => [k.id, k.chapter]))
  let geo = 0
  let withFigHint = 0
  for (const q of mod.questions) {
    const chapter = kpChapter.get(q.knowledgePointId) ?? ''
    const text = q.stem + ' ' + q.options.join(' ')
    const isGeo = GEO_CHAPTER.test(chapter) || GEO_STEM.test(text)
    if (isGeo) {
      geo++
      if (GEO_FIGURE_HINT.test(q.stem)) withFigHint++
    }
  }
  totalGeo += geo
  rows.push([mod.file.split('/').pop(), geo, withFigHint, mod.questions.length])
}

console.log('文件'.padEnd(28), '几何题', ' 其中题面提到图', ' / 总题数')
for (const [f, g, h, t] of rows) {
  console.log(f.padEnd(30), String(g).padStart(4), String(h).padStart(8), '   /', t)
}
console.log('\n几何题合计 ≈', totalGeo, '（其中题面明确提到"如图/图中"的约', rows.reduce((s, r) => s + r[2], 0), '题）')
