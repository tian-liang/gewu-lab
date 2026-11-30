# 几何题配图规约（figure 字段）

figure 是 **SVG 内层标记**（不含 `<svg>` 根标签），写在 Question.figure 字段。渲染容器固定 `viewBox="0 0 320 220"`。

## 何时配图

- **必须配**：题面含「如图 / 图中 / 如图所示」或描述点线位置关系（"D 是 BC 上一点"、"连接 AC"、"延长 BA"）
- **应配**：可图形化的平面几何计算/证明题（三角形、四边形、圆、勾股、相似、解直角三角形）
- **不配**：纯文字计算题（"正方形面积 25 求边长"）、概念判断题（"下列命题正确的是"）、代数推导题

## 画布与配色

| 元素 | 规格 |
|------|------|
| 画布 | 内容控制在 x∈[16,304]、y∈[16,204] 内，整体居中 |
| 主线 | `stroke='#1A2332' stroke-width='1.5' fill="none"` |
| 辅助线/延伸线 | 同上但 `stroke-dasharray="4 3"` |
| 顶点字母 | `<text>` 12px，`fill='#1A2332'`，放在顶点外侧约 8px |
| 已知数值/角度 | 12px，`fill="#0F766E"`，放在线段中点旁 |
| 直角标记 | 顶点处 10px 小方框（两条短折线） |
| 角弧 | `stroke-width="1.2"` 小圆弧，半径 14 |
| 平行/垂直标记 | 线段上的双短杠 / 直角小方块 |
| 圆 | `stroke='#1A2332' stroke-width='1.5' fill="none"`，圆心画 3px 点 |

## 忠实性（最重要）

1. 顶点字母与题面**完全一致**（题面用 A、B、C 就标 A、B、C）
2. 已知数值、角度、垂直/平行/相等关系与题面**完全一致**
3. 相对位置合理：锐角三角形画锐角、∠C=90° 必须画直角、等腰两边目测等长、圆心到弦的垂线正确
4. 只画题面涉及的元素，不添加题面没有的点/线/数据
5. 选项是数值时**不要**把答案画上去（图只呈现已知条件）

## 示例

题面：「如图，在 Rt△ABC 中，∠C=90°，AC=3，BC=4，求 AB。」

```text
<line x1='60' y1='180' x2='200' y2='180' stroke='#1A2332' stroke-width='1.5'/>
<line x1='60' y1='180' x2='60' y2='60' stroke='#1A2332' stroke-width='1.5'/>
<line x1='200' y1='180' x2='60' y2='60' stroke='#1A2332' stroke-width='1.5'/>
<text x='210' y='196' font-size='12' fill='#1A2332' text-anchor='middle'>B</text>
<text x='48' y='52' font-size='12' fill='#1A2332' text-anchor='middle'>A</text>
<text x='46' y='198' font-size='12' fill='#1A2332' text-anchor='middle'>C</text>
<text x='130' y='198' font-size='12' fill='#0F766E' text-anchor='middle'>4</text>
<text x='42' y='124' font-size='12' fill='#0F766E' text-anchor='middle'>3</text>
<path d='M60,168 L72,168 L72,180' stroke='#1A2332' stroke-width='1.2' fill='none'/>
```


- **SVG 属性一律用单引号**（figure 存 JSON 字符串、内容用双引号会需要转义，禁止双引号属性）

## 硬性约束

- 禁止 `<script>`、事件属性、外部引用（xlink:href、url()）
- 禁止 `<svg>` 根标签（组件会包）
- 单个 figure 字符串 ≤ 3000 字符
- 只用：line、path、circle、rect、text、g、ellipse、polyline
