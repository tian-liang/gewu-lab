/**
 * 配图视觉验收：渲染所有 figure 为预览页并截图
 * 用法：node scripts/preview-figures.mjs [抽样数]
 */
import { execFileSync } from 'child_process'
import { readFileSync, writeFileSync, readdirSync, mkdirSync } from 'fs'
import { chromium } from 'playwright'

const ROOT = new URL('..', import.meta.url).pathname
const sample = Number(process.argv[2] ?? 12)
const contentDir = ROOT + 'src/data/content'
const files = readdirSync(contentDir)
  .filter((f) => f.endsWith('.ts') && f !== '_spec.ts')
  .map((f) => `${contentDir}/${f}`)
mkdirSync('/tmp/qa', { recursive: true })
writeFileSync(
  '/tmp/qa/entry.ts',
  files.map((f, i) => `import { questions as q${i} } from '${f}'`).join('\n') +
    `\nexport const all = [${files.map((_, i) => `q${i}`).join(', ')}]\n`
)
execFileSync(ROOT + 'node_modules/.bin/esbuild', [
  '/tmp/qa/entry.ts', '--bundle', '--format=esm', '--outfile=/tmp/qa/bundle.mjs',
])
const { all } = await import('/tmp/qa/bundle.mjs')
const withFig = all.flat().filter((q) => q.figure)
console.log('含图题目:', withFig.length)

// 抽样：均匀取样
const step = Math.max(1, Math.floor(withFig.length / sample))
const picked = withFig.filter((_, i) => i % step === 0).slice(0, sample)

const cards = picked
  .map(
    (q) => `<div style="border:1px solid #e4dfd7;border-radius:12px;padding:14px;background:#fff">
      <div style="font:12px monospace;color:#8b95a5">${q.id}</div>
      <div style="font-size:13px;margin:6px 0;color:#1a2332">${q.stem.slice(0, 60)}</div>
      <div style="background:#f0ede8;border-radius:8px;padding:10px;display:flex;justify-content:center">
        <svg viewBox='0 0 320 220' style='width:300px;height:auto'>${q.figure}</svg>
      </div>
    </div>`
  )
  .join('\n')

writeFileSync(
  '/tmp/fig-preview.html',
  `<!doctype html><meta charset='utf-8'><body style="margin:0;padding:20px;background:#f7f5f2;
   display:grid;grid-template-columns:repeat(3,1fr);gap:14px;font-family:-apple-system,'PingFang SC',sans-serif">
   ${cards}</body>`
)

const browser = await chromium.launch()
const page = await browser.newPage({ viewport: { width: 1200, height: 900 } })
await page.goto('file:///tmp/fig-preview.html')
await page.waitForTimeout(400)
await page.screenshot({ path: '/tmp/fig-preview.png', fullPage: true })
await browser.close()
console.log('截图: /tmp/fig-preview.png（抽样', picked.length, '张）')
console.log('题号:', picked.map((q) => q.id).join(' '))
