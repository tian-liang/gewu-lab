/**
 * 物理化学配图需求扫描：电路/受力/光学/杠杆/实验装置/微观
 * 用法：node scripts/scan-physchem-figures.mjs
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
    `\nexport const all = [${files
      .map((_, i) => `{ kps: k${i}, qs: q${i} }`)
      .join(', ')}]\n`
)
execFileSync(ROOT + 'node_modules/.bin/esbuild', [
  '/tmp/qa/entry.ts', '--bundle', '--format=esm', '--outfile=/tmp/qa/bundle.mjs',
])
const { all } = await import('/tmp/qa/bundle.mjs')

// 分类启发式（题干/选项）
const CAT = {
  电路: /串联|并联|电路|电阻|电流表|电压表|滑动变阻|灯泡|电源|开关|导线/,
  受力: /受力|示意图|拉力|重力|摩擦|合力|浮力|压杆|杠杆|滑轮|机械效率|斜面/,
  光学: /光路|凸透镜|凹透镜|折射|反射|像距|物距|入射角|平面镜|焦点|放大镜|近视/,
  实验装置: /装置|过滤|蒸馏|制取|收集气体|电解|点燃|加热|烧杯|试管|集气瓶|铁架台|长颈漏斗|锥形瓶/,
  微观示意: /微观|分子|原子|离子示意图|水电解|模型图|粒子/,
}
const NEED = /如图|图中|下图|所示|示意图|装置图/

const result = {}
for (const { kps, qs } of all) {
  const kpChapter = new Map(kps.map((k) => [k.id, k.chapter + '|' + k.name]))
  for (const q of qs) {
    const tag = kpChapter.get(q.knowledgePointId) ?? ''
    const text = q.stem + ' ' + q.options.join(' ') + ' ' + tag
    if (!/^(physics|chemistry)$/.test(q.subject)) continue
    for (const [cat, re] of Object.entries(CAT)) {
      if (re.test(text)) {
        const key = q.subject + '/' + cat
        result[key] = result[key] ?? { total: 0, withHint: 0, ids: [] }
        result[key].total++
        if (NEED.test(q.stem)) result[key].withHint++
        if (result[key].ids.length < 60) result[key].ids.push(q.id)
      }
    }
  }
}
console.log('学科/类别'.padEnd(18), '候选题', '题面提到图')
for (const [k, v] of Object.entries(result)) {
  console.log(k.padEnd(20), String(v.total).padStart(4), String(v.withHint).padStart(6))
}

// KP 例题/概念
let kpEx = 0
const kpConcept = []
for (const { kps } of all) {
  for (const kp of kps) {
    if (kp.subject === 'math') continue
    const text = kp.chapter + kp.name + kp.definition
    for (const [cat, re] of Object.entries(CAT)) {
      if (re.test(text) && /实验|装置|电路|受力|光路|透镜|杠杆|滑轮|微观|分子|原子/.test(text)) {
        kpConcept.push([kp.id, kp.name, cat])
        break
      }
    }
    for (const ex of kp.examples ?? []) {
      if (NEED.test(ex.problem) || (CAT.电路.test(ex.problem) && /如图/.test(ex.problem))) kpEx++
    }
  }
}
console.log('\n物理/化学 KP 概念图候选:', kpConcept.length, '个（实验/电路/受力/光学/微观类）')
console.log('物理/化学 KP 例题提到图的:', kpEx, '道')
writeFileSync(
  'scripts/physchem-figure-targets.json',
  JSON.stringify({ byCategory: result, conceptCandidates: kpConcept }, null, 2)
)
console.log('清单已写入 scripts/physchem-figure-targets.json')
