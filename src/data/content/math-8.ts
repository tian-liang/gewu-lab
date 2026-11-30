import type { KnowledgePoint, Question } from '../../db/types'

export const knowledgePoints: KnowledgePoint[] = [
  {
    id: "kp-m8-1",
    subject: "math",
    grade: "八年级上",
    chapter: "三角形",
    name: "三角形的边角关系",
    definition: "三角形任意两边之和大于第三边；三角形任意两边之差小于第三边。这是三条线段能否围成三角形的判定依据。",
    intuition: "两点之间线段最短——从 A 走到 B，直接走线段 AB 一定比绕道 C（走 AC + CB）近，所以 AC + CB > AB。反过来，两边之差就是\"绕远多出来的部分\"，必然比第三边短。",
    formulas: [
      "a + b > c",
      "|a - b| < c"
    ],
    examples: [
      {
        title: "判断三条线段能否组成三角形",
        problem: "三条线段的长度分别为 3、5、7，它们能组成三角形吗？",
        steps: [
          "只需验证较短两边之和是否大于最长边：3 + 5 = 8",
          "因为 8 > 7，满足\"两边之和大于第三边\"",
          "其余组合（3 + 7 > 5、5 + 7 > 3）自动成立，无需逐一验证"
        ],
        answer: "能组成三角形。"
      }
    ],
    mistakes: [
      "误以为要验证所有三组两边之和，其实只需检验较短两边之和大于最长边即可",
      "使用\"两边之差小于第三边\"时忘记加绝对值，当 a < b 时算出负数导致判断混乱"
    ],
    prerequisites: [],
    nexts: [
      "kp-m8-2"
    ]
  },
  {
    id: "kp-m8-2",
    subject: "math",
    grade: "八年级上",
    chapter: "三角形",
    name: "三角形的高、中线与角平分线",
    definition: "从三角形的一个顶点向对边作垂线，顶点和垂足之间的线段叫做三角形的高；连接顶点和对边中点的线段叫做中线；一个内角的平分线与对边相交，顶点到交点之间的线段叫做角平分线。",
    intuition: "三条线都从顶点出发到对边：高是\"垂直高度\"（量身高），中线把对边\"一分为二\"（找中点），角平分线把角\"一分为二\"（切蛋糕）。注意三角形的角平分线是线段，不是射线。",
    formulas: [
      "中线: BD = DC = \\frac{1}{2}BC",
      "角平分线: \\angle BAD = \\angle CAD = \\frac{1}{2}\\angle BAC"
    ],
    examples: [
      {
        title: "利用中线求线段长",
        problem: "在 △ABC 中，AD 是 BC 边上的中线，BC = 10 cm，求 BD 的长。",
        steps: [
          "AD 是中线，所以 D 是 BC 的中点",
          "BD = DC = BC ÷ 2",
          "BD = 10 ÷ 2 = 5 cm"
        ],
        answer: "BD = 5 cm。"
      }
    ],
    mistakes: [
      "把三角形的角平分线与角的平分线（射线）混为一谈——三角形的角平分线是有限长的线段",
      "钝角三角形的高在三角形外部，画图时误以为高一定在三角形内部"
    ],
    prerequisites: [
      "kp-m8-1"
    ],
    nexts: [
      "kp-m8-3"
    ]
  },
  {
    id: "kp-m8-3",
    subject: "math",
    grade: "八年级上",
    chapter: "三角形",
    name: "三角形的稳定性",
    definition: "三角形三边的长度确定之后，三角形的形状和大小就完全确定，这个性质叫做三角形的稳定性。四边形等多边形不具有稳定性。",
    intuition: "用木条钉一个三角形框架，怎么推都不会变形；而四边形框架一推就歪成平行四边形。因为三边长固定后，三角形只有一种\"拼法\"。",
    formulas: [],
    examples: [
      {
        title: "稳定性在生活中的应用",
        problem: "为什么自行车车架、伸缩门中的支撑、建筑屋顶的桁架都做成三角形形状？",
        steps: [
          "这些结构都需要在受力时保持形状不变",
          "三角形具有稳定性：三边长度确定后形状无法改变",
          "四边形容易变形，不能单独承受不规则的力"
        ],
        answer: "利用三角形的稳定性，使结构在受力时不变形。"
      }
    ],
    mistakes: [
      "误以为四边形也有稳定性——四边形容易变形，需要加对角线变成三角形才稳定",
      "把\"稳定性\"理解成\"不容易断\"——稳定性指的是形状不易改变，与材料强度无关"
    ],
    prerequisites: [
      "kp-m8-2"
    ],
    nexts: [
      "kp-m8-4"
    ]
  },
  {
    id: "kp-m8-4",
    subject: "math",
    grade: "八年级上",
    chapter: "三角形",
    name: "三角形的内角和",
    definition: "三角形三个内角的和等于 180°。这是三角形最基本的角的关系。",
    intuition: "把三角形的三个角撕下来，可以正好拼成一个平角（180°）。也可以过一个顶点作对边的平行线，利用平行线的同旁内角互补来理解。",
    formulas: [
      "\\angle A + \\angle B + \\angle C = 180^{\\circ}"
    ],
    examples: [
      {
        title: "求三角形的第三个角",
        problem: "在 △ABC 中，∠A = 50°，∠B = 60°，求 ∠C。",
        steps: [
          "由三角形内角和定理：∠A + ∠B + ∠C = 180°",
          "代入已知：50° + 60° + ∠C = 180°",
          "∠C = 180° − 110° = 70°"
        ],
        answer: "∠C = 70°。",
        figure: "<line x1='166' y1='52' x2='90' y2='185' stroke='#1A2332' stroke-width='1.5'/><line x1='166' y1='52' x2='215' y2='185' stroke='#1A2332' stroke-width='1.5'/><line x1='90' y1='185' x2='215' y2='185' stroke='#1A2332' stroke-width='1.5'/><path d='M158.1,65.9 A16,16 0 0 0 171.5,67' stroke='#1A2332' stroke-width='1.2' fill='none'/><path d='M106,185 A16,16 0 0 0 97.9,171.1' stroke='#1A2332' stroke-width='1.2' fill='none'/><text x='172' y='40' font-size='12' fill='#1A2332' text-anchor='middle'>A</text><text x='76' y='200' font-size='12' fill='#1A2332' text-anchor='middle'>B</text><text x='230' y='200' font-size='12' fill='#1A2332' text-anchor='middle'>C</text><text x='170' y='78' font-size='12' fill='#0F766E' text-anchor='middle'>50°</text><text x='114' y='172' font-size='12' fill='#0F766E' text-anchor='middle'>60°</text>"
      }
    ],
    mistakes: [
      "直角三角形中只记住\"两个锐角互余\"而忘了它只是内角和 180° 的特殊情况",
      "在复杂图形中找错哪个角是三角形的内角，把外角或其他角混进来加"
    ],
    prerequisites: [
      "kp-m8-3"
    ],
    nexts: [
      "kp-m8-5"
    ]
  },
  {
    id: "kp-m8-5",
    subject: "math",
    grade: "八年级上",
    chapter: "三角形",
    name: "三角形的外角",
    definition: "三角形的一边与另一边的延长线组成的角叫做三角形的外角。三角形的一个外角等于与它不相邻的两个内角之和，并且大于任何一个与它不相邻的内角。",
    intuition: "外角是三角形\"伸出去的角\"。想象把三角形的一个角\"掰开\"变成外角，掰开的量恰好是另外两个角加起来的量——所以外角 = 不相邻两内角之和。",
    formulas: [
      "\\angle_{外} = \\angle_{不相邻1} + \\angle_{不相邻2}",
      "\\angle_{外} > \\angle_{不相邻1}, \\quad \\angle_{外} > \\angle_{不相邻2}"
    ],
    examples: [
      {
        title: "利用外角定理求角",
        problem: "在 △ABC 中，∠A = 40°，∠B = 70°，求 ∠ACB 的外角（即 BC 延长线与 AC 的夹角）。",
        steps: [
          "∠ACB 的外角等于与它不相邻的两个内角之和",
          "不相邻的内角是 ∠A 和 ∠B",
          "外角 = 40° + 70° = 110°"
        ],
        answer: "∠ACB 的外角等于 110°。",
        figure: "<line x1='160' y1='48' x2='110' y2='185' stroke='#1A2332' stroke-width='1.5'/><line x1='160' y1='48' x2='210' y2='185' stroke='#1A2332' stroke-width='1.5'/><line x1='110' y1='185' x2='210' y2='185' stroke='#1A2332' stroke-width='1.5'/><line x1='210' y1='185' x2='285' y2='185' stroke='#1A2332' stroke-width='1.5' stroke-dasharray='4 3'/><path d='M154.5,63 A16,16 0 0 0 165.5,63' stroke='#1A2332' stroke-width='1.2' fill='none'/><path d='M126,185 A16,16 0 0 0 115.5,170' stroke='#1A2332' stroke-width='1.2' fill='none'/><path d='M203.8,168.1 A18,18 0 0 1 228,185' stroke='#1A2332' stroke-width='1.2' fill='none'/><text x='164' y='38' font-size='12' fill='#1A2332' text-anchor='middle'>A</text><text x='96' y='200' font-size='12' fill='#1A2332' text-anchor='middle'>B</text><text x='210' y='202' font-size='12' fill='#1A2332' text-anchor='middle'>C</text><text x='164' y='72' font-size='12' fill='#0F766E' text-anchor='middle'>40°</text><text x='128' y='174' font-size='12' fill='#0F766E' text-anchor='middle'>70°</text>"
      }
    ],
    mistakes: [
      "误把\"相邻的内角\"也算进去——外角只等于两个\"不相邻\"内角之和",
      "以为每个顶点只有 1 个外角——每个顶点实际有 2 个相等的对顶外角"
    ],
    prerequisites: [
      "kp-m8-4"
    ],
    nexts: [
      "kp-m8-6"
    ]
  },
  {
    id: "kp-m8-6",
    subject: "math",
    grade: "八年级上",
    chapter: "三角形",
    name: "多边形的内角和",
    definition: "n 边形的内角和等于 (n − 2) × 180°。n 边形从一个顶点出发可以引 (n − 3) 条对角线，把 n 边形分成 (n − 2) 个三角形。",
    intuition: "从 n 边形的一个顶点出发画对角线，能把 n 边形切成 (n − 2) 个三角形。每个三角形贡献 180°，所以内角和就是 (n − 2) 个 180°。",
    formulas: [
      "(n - 2) \\times 180^{\\circ}",
      "\\text{对角线条数} = \\frac{n(n - 3)}{2}"
    ],
    examples: [
      {
        title: "求多边形的内角和",
        problem: "求十边形的内角和。",
        steps: [
          "十边形的 n = 10",
          "代入公式：(10 − 2) × 180°",
          "= 8 × 180° = 1440°"
        ],
        answer: "十边形的内角和是 1440°。",
        figure: "<line x1='160' y1='40' x2='202.3' y2='53.8' stroke='#1A2332' stroke-width='1.5'/><line x1='202.3' y1='53.8' x2='228.5' y2='89.8' stroke='#1A2332' stroke-width='1.5'/><line x1='228.5' y1='89.8' x2='228.5' y2='134.2' stroke='#1A2332' stroke-width='1.5'/><line x1='228.5' y1='134.2' x2='202.3' y2='170.2' stroke='#1A2332' stroke-width='1.5'/><line x1='202.3' y1='170.2' x2='160' y2='184' stroke='#1A2332' stroke-width='1.5'/><line x1='160' y1='184' x2='117.7' y2='170.2' stroke='#1A2332' stroke-width='1.5'/><line x1='117.7' y1='170.2' x2='91.5' y2='134.2' stroke='#1A2332' stroke-width='1.5'/><line x1='91.5' y1='134.2' x2='91.5' y2='89.8' stroke='#1A2332' stroke-width='1.5'/><line x1='91.5' y1='89.8' x2='117.7' y2='53.8' stroke='#1A2332' stroke-width='1.5'/><line x1='117.7' y1='53.8' x2='160' y2='40' stroke='#1A2332' stroke-width='1.5'/><text x='160' y='122' font-size='12' fill='#0F766E' text-anchor='middle'>十边形</text>"
      }
    ],
    mistakes: [
      "把公式记成 n × 180°，忘记减去 2 个三角形（应是 n − 2）",
      "求\"每个内角的度数\"（正多边形）时只求了内角和，忘记再除以 n"
    ],
    prerequisites: [
      "kp-m8-5"
    ],
    nexts: [
      "kp-m8-7"
    ]
  },
  {
    id: "kp-m8-7",
    subject: "math",
    grade: "八年级上",
    chapter: "全等三角形",
    name: "全等三角形及其性质",
    definition: "能够完全重合的两个三角形叫做全等三角形。全等三角形的对应边相等，对应角相等。重合的顶点叫做对应顶点，重合的边叫做对应边，重合的角叫做对应角。",
    intuition: "全等就是\"一模一样、能完全叠在一起\"。像用同一个模子印出的两块饼干——大小形状完全相同。写全等符号时，对应顶点的字母顺序必须一致。",
    formulas: [
      "\\triangle ABC \\cong \\triangle DEF \\Rightarrow AB = DE, BC = EF, AC = DF",
      "\\angle A = \\angle D, \\angle B = \\angle E, \\angle C = \\angle F"
    ],
    examples: [
      {
        title: "找对应边和对应角",
        problem: "已知 △ABC ≌ △DEF，AB = 6 cm，∠A = 45°，求 DE 的长和 ∠D 的度数。",
        steps: [
          "由 △ABC ≌ △DEF，对应顶点为 A↔D、B↔E、C↔F",
          "对应边相等：DE = AB = 6 cm",
          "对应角相等：∠D = ∠A = 45°"
        ],
        answer: "DE = 6 cm，∠D = 45°。",
        figure: "<line x1='60' y1='70' x2='40' y2='180' stroke='#1A2332' stroke-width='1.5'/><line x1='60' y1='70' x2='140' y2='180' stroke='#1A2332' stroke-width='1.5'/><line x1='40' y1='180' x2='140' y2='180' stroke='#1A2332' stroke-width='1.5'/><line x1='210' y1='70' x2='190' y2='180' stroke='#1A2332' stroke-width='1.5'/><line x1='210' y1='70' x2='290' y2='180' stroke='#1A2332' stroke-width='1.5'/><line x1='190' y1='180' x2='290' y2='180' stroke='#1A2332' stroke-width='1.5'/><path d='M56.8,87.7 A18,18 0 0 0 70.6,84.6' stroke='#1A2332' stroke-width='1.2' fill='none'/><text x='48' y='60' font-size='12' fill='#1A2332' text-anchor='middle'>A</text><text x='28' y='196' font-size='12' fill='#1A2332' text-anchor='middle'>B</text><text x='152' y='196' font-size='12' fill='#1A2332' text-anchor='middle'>C</text><text x='198' y='60' font-size='12' fill='#1A2332' text-anchor='middle'>D</text><text x='178' y='196' font-size='12' fill='#1A2332' text-anchor='middle'>E</text><text x='302' y='196' font-size='12' fill='#1A2332' text-anchor='middle'>F</text><text x='30' y='118' font-size='12' fill='#0F766E' text-anchor='middle'>6</text><text x='68' y='105' font-size='12' fill='#0F766E' text-anchor='middle'>45°</text>"
      }
    ],
    mistakes: [
      "写全等关系时对应顶点字母顺序不匹配，如写成 △ABC ≌ △EDF，导致对应边找错",
      "只记住\"对应边相等\"而忽略\"对应角也相等\"，在求角时无从下手"
    ],
    prerequisites: [],
    nexts: [
      "kp-m8-8"
    ]
  },
  {
    id: "kp-m8-8",
    subject: "math",
    grade: "八年级上",
    chapter: "全等三角形",
    name: "边边边判定（SSS）",
    definition: "三边分别相等的两个三角形全等，简写成\"边边边\"或\"SSS\"。",
    intuition: "三条边的长度都定了，三角形的形状就唯一确定（稳定性），所以两个三边对应相等的三角形必然完全重合。这是三角形稳定性的直接推论。",
    formulas: [
      "AB = A'B', \\ BC = B'C', \\ AC = A'C' \\Rightarrow \\triangle ABC \\cong \\triangle A'B'C'"
    ],
    examples: [
      {
        title: "用 SSS 证明全等",
        problem: "如图，点 B、E、C、F 在一条直线上，AB = DE，AC = DF，BE = CF。求证 △ABC ≌ △DEF。",
        steps: [
          "由 BE = CF，两边同时加 EC，得 BE + EC = CF + EC，即 BC = EF",
          "在 △ABC 和 △DEF 中：AB = DE，AC = DF，BC = EF",
          "由 SSS 得 △ABC ≌ △DEF"
        ],
        answer: "△ABC ≌ △DEF（SSS）。",
        figure: "<line x1='40' y1='180' x2='270' y2='180' stroke='#1A2332' stroke-width='1.5'/><line x1='100' y1='70' x2='60' y2='180' stroke='#1A2332' stroke-width='1.5'/><line x1='100' y1='70' x2='180' y2='180' stroke='#1A2332' stroke-width='1.5'/><line x1='160' y1='70' x2='120' y2='180' stroke='#1A2332' stroke-width='1.5'/><line x1='160' y1='70' x2='240' y2='180' stroke='#1A2332' stroke-width='1.5'/><line x1='84.2' y1='126.5' x2='75.8' y2='123.5' stroke='#1A2332' stroke-width='1.5'/><line x1='144.2' y1='126.5' x2='135.8' y2='123.5' stroke='#1A2332' stroke-width='1.5'/><line x1='141.8' y1='119.8' x2='134.5' y2='125.1' stroke='#1A2332' stroke-width='1.5'/><line x1='145.5' y1='124.9' x2='138.2' y2='130.2' stroke='#1A2332' stroke-width='1.5'/><line x1='201.8' y1='119.8' x2='194.5' y2='125.1' stroke='#1A2332' stroke-width='1.5'/><line x1='205.5' y1='124.9' x2='198.2' y2='130.2' stroke='#1A2332' stroke-width='1.5'/><line x1='90' y1='175.5' x2='90' y2='184.5' stroke='#1A2332' stroke-width='1.5'/><line x1='210' y1='175.5' x2='210' y2='184.5' stroke='#1A2332' stroke-width='1.5'/><text x='100' y='58' font-size='12' fill='#1A2332' text-anchor='middle'>A</text><text x='160' y='58' font-size='12' fill='#1A2332' text-anchor='middle'>D</text><text x='48' y='198' font-size='12' fill='#1A2332' text-anchor='middle'>B</text><text x='116' y='198' font-size='12' fill='#1A2332' text-anchor='middle'>E</text><text x='184' y='198' font-size='12' fill='#1A2332' text-anchor='middle'>C</text><text x='252' y='198' font-size='12' fill='#1A2332' text-anchor='middle'>F</text>"
      }
    ],
    mistakes: [
      "用 SSS 时没有把边对应好，把两个三角形的边随意配对导致条件不成立",
      "公共边、公共角、对顶角等隐含条件没有找出来，导致缺少一组边相等"
    ],
    prerequisites: [
      "kp-m8-7"
    ],
    nexts: [
      "kp-m8-9"
    ],
    figure: "<path d='M50,55 L30,160 L110,160 Z' stroke='#1A2332' stroke-width='1.5' fill='none'/>\n<path d='M210,55 L190,160 L270,160 Z' stroke='#1A2332' stroke-width='1.5' fill='none'/>\n<text x='42' y='48' font-size='12' fill='#1A2332' text-anchor='middle'>A</text>\n<text x='22' y='172' font-size='12' fill='#1A2332' text-anchor='middle'>B</text>\n<text x='118' y='172' font-size='12' fill='#1A2332' text-anchor='middle'>C</text>\n<text x='202' y='48' font-size='12' fill='#1A2332' text-anchor='middle'>A'</text>\n<text x='182' y='172' font-size='12' fill='#1A2332' text-anchor='middle'>B'</text>\n<text x='278' y='172' font-size='12' fill='#1A2332' text-anchor='middle'>C'</text>\n<text x='160' y='28' font-size='12' fill='#0F766E' text-anchor='middle'>AB=A'B', BC=B'C', AC=A'C'</text>\n<text x='160' y='192' font-size='12' fill='#0F766E' text-anchor='middle'>△ABC≌△A'B'C'（SSS）</text>\n<line x1='43.4' y1='108.2' x2='36.6' y2='106.8' stroke='#1A2332' stroke-width='1.5' fill='none'/>\n<line x1='203.4' y1='108.2' x2='196.6' y2='106.8' stroke='#1A2332' stroke-width='1.5' fill='none'/>\n<line x1='68.4' y1='156.5' x2='68.4' y2='163.5' stroke='#1A2332' stroke-width='1.5' fill='none'/>\n<line x1='71.6' y1='156.5' x2='71.6' y2='163.5' stroke='#1A2332' stroke-width='1.5' fill='none'/>\n<line x1='228.4' y1='156.5' x2='228.4' y2='163.5' stroke='#1A2332' stroke-width='1.5' fill='none'/>\n<line x1='231.6' y1='156.5' x2='231.6' y2='163.5' stroke='#1A2332' stroke-width='1.5' fill='none'/>\n<line x1='81.5' y1='103' x2='75.4' y2='106.5' stroke='#1A2332' stroke-width='1.5' fill='none'/>\n<line x1='83' y1='105.8' x2='77' y2='109.2' stroke='#1A2332' stroke-width='1.5' fill='none'/>\n<line x1='84.6' y1='108.5' x2='78.5' y2='112' stroke='#1A2332' stroke-width='1.5' fill='none'/>\n<line x1='241.5' y1='103' x2='235.4' y2='106.5' stroke='#1A2332' stroke-width='1.5' fill='none'/>\n<line x1='243' y1='105.8' x2='237' y2='109.2' stroke='#1A2332' stroke-width='1.5' fill='none'/>\n<line x1='244.6' y1='108.5' x2='238.5' y2='112' stroke='#1A2332' stroke-width='1.5' fill='none'/>"
  },
  {
    id: "kp-m8-9",
    subject: "math",
    grade: "八年级上",
    chapter: "全等三角形",
    name: "边角边判定（SAS）",
    definition: "两边和它们的夹角分别相等的两个三角形全等，简写成\"边角边\"或\"SAS\"。注意必须是两边的\"夹角\"，不能是任意一角。",
    intuition: "两根木条的长度定了，它们之间的夹角也定了，那么第三条边就被\"锁死\"了——三角形形状唯一确定。关键是角必须夹在两边中间。",
    formulas: [
      "AB = A'B', \\ \\angle B = \\angle B', \\ BC = B'C' \\Rightarrow \\triangle ABC \\cong \\triangle A'B'C'"
    ],
    examples: [
      {
        title: "用 SAS 证明全等",
        problem: "已知 AB = AD，∠BAC = ∠DAC，AC 是公共边。求证 △ABC ≌ △ADC。",
        steps: [
          "在 △ABC 和 △ADC 中，列出三组条件",
          "AB = AD（已知），∠BAC = ∠DAC（已知），AC = AC（公共边）",
          "两边及其夹角对应相等，由 SAS 得 △ABC ≌ △ADC"
        ],
        answer: "△ABC ≌ △ADC（SAS）。",
        figure: "<line x1='160' y1='50' x2='70' y2='155' stroke='#1A2332' stroke-width='1.5'/><line x1='160' y1='50' x2='250' y2='155' stroke='#1A2332' stroke-width='1.5'/><line x1='160' y1='50' x2='160' y2='185' stroke='#1A2332' stroke-width='1.5'/><line x1='70' y1='155' x2='160' y2='185' stroke='#1A2332' stroke-width='1.5'/><line x1='250' y1='155' x2='160' y2='185' stroke='#1A2332' stroke-width='1.5'/><line x1='118.4' y1='105.4' x2='111.6' y2='99.6' stroke='#1A2332' stroke-width='1.5'/><line x1='208.4' y1='99.6' x2='201.6' y2='105.4' stroke='#1A2332' stroke-width='1.5'/><path d='M148.3,63.7 A18,18 0 0 0 160,68' stroke='#1A2332' stroke-width='1.2' fill='none'/><path d='M160,68 A18,18 0 0 0 171.7,63.7' stroke='#1A2332' stroke-width='1.2' fill='none'/><text x='160' y='40' font-size='12' fill='#1A2332' text-anchor='middle'>A</text><text x='56' y='162' font-size='12' fill='#1A2332' text-anchor='middle'>B</text><text x='264' y='162' font-size='12' fill='#1A2332' text-anchor='middle'>D</text><text x='160' y='202' font-size='12' fill='#1A2332' text-anchor='middle'>C</text><line x1='154.8' y1='64.1' x2='152.7' y2='69.7' stroke='#1A2332' stroke-width='1.2' fill='none'/><line x1='165.2' y1='64.1' x2='167.3' y2='69.7' stroke='#1A2332' stroke-width='1.2' fill='none'/>"
      }
    ],
    mistakes: [
      "把\"边边角\"（SSA）误当成 SAS——两边和其中一边的对角相等不能判定全等",
      "找夹角时认错角，比如用 ∠A 而不是 AB 与 BC 的夹角 ∠B"
    ],
    prerequisites: [
      "kp-m8-8"
    ],
    nexts: [
      "kp-m8-10"
    ],
    figure: "<path d='M55,55 L35,160 L115,160 Z' stroke='#1A2332' stroke-width='1.5' fill='none'/>\n<path d='M215,55 L195,160 L275,160 Z' stroke='#1A2332' stroke-width='1.5' fill='none'/>\n<text x='47' y='48' font-size='12' fill='#1A2332' text-anchor='middle'>A</text>\n<text x='27' y='172' font-size='12' fill='#1A2332' text-anchor='middle'>B</text>\n<text x='123' y='172' font-size='12' fill='#1A2332' text-anchor='middle'>C</text>\n<text x='207' y='48' font-size='12' fill='#1A2332' text-anchor='middle'>A'</text>\n<text x='187' y='172' font-size='12' fill='#1A2332' text-anchor='middle'>B'</text>\n<text x='283' y='172' font-size='12' fill='#1A2332' text-anchor='middle'>C'</text>\n<text x='160' y='28' font-size='12' fill='#0F766E' text-anchor='middle'>AB=A'B', ∠B=∠B', BC=B'C'</text>\n<text x='160' y='192' font-size='12' fill='#0F766E' text-anchor='middle'>△ABC≌△A'B'C'（SAS）</text>\n<line x1='48.4' y1='108.2' x2='41.6' y2='106.8' stroke='#1A2332' stroke-width='1.5' fill='none'/>\n<line x1='208.4' y1='108.2' x2='201.6' y2='106.8' stroke='#1A2332' stroke-width='1.5' fill='none'/>\n<line x1='73.4' y1='156.5' x2='73.4' y2='163.5' stroke='#1A2332' stroke-width='1.5' fill='none'/>\n<line x1='76.6' y1='156.5' x2='76.6' y2='163.5' stroke='#1A2332' stroke-width='1.5' fill='none'/>\n<line x1='233.4' y1='156.5' x2='233.4' y2='163.5' stroke='#1A2332' stroke-width='1.5' fill='none'/>\n<line x1='236.6' y1='156.5' x2='236.6' y2='163.5' stroke='#1A2332' stroke-width='1.5' fill='none'/>\n<path d='M38,144.3 A16,16 0 0,1 51,160' stroke='#1A2332' stroke-width='1.2' fill='none'/>\n<line x1='45' y1='151.7' x2='49.6' y2='147.9' stroke='#1A2332' stroke-width='1.2' fill='none'/>\n<path d='M198,144.3 A16,16 0 0,1 211,160' stroke='#1A2332' stroke-width='1.2' fill='none'/>\n<line x1='205' y1='151.7' x2='209.6' y2='147.9' stroke='#1A2332' stroke-width='1.2' fill='none'/>"
  },
  {
    id: "kp-m8-10",
    subject: "math",
    grade: "八年级上",
    chapter: "全等三角形",
    name: "角边角与角角边判定（ASA 与 AAS）",
    definition: "两角和它们的夹边分别相等的两个三角形全等（角边角，ASA）；两角和其中一个角的对边分别相等的两个三角形全等（角角边，AAS）。",
    intuition: "两个角定了，第三个角也就定了（内角和 180°），所以三角形的形状已经确定。再加上一条对应边，大小也确定了——全等。ASA 和 AAS 本质一样，只是给的边位置不同。",
    formulas: [
      "\\angle A = \\angle A', \\ AB = A'B', \\ \\angle B = \\angle B' \\Rightarrow \\triangle ABC \\cong \\triangle A'B'C' \\ (ASA)",
      "\\angle A = \\angle A', \\ \\angle B = \\angle B', \\ BC = B'C' \\Rightarrow \\triangle ABC \\cong \\triangle A'B'C' \\ (AAS)"
    ],
    examples: [
      {
        title: "用 ASA 证明全等",
        problem: "已知 ∠1 = ∠2，AB = AC，∠B = ∠C。求证 △ABD ≌ △ACE。",
        steps: [
          "在 △ABD 和 △ACE 中列出条件",
          "∠B = ∠C（已知），AB = AC（已知），∠BAD = ∠CAE（已知，即 ∠1 = ∠2）",
          "两角及其夹边对应相等，由 ASA 得 △ABD ≌ △ACE"
        ],
        answer: "△ABD ≌ △ACE（ASA）。",
        figure: "<line x1='160' y1='50' x2='70' y2='175' stroke='#1A2332' stroke-width='1.5'/><line x1='160' y1='50' x2='250' y2='175' stroke='#1A2332' stroke-width='1.5'/><line x1='70' y1='175' x2='250' y2='175' stroke='#1A2332' stroke-width='1.5'/><line x1='160' y1='50' x2='110' y2='175' stroke='#1A2332' stroke-width='1.5'/><line x1='160' y1='50' x2='210' y2='175' stroke='#1A2332' stroke-width='1.5'/><line x1='118.7' y1='115.1' x2='111.3' y2='109.9' stroke='#1A2332' stroke-width='1.5'/><line x1='208.7' y1='109.9' x2='201.3' y2='115.1' stroke='#1A2332' stroke-width='1.5'/><path d='M149.5,64.6 A18,18 0 0 0 153.3,66.7' stroke='#1A2332' stroke-width='1.2' fill='none'/><path d='M166.7,66.7 A18,18 0 0 0 170.5,64.6' stroke='#1A2332' stroke-width='1.2' fill='none'/><path d='M86,175 A16,16 0 0 0 79.3,162' stroke='#1A2332' stroke-width='1.2' fill='none'/><path d='M240.7,162 A16,16 0 0 0 234,175' stroke='#1A2332' stroke-width='1.2' fill='none'/><text x='160' y='40' font-size='12' fill='#1A2332' text-anchor='middle'>A</text><text x='58' y='192' font-size='12' fill='#1A2332' text-anchor='middle'>B</text><text x='262' y='192' font-size='12' fill='#1A2332' text-anchor='middle'>C</text><text x='106' y='192' font-size='12' fill='#1A2332' text-anchor='middle'>E</text><text x='214' y='192' font-size='12' fill='#1A2332' text-anchor='middle'>D</text><text x='132' y='86' font-size='12' fill='#0F766E' text-anchor='middle'>1</text><text x='188' y='86' font-size='12' fill='#0F766E' text-anchor='middle'>2</text><line x1='152.8' y1='63.1' x2='149.9' y2='68.4' stroke='#1A2332' stroke-width='1.2' fill='none'/><line x1='167.2' y1='63.1' x2='170.1' y2='68.4' stroke='#1A2332' stroke-width='1.2' fill='none'/><line x1='81.3' y1='168.6' x2='86.5' y2='165.6' stroke='#1A2332' stroke-width='1.2' fill='none'/><line x1='81.8' y1='169.6' x2='87.3' y2='167.1' stroke='#1A2332' stroke-width='1.2' fill='none'/><line x1='238.2' y1='169.6' x2='232.7' y2='167.1' stroke='#1A2332' stroke-width='1.2' fill='none'/><line x1='238.7' y1='168.6' x2='233.5' y2='165.6' stroke='#1A2332' stroke-width='1.2' fill='none'/>"
      }
    ],
    mistakes: [
      "用 ASA 时边不是两角的夹边，却当成 ASA 使用（此时应使用 AAS）",
      "以为 AAA（三角分别相等）能判定全等——AAA 只能判定相似，不能判定全等"
    ],
    prerequisites: [
      "kp-m8-9"
    ],
    nexts: [
      "kp-m8-11"
    ]
  },
  {
    id: "kp-m8-11",
    subject: "math",
    grade: "八年级上",
    chapter: "全等三角形",
    name: "斜边直角边判定（HL）",
    definition: "斜边和一条直角边分别相等的两个直角三角形全等，简写成\"斜边、直角边\"或\"HL\"。这是直角三角形特有的判定方法。",
    intuition: "直角三角形中，斜边和一条直角边定了，由勾股定理第三条边也就定了——三边全定，自然全等。HL 其实是 SSS 在直角三角形中的\"快捷方式\"。",
    formulas: [
      "\\text{Rt}\\triangle ABC \\cong \\text{Rt}\\triangle A'B'C' \\ (HL): \\ AB = A'B', \\ BC = B'C'"
    ],
    examples: [
      {
        title: "用 HL 证明直角三角形全等",
        problem: "在 Rt△ABC 和 Rt△DEF 中，∠C = ∠F = 90°，AB = DE，AC = DF。求证 △ABC ≌ △DEF。",
        steps: [
          "两个三角形都是直角三角形（∠C = ∠F = 90°）",
          "斜边 AB = DE，直角边 AC = DF",
          "由 HL 得 Rt△ABC ≌ Rt△DEF"
        ],
        answer: "Rt△ABC ≌ Rt△DEF（HL）。",
        figure: "<line x1='70' y1='70' x2='70' y2='180' stroke='#1A2332' stroke-width='1.5'/><line x1='70' y1='180' x2='155' y2='180' stroke='#1A2332' stroke-width='1.5'/><line x1='70' y1='70' x2='155' y2='180' stroke='#1A2332' stroke-width='1.5'/><line x1='205' y1='70' x2='205' y2='180' stroke='#1A2332' stroke-width='1.5'/><line x1='205' y1='180' x2='290' y2='180' stroke='#1A2332' stroke-width='1.5'/><line x1='205' y1='70' x2='290' y2='180' stroke='#1A2332' stroke-width='1.5'/><path d='M70,170 L80,170 L80,180' stroke='#1A2332' stroke-width='1.2' fill='none'/><path d='M205,170 L215,170 L215,180' stroke='#1A2332' stroke-width='1.2' fill='none'/><line x1='116.1' y1='122.2' x2='108.9' y2='127.8' stroke='#1A2332' stroke-width='1.5'/><line x1='251.1' y1='122.2' x2='243.9' y2='127.8' stroke='#1A2332' stroke-width='1.5'/><line x1='74.5' y1='121.8' x2='65.5' y2='121.8' stroke='#1A2332' stroke-width='1.5'/><line x1='74.5' y1='128.2' x2='65.5' y2='128.2' stroke='#1A2332' stroke-width='1.5'/><line x1='209.5' y1='121.8' x2='200.5' y2='121.8' stroke='#1A2332' stroke-width='1.5'/><line x1='209.5' y1='128.2' x2='200.5' y2='128.2' stroke='#1A2332' stroke-width='1.5'/><text x='58' y='62' font-size='12' fill='#1A2332' text-anchor='middle'>A</text><text x='168' y='196' font-size='12' fill='#1A2332' text-anchor='middle'>B</text><text x='56' y='198' font-size='12' fill='#1A2332' text-anchor='middle'>C</text><text x='193' y='62' font-size='12' fill='#1A2332' text-anchor='middle'>D</text><text x='302' y='196' font-size='12' fill='#1A2332' text-anchor='middle'>E</text><text x='191' y='198' font-size='12' fill='#1A2332' text-anchor='middle'>F</text>"
      }
    ],
    mistakes: [
      "对非直角三角形使用 HL——HL 只适用于直角三角形",
      "把直角边与斜边弄混，比如用两条直角边当成\"斜边和直角边\"（那其实是 SAS）"
    ],
    prerequisites: [
      "kp-m8-10"
    ],
    nexts: [
      "kp-m8-12"
    ],
    figure: "<path d='M50,60 L50,160 L130,160 Z' stroke='#1A2332' stroke-width='1.5' fill='none'/>\n<path d='M210,60 L210,160 L290,160 Z' stroke='#1A2332' stroke-width='1.5' fill='none'/>\n<path d='M50,150 L60,150 L60,160' stroke='#1A2332' stroke-width='1.2' fill='none'/>\n<path d='M210,150 L220,150 L220,160' stroke='#1A2332' stroke-width='1.2' fill='none'/>\n<text x='42' y='52' font-size='12' fill='#1A2332' text-anchor='middle'>A</text>\n<text x='38' y='172' font-size='12' fill='#1A2332' text-anchor='middle'>B</text>\n<text x='138' y='172' font-size='12' fill='#1A2332' text-anchor='middle'>C</text>\n<text x='202' y='52' font-size='12' fill='#1A2332' text-anchor='middle'>A'</text>\n<text x='198' y='172' font-size='12' fill='#1A2332' text-anchor='middle'>B'</text>\n<text x='298' y='172' font-size='12' fill='#1A2332' text-anchor='middle'>C'</text>\n<text x='160' y='28' font-size='12' fill='#0F766E' text-anchor='middle'>Rt△: AC=A'C', BC=B'C'</text>\n<text x='160' y='192' font-size='12' fill='#0F766E' text-anchor='middle'>△ABC≌△A'B'C'（HL）</text>\n<line x1='92.7' y1='107.8' x2='87.3' y2='112.2' stroke='#1A2332' stroke-width='1.5' fill='none'/>\n<line x1='252.7' y1='107.8' x2='247.3' y2='112.2' stroke='#1A2332' stroke-width='1.5' fill='none'/>\n<line x1='88.4' y1='156.5' x2='88.4' y2='163.5' stroke='#1A2332' stroke-width='1.5' fill='none'/>\n<line x1='91.6' y1='156.5' x2='91.6' y2='163.5' stroke='#1A2332' stroke-width='1.5' fill='none'/>\n<line x1='248.4' y1='156.5' x2='248.4' y2='163.5' stroke='#1A2332' stroke-width='1.5' fill='none'/>\n<line x1='251.6' y1='156.5' x2='251.6' y2='163.5' stroke='#1A2332' stroke-width='1.5' fill='none'/>"
  },
  {
    id: "kp-m8-12",
    subject: "math",
    grade: "八年级上",
    chapter: "全等三角形",
    name: "角平分线的性质",
    definition: "角平分线上的点到角两边的距离相等；反过来，到角两边距离相等的点在角的平分线上。这两句话合起来是角平分线的性质定理和判定定理。",
    intuition: "角平分线是角的\"对称轴\"。站在平分线上任一点，到两条边的\"垂直距离\"必然一样——就像站在两条路的正中间，离每条路一样远。",
    formulas: [
      "P \\in \\text{角平分线} \\Leftrightarrow d(P, \\text{边}_1) = d(P, \\text{边}_2)"
    ],
    examples: [
      {
        title: "利用角平分线性质求距离",
        problem: "OC 是 ∠AOB 的平分线，点 P 在 OC 上，PD ⊥ OA 于 D，PE ⊥ OB 于 E，PD = 3 cm。求 PE。",
        steps: [
          "P 在 ∠AOB 的平分线 OC 上",
          "PD ⊥ OA，PE ⊥ OB，即 PD、PE 是 P 到两边的距离",
          "由角平分线性质，PE = PD = 3 cm"
        ],
        answer: "PE = 3 cm。",
        figure: "<line x1='160' y1='192' x2='60.3' y2='145.5' stroke='#1A2332' stroke-width='1.5'/><line x1='160' y1='192' x2='259.7' y2='145.5' stroke='#1A2332' stroke-width='1.5'/><line x1='160' y1='192' x2='160' y2='72' stroke='#1A2332' stroke-width='1.5'/><line x1='160' y1='120' x2='132.4' y2='179.1' stroke='#1A2332' stroke-width='1.5'/><line x1='160' y1='120' x2='187.6' y2='179.1' stroke='#1A2332' stroke-width='1.5'/><path d='M141.5,183.4 L145.7,174.3 L136.6,170.1' stroke='#1A2332' stroke-width='1.2' fill='none'/><path d='M178.5,183.4 L174.3,174.3 L183.4,170.1' stroke='#1A2332' stroke-width='1.2' fill='none'/><path d='M143.7,184.4 A18,18 0 0 1 160,174' stroke='#1A2332' stroke-width='1.2' fill='none'/><path d='M160,174 A18,18 0 0 1 176.3,184.4' stroke='#1A2332' stroke-width='1.2' fill='none'/><circle cx='160' cy='192' r='2.5' fill='#1A2332'/><circle cx='160' cy='120' r='2.5' fill='#1A2332'/><text x='148' y='208' font-size='12' fill='#1A2332' text-anchor='middle'>O</text><text x='48.3' y='145.5' font-size='12' fill='#1A2332' text-anchor='middle'>A</text><text x='271.7' y='145.5' font-size='12' fill='#1A2332' text-anchor='middle'>B</text><text x='170' y='64' font-size='12' fill='#1A2332' text-anchor='middle'>C</text><text x='172' y='124' font-size='12' fill='#1A2332' text-anchor='middle'>P</text><text x='118.4' y='191.1' font-size='12' fill='#1A2332' text-anchor='middle'>D</text><text x='199.6' y='191.1' font-size='12' fill='#1A2332' text-anchor='middle'>E</text><text x='130.2' y='149.6' font-size='12' fill='#0F766E' text-anchor='middle'>3</text><line x1='151.9' y1='179.3' x2='148.7' y2='174.3' stroke='#1A2332' stroke-width='1.2' fill='none'/><line x1='168.1' y1='179.3' x2='171.3' y2='174.3' stroke='#1A2332' stroke-width='1.2' fill='none'/>"
      }
    ],
    mistakes: [
      "把\"到角两边的距离\"理解成到角的顶点或到角平分线的距离——必须是到两边的垂直距离",
      "混淆性质定理和判定定理的方向：性质是\"点在线上→距离相等\"，判定是\"距离相等→点在线上\""
    ],
    prerequisites: [
      "kp-m8-11"
    ],
    nexts: [
      "kp-m8-13"
    ],
    figure: "<line x1='60' y1='160' x2='280' y2='160' stroke='#1A2332' stroke-width='1.5' fill='none'/>\n<line x1='60' y1='160' x2='190.8' y2='29.2' stroke='#1A2332' stroke-width='1.5' fill='none'/>\n<line x1='60' y1='160' x2='221.7' y2='93' stroke='#1A2332' stroke-width='1.5' fill='none'/>\n<line x1='184.7' y1='108.3' x2='184.7' y2='160' stroke='#1A2332' stroke-width='1.5' fill='none' stroke-dasharray='4 3'/>\n<line x1='184.7' y1='108.3' x2='148.2' y2='71.8' stroke='#1A2332' stroke-width='1.5' fill='none' stroke-dasharray='4 3'/>\n<path d='M184.7,150 L174.7,150 L174.7,160' stroke='#1A2332' stroke-width='1.2' fill='none'/>\n<path d='M154.6,78.2 L160.9,71.8 L154.6,65.4' stroke='#1A2332' stroke-width='1.2' fill='none'/>\n<circle cx='184.7' cy='108.3' r='2.2' fill='#1A2332' stroke='none'/>\n<path d='M82,160 A22,22 0 0,0 80.3,151.6' stroke='#1A2332' stroke-width='1.2' fill='none'/>\n<path d='M80.3,151.6 A22,22 0 0,0 75.6,144.4' stroke='#1A2332' stroke-width='1.2' fill='none'/>\n<line x1='78.6' y1='156.3' x2='84.5' y2='155.1' stroke='#1A2332' stroke-width='1.2' fill='none'/>\n<line x1='75.8' y1='149.4' x2='80.8' y2='146.1' stroke='#1A2332' stroke-width='1.2' fill='none'/>\n<text x='48' y='172' font-size='12' fill='#1A2332' text-anchor='middle'>O</text>\n<text x='288' y='172' font-size='12' fill='#1A2332' text-anchor='middle'>A</text>\n<text x='196' y='24' font-size='12' fill='#1A2332' text-anchor='middle'>B</text>\n<text x='232' y='88' font-size='12' fill='#1A2332' text-anchor='middle'>C</text>\n<text x='192' y='102' font-size='12' fill='#1A2332' text-anchor='middle'>P</text>\n<text x='192' y='176' font-size='12' fill='#1A2332' text-anchor='middle'>D</text>\n<text x='136' y='64' font-size='12' fill='#1A2332' text-anchor='middle'>E</text>\n<text x='238' y='148' font-size='12' fill='#0F766E' text-anchor='middle'>PD=PE</text>\n<line x1='188.2' y1='134.2' x2='181.2' y2='134.2' stroke='#1A2332' stroke-width='1.5' fill='none'/>\n<line x1='164' y1='92.5' x2='168.9' y2='87.6' stroke='#1A2332' stroke-width='1.5' fill='none'/>"
  },
  {
    id: "kp-m8-13",
    subject: "math",
    grade: "八年级上",
    chapter: "轴对称",
    name: "轴对称及其性质",
    definition: "把一个图形沿某条直线折叠，如果它能够与另一个图形完全重合，那么就说这两个图形关于这条直线对称（成轴对称），这条直线叫做对称轴。成轴对称的两个图形全等；对应点的连线被对称轴垂直平分。",
    intuition: "轴对称就是\"照镜子\"：沿对称轴对折，左右完全重合。关键性质是对应点的连线被对称轴垂直且平分——镜子里的你和你到镜子的距离一样。",
    formulas: [
      "\\text{对应点连线} \\perp \\text{对称轴}，\\text{且被对称轴平分}"
    ],
    examples: [
      {
        title: "找对应点与对称轴",
        problem: "点 A 与点 A' 关于直线 l 对称，AA' 与 l 交于点 O，AA' = 8 cm。求 AO 的长。",
        steps: [
          "由轴对称性质，对称轴 l 垂直平分 AA'",
          "O 是 AA' 与 l 的交点，所以 O 是 AA' 的中点",
          "AO = AA' ÷ 2 = 8 ÷ 2 = 4 cm"
        ],
        answer: "AO = 4 cm。"
      }
    ],
    mistakes: [
      "以为成轴对称的两个图形只是\"形状相同\"——它们不仅全等，还必须沿某条直线折叠后重合",
      "忽略\"对应点连线被对称轴垂直平分\"中的\"垂直\"，只记住平分"
    ],
    prerequisites: [],
    nexts: [
      "kp-m8-14"
    ],
    figure: "<line x1='170' y1='35' x2='170' y2='185' stroke='#1A2332' stroke-width='1.5' fill='none' stroke-dasharray='4 3'/>\n<path d='M80,60 L55,150 L115,150 Z' stroke='#1A2332' stroke-width='1.5' fill='none'/>\n<path d='M260,60 L285,150 L225,150 Z' stroke='#1A2332' stroke-width='1.5' fill='none'/>\n<line x1='80' y1='60' x2='260' y2='60' stroke='#1A2332' stroke-width='1.5' fill='none' stroke-dasharray='4 3'/>\n<path d='M170,51 L179,51 L179,60' stroke='#1A2332' stroke-width='1.2' fill='none'/>\n<text x='72' y='52' font-size='12' fill='#1A2332' text-anchor='middle'>A</text>\n<text x='47' y='162' font-size='12' fill='#1A2332' text-anchor='middle'>B</text>\n<text x='118' y='162' font-size='12' fill='#1A2332' text-anchor='middle'>C</text>\n<text x='268' y='52' font-size='12' fill='#1A2332' text-anchor='middle'>A'</text>\n<text x='292' y='162' font-size='12' fill='#1A2332' text-anchor='middle'>B'</text>\n<text x='228' y='162' font-size='12' fill='#1A2332' text-anchor='middle'>C'</text>\n<text x='180' y='32' font-size='12' fill='#1A2332' text-anchor='middle'>l</text>\n<text x='164' y='68' font-size='12' fill='#1A2332' text-anchor='middle'>O</text>\n<text x='170' y='200' font-size='12' fill='#0F766E' text-anchor='middle'>AO=OA'，AA'⊥l</text>\n<line x1='125' y1='56.5' x2='125' y2='63.5' stroke='#1A2332' stroke-width='1.5' fill='none'/>\n<line x1='215' y1='56.5' x2='215' y2='63.5' stroke='#1A2332' stroke-width='1.5' fill='none'/>"
  },
  {
    id: "kp-m8-14",
    subject: "math",
    grade: "八年级上",
    chapter: "轴对称",
    name: "用坐标表示轴对称",
    definition: "点 (x, y) 关于 x 轴的对称点是 (x, −y)；关于 y 轴的对称点是 (−x, y)。简记为：关于谁对称，谁的坐标不变，另一个坐标变号。",
    intuition: "关于 x 轴对称就像在 x 轴\"照镜子\"——左右位置不变（x 不变），上下翻转（y 变号）。关于 y 轴对称则相反：上下不变，左右翻转。",
    formulas: [
      "(x, y) \\xrightarrow{\\text{关于 } x \\text{ 轴}} (x, -y)",
      "(x, y) \\xrightarrow{\\text{关于 } y \\text{ 轴}} (-x, y)"
    ],
    examples: [
      {
        title: "求对称点坐标",
        problem: "求点 P(3, −2) 关于 x 轴和 y 轴的对称点坐标。",
        steps: [
          "关于 x 轴对称：x 不变，y 变号 → (3, 2)",
          "关于 y 轴对称：y 不变，x 变号 → (−3, −2)",
          "验证：两点到对称轴的距离确实相等"
        ],
        answer: "关于 x 轴的对称点是 (3, 2)；关于 y 轴的对称点是 (−3, −2)。"
      }
    ],
    mistakes: [
      "把\"x 轴对称\"和\"y 轴对称\"的变号对象弄反——关于谁对称，谁的坐标不变",
      "原点对称（两个坐标都变号）与轴对称混淆"
    ],
    prerequisites: [
      "kp-m8-13"
    ],
    nexts: [
      "kp-m8-15"
    ]
  },
  {
    id: "kp-m8-15",
    subject: "math",
    grade: "八年级上",
    chapter: "轴对称",
    name: "等腰三角形",
    definition: "有两条边相等的三角形叫做等腰三角形。等腰三角形的两个底角相等（等边对等角）；反过来，如果一个三角形有两个角相等，那么这两个角所对的边也相等（等角对等边）。",
    intuition: "等腰三角形是\"左右对称\"的三角形——沿顶角平分线对折，两腰完全重合。所以两个底角必然相等，就像天平两端一样平衡。",
    formulas: [
      "AB = AC \\Rightarrow \\angle B = \\angle C",
      "\\angle B = \\angle C \\Rightarrow AB = AC",
      "\\angle A + 2\\angle B = 180^{\\circ}"
    ],
    examples: [
      {
        title: "求等腰三角形的角",
        problem: "等腰三角形的一个底角是 40°，求顶角的度数。",
        steps: [
          "等腰三角形两个底角相等，所以另一个底角也是 40°",
          "由内角和定理：顶角 = 180° − 40° − 40°",
          "顶角 = 100°"
        ],
        answer: "顶角是 100°。",
        figure: "<line x1='160' y1='122' x2='90' y2='182' stroke='#1A2332' stroke-width='1.5'/><line x1='160' y1='122' x2='230' y2='182' stroke='#1A2332' stroke-width='1.5'/><line x1='90' y1='182' x2='230' y2='182' stroke='#1A2332' stroke-width='1.5'/><line x1='127.9' y1='155.4' x2='122.1' y2='148.6' stroke='#1A2332' stroke-width='1.5'/><line x1='197.9' y1='148.6' x2='192.1' y2='155.4' stroke='#1A2332' stroke-width='1.5'/><path d='M108,182 A18,18 0 0 0 103.7,170.3' stroke='#1A2332' stroke-width='1.2' fill='none'/><text x='160' y='112' font-size='12' fill='#1A2332' text-anchor='middle'>A</text><text x='78' y='198' font-size='12' fill='#1A2332' text-anchor='middle'>B</text><text x='242' y='198' font-size='12' fill='#1A2332' text-anchor='middle'>C</text><text x='112' y='172' font-size='12' fill='#0F766E' text-anchor='middle'>40°</text>"
      }
    ],
    mistakes: [
      "题目说\"一个角是 40°\"没说底角还是顶角，只按底角算忘了分类讨论",
      "误以为等腰三角形的\"三线合一\"是三条不同的线——高、中线、角平分线在底边上重合为一条"
    ],
    prerequisites: [
      "kp-m8-14"
    ],
    nexts: [
      "kp-m8-16"
    ]
  },
  {
    id: "kp-m8-16",
    subject: "math",
    grade: "八年级上",
    chapter: "轴对称",
    name: "等边三角形",
    definition: "三边都相等的三角形叫做等边三角形（正三角形）。等边三角形的三个内角都相等，且都等于 60°。三个角都相等的三角形是等边三角形。",
    intuition: "等边三角形是最\"完美对称\"的三角形——三条对称轴，三个角一样大。三个 60° 的角加起来正好 180°，不多不少。",
    formulas: [
      "AB = BC = CA \\Rightarrow \\angle A = \\angle B = \\angle C = 60^{\\circ}",
      "\\text{有一个角是 } 60^{\\circ} \\text{ 的等腰三角形是等边三角形}"
    ],
    examples: [
      {
        title: "判定等边三角形",
        problem: "在 △ABC 中，AB = AC，∠A = 60°。判断 △ABC 的形状。",
        steps: [
          "AB = AC，所以 △ABC 是等腰三角形，∠B = ∠C",
          "内角和：∠A + ∠B + ∠C = 180°，即 60° + 2∠B = 180°",
          "∠B = ∠C = 60°，三个角都是 60°，所以是等边三角形"
        ],
        answer: "△ABC 是等边三角形。"
      }
    ],
    mistakes: [
      "以为三个角都是 60° 才是等边三角形，忘了\"有一个角是 60° 的等腰三角形\"这一判定",
      "求等边三角形的高、中线时忘记\"三线合一\"和 30°-60°-90° 的特殊比例关系"
    ],
    prerequisites: [
      "kp-m8-15"
    ],
    nexts: [
      "kp-m8-17"
    ]
  },
  {
    id: "kp-m8-17",
    subject: "math",
    grade: "八年级上",
    chapter: "轴对称",
    name: "最短路径问题",
    definition: "利用轴对称把折线路径转化为直线路径，再用\"两点之间线段最短\"求最小值。典型问题是\"将军饮马\"：在直线 l 上找一点 P，使 PA + PB 最小（A、B 在 l 同侧）。",
    intuition: "要从 A 到直线 l 再到 B 且路程最短，把 A 关于 l 翻折到 A'，连接 A'B 与 l 的交点就是 P——因为 PA = PA'，所以 PA + PB = PA' + PB = A'B（直线最短）。",
    formulas: [
      "\\min(PA + PB) = A'B \\quad (A' \\text{ 是 } A \\text{ 关于 } l \\text{ 的对称点})"
    ],
    examples: [
      {
        title: "将军饮马问题",
        problem: "A、B 两个村庄在河（直线 l）的同侧，要在河边建一个抽水站 P，使 PA + PB 最小。P 应建在哪里？",
        steps: [
          "作 A 关于直线 l 的对称点 A'",
          "连接 A'B，与 l 交于点 P",
          "此时 PA + PB = PA' + PB = A'B，由两点之间线段最短可知最小"
        ],
        answer: "作 A 关于 l 的对称点 A'，连接 A'B 与 l 的交点即为 P。"
      }
    ],
    mistakes: [
      "A、B 在直线异侧时也去作对称——异侧时直接连接 AB 与 l 的交点即可",
      "对称后没有连接\"对称点与另一个点\"，而是连接了原两点"
    ],
    prerequisites: [
      "kp-m8-16"
    ],
    nexts: [
      "kp-m8-18"
    ]
  },
  {
    id: "kp-m8-18",
    subject: "math",
    grade: "八年级上",
    chapter: "整式的乘法与因式分解",
    name: "同底数幂的乘法",
    definition: "同底数幂相乘，底数不变，指数相加。即 aᵐ × aⁿ = aᵐ⁺ⁿ（m、n 为正整数）。",
    intuition: "aᵐ 表示 m 个 a 相乘，aⁿ 表示 n 个 a 相乘，合起来一共 (m + n) 个 a 相乘——所以指数相加，就像\"数个数\"。",
    formulas: [
      "a^{m} \\times a^{n} = a^{m + n}",
      "a^{m} \\times a^{n} \\times a^{p} = a^{m + n + p}"
    ],
    examples: [
      {
        title: "同底数幂乘法计算",
        problem: "计算：x³ × x⁵ × x²。",
        steps: [
          "底数都是 x，符合同底数幂乘法",
          "指数相加：3 + 5 + 2 = 10",
          "结果为 x¹⁰"
        ],
        answer: "x³ × x⁵ × x² = x¹⁰。"
      }
    ],
    mistakes: [
      "把同底数幂的乘法误做成指数相乘（那是幂的乘方）",
      "底数不同时强行合并，如 a² × b³ 不能写成 (ab)⁵"
    ],
    prerequisites: [],
    nexts: [
      "kp-m8-19"
    ]
  },
  {
    id: "kp-m8-19",
    subject: "math",
    grade: "八年级上",
    chapter: "整式的乘法与因式分解",
    name: "幂的乘方与积的乘方",
    definition: "幂的乘方，底数不变，指数相乘：(aᵐ)ⁿ = aᵐⁿ。积的乘方等于各因式分别乘方的积：(ab)ⁿ = aⁿbⁿ。",
    intuition: "幂的乘方是\"重复的重复\"：(a²)³ = a² × a² × a²，一共 6 个 a 相乘，指数 2×3 = 6。积的乘方则是把乘方\"分配\"给每个因式，像把一箱苹果分成几小箱各乘方。",
    formulas: [
      "(a^{m})^{n} = a^{mn}",
      "(ab)^{n} = a^{n} b^{n}"
    ],
    examples: [
      {
        title: "幂的乘方与积的乘方混合运算",
        problem: "计算：(x²y³)²。",
        steps: [
          "积的乘方，各因式分别乘方：(x²)² × (y³)²",
          "幂的乘方，指数相乘：x²ˣ² × y³ˣ² = x⁴y⁶",
          "合并得 x⁴y⁶"
        ],
        answer: "(x²y³)² = x⁴y⁶。"
      }
    ],
    mistakes: [
      "(aᵐ)ⁿ 算成 aᵐ⁺ⁿ（指数应相乘，不是相加）",
      "积的乘方时漏掉某个因式的乘方，如 (2x)³ 忘了把 2 也立方（应得 8x³）"
    ],
    prerequisites: [
      "kp-m8-18"
    ],
    nexts: [
      "kp-m8-20"
    ]
  },
  {
    id: "kp-m8-20",
    subject: "math",
    grade: "八年级上",
    chapter: "整式的乘法与因式分解",
    name: "整式的乘法",
    definition: "单项式乘单项式：系数相乘，同底数幂指数相加。单项式乘多项式：用单项式去乘多项式的每一项，再把所得的积相加。多项式乘多项式：先用一个多项式的每一项去乘另一个多项式的每一项，再把所得的积相加。",
    intuition: "多项式乘法本质是\"分配律展开\"——像把 (a + b)(c + d) 想成\"每个人都要和对面每个人握手\"，一共 4 次握手，一项不漏。",
    formulas: [
      "(a + b)(c + d) = ac + ad + bc + bd"
    ],
    examples: [
      {
        title: "多项式乘多项式",
        problem: "计算：(x + 3)(x − 5)。",
        steps: [
          "用分配律展开：x × x + x × (−5) + 3 × x + 3 × (−5)",
          "各项化简：x² − 5x + 3x − 15",
          "合并同类项：x² − 2x − 15"
        ],
        answer: "(x + 3)(x − 5) = x² − 2x − 15。"
      }
    ],
    mistakes: [
      "展开时漏乘某一项，尤其是多项式项数较多时容易漏掉交叉项",
      "合并同类项时出错，把 x 项和常数项混在一起合并"
    ],
    prerequisites: [
      "kp-m8-19"
    ],
    nexts: [
      "kp-m8-21"
    ]
  },
  {
    id: "kp-m8-21",
    subject: "math",
    grade: "八年级上",
    chapter: "整式的乘法与因式分解",
    name: "乘法公式",
    definition: "平方差公式：(a + b)(a − b) = a² − b²。完全平方公式：(a + b)² = a² + 2ab + b²，(a − b)² = a² − 2ab + b²。",
    intuition: "平方差：两个数的和乘以它们的差，等于\"大的平方减小的平方\"——想象一个边长为 a 的正方形剪去边长为 b 的小正方形。完全平方：一个正方形的面积 (a+b)² 可以分成 a² + b² + 两个 ab。",
    formulas: [
      "(a + b)(a - b) = a^{2} - b^{2}",
      "(a + b)^{2} = a^{2} + 2ab + b^{2}",
      "(a - b)^{2} = a^{2} - 2ab + b^{2}"
    ],
    examples: [
      {
        title: "用乘法公式计算",
        problem: "计算：102 × 98。",
        steps: [
          "把 102 和 98 写成 (100 + 2)(100 − 2)",
          "用平方差公式：100² − 2²",
          "= 10000 − 4 = 9996"
        ],
        answer: "102 × 98 = 9996。"
      }
    ],
    mistakes: [
      "(a + b)² 展开成 a² + b²，漏掉中间项 2ab",
      "平方差公式中 a、b 的位置搞混，(a + b)(b − a) 误写成 a² − b²（应为 b² − a² 或 −(a² − b²)）"
    ],
    prerequisites: [
      "kp-m8-20"
    ],
    nexts: [
      "kp-m8-22"
    ]
  },
  {
    id: "kp-m8-22",
    subject: "math",
    grade: "八年级上",
    chapter: "整式的乘法与因式分解",
    name: "因式分解——提公因式法",
    definition: "把多项式各项的公因式提出来，写成公因式与另一个多项式的乘积，这种因式分解的方法叫做提公因式法。公因式是各项系数的最大公因数与各项都含有的字母的最低次幂的积。",
    intuition: "提公因式就像\"从每项里抽出共同的因子\"——如 ma + mb + mc，每一项都有 m，像从每个袋子里拿出共同的东西，剩下 a + b + c 装在括号里。",
    formulas: [
      "ma + mb + mc = m(a + b + c)"
    ],
    examples: [
      {
        title: "提公因式分解因式",
        problem: "分解因式：6x³y − 9x²y² + 3x²y。",
        steps: [
          "找公因式：系数最大公因数 3，字母最低次 x²y",
          "提出公因式：3x²y(2x − 3y + 1)",
          "检验：3x²y × 2x = 6x³y ✓，3x²y × (−3y) = −9x²y² ✓，3x²y × 1 = 3x²y ✓"
        ],
        answer: "6x³y − 9x²y² + 3x²y = 3x²y(2x − 3y + 1)。"
      }
    ],
    mistakes: [
      "提公因式后括号内漏掉\"1\"——如 3x²y(2x − 3y) 忘了最后一项提完剩下 1",
      "公因式找不全，只提数字系数没提字母，或字母取了高次而非最低次"
    ],
    prerequisites: [
      "kp-m8-21"
    ],
    nexts: [
      "kp-m8-23"
    ]
  },
  {
    id: "kp-m8-23",
    subject: "math",
    grade: "八年级上",
    chapter: "整式的乘法与因式分解",
    name: "因式分解——公式法",
    definition: "逆用乘法公式进行因式分解：平方差公式 a² − b² = (a + b)(a − b)；完全平方公式 a² ± 2ab + b² = (a ± b)²。注意因式分解要分解到不能再分解为止。",
    intuition: "公式法是乘法公式的\"倒放\"——正着用是展开，反着用是合并。看到\"平方减平方\"想到平方差，看到\"三项式有完全平方的样子\"想到完全平方公式。",
    formulas: [
      "a^{2} - b^{2} = (a + b)(a - b)",
      "a^{2} + 2ab + b^{2} = (a + b)^{2}",
      "a^{2} - 2ab + b^{2} = (a - b)^{2}"
    ],
    examples: [
      {
        title: "用公式法分解因式",
        problem: "分解因式：x⁴ − 16。",
        steps: [
          "写成平方差：(x²)² − 4²",
          "用平方差公式：(x² + 4)(x² − 4)",
          "x² − 4 还能继续分解：(x² + 4)(x + 2)(x − 2)"
        ],
        answer: "x⁴ − 16 = (x² + 4)(x + 2)(x − 2)。"
      }
    ],
    mistakes: [
      "分解不彻底——如 x⁴ − 16 只写成 (x² + 4)(x² − 4) 就停了，(x² − 4) 还能分解",
      "把 a² + b² 当成 (a + b)² 来分解——a² + b² 在实数范围内不能分解"
    ],
    prerequisites: [
      "kp-m8-22"
    ],
    nexts: [
      "kp-m8-24"
    ]
  },
  {
    id: "kp-m8-24",
    subject: "math",
    grade: "八年级上",
    chapter: "分式",
    name: "分式的概念",
    definition: "一般地，如果 A、B 表示两个整式，并且 B 中含有字母，那么式子 A/B 叫做分式。分式有意义的条件是分母不等于 0；分式值为 0 的条件是分子等于 0 且分母不等于 0。",
    intuition: "分式就是\"分母含字母的分数\"。和分数一样是除法，但分母里的字母不能随便取值——分母为 0 时整个式子就没意义了，就像分数不能除以 0。",
    formulas: [
      "\\frac{A}{B} \\text{ 有意义} \\Leftrightarrow B \\neq 0",
      "\\frac{A}{B} = 0 \\Leftrightarrow A = 0 \\text{ 且 } B \\neq 0"
    ],
    examples: [
      {
        title: "判断分式有意义的条件",
        problem: "当 x 取什么值时，分式 (x + 1)/(x − 3) 有意义？",
        steps: [
          "分式有意义的条件是分母不为 0",
          "x − 3 ≠ 0",
          "x ≠ 3"
        ],
        answer: "当 x ≠ 3 时分式有意义。"
      }
    ],
    mistakes: [
      "分式值为 0 时只令分子为 0 就完事，忘记验证分母不为 0",
      "把 π 当成字母——π 是常数，分母含 π 不影响整式判断"
    ],
    prerequisites: [],
    nexts: [
      "kp-m8-25"
    ]
  },
  {
    id: "kp-m8-25",
    subject: "math",
    grade: "八年级上",
    chapter: "分式",
    name: "分式的基本性质",
    definition: "分式的分子与分母同乘（或除以）一个不等于 0 的整式，分式的值不变。即 A/B = (A×C)/(B×C) = (A÷C)/(B÷C)，其中 C ≠ 0。",
    intuition: "和分数的基本性质一样：2/3 = 4/6，只是分子分母\"同乘同除\"同一个不为 0 的量，值不变。注意\"不为 0\"这个条件不能丢。",
    formulas: [
      "\\frac{A}{B} = \\frac{A \\times C}{B \\times C} \\ (C \\neq 0)",
      "\\frac{A}{B} = \\frac{A \\div C}{B \\div C} \\ (C \\neq 0)"
    ],
    examples: [
      {
        title: "利用基本性质化简分式",
        problem: "化简分式 (x² − 4)/(x² + 4x + 4)。",
        steps: [
          "分子分解：x² − 4 = (x + 2)(x − 2)",
          "分母分解：x² + 4x + 4 = (x + 2)²",
          "约去公因式 (x + 2)：得 (x − 2)/(x + 2)"
        ],
        answer: "(x² − 4)/(x² + 4x + 4) = (x − 2)/(x + 2)。"
      }
    ],
    mistakes: [
      "约分时把\"部分\"约掉——如 (x + 2)/(x + 3) 不能约成 2/3，约分必须约公因式",
      "使用基本性质时忘记 C ≠ 0 的条件，约去了可能为 0 的整式"
    ],
    prerequisites: [
      "kp-m8-24"
    ],
    nexts: [
      "kp-m8-26"
    ]
  },
  {
    id: "kp-m8-26",
    subject: "math",
    grade: "八年级上",
    chapter: "分式",
    name: "分式的运算",
    definition: "分式乘法：分子乘分子，分母乘分母。分式除法：除以一个分式等于乘以它的倒数。分式加减：同分母直接加减分子；异分母先通分再加减。运算结果要化成最简分式。",
    intuition: "分式运算和分数运算完全一样，只是多了字母。加减法关键在\"通分\"（找最简公分母），乘除法关键在\"约分\"（先分解再约）。",
    formulas: [
      "\\frac{a}{b} \\times \\frac{c}{d} = \\frac{ac}{bd}",
      "\\frac{a}{b} \\div \\frac{c}{d} = \\frac{a}{b} \\times \\frac{d}{c}",
      "\\frac{a}{b} \\pm \\frac{c}{b} = \\frac{a \\pm c}{b}"
    ],
    examples: [
      {
        title: "分式的混合运算",
        problem: "计算：1/(x − 1) − 1/(x + 1)。",
        steps: [
          "通分：最简公分母为 (x − 1)(x + 1)",
          "(x + 1)/[(x − 1)(x + 1)] − (x − 1)/[(x − 1)(x + 1)]",
          "合并分子：(x + 1 − x + 1)/[(x − 1)(x + 1)] = 2/(x² − 1)"
        ],
        answer: "1/(x − 1) − 1/(x + 1) = 2/(x² − 1)。"
      }
    ],
    mistakes: [
      "异分母加减时直接把分子和分母分别相加减，忘记先通分",
      "分式除法时忘了\"颠倒相乘\"，或颠倒后没有与被除式相乘"
    ],
    prerequisites: [
      "kp-m8-25"
    ],
    nexts: [
      "kp-m8-27"
    ]
  },
  {
    id: "kp-m8-27",
    subject: "math",
    grade: "八年级上",
    chapter: "分式",
    name: "分式方程",
    definition: "分母中含有未知数的方程叫做分式方程。解分式方程的步骤：去分母化为整式方程，解整式方程，然后验根（代入最简公分母，使公分母为 0 的根是增根，必须舍去）。",
    intuition: "解分式方程像\"清除分母里的麻烦\"——两边同乘最简公分母化成整式方程。但乘的过程可能\"引入假解\"，所以最后必须验根，像过安检一样把增根拦下来。",
    formulas: [
      "\\frac{A}{B} = \\frac{C}{D} \\Rightarrow AD = BC \\ (\\text{其中 } BD \\neq 0)"
    ],
    examples: [
      {
        title: "解分式方程",
        problem: "解方程：2/(x − 1) = 3/x。",
        steps: [
          "两边同乘 x(x − 1)：2x = 3(x − 1)",
          "去括号：2x = 3x − 3，解得 x = 3",
          "验根：x = 3 时 x(x − 1) = 6 ≠ 0，是原方程的根"
        ],
        answer: "x = 3。"
      }
    ],
    mistakes: [
      "解出根后忘记验根，把增根（使最简公分母为 0 的值）当成了方程的解",
      "去分母时漏乘不含分母的项，如等号右边的常数项没有乘以最简公分母"
    ],
    prerequisites: [
      "kp-m8-26"
    ],
    nexts: [
      "kp-m8-28"
    ]
  },
  {
    id: "kp-m8-28",
    subject: "math",
    grade: "八年级上",
    chapter: "二次根式",
    name: "二次根式的概念",
    definition: "一般地，形如 √a（a ≥ 0）的式子叫做二次根式。二次根式的双重非负性：√a ≥ 0（a ≥ 0）。重要性质：(√a)² = a（a ≥ 0），√(a²) = |a|。",
    intuition: "√a 就是\"平方等于 a 的那个非负数\"。√ 是\"开方\"的符号，a 必须 ≥ 0（实数范围内负数开不了平方）。√a 本身也 ≥ 0——算术平方根取非负值。",
    formulas: [
      "\\sqrt{a} \\geq 0 \\ (a \\geq 0)",
      "(\\sqrt{a})^{2} = a \\ (a \\geq 0)",
      "\\sqrt{a^{2}} = |a|"
    ],
    examples: [
      {
        title: "化简含二次根式的式子",
        problem: "当 x < 0 时，化简 √(x²)。",
        steps: [
          "由性质：√(x²) = |x|",
          "因为 x < 0，所以 |x| = −x",
          "√(x²) = −x"
        ],
        answer: "√(x²) = −x。"
      }
    ],
    mistakes: [
      "√(a²) 直接写成 a，忘记加绝对值（当 a < 0 时结果应为 −a）",
      "忽略二次根式有意义的条件 a ≥ 0，直接对负数开平方"
    ],
    prerequisites: [],
    nexts: [
      "kp-m8-29"
    ]
  },
  {
    id: "kp-m8-29",
    subject: "math",
    grade: "八年级上",
    chapter: "二次根式",
    name: "二次根式的乘除",
    definition: "二次根式的乘法：√a × √b = √(ab)（a ≥ 0，b ≥ 0）。二次根式的除法：√a ÷ √b = √(a/b)（a ≥ 0，b > 0）。反过来，√(ab) = √a × √b 也可用于化简。",
    intuition: "根号下的乘除可以\"合并\"或\"拆开\"——√6 × √2 = √12，就像把两个平方根\"装进同一个根号\"。但注意 a、b 的非负条件。",
    formulas: [
      "\\sqrt{a} \\times \\sqrt{b} = \\sqrt{ab} \\ (a \\geq 0, b \\geq 0)",
      "\\frac{\\sqrt{a}}{\\sqrt{b}} = \\sqrt{\\frac{a}{b}} \\ (a \\geq 0, b > 0)"
    ],
    examples: [
      {
        title: "二次根式乘法计算",
        problem: "计算：√8 × √2。",
        steps: [
          "合并根号：√8 × √2 = √(8 × 2) = √16",
          "√16 = 4",
          "结果为 4"
        ],
        answer: "√8 × √2 = 4。"
      }
    ],
    mistakes: [
      "√a × √b = √(a + b)，误把根号下的乘法做成了加法",
      "化简后没有化到最简二次根式，如 √12 留着不化成 2√3"
    ],
    prerequisites: [
      "kp-m8-28"
    ],
    nexts: [
      "kp-m8-30"
    ]
  },
  {
    id: "kp-m8-30",
    subject: "math",
    grade: "八年级上",
    chapter: "二次根式",
    name: "二次根式的加减",
    definition: "二次根式加减时，先将每个二次根式化成最简二次根式，再把被开方数相同的二次根式合并（类似合并同类项）。被开方数不同的二次根式不能合并。",
    intuition: "二次根式加减像\"合并同类项\"——只有\"长得一样\"（被开方数相同）的根式才能合并。2√3 + 5√3 = 7√3，但 √2 + √3 不能再化简。",
    formulas: [
      "m\\sqrt{a} + n\\sqrt{a} = (m + n)\\sqrt{a}"
    ],
    examples: [
      {
        title: "二次根式加减运算",
        problem: "计算：√12 + √27 − √3。",
        steps: [
          "化为最简：√12 = 2√3，√27 = 3√3",
          "原式 = 2√3 + 3√3 − √3",
          "合并同类项：(2 + 3 − 1)√3 = 4√3"
        ],
        answer: "√12 + √27 − √3 = 4√3。"
      }
    ],
    mistakes: [
      "没有化成最简二次根式就直接合并，如 √2 + √8 误以为不能合并（应化简后得 3√2）",
      "把不同被开方数的根式强行合并，如 √2 + √3 = √5（错误）"
    ],
    prerequisites: [
      "kp-m8-29"
    ],
    nexts: [
      "kp-m8-31"
    ]
  },
  {
    id: "kp-m8-31",
    subject: "math",
    grade: "八年级上",
    chapter: "勾股定理",
    name: "勾股定理",
    definition: "直角三角形两条直角边的平方和等于斜边的平方。如果直角三角形的两直角边长分别为 a、b，斜边长为 c，那么 a² + b² = c²。",
    intuition: "在直角三角形上以三边为边长各画一个正方形，两个小正方形的面积加起来正好等于大正方形的面积——这就是\"平方和\"的几何含义。",
    formulas: [
      "a^{2} + b^{2} = c^{2}"
    ],
    examples: [
      {
        title: "用勾股定理求斜边",
        problem: "直角三角形两直角边分别为 3 和 4，求斜边长。",
        steps: [
          "设两直角边 a = 3，b = 4，斜边为 c",
          "由勾股定理：c² = a² + b² = 3² + 4² = 9 + 16 = 25",
          "c = √25 = 5"
        ],
        answer: "斜边长为 5。",
        figure: "<line x1='80' y1='100' x2='80' y2='185' stroke='#1A2332' stroke-width='1.5'/><line x1='80' y1='185' x2='205' y2='185' stroke='#1A2332' stroke-width='1.5'/><line x1='80' y1='100' x2='205' y2='185' stroke='#1A2332' stroke-width='1.5'/><path d='M80,175 L90,175 L90,185' stroke='#1A2332' stroke-width='1.2' fill='none'/><text x='62' y='142' font-size='12' fill='#0F766E' text-anchor='middle'>3</text><text x='142' y='202' font-size='12' fill='#0F766E' text-anchor='middle'>4</text>"
      }
    ],
    mistakes: [
      "分不清哪条是斜边——斜边是直角所对的边，也是最长的边",
      "求直角边时写成 a² = b² + c² 而不是 a² = c² − b²，符号弄反"
    ],
    prerequisites: [],
    nexts: [
      "kp-m8-32"
    ],
    figure: "<rect x='80' y='86' width='48' height='48' stroke='#1A2332' stroke-width='1.5' fill='none'/>\n<rect x='128' y='134' width='64' height='64' stroke='#1A2332' stroke-width='1.5' fill='none'/>\n<path d='M128,86 L192,134 L240,70 L176,22 Z' stroke='#1A2332' stroke-width='1.5' fill='none'/>\n<path d='M128,124 L138,124 L138,134' stroke='#1A2332' stroke-width='1.2' fill='none'/>\n<text x='116' y='78' font-size='12' fill='#1A2332' text-anchor='middle'>A</text>\n<text x='208' y='150' font-size='12' fill='#1A2332' text-anchor='middle'>B</text>\n<text x='108' y='154' font-size='12' fill='#1A2332' text-anchor='middle'>C</text>\n<text x='142' y='112' font-size='12' fill='#0F766E' text-anchor='middle'>b</text>\n<text x='158' y='124' font-size='12' fill='#0F766E' text-anchor='middle'>a</text>\n<text x='172' y='104' font-size='12' fill='#0F766E' text-anchor='middle'>c</text>\n<text x='248' y='182' font-size='13' fill='#0F766E' text-anchor='middle'>a²+b²=c²</text>"
  },
  {
    id: "kp-m8-32",
    subject: "math",
    grade: "八年级上",
    chapter: "勾股定理",
    name: "勾股定理的逆定理",
    definition: "如果三角形的三边长 a、b、c 满足 a² + b² = c²，那么这个三角形是直角三角形，且 c 边所对的角是直角。利用它可以判定一个三角形是否为直角三角形。",
    intuition: "勾股定理说\"直角三角形必然满足 a² + b² = c²\"，逆定理反过来\"满足 a² + b² = c² 的必然是直角三角形\"。像锁和钥匙：正反都成立，就能用三边关系判断直角。",
    formulas: [
      "a^{2} + b^{2} = c^{2} \\Rightarrow \\triangle ABC \\text{ 是直角三角形}"
    ],
    examples: [
      {
        title: "判断三角形形状",
        problem: "三角形三边长为 5、12、13，判断它是否为直角三角形。",
        steps: [
          "找最长边：13，验证 5² + 12² 是否等于 13²",
          "5² + 12² = 25 + 144 = 169，13² = 169",
          "两者相等，由逆定理可知是直角三角形，13 所对的角是直角"
        ],
        answer: "是直角三角形。"
      }
    ],
    mistakes: [
      "不验证最长边的平方，而是随意拿一条边当 c 来验证",
      "只知道 3、4、5 这一组勾股数，遇到 5、12、13 或 8、15、17 等不熟悉的数据就不会判断"
    ],
    prerequisites: [
      "kp-m8-31"
    ],
    nexts: [
      "kp-m8-33"
    ],
    figure: "<path d='M80,80 L230,170 L80,170 Z' stroke='#1A2332' stroke-width='1.5' fill='none'/>\n<path d='M80,160 L90,160 L90,170' stroke='#1A2332' stroke-width='1.2' fill='none'/>\n<text x='66' y='72' font-size='12' fill='#1A2332' text-anchor='middle'>A</text>\n<text x='242' y='182' font-size='12' fill='#1A2332' text-anchor='middle'>B</text>\n<text x='66' y='160' font-size='12' fill='#1A2332' text-anchor='middle'>C</text>\n<text x='64' y='124' font-size='12' fill='#0F766E' text-anchor='middle'>b</text>\n<text x='152' y='186' font-size='12' fill='#0F766E' text-anchor='middle'>a</text>\n<text x='168' y='112' font-size='12' fill='#0F766E' text-anchor='middle'>c</text>\n<text x='168' y='52' font-size='13' fill='#0F766E' text-anchor='middle'>a²+b²=c² ⇒ ∠C=90°</text>"
  },
  {
    id: "kp-m8-33",
    subject: "math",
    grade: "八年级下",
    chapter: "平行四边形",
    name: "平行四边形的性质",
    definition: "平行四边形的对边平行且相等，对角相等，邻角互补，对角线互相平分。平行四边形是中心对称图形，对角线的交点是它的对称中心。",
    intuition: "平行四边形是\"歪着的长方形\"——对边像铁轨一样平行且等距，对角像\"复制粘贴\"一样相等。对角线互相平分就像两个人各抓住对角线的中点。",
    formulas: [
      "AB \\parallel CD, \\ AB = CD; \\ AD \\parallel BC, \\ AD = BC",
      "\\angle A = \\angle C, \\ \\angle B = \\angle D",
      "OA = OC, \\ OB = OD \\ (O \\text{ 是对角线交点})"
    ],
    examples: [
      {
        title: "利用平行四边形性质求边长",
        problem: "平行四边形 ABCD 的周长是 40 cm，AB = 12 cm，求 BC 的长。",
        steps: [
          "平行四边形对边相等：AB = CD = 12 cm，AD = BC",
          "周长 = 2(AB + BC) = 40",
          "AB + BC = 20，BC = 20 − 12 = 8 cm"
        ],
        answer: "BC = 8 cm。",
        figure: "<line x1='110' y1='62' x2='70' y2='178' stroke='#1A2332' stroke-width='1.5'/><line x1='70' y1='178' x2='168' y2='178' stroke='#1A2332' stroke-width='1.5'/><line x1='168' y1='178' x2='208' y2='62' stroke='#1A2332' stroke-width='1.5'/><line x1='208' y1='62' x2='110' y2='62' stroke='#1A2332' stroke-width='1.5'/><text x='96' y='50' font-size='12' fill='#1A2332' text-anchor='middle'>A</text><text x='56' y='194' font-size='12' fill='#1A2332' text-anchor='middle'>B</text><text x='182' y='194' font-size='12' fill='#1A2332' text-anchor='middle'>C</text><text x='222' y='50' font-size='12' fill='#1A2332' text-anchor='middle'>D</text><text x='72' y='118' font-size='12' fill='#0F766E' text-anchor='middle'>12</text><text x='160' y='48' font-size='12' fill='#0F766E' text-anchor='middle'>周长 40 cm</text>"
      }
    ],
    mistakes: [
      "把平行四边形的对角线当成相等——对角线互相平分但不一定相等（矩形才对角线相等）",
      "求周长时只加了一组对边，忘记乘 2"
    ],
    prerequisites: [],
    nexts: [
      "kp-m8-34"
    ]
  },
  {
    id: "kp-m8-34",
    subject: "math",
    grade: "八年级下",
    chapter: "平行四边形",
    name: "平行四边形的判定",
    definition: "判定一个四边形是平行四边形的方法：（1）两组对边分别平行；（2）两组对边分别相等；（3）一组对边平行且相等；（4）两组对角分别相等；（5）对角线互相平分。",
    intuition: "判定就是\"什么样的四边形算平行四边形\"。最常用的是\"一组对边平行且相等\"——只要有一组对边既平行又相等，四边形就\"锁定\"成平行四边形了。",
    formulas: [
      "AB \\parallel CD \\text{ 且 } AB = CD \\Rightarrow \\text{平行四边形}",
      "OA = OC, \\ OB = OD \\Rightarrow \\text{平行四边形}"
    ],
    examples: [
      {
        title: "判定平行四边形",
        problem: "四边形 ABCD 中，AB = CD，AD = BC。求证 ABCD 是平行四边形。",
        steps: [
          "连接对角线 AC",
          "在 △ABC 和 △CDA 中：AB = CD，BC = DA，AC = CA（公共边）",
          "由 SSS 全等得 ∠BAC = ∠DCA，故 AB ∥ CD；同理 AD ∥ BC，所以是平行四边形"
        ],
        answer: "ABCD 是平行四边形（两组对边分别相等）。",
        figure: "<line x1='80' y1='62' x2='118' y2='178' stroke='#1A2332' stroke-width='1.5'/><line x1='118' y1='178' x2='238' y2='178' stroke='#1A2332' stroke-width='1.5'/><line x1='238' y1='178' x2='200' y2='62' stroke='#1A2332' stroke-width='1.5'/><line x1='200' y1='62' x2='80' y2='62' stroke='#1A2332' stroke-width='1.5'/><line x1='103.3' y1='118.6' x2='94.7' y2='121.4' stroke='#1A2332' stroke-width='1.5'/><line x1='214.7' y1='121.4' x2='223.3' y2='118.6' stroke='#1A2332' stroke-width='1.5'/><line x1='174.8' y1='173.5' x2='174.8' y2='182.5' stroke='#1A2332' stroke-width='1.5'/><line x1='181.2' y1='173.5' x2='181.2' y2='182.5' stroke='#1A2332' stroke-width='1.5'/><line x1='136.8' y1='57.5' x2='136.8' y2='66.5' stroke='#1A2332' stroke-width='1.5'/><line x1='143.2' y1='57.5' x2='143.2' y2='66.5' stroke='#1A2332' stroke-width='1.5'/><text x='68' y='52' font-size='12' fill='#1A2332' text-anchor='middle'>A</text><text x='106' y='194' font-size='12' fill='#1A2332' text-anchor='middle'>B</text><text x='250' y='194' font-size='12' fill='#1A2332' text-anchor='middle'>C</text><text x='212' y='52' font-size='12' fill='#1A2332' text-anchor='middle'>D</text>"
      }
    ],
    mistakes: [
      "把\"一组对边平行，另一组对边相等\"当成判定条件——这不能判定平行四边形（可能是等腰梯形）",
      "用\"对角线相等\"来判定平行四边形——对角线相等是矩形的性质，不是平行四边形的判定"
    ],
    prerequisites: [
      "kp-m8-33"
    ],
    nexts: [
      "kp-m8-35"
    ]
  },
  {
    id: "kp-m8-35",
    subject: "math",
    grade: "八年级下",
    chapter: "平行四边形",
    name: "矩形",
    definition: "有一个角是直角的平行四边形叫做矩形（长方形）。矩形的四个角都是直角，对角线相等且互相平分。有三个角是直角的四边形是矩形。",
    intuition: "矩形是\"被掰正的平行四边形\"——把一个角变成直角，其他三个角也自动成直角（因为邻角互补）。对角线相等是矩形独有的性质，像量两条对角线一样长。",
    formulas: [
      "\\angle A = \\angle B = \\angle C = \\angle D = 90^{\\circ}",
      "AC = BD, \\ OA = OB = OC = OD"
    ],
    examples: [
      {
        title: "利用矩形性质求对角线",
        problem: "矩形 ABCD 中，AB = 6，BC = 8，求对角线 AC 的长。",
        steps: [
          "矩形的四个角都是直角，所以 △ABC 是直角三角形",
          "由勾股定理：AC² = AB² + BC² = 36 + 64 = 100",
          "AC = 10"
        ],
        answer: "AC = 10。",
        figure: "<line x1='96' y1='46' x2='204' y2='46' stroke='#1A2332' stroke-width='1.5'/><line x1='204' y1='46' x2='204' y2='182' stroke='#1A2332' stroke-width='1.5'/><line x1='204' y1='182' x2='96' y2='182' stroke='#1A2332' stroke-width='1.5'/><line x1='96' y1='182' x2='96' y2='46' stroke='#1A2332' stroke-width='1.5'/><line x1='96' y1='46' x2='204' y2='182' stroke='#1A2332' stroke-width='1.5'/><path d='M194,46 L194,56 L204,56' stroke='#1A2332' stroke-width='1.2' fill='none'/><text x='84' y='38' font-size='12' fill='#1A2332' text-anchor='middle'>A</text><text x='216' y='38' font-size='12' fill='#1A2332' text-anchor='middle'>B</text><text x='216' y='196' font-size='12' fill='#1A2332' text-anchor='middle'>C</text><text x='84' y='196' font-size='12' fill='#1A2332' text-anchor='middle'>D</text><text x='150' y='36' font-size='12' fill='#0F766E' text-anchor='middle'>6</text><text x='222' y='116' font-size='12' fill='#0F766E' text-anchor='middle'>8</text>"
      }
    ],
    mistakes: [
      "以为矩形的对角线互相垂直——那是菱形的性质，矩形对角线只是相等且互相平分",
      "判定矩形时用\"对角线相等的四边形是矩形\"——这不对，必须是\"对角线相等的平行四边形才是矩形\""
    ],
    prerequisites: [
      "kp-m8-34"
    ],
    nexts: [
      "kp-m8-36"
    ]
  },
  {
    id: "kp-m8-36",
    subject: "math",
    grade: "八年级下",
    chapter: "平行四边形",
    name: "菱形",
    definition: "有一组邻边相等的平行四边形叫做菱形。菱形的四条边都相等，对角线互相垂直平分，并且每条对角线平分一组对角。",
    intuition: "菱形是\"压扁的正方形\"——四条边一样长，像一个\"钻石\"形状。对角线互相垂直是它最醒目的特征，像两条丝带十字交叉。",
    formulas: [
      "AB = BC = CD = DA",
      "AC \\perp BD, \\ OA = OC, \\ OB = OD",
      "S_{菱形} = \\frac{1}{2} \\times AC \\times BD"
    ],
    examples: [
      {
        title: "利用菱形性质求面积",
        problem: "菱形 ABCD 的对角线 AC = 8，BD = 6，求菱形的面积。",
        steps: [
          "菱形对角线互相垂直，把菱形分成四个全等的直角三角形",
          "面积 = 两条对角线乘积的一半：S = (1/2) × AC × BD",
          "S = (1/2) × 8 × 6 = 24"
        ],
        answer: "菱形面积为 24。",
        figure: "<line x1='100' y1='110' x2='160' y2='66' stroke='#1A2332' stroke-width='1.5'/><line x1='160' y1='66' x2='220' y2='110' stroke='#1A2332' stroke-width='1.5'/><line x1='220' y1='110' x2='160' y2='154' stroke='#1A2332' stroke-width='1.5'/><line x1='160' y1='154' x2='100' y2='110' stroke='#1A2332' stroke-width='1.5'/><line x1='100' y1='110' x2='220' y2='110' stroke='#1A2332' stroke-width='1.5'/><line x1='160' y1='66' x2='160' y2='154' stroke='#1A2332' stroke-width='1.5'/><path d='M152,110 L152,102 L160,102' stroke='#1A2332' stroke-width='1.2' fill='none'/><text x='86' y='104' font-size='12' fill='#1A2332' text-anchor='middle'>A</text><text x='160' y='54' font-size='12' fill='#1A2332' text-anchor='middle'>B</text><text x='234' y='104' font-size='12' fill='#1A2332' text-anchor='middle'>C</text><text x='160' y='172' font-size='12' fill='#1A2332' text-anchor='middle'>D</text><text x='188' y='102' font-size='12' fill='#0F766E' text-anchor='middle'>8</text><text x='174' y='92' font-size='12' fill='#0F766E' text-anchor='middle'>6</text>"
      }
    ],
    mistakes: [
      "菱形面积用\"底×高\"算没问题，但忘记还有更方便的公式：对角线乘积的一半",
      "以为菱形的对角线相等——菱形对角线互相垂直但不一定相等（正方形才相等）"
    ],
    prerequisites: [
      "kp-m8-35"
    ],
    nexts: [
      "kp-m8-37"
    ]
  },
  {
    id: "kp-m8-37",
    subject: "math",
    grade: "八年级下",
    chapter: "平行四边形",
    name: "正方形",
    definition: "有一组邻边相等并且有一个角是直角的平行四边形叫做正方形。正方形既是矩形又是菱形，具有矩形和菱形的所有性质：四边相等、四角都是直角、对角线相等且互相垂直平分。",
    intuition: "正方形是\"最完美\"的四边形——既是矩形（角都是直角）又是菱形（边都相等）。它的对称轴有 4 条，是所有四边形中对称性最强的。",
    formulas: [
      "AB = BC = CD = DA, \\ \\angle A = \\angle B = \\angle C = \\angle D = 90^{\\circ}",
      "AC = BD, \\ AC \\perp BD",
      "S = a^{2} = \\frac{1}{2}d^{2} \\ (d \\text{ 为对角线长})"
    ],
    examples: [
      {
        title: "正方形的综合计算",
        problem: "正方形 ABCD 的对角线 AC = 10，求正方形的面积。",
        steps: [
          "正方形面积与对角线的关系：S = (1/2)d²",
          "d = AC = 10",
          "S = (1/2) × 10² = 50"
        ],
        answer: "正方形面积为 50。",
        figure: "<line x1='100' y1='50' x2='220' y2='50' stroke='#1A2332' stroke-width='1.5'/><line x1='220' y1='50' x2='220' y2='170' stroke='#1A2332' stroke-width='1.5'/><line x1='220' y1='170' x2='100' y2='170' stroke='#1A2332' stroke-width='1.5'/><line x1='100' y1='170' x2='100' y2='50' stroke='#1A2332' stroke-width='1.5'/><line x1='100' y1='50' x2='220' y2='170' stroke='#1A2332' stroke-width='1.5'/><path d='M210,50 L210,60 L220,60' stroke='#1A2332' stroke-width='1.2' fill='none'/><text x='88' y='42' font-size='12' fill='#1A2332' text-anchor='middle'>A</text><text x='232' y='42' font-size='12' fill='#1A2332' text-anchor='middle'>B</text><text x='232' y='184' font-size='12' fill='#1A2332' text-anchor='middle'>C</text><text x='88' y='184' font-size='12' fill='#1A2332' text-anchor='middle'>D</text><text x='148' y='96' font-size='12' fill='#0F766E' text-anchor='middle'>10</text>"
      }
    ],
    mistakes: [
      "判定正方形时条件不够——\"对角线相等的菱形\"或\"对角线垂直的矩形\"才是正方形",
      "用对角线求面积时忘记乘 1/2，直接算 d²"
    ],
    prerequisites: [
      "kp-m8-36"
    ],
    nexts: [
      "kp-m8-38"
    ]
  },
  {
    id: "kp-m8-38",
    subject: "math",
    grade: "八年级下",
    chapter: "平行四边形",
    name: "三角形的中位线",
    definition: "连接三角形两边中点的线段叫做三角形的中位线。三角形的中位线平行于第三边，并且等于第三边的一半。",
    intuition: "中位线是三角形\"中间的横杠\"——它像缩小版的底边，长度恰好是底边的一半，方向完全平行。想象把三角形从两边中点剪开，上面的小三角形刚好是原三角形的\"一半缩放\"。",
    formulas: [
      "DE \\parallel BC, \\ DE = \\frac{1}{2}BC \\ (D, E \\text{ 是两边中点})"
    ],
    examples: [
      {
        title: "利用中位线求线段长",
        problem: "在 △ABC 中，D、E 分别是 AB、AC 的中点，BC = 14，求 DE。",
        steps: [
          "D、E 是两边中点，所以 DE 是 △ABC 的中位线",
          "中位线平行于第三边且等于第三边的一半",
          "DE = BC ÷ 2 = 14 ÷ 2 = 7"
        ],
        answer: "DE = 7。",
        figure: "<line x1='160' y1='50' x2='70' y2='180' stroke='#1A2332' stroke-width='1.5'/><line x1='160' y1='50' x2='250' y2='180' stroke='#1A2332' stroke-width='1.5'/><line x1='70' y1='180' x2='250' y2='180' stroke='#1A2332' stroke-width='1.5'/><line x1='115' y1='115' x2='205' y2='115' stroke='#1A2332' stroke-width='1.5'/><line x1='141.2' y1='85.1' x2='133.8' y2='79.9' stroke='#1A2332' stroke-width='1.5'/><line x1='96.2' y1='150.1' x2='88.8' y2='144.9' stroke='#1A2332' stroke-width='1.5'/><line x1='184.4' y1='77.3' x2='177' y2='82.4' stroke='#1A2332' stroke-width='1.5'/><line x1='188' y1='82.6' x2='180.6' y2='87.7' stroke='#1A2332' stroke-width='1.5'/><line x1='229.4' y1='142.3' x2='222' y2='147.4' stroke='#1A2332' stroke-width='1.5'/><line x1='233' y1='147.6' x2='225.6' y2='152.7' stroke='#1A2332' stroke-width='1.5'/><text x='160' y='40' font-size='12' fill='#1A2332' text-anchor='middle'>A</text><text x='58' y='196' font-size='12' fill='#1A2332' text-anchor='middle'>B</text><text x='262' y='196' font-size='12' fill='#1A2332' text-anchor='middle'>C</text><text x='112' y='112' font-size='12' fill='#1A2332' text-anchor='middle'>D</text><text x='210' y='112' font-size='12' fill='#1A2332' text-anchor='middle'>E</text><text x='160' y='198' font-size='12' fill='#0F766E' text-anchor='middle'>14</text>"
      }
    ],
    mistakes: [
      "把中位线和中线搞混——中线是顶点到对边中点，中位线是两边中点的连线",
      "以为中位线等于第三边而不是第三边的一半"
    ],
    prerequisites: [
      "kp-m8-37"
    ],
    nexts: [
      "kp-m8-39"
    ],
    figure: "<path d='M160,50 L60,170 L260,170 Z' stroke='#1A2332' stroke-width='1.5' fill='none'/>\n<line x1='110' y1='110' x2='210' y2='110' stroke='#1A2332' stroke-width='1.5' fill='none'/>\n<text x='160' y='42' font-size='12' fill='#1A2332' text-anchor='middle'>A</text>\n<text x='50' y='182' font-size='12' fill='#1A2332' text-anchor='middle'>B</text>\n<text x='270' y='182' font-size='12' fill='#1A2332' text-anchor='middle'>C</text>\n<text x='100' y='102' font-size='12' fill='#1A2332' text-anchor='middle'>D</text>\n<text x='220' y='102' font-size='12' fill='#1A2332' text-anchor='middle'>E</text>\n<line x1='135.2' y1='85.2' x2='129.8' y2='80.8' stroke='#1A2332' stroke-width='1.5' fill='none'/>\n<line x1='90.2' y1='139.2' x2='84.8' y2='134.8' stroke='#1A2332' stroke-width='1.5' fill='none'/>\n<line x1='189.2' y1='79.5' x2='183.8' y2='84' stroke='#1A2332' stroke-width='1.5' fill='none'/>\n<line x1='191.2' y1='82' x2='185.8' y2='86.5' stroke='#1A2332' stroke-width='1.5' fill='none'/>\n<line x1='234.2' y1='133.5' x2='228.8' y2='138' stroke='#1A2332' stroke-width='1.5' fill='none'/>\n<line x1='236.2' y1='136' x2='230.8' y2='140.5' stroke='#1A2332' stroke-width='1.5' fill='none'/>\n<line x1='152' y1='104' x2='156' y2='116' stroke='#1A2332' stroke-width='1.2' fill='none'/>\n<line x1='152' y1='164' x2='156' y2='176' stroke='#1A2332' stroke-width='1.2' fill='none'/>\n<line x1='158' y1='104' x2='162' y2='116' stroke='#1A2332' stroke-width='1.2' fill='none'/>\n<line x1='158' y1='164' x2='162' y2='176' stroke='#1A2332' stroke-width='1.2' fill='none'/>\n<text x='160' y='200' font-size='12' fill='#0F766E' text-anchor='middle'>DE∥BC，DE=½BC</text>"
  },
  {
    id: "kp-m8-39",
    subject: "math",
    grade: "八年级下",
    chapter: "数据的分析",
    name: "平均数",
    definition: "一组数据的平均数（算术平均数）等于所有数据的总和除以数据的个数。加权平均数是各数据乘以相应的权重后求和，再除以权重之和。平均数容易受极端值影响。",
    intuition: "平均数是\"把所有数据摊平\"的水平——像把一堆沙子均匀铺开，高度就是平均数。如果有一个特别大的数（极端值），会把平均数\"拉高\"。",
    formulas: [
      "\\bar{x} = \\frac{x_1 + x_2 + \\cdots + x_n}{n}",
      "\\bar{x}_{加权} = \\frac{x_1 f_1 + x_2 f_2 + \\cdots + x_k f_k}{f_1 + f_2 + \\cdots + f_k}"
    ],
    examples: [
      {
        title: "求加权平均数",
        problem: "某学生平时成绩 80 分（占 30%），期中 90 分（占 30%），期末 85 分（占 40%），求总评成绩。",
        steps: [
          "加权平均：80 × 0.3 + 90 × 0.3 + 85 × 0.4",
          "= 24 + 27 + 34",
          "= 85 分"
        ],
        answer: "总评成绩为 85 分。"
      }
    ],
    mistakes: [
      "把加权平均当成简单平均，直接把几个分数加起来除以个数",
      "算平均数时数据个数数错，特别是分组数据中忘记乘以频数"
    ],
    prerequisites: [],
    nexts: [
      "kp-m8-40"
    ]
  },
  {
    id: "kp-m8-40",
    subject: "math",
    grade: "八年级下",
    chapter: "数据的分析",
    name: "中位数和众数",
    definition: "中位数：将一组数据按从小到大（或从大到小）排列，位于中间位置的数（数据个数为偶数时取中间两个数的平均数）。众数：一组数据中出现次数最多的数据。众数可能不止一个，也可能没有。",
    intuition: "中位数是\"排队站在正中间的人\"——一半比他小，一半比他大，不受极端值影响。众数是\"最受欢迎的数\"——出现次数最多，代表最常见的水平。",
    formulas: [
      "\\text{中位数：} n \\text{ 为奇数时取第 } \\frac{n + 1}{2} \\text{ 个；} n \\text{ 为偶数时取中间两个的平均}"
    ],
    examples: [
      {
        title: "求中位数和众数",
        problem: "求数据 3、5、5、7、9 的中位数和众数。",
        steps: [
          "数据已排序：3、5、5、7、9，共 5 个数据",
          "中位数取第 (5 + 1) ÷ 2 = 3 个，即 5",
          "5 出现 2 次（最多），所以众数是 5"
        ],
        answer: "中位数是 5，众数是 5。"
      }
    ],
    mistakes: [
      "求中位数前忘记先把数据排序——不排序直接取\"中间\"的数是错的",
      "数据个数为偶数时取中间两个数中的一个，忘记要求它们的平均数"
    ],
    prerequisites: [
      "kp-m8-39"
    ],
    nexts: [
      "kp-m8-41"
    ]
  },
  {
    id: "kp-m8-41",
    subject: "math",
    grade: "八年级下",
    chapter: "数据的分析",
    name: "方差",
    definition: "方差是各个数据与平均数之差的平方的平均数。方差越小，数据越稳定、波动越小；方差越大，数据越分散、波动越大。标准差是方差的算术平方根。",
    intuition: "方差衡量\"数据离平均数有多远\"。如果所有数据都紧挨着平均数，方差就小（很稳定）；如果数据东一个西一个离得很远，方差就大（很不稳定）。",
    formulas: [
      "S^{2} = \\frac{1}{n}[(x_1 - \\bar{x})^{2} + (x_2 - \\bar{x})^{2} + \\cdots + (x_n - \\bar{x})^{2}]"
    ],
    examples: [
      {
        title: "计算方差",
        problem: "求数据 2、4、4、6、8 的方差。",
        steps: [
          "先求平均数：x̄ = (2 + 4 + 4 + 6 + 8) ÷ 5 = 24 ÷ 5 = 4.8",
          "S² = [(2−4.8)² + (4−4.8)² + (4−4.8)² + (6−4.8)² + (8−4.8)²] ÷ 5",
          "= [7.84 + 0.64 + 0.64 + 1.44 + 10.24] ÷ 5 = 20.8 ÷ 5 = 4.16"
        ],
        answer: "方差为 4.16。"
      }
    ],
    mistakes: [
      "计算方差时忘记先算平均数，或求\"差的平方\"时漏掉了平方",
      "把方差和标准差混为一谈——标准差是方差的算术平方根，单位与原数据一致"
    ],
    prerequisites: [
      "kp-m8-40"
    ],
    nexts: []
  }
]

export const questions: Question[] = [
  {
    id: "q-m8-1",
    knowledgePointId: "kp-m8-1",
    subject: "math",
    difficulty: "basic",
    stem: "下列长度的三条线段中，能组成三角形的是（　）",
    options: [
      "2，3，4",
      "3，4，8",
      "2，3，6",
      "1，2，3"
    ],
    answerIndex: 0,
    explanation: "只需检验较短两边之和是否大于最长边。2 + 3 = 5 > 4 ✓；1 + 2 = 3 不大于 3；2 + 3 = 5 < 6；3 + 4 = 7 < 8。",
    errorTypeHint: "concept"
  },
  {
    id: "q-m8-2",
    knowledgePointId: "kp-m8-1",
    subject: "math",
    difficulty: "basic",
    stem: "三角形的两边长分别为 3 和 7，则第三边长不可能是（　）",
    options: [
      "7",
      "11",
      "5",
      "9"
    ],
    answerIndex: 1,
    explanation: "第三边 x 满足 7 − 3 < x < 7 + 3，即 4 < x < 10。11 不在此范围内。",
    errorTypeHint: "concept"
  },
  {
    id: "q-m8-3",
    knowledgePointId: "kp-m8-1",
    subject: "math",
    difficulty: "basic",
    stem: "已知三角形的两边长分别为 4 和 8，第三边为偶数，则第三边的长为（　）",
    options: [
      "4",
      "12",
      "5",
      "8"
    ],
    answerIndex: 3,
    explanation: "第三边 x 满足 4 < x < 12，即 x 可为 5、6、7、8、9、10、11，其中偶数是 6、8、10。选项中只有 8 同时满足条件。",
    errorTypeHint: "calculation"
  },
  {
    id: "q-m8-4",
    knowledgePointId: "kp-m8-1",
    subject: "math",
    difficulty: "advanced",
    stem: "等腰三角形的两边长分别为 3 和 7，则它的周长是（　）",
    options: [
      "13 或 17",
      "15",
      "17",
      "13"
    ],
    answerIndex: 2,
    explanation: "若腰长为 3，则 3 + 3 = 6 < 7，不能组成三角形。若腰长为 7，则 7 + 3 > 7 ✓，周长 = 7 + 7 + 3 = 17。",
    errorTypeHint: "method"
  },
  {
    id: "q-m8-5",
    knowledgePointId: "kp-m8-1",
    subject: "math",
    difficulty: "advanced",
    stem: "若 a、b、c 是三角形的三边长，且 |a − 3| + (b − 4)² = 0，则 c 的取值范围是（　）",
    options: [
      "1 < c < 7",
      "7 < c < 11",
      "c < 7",
      "c > 1"
    ],
    answerIndex: 0,
    explanation: "由 |a − 3| + (b − 4)² = 0 得 a = 3，b = 4。由三角形三边关系：4 − 3 < c < 4 + 3，即 1 < c < 7。",
    errorTypeHint: "calculation"
  },
  {
    id: "q-m8-6",
    knowledgePointId: "kp-m8-1",
    subject: "math",
    difficulty: "basic",
    stem: "下列各组线段中，能组成三角形的是（　）",
    options: [
      "a = 1，b = 2，c = 4",
      "a = 4，b = 5，c = 8",
      "a = 2，b = 3，c = 5",
      "a = 3，b = 3，c = 7"
    ],
    answerIndex: 1,
    explanation: "4 + 5 = 9 > 8，满足两边之和大于第三边。其余：2+3=5 不大于 5；1+2=3<4；3+3=6<7。",
    errorTypeHint: "concept"
  },
  {
    id: "q-m8-7",
    knowledgePointId: "kp-m8-1",
    subject: "math",
    difficulty: "challenge",
    stem: "若三角形三边长为 3、x、8，则满足条件的整数 x 有几个？（　）",
    options: [
      "7 个",
      "5 个",
      "4 个",
      "6 个"
    ],
    answerIndex: 1,
    explanation: "8 − 3 < x < 8 + 3，即 5 < x < 11。整数 x = 6, 7, 8, 9, 10，共 5 个。",
    errorTypeHint: "calculation"
  },
  {
    id: "q-m8-8",
    knowledgePointId: "kp-m8-1",
    subject: "math",
    difficulty: "challenge",
    stem: "已知等腰三角形的周长为 16，一边长为 6，则另外两边长分别为（　）",
    options: [
      "5，5 或 6，4",
      "6，4",
      "5，5",
      "6，4 或 4，8"
    ],
    answerIndex: 0,
    explanation: "若 6 为腰，另一腰 = 6，底边 = 16 − 12 = 4（三边 6、6、4 ✓）。若 6 为底边，腰 = (16 − 6) ÷ 2 = 5（三边 5、5、6 ✓）。两种情况都成立。",
    errorTypeHint: "method"
  },
  {
    id: "q-m8-9",
    knowledgePointId: "kp-m8-2",
    subject: "math",
    difficulty: "basic",
    stem: "三角形的角平分线是（　）",
    options: [
      "直线",
      "线段",
      "射线",
      "直线或射线"
    ],
    answerIndex: 1,
    explanation: "三角形的角平分线是线段——从顶点到对边交点之间的线段，不是射线（角的平分线才是射线）。",
    errorTypeHint: "concept"
  },
  {
    id: "q-m8-10",
    knowledgePointId: "kp-m8-2",
    subject: "math",
    difficulty: "basic",
    stem: "在 △ABC 中，AD 是 BC 边上的中线，若 BC = 12 cm，则 BD = （　）",
    options: [
      "12 cm",
      "3 cm",
      "6 cm",
      "4 cm"
    ],
    answerIndex: 2,
    explanation: "中线连接顶点和对边中点，所以 BD = DC = BC ÷ 2 = 12 ÷ 2 = 6 cm。",
    errorTypeHint: "concept",
    figure: "<line x1='160' y1='50' x2='50' y2='180' stroke='#1A2332' stroke-width='1.5' fill='none'/>\n<line x1='160' y1='50' x2='270' y2='180' stroke='#1A2332' stroke-width='1.5' fill='none'/>\n<line x1='50' y1='180' x2='270' y2='180' stroke='#1A2332' stroke-width='1.5' fill='none'/>\n<line x1='160' y1='50' x2='160' y2='180' stroke='#1A2332' stroke-width='1.5' fill='none'/>\n<line x1='105' y1='174' x2='105' y2='186' stroke='#1A2332' stroke-width='1.5'/>\n<line x1='215' y1='174' x2='215' y2='186' stroke='#1A2332' stroke-width='1.5'/>\n<text x='160' y='40' font-size='12' fill='#1A2332' text-anchor='middle'>A</text>\n<text x='38' y='192' font-size='12' fill='#1A2332' text-anchor='middle'>B</text>\n<text x='282' y='192' font-size='12' fill='#1A2332' text-anchor='middle'>C</text>\n<text x='138' y='198' font-size='12' fill='#1A2332' text-anchor='middle'>D</text>\n<text x='160' y='198' font-size='12' fill='#0F766E' text-anchor='middle'>12</text>"
  },
  {
    id: "q-m8-11",
    knowledgePointId: "kp-m8-2",
    subject: "math",
    difficulty: "basic",
    stem: "下列说法正确的是（　）",
    options: [
      "三角形的中线可能在三角形外部",
      "三角形的高一定在三角形内部",
      "三角形的角平分线一定在三角形内部",
      "三角形的三条高交于三角形外部一点"
    ],
    answerIndex: 2,
    explanation: "角平分线从顶点到对边，必在三角形内部。高在钝角三角形中可能在外部；中线一定在内部；三条高交于一点（垂心），锐角三角形在内部、直角三角形在直角顶点、钝角三角形在外部。",
    errorTypeHint: "concept"
  },
  {
    id: "q-m8-12",
    knowledgePointId: "kp-m8-2",
    subject: "math",
    difficulty: "advanced",
    stem: "在 △ABC 中，AD 是角平分线，∠BAC = 80°，则 ∠BAD = （　）",
    options: [
      "80°",
      "40°",
      "20°",
      "60°"
    ],
    answerIndex: 1,
    explanation: "角平分线把角分成两个相等的角：∠BAD = ∠BAC ÷ 2 = 80° ÷ 2 = 40°。",
    errorTypeHint: "concept",
    figure: "<line x1='160' y1='50' x2='50' y2='180' stroke='#1A2332' stroke-width='1.5' fill='none'/>\n<line x1='160' y1='50' x2='270' y2='180' stroke='#1A2332' stroke-width='1.5' fill='none'/>\n<line x1='50' y1='180' x2='270' y2='180' stroke='#1A2332' stroke-width='1.5' fill='none'/>\n<line x1='160' y1='50' x2='160' y2='180' stroke='#1A2332' stroke-width='1.5' fill='none'/>\n<path d='M169,60.7 A14,14 0 0,1 151,60.7' stroke='#1A2332' stroke-width='1.2' fill='none'/>\n<path d='M165.8,56.9 A9,9 0 0,1 160,59' stroke='#1A2332' stroke-width='1.2' fill='none'/>\n<path d='M160,59 A9,9 0 0,1 154.2,56.9' stroke='#1A2332' stroke-width='1.2' fill='none'/>\n<text x='160' y='40' font-size='12' fill='#1A2332' text-anchor='middle'>A</text>\n<text x='38' y='192' font-size='12' fill='#1A2332' text-anchor='middle'>B</text>\n<text x='282' y='192' font-size='12' fill='#1A2332' text-anchor='middle'>C</text>\n<text x='160' y='200' font-size='12' fill='#1A2332' text-anchor='middle'>D</text>\n<text x='160' y='78' font-size='12' fill='#0F766E' text-anchor='middle'>80°</text>"
  },
  {
    id: "q-m8-13",
    knowledgePointId: "kp-m8-2",
    subject: "math",
    difficulty: "advanced",
    stem: "三角形的三条中线的交点叫做三角形的（　）",
    options: [
      "外心",
      "内心",
      "重心",
      "垂心"
    ],
    answerIndex: 2,
    explanation: "三条中线的交点是重心（也是三条角平分线交点叫内心，三条高交点叫垂心，三条垂直平分线交点叫外心）。",
    errorTypeHint: "concept"
  },
  {
    id: "q-m8-14",
    knowledgePointId: "kp-m8-2",
    subject: "math",
    difficulty: "basic",
    stem: "在 △ABC 中，AE 是 BC 边上的高，若 ∠AEB = 90°，则 AE 的含义是（　）",
    options: [
      "BC 边上的中线",
      "BC 边上的高",
      "∠A 的角平分线",
      "AB 边上的高"
    ],
    answerIndex: 1,
    explanation: "AE 垂直于 BC（∠AEB = 90°），所以 AE 是 BC 边上的高。高是从顶点到对边的垂线段。",
    errorTypeHint: "concept",
    figure: "<line x1='160' y1='50' x2='50' y2='180' stroke='#1A2332' stroke-width='1.5' fill='none'/>\n<line x1='160' y1='50' x2='270' y2='180' stroke='#1A2332' stroke-width='1.5' fill='none'/>\n<line x1='50' y1='180' x2='270' y2='180' stroke='#1A2332' stroke-width='1.5' fill='none'/>\n<line x1='160' y1='50' x2='160' y2='180' stroke='#1A2332' stroke-width='1.5' fill='none'/>\n<path d='M148,180 L148,168 L160,168' stroke='#1A2332' stroke-width='1.2' fill='none'/>\n<text x='160' y='40' font-size='12' fill='#1A2332' text-anchor='middle'>A</text>\n<text x='38' y='192' font-size='12' fill='#1A2332' text-anchor='middle'>B</text>\n<text x='282' y='192' font-size='12' fill='#1A2332' text-anchor='middle'>C</text>\n<text x='160' y='200' font-size='12' fill='#1A2332' text-anchor='middle'>E</text>"
  },
  {
    id: "q-m8-15",
    knowledgePointId: "kp-m8-2",
    subject: "math",
    difficulty: "challenge",
    stem: "在 △ABC 中，AD 是 BC 边上的中线，若 △ABD 的面积为 6 cm²，则 △ABC 的面积为（　）",
    options: [
      "无法确定",
      "3 cm²",
      "12 cm²",
      "6 cm²"
    ],
    answerIndex: 2,
    explanation: "中线把三角形分成两个面积相等的小三角形（等底同高：BD = DC，高相同）。所以 △ABC 面积 = 2 × 6 = 12 cm²。",
    errorTypeHint: "method",
    figure: "<line x1='160' y1='50' x2='50' y2='180' stroke='#1A2332' stroke-width='1.5' fill='none'/>\n<line x1='160' y1='50' x2='270' y2='180' stroke='#1A2332' stroke-width='1.5' fill='none'/>\n<line x1='50' y1='180' x2='270' y2='180' stroke='#1A2332' stroke-width='1.5' fill='none'/>\n<line x1='160' y1='50' x2='160' y2='180' stroke='#1A2332' stroke-width='1.5' fill='none'/>\n<line x1='105' y1='174' x2='105' y2='186' stroke='#1A2332' stroke-width='1.5'/>\n<line x1='215' y1='174' x2='215' y2='186' stroke='#1A2332' stroke-width='1.5'/>\n<text x='160' y='40' font-size='12' fill='#1A2332' text-anchor='middle'>A</text>\n<text x='38' y='192' font-size='12' fill='#1A2332' text-anchor='middle'>B</text>\n<text x='282' y='192' font-size='12' fill='#1A2332' text-anchor='middle'>C</text>\n<text x='160' y='200' font-size='12' fill='#1A2332' text-anchor='middle'>D</text>\n<text x='118' y='140' font-size='12' fill='#0F766E' text-anchor='middle'>6 cm²</text>"
  },
  {
    id: "q-m8-16",
    knowledgePointId: "kp-m8-2",
    subject: "math",
    difficulty: "advanced",
    stem: "钝角三角形有两条高在三角形外部，这两条高对应的边是（　）",
    options: [
      "任意两条边",
      "两条较长的边",
      "斜边",
      "两条较短的边"
    ],
    answerIndex: 3,
    explanation: "钝角三角形中，钝角所对的高在内部，而两个锐角所对的高在外部。钝角所对的边是最长边，所以外部的高对应的是两条较短的边。",
    errorTypeHint: "concept"
  },
  {
    id: "q-m8-17",
    knowledgePointId: "kp-m8-3",
    subject: "math",
    difficulty: "basic",
    stem: "下列图形中具有稳定性的是（　）",
    options: [
      "四边形",
      "六边形",
      "三角形",
      "五边形"
    ],
    answerIndex: 2,
    explanation: "只有三角形具有稳定性——三边长度确定后形状唯一确定。其他多边形不具有稳定性。",
    errorTypeHint: "concept"
  },
  {
    id: "q-m8-18",
    knowledgePointId: "kp-m8-3",
    subject: "math",
    difficulty: "basic",
    stem: "自行车车架做成三角形形状，是利用了三角形的（　）",
    options: [
      "内角和为 180°",
      "外角性质",
      "三边关系",
      "稳定性"
    ],
    answerIndex: 3,
    explanation: "车架需要在受力时不变形，三角形的稳定性保证了形状固定。",
    errorTypeHint: "concept"
  },
  {
    id: "q-m8-19",
    knowledgePointId: "kp-m8-3",
    subject: "math",
    difficulty: "basic",
    stem: "要使一个四边形框架不变形，至少需要加（　）条木条",
    options: [
      "0",
      "3",
      "2",
      "1"
    ],
    answerIndex: 3,
    explanation: "四边形不具有稳定性，加一条对角线把它分成两个三角形即可利用三角形的稳定性。",
    errorTypeHint: "concept"
  },
  {
    id: "q-m8-20",
    knowledgePointId: "kp-m8-3",
    subject: "math",
    difficulty: "advanced",
    stem: "盖房子时在窗框未安装好之前，木工师傅会在窗框上钉一根斜木条，这样做是为了（　）",
    options: [
      "利用三角形的稳定性",
      "利用平行四边形的不稳定性",
      "美观",
      "方便测量"
    ],
    answerIndex: 0,
    explanation: "斜木条把矩形窗框分成三角形，利用三角形的稳定性防止窗框变形。",
    errorTypeHint: "concept"
  },
  {
    id: "q-m8-21",
    knowledgePointId: "kp-m8-3",
    subject: "math",
    difficulty: "advanced",
    stem: "下列说法错误的是（　）",
    options: [
      "四边形不具有稳定性",
      "三角形的稳定性是指三角形的形状不易改变",
      "三角形具有稳定性",
      "三角形的稳定性是指三角形不容易断裂"
    ],
    answerIndex: 3,
    explanation: "稳定性指的是形状不易改变（由三边长度唯一确定），与材料是否容易断裂无关。",
    errorTypeHint: "concept"
  },
  {
    id: "q-m8-22",
    knowledgePointId: "kp-m8-3",
    subject: "math",
    difficulty: "basic",
    stem: "伸缩门做成平行四边形形状而不是三角形形状，是因为（　）",
    options: [
      "平行四边形更美观",
      "三角形不够结实",
      "平行四边形更稳定",
      "平行四边形容易变形（不稳定性），方便伸缩"
    ],
    answerIndex: 3,
    explanation: "伸缩门需要能灵活伸缩，利用的是平行四边形的不稳定性（容易变形），而非稳定性。",
    errorTypeHint: "concept"
  },
  {
    id: "q-m8-23",
    knowledgePointId: "kp-m8-3",
    subject: "math",
    difficulty: "challenge",
    stem: "一个 n 边形的木框，要使它稳定不变形，至少需要加（　）条对角线将其全部三角形化",
    options: [
      "n − 3 条",
      "n 条",
      "n − 2 条",
      "n − 1 条"
    ],
    answerIndex: 0,
    explanation: "从一个顶点出发引 (n − 3) 条对角线可以把 n 边形分成 (n − 2) 个三角形，从而利用三角形的稳定性。",
    errorTypeHint: "method"
  },
  {
    id: "q-m8-24",
    knowledgePointId: "kp-m8-3",
    subject: "math",
    difficulty: "challenge",
    stem: "下列实例中，不是利用三角形稳定性的是（　）",
    options: [
      "高压电线塔",
      "伸缩门",
      "屋顶桁架",
      "自行车车架"
    ],
    answerIndex: 1,
    explanation: "伸缩门利用的是平行四边形的不稳定性（可伸缩），其余都是利用三角形的稳定性。",
    errorTypeHint: "concept"
  },
  {
    id: "q-m8-25",
    knowledgePointId: "kp-m8-4",
    subject: "math",
    difficulty: "basic",
    stem: "在 △ABC 中，∠A = 50°，∠B = 60°，则 ∠C = （　）",
    options: [
      "80°",
      "50°",
      "60°",
      "70°"
    ],
    answerIndex: 3,
    explanation: "三角形内角和为 180°：∠C = 180° − 50° − 60° = 70°。",
    errorTypeHint: "calculation",
    figure: "<line x1='173.5' y1='52.7' x2='100' y2='180' stroke='#1A2332' stroke-width='1.5' fill='none'/>\n<line x1='173.5' y1='52.7' x2='220' y2='180' stroke='#1A2332' stroke-width='1.5' fill='none'/>\n<line x1='100' y1='180' x2='220' y2='180' stroke='#1A2332' stroke-width='1.5' fill='none'/>\n<path d='M178.3,65.9 A14,14 0 0,1 166.5,64.8' stroke='#1A2332' stroke-width='1.2' fill='none'/>\n<path d='M114,180 A14,14 0 0,0 107,167.9' stroke='#1A2332' stroke-width='1.2' fill='none'/>\n<text x='173' y='42' font-size='12' fill='#1A2332' text-anchor='middle'>A</text>\n<text x='88' y='194' font-size='12' fill='#1A2332' text-anchor='middle'>B</text>\n<text x='232' y='194' font-size='12' fill='#1A2332' text-anchor='middle'>C</text>\n<text x='172' y='88' font-size='12' fill='#0F766E' text-anchor='middle'>50°</text>\n<text x='122' y='172' font-size='12' fill='#0F766E' text-anchor='middle'>60°</text>"
  },
  {
    id: "q-m8-26",
    knowledgePointId: "kp-m8-4",
    subject: "math",
    difficulty: "basic",
    stem: "直角三角形的两个锐角的关系是（　）",
    options: [
      "互补",
      "相等",
      "无法确定",
      "互余"
    ],
    answerIndex: 3,
    explanation: "直角三角形有一个角 90°，其余两个角的和为 180° − 90° = 90°，即互余。",
    errorTypeHint: "concept"
  },
  {
    id: "q-m8-27",
    knowledgePointId: "kp-m8-4",
    subject: "math",
    difficulty: "basic",
    stem: "三角形的三个内角之和等于（　）",
    options: [
      "270°",
      "360°",
      "180°",
      "90°"
    ],
    answerIndex: 2,
    explanation: "三角形内角和定理：三角形三个内角的和等于 180°。",
    errorTypeHint: "concept"
  },
  {
    id: "q-m8-28",
    knowledgePointId: "kp-m8-4",
    subject: "math",
    difficulty: "advanced",
    stem: "在 △ABC 中，∠A = 2∠B，∠C = ∠B + 20°，则 ∠A = （　）",
    options: [
      "70°",
      "80°",
      "60°",
      "90°"
    ],
    answerIndex: 1,
    explanation: "设 ∠B = x，则 ∠A = 2x，∠C = x + 20°。内角和：2x + x + (x + 20°) = 180°，4x = 160°，x = 40°。∠A = 2 × 40° = 80°。",
    errorTypeHint: "calculation"
  },
  {
    id: "q-m8-29",
    knowledgePointId: "kp-m8-4",
    subject: "math",
    difficulty: "advanced",
    stem: "在 △ABC 中，∠A + ∠B = 100°，则 ∠C = （　）",
    options: [
      "80°",
      "100°",
      "40°",
      "60°"
    ],
    answerIndex: 0,
    explanation: "∠C = 180° − (∠A + ∠B) = 180° − 100° = 80°。",
    errorTypeHint: "calculation"
  },
  {
    id: "q-m8-30",
    knowledgePointId: "kp-m8-4",
    subject: "math",
    difficulty: "advanced",
    stem: "在 △ABC 中，∠A = 40°，∠B − ∠C = 20°，则 ∠B = （　）",
    options: [
      "80°",
      "70°",
      "60°",
      "50°"
    ],
    answerIndex: 0,
    explanation: "∠B + ∠C = 180° − 40° = 140°。又 ∠B − ∠C = 20°。两式相加：2∠B = 160°，∠B = 80°。",
    errorTypeHint: "calculation"
  },
  {
    id: "q-m8-31",
    knowledgePointId: "kp-m8-4",
    subject: "math",
    difficulty: "challenge",
    stem: "如图，在 △ABC 中，∠B = ∠C = 2∠A，则 ∠B = （　）",
    options: [
      "36°",
      "60°",
      "45°",
      "72°"
    ],
    answerIndex: 3,
    explanation: "设 ∠A = x，则 ∠B = ∠C = 2x。内角和：x + 2x + 2x = 180°，5x = 180°，x = 36°。∠B = 2 × 36° = 72°。",
    errorTypeHint: "calculation",
    figure: "<line x1='160' y1='36' x2='110' y2='190' stroke='#1A2332' stroke-width='1.5' fill='none'/>\n<line x1='160' y1='36' x2='210' y2='190' stroke='#1A2332' stroke-width='1.5' fill='none'/>\n<line x1='110' y1='190' x2='210' y2='190' stroke='#1A2332' stroke-width='1.5' fill='none'/>\n<path d='M164.7,49.2 A14,14 0 0,1 155.3,49.2' stroke='#1A2332' stroke-width='1.2' fill='none'/>\n<path d='M124,185.3 A14,14 0 0,0 121.1,176.3' stroke='#1A2332' stroke-width='1.2' fill='none'/>\n<path d='M206.9,176.3 A14,14 0 0,0 196,185.3' stroke='#1A2332' stroke-width='1.2' fill='none'/>\n<text x='160' y='28' font-size='12' fill='#1A2332' text-anchor='middle'>A</text>\n<text x='98' y='202' font-size='12' fill='#1A2332' text-anchor='middle'>B</text>\n<text x='222' y='202' font-size='12' fill='#1A2332' text-anchor='middle'>C</text>\n<text x='160' y='70' font-size='12' fill='#0F766E' text-anchor='middle'>∠A</text>\n<text x='128' y='168' font-size='12' fill='#0F766E' text-anchor='middle'>2∠A</text>\n<text x='192' y='168' font-size='12' fill='#0F766E' text-anchor='middle'>2∠A</text>"
  },
  {
    id: "q-m8-32",
    knowledgePointId: "kp-m8-4",
    subject: "math",
    difficulty: "challenge",
    stem: "在三角形中，最大角是最小角的 3 倍，另一个角比最小角大 20°，则最小角是（　）",
    options: [
      "36°",
      "40°",
      "28°",
      "32°"
    ],
    answerIndex: 3,
    explanation: "设最小角为 x，则最大角为 3x，另一个角为 x + 20°。内角和：x + 3x + (x + 20°) = 180°，5x = 160°，x = 32°。检验：最大角 96° > 另一角 52° > 32° ✓。",
    errorTypeHint: "method"
  },
  {
    id: "q-m8-33",
    knowledgePointId: "kp-m8-5",
    subject: "math",
    difficulty: "basic",
    stem: "三角形的一个外角等于（　）",
    options: [
      "与它相邻的内角",
      "180°",
      "与它相邻的内角的补角",
      "与它不相邻的两个内角之和"
    ],
    answerIndex: 3,
    explanation: "三角形外角定理：三角形的一个外角等于与它不相邻的两个内角之和。",
    errorTypeHint: "concept"
  },
  {
    id: "q-m8-34",
    knowledgePointId: "kp-m8-5",
    subject: "math",
    difficulty: "basic",
    stem: "在 △ABC 中，∠A = 50°，∠B = 60°，则 ∠ACB 的外角 = （　）",
    options: [
      "110°",
      "70°",
      "50°",
      "130°"
    ],
    answerIndex: 0,
    explanation: "∠ACB 的外角 = ∠A + ∠B = 50° + 60° = 110°。也可以先求 ∠C = 70°，再用 180° − 70° = 110°。",
    errorTypeHint: "calculation",
    figure: "<line x1='173.5' y1='52.7' x2='100' y2='180' stroke='#1A2332' stroke-width='1.5' fill='none'/>\n<line x1='173.5' y1='52.7' x2='220' y2='180' stroke='#1A2332' stroke-width='1.5' fill='none'/>\n<line x1='100' y1='180' x2='220' y2='180' stroke='#1A2332' stroke-width='1.5' fill='none'/>\n<line x1='220' y1='180' x2='300' y2='180' stroke='#1A2332' stroke-width='1.5' fill='none' stroke-dasharray='4 3'/>\n<path d='M178.3,65.9 A14,14 0 0,1 166.5,64.8' stroke='#1A2332' stroke-width='1.2' fill='none'/>\n<path d='M114,180 A14,14 0 0,0 107,167.9' stroke='#1A2332' stroke-width='1.2' fill='none'/>\n<path d='M234,180 A14,14 0 0,0 227.4,167.2' stroke='#1A2332' stroke-width='1.2' fill='none'/>\n<text x='173' y='42' font-size='12' fill='#1A2332' text-anchor='middle'>A</text>\n<text x='88' y='194' font-size='12' fill='#1A2332' text-anchor='middle'>B</text>\n<text x='222' y='198' font-size='12' fill='#1A2332' text-anchor='middle'>C</text>\n<text x='172' y='88' font-size='12' fill='#0F766E' text-anchor='middle'>50°</text>\n<text x='122' y='172' font-size='12' fill='#0F766E' text-anchor='middle'>60°</text>"
  },
  {
    id: "q-m8-35",
    knowledgePointId: "kp-m8-5",
    subject: "math",
    difficulty: "basic",
    stem: "三角形的一个外角大于（　）",
    options: [
      "与它相邻的内角",
      "90°",
      "任何一个内角",
      "与它不相邻的任一内角"
    ],
    answerIndex: 3,
    explanation: "三角形的外角大于任何一个与它不相邻的内角（但不一定大于相邻内角，也不一定大于 90°）。",
    errorTypeHint: "concept"
  },
  {
    id: "q-m8-36",
    knowledgePointId: "kp-m8-5",
    subject: "math",
    difficulty: "advanced",
    stem: "如图，在 △ABC 中，∠ACD 是外角，∠ACD = 110°，∠A = 45°，则 ∠B = （　）",
    options: [
      "110°",
      "55°",
      "75°",
      "65°"
    ],
    answerIndex: 3,
    explanation: "∠ACD 是 ∠C 的外角，等于不相邻的 ∠A + ∠B。110° = 45° + ∠B，∠B = 65°。",
    errorTypeHint: "calculation",
    figure: "<line x1='156.8' y1='52.5' x2='95' y2='185' stroke='#1A2332' stroke-width='1.5' fill='none'/>\n<line x1='156.8' y1='52.5' x2='205' y2='185' stroke='#1A2332' stroke-width='1.5' fill='none'/>\n<line x1='95' y1='185' x2='205' y2='185' stroke='#1A2332' stroke-width='1.5' fill='none'/>\n<line x1='205' y1='185' x2='265' y2='185' stroke='#1A2332' stroke-width='1.5' fill='none'/>\n<path d='M219,185 A14,14 0 0,0 200.2,171.8' stroke='#1A2332' stroke-width='1.2' fill='none'/>\n<path d='M161.6,65.7 A14,14 0 0,1 150.9,65.2' stroke='#1A2332' stroke-width='1.2' fill='none'/>\n<text x='155' y='42' font-size='12' fill='#1A2332' text-anchor='middle'>A</text>\n<text x='83' y='199' font-size='12' fill='#1A2332' text-anchor='middle'>B</text>\n<text x='205' y='202' font-size='12' fill='#1A2332' text-anchor='middle'>C</text>\n<text x='272' y='199' font-size='12' fill='#1A2332' text-anchor='middle'>D</text>\n<text x='232' y='168' font-size='12' fill='#0F766E' text-anchor='middle'>110°</text>\n<text x='156' y='86' font-size='12' fill='#0F766E' text-anchor='middle'>45°</text>"
  },
  {
    id: "q-m8-37",
    knowledgePointId: "kp-m8-5",
    subject: "math",
    difficulty: "advanced",
    stem: "在 △ABC 中，∠A 的外角是 120°，∠B 比 ∠C 大 20°，则 ∠B = （　）",
    options: [
      "50°",
      "80°",
      "70°",
      "60°"
    ],
    answerIndex: 2,
    explanation: "∠A = 180° − 120° = 60°。∠B + ∠C = 180° − 60° = 120°。又 ∠B − ∠C = 20°，两式相加：2∠B = 140°，∠B = 70°。",
    errorTypeHint: "calculation",
    figure: "<line x1='136' y1='81' x2='100' y2='180' stroke='#1A2332' stroke-width='1.5' fill='none'/>\n<line x1='136' y1='81' x2='220' y2='180' stroke='#1A2332' stroke-width='1.5' fill='none'/>\n<line x1='100' y1='180' x2='220' y2='180' stroke='#1A2332' stroke-width='1.5' fill='none'/>\n<line x1='136' y1='81' x2='155' y2='29' stroke='#1A2332' stroke-width='1.5' fill='none' stroke-dasharray='4 3'/>\n<path d='M140.8,67.8 A14,14 0 0,1 145.1,91.7' stroke='#1A2332' stroke-width='1.2' fill='none'/>\n<text x='124' y='74' font-size='12' fill='#1A2332' text-anchor='middle'>A</text>\n<text x='88' y='195' font-size='12' fill='#1A2332' text-anchor='middle'>B</text>\n<text x='232' y='195' font-size='12' fill='#1A2332' text-anchor='middle'>C</text>\n<text x='178' y='72' font-size='12' fill='#0F766E' text-anchor='middle'>120°</text>\n<text x='68' y='120' font-size='12' fill='#0F766E' text-anchor='middle'>∠B=∠C+20°</text>"
  },
  {
    id: "q-m8-38",
    knowledgePointId: "kp-m8-5",
    subject: "math",
    difficulty: "advanced",
    stem: "三角形三个外角（各取一个）的和等于（　）",
    options: [
      "540°",
      "360°",
      "180°",
      "270°"
    ],
    answerIndex: 1,
    explanation: "每个外角与相邻内角互补（和为 180°），三个外角 + 三个内角 = 3 × 180° = 540°。三角形内角和 180°，所以三个外角之和 = 540° − 180° = 360°。",
    errorTypeHint: "method"
  },
  {
    id: "q-m8-39",
    knowledgePointId: "kp-m8-5",
    subject: "math",
    difficulty: "challenge",
    stem: "在 △ABC 中，∠A = 50°，∠B、∠C 的平分线交于点 I，则 ∠BIC = （　）",
    options: [
      "105°",
      "125°",
      "115°",
      "135°"
    ],
    answerIndex: 2,
    explanation: "∠BIC = 180° − (∠IBC + ∠ICB) = 180° − (∠B + ∠C)/2 = 180° − (180° − 50°)/2 = 180° − 65° = 115°。",
    errorTypeHint: "method",
    figure: "<line x1='160' y1='34.9' x2='90' y2='185' stroke='#1A2332' stroke-width='1.5' fill='none'/>\n<line x1='160' y1='34.9' x2='230' y2='185' stroke='#1A2332' stroke-width='1.5' fill='none'/>\n<line x1='90' y1='185' x2='230' y2='185' stroke='#1A2332' stroke-width='1.5' fill='none'/>\n<line x1='90' y1='185' x2='160' y2='140.4' stroke='#1A2332' stroke-width='1.5' fill='none'/>\n<line x1='230' y1='185' x2='160' y2='140.4' stroke='#1A2332' stroke-width='1.5' fill='none'/>\n<path d='M174,48.1 A14,14 0 0,1 146,48.1' stroke='#1A2332' stroke-width='1.2' fill='none'/>\n<path d='M103.2,172.7 A11,11 0 0,1 101.6,179.5' stroke='#1A2332' stroke-width='1.2' fill='none'/>\n<path d='M106.7,175.8 A11,11 0 0,1 110.6,181.2' stroke='#1A2332' stroke-width='1.2' fill='none'/>\n<path d='M216.8,172.7 A11,11 0 0,0 218.4,179.5' stroke='#1A2332' stroke-width='1.2' fill='none'/>\n<path d='M213.3,175.8 A11,11 0 0,0 209.4,181.2' stroke='#1A2332' stroke-width='1.2' fill='none'/>\n<text x='160' y='26' font-size='12' fill='#1A2332' text-anchor='middle'>A</text>\n<text x='78' y='199' font-size='12' fill='#1A2332' text-anchor='middle'>B</text>\n<text x='242' y='199' font-size='12' fill='#1A2332' text-anchor='middle'>C</text>\n<text x='160' y='134' font-size='12' fill='#1A2332' text-anchor='middle'>I</text>\n<text x='160' y='80' font-size='12' fill='#0F766E' text-anchor='middle'>50°</text>"
  },
  {
    id: "q-m8-40",
    knowledgePointId: "kp-m8-5",
    subject: "math",
    difficulty: "challenge",
    stem: "在 △ABC 中，∠B = 45°，∠C = 65°，则 ∠A 的外角等于（　）",
    options: [
      "120°",
      "130°",
      "70°",
      "110°"
    ],
    answerIndex: 3,
    explanation: "∠A = 180° − 45° − 65° = 70°。∠A 的外角 = 180° − 70° = 110°。也可用外角 = 不相邻两内角之和 = ∠B + ∠C = 45° + 65° = 110°。",
    errorTypeHint: "method",
    figure: "<line x1='186' y1='69' x2='70' y2='185' stroke='#1A2332' stroke-width='1.5' fill='none'/>\n<line x1='186' y1='69' x2='240' y2='185' stroke='#1A2332' stroke-width='1.5' fill='none'/>\n<line x1='70' y1='185' x2='240' y2='185' stroke='#1A2332' stroke-width='1.5' fill='none'/>\n<line x1='186' y1='69' x2='225' y2='30' stroke='#1A2332' stroke-width='1.5' fill='none' stroke-dasharray='4 3'/>\n<path d='M84,185 A14,14 0 0,0 79.9,175.1' stroke='#1A2332' stroke-width='1.2' fill='none'/>\n<path d='M226,185 A14,14 0 0,1 234.1,172.3' stroke='#1A2332' stroke-width='1.2' fill='none'/>\n<path d='M195.9,59.1 A14,14 0 0,1 191.9,81.7' stroke='#1A2332' stroke-width='1.2' fill='none'/>\n<text x='192' y='58' font-size='12' fill='#1A2332' text-anchor='middle'>A</text>\n<text x='58' y='199' font-size='12' fill='#1A2332' text-anchor='middle'>B</text>\n<text x='252' y='199' font-size='12' fill='#1A2332' text-anchor='middle'>C</text>\n<text x='97' y='172' font-size='12' fill='#0F766E' text-anchor='middle'>45°</text>\n<text x='216' y='170' font-size='12' fill='#0F766E' text-anchor='middle'>65°</text>"
  },
  {
    id: "q-m8-41",
    knowledgePointId: "kp-m8-6",
    subject: "math",
    difficulty: "basic",
    stem: "五边形的内角和等于（　）",
    options: [
      "720°",
      "540°",
      "900°",
      "360°"
    ],
    answerIndex: 1,
    explanation: "(5 − 2) × 180° = 3 × 180° = 540°。",
    errorTypeHint: "calculation"
  },
  {
    id: "q-m8-42",
    knowledgePointId: "kp-m8-6",
    subject: "math",
    difficulty: "basic",
    stem: "六边形的内角和是（　）",
    options: [
      "720°",
      "1080°",
      "900°",
      "540°"
    ],
    answerIndex: 0,
    explanation: "(6 − 2) × 180° = 4 × 180° = 720°。",
    errorTypeHint: "calculation"
  },
  {
    id: "q-m8-43",
    knowledgePointId: "kp-m8-6",
    subject: "math",
    difficulty: "basic",
    stem: "正八边形每个内角的度数是（　）",
    options: [
      "150°",
      "144°",
      "120°",
      "135°"
    ],
    answerIndex: 3,
    explanation: "内角和 = (8 − 2) × 180° = 1080°，每个内角 = 1080° ÷ 8 = 135°。",
    errorTypeHint: "calculation"
  },
  {
    id: "q-m8-44",
    knowledgePointId: "kp-m8-6",
    subject: "math",
    difficulty: "advanced",
    stem: "若一个多边形的内角和为 900°，则它的边数是（　）",
    options: [
      "5",
      "7",
      "8",
      "6"
    ],
    answerIndex: 1,
    explanation: "(n − 2) × 180° = 900°，n − 2 = 5，n = 7。",
    errorTypeHint: "calculation"
  },
  {
    id: "q-m8-45",
    knowledgePointId: "kp-m8-6",
    subject: "math",
    difficulty: "advanced",
    stem: "从 n 边形的一个顶点出发，最多可以引（　）条对角线",
    options: [
      "n 条",
      "n − 2 条",
      "n − 3 条",
      "n − 1 条"
    ],
    answerIndex: 2,
    explanation: "从一个顶点出发不能与自身和相邻两个顶点连对角线，所以最多 n − 3 条。",
    errorTypeHint: "concept"
  },
  {
    id: "q-m8-46",
    knowledgePointId: "kp-m8-6",
    subject: "math",
    difficulty: "challenge",
    stem: "正十二边形的每个外角是（　）",
    options: [
      "45°",
      "36°",
      "30°",
      "20°"
    ],
    answerIndex: 2,
    explanation: "多边形外角和为 360°，正十二边形每个外角 = 360° ÷ 12 = 30°。",
    errorTypeHint: "calculation"
  },
  {
    id: "q-m8-47",
    knowledgePointId: "kp-m8-6",
    subject: "math",
    difficulty: "challenge",
    stem: "若一个多边形的每个外角都是 36°，则它的内角和是（　）",
    options: [
      "1620°",
      "1080°",
      "1440°",
      "1260°"
    ],
    answerIndex: 2,
    explanation: "外角和 360°，每个外角 36°，边数 n = 360° ÷ 36° = 10。内角和 = (10 − 2) × 180° = 1440°。",
    errorTypeHint: "calculation"
  },
  {
    id: "q-m8-48",
    knowledgePointId: "kp-m8-6",
    subject: "math",
    difficulty: "advanced",
    stem: "若一个多边形的内角和是外角和的 3 倍，则它的边数是（　）",
    options: [
      "9",
      "7",
      "8",
      "10"
    ],
    answerIndex: 2,
    explanation: "外角和 = 360°，内角和 = 3 × 360° = 1080°。(n − 2) × 180° = 1080°，n − 2 = 6，n = 8。",
    errorTypeHint: "calculation"
  },
  {
    id: "q-m8-49",
    knowledgePointId: "kp-m8-7",
    subject: "math",
    difficulty: "basic",
    stem: "全等三角形的对应边（　）",
    options: [
      "互余",
      "互补",
      "不确定",
      "相等"
    ],
    answerIndex: 3,
    explanation: "全等三角形能够完全重合，所以对应边相等，对应角相等。",
    errorTypeHint: "concept"
  },
  {
    id: "q-m8-50",
    knowledgePointId: "kp-m8-7",
    subject: "math",
    difficulty: "basic",
    stem: "若 △ABC ≌ △DEF，AB = 5，∠A = 40°，则 DE = （　）",
    options: [
      "5",
      "4",
      "无法确定",
      "6"
    ],
    answerIndex: 0,
    explanation: "对应边相等：DE = AB = 5。全等三角形的对应边相等。",
    errorTypeHint: "concept",
    figure: "<line x1='80' y1='55' x2='40.7' y2='163.1' stroke='#1A2332' stroke-width='1.5' fill='none'/>\n<line x1='80' y1='55' x2='119.3' y2='163.1' stroke='#1A2332' stroke-width='1.5' fill='none'/>\n<line x1='40.7' y1='163.1' x2='119.3' y2='163.1' stroke='#1A2332' stroke-width='1.5' fill='none'/>\n<line x1='230' y1='55' x2='190.7' y2='163.1' stroke='#1A2332' stroke-width='1.5' fill='none'/>\n<line x1='230' y1='55' x2='269.3' y2='163.1' stroke='#1A2332' stroke-width='1.5' fill='none'/>\n<line x1='190.7' y1='163.1' x2='269.3' y2='163.1' stroke='#1A2332' stroke-width='1.5' fill='none'/>\n<path d='M89,68.2 A14,14 0 0,1 71,68.2' stroke='#1A2332' stroke-width='1.2' fill='none'/>\n<text x='80' y='44' font-size='12' fill='#1A2332' text-anchor='middle'>A</text>\n<text x='30' y='177' font-size='12' fill='#1A2332' text-anchor='middle'>B</text>\n<text x='130' y='177' font-size='12' fill='#1A2332' text-anchor='middle'>C</text>\n<text x='230' y='44' font-size='12' fill='#1A2332' text-anchor='middle'>D</text>\n<text x='180' y='177' font-size='12' fill='#1A2332' text-anchor='middle'>E</text>\n<text x='280' y='177' font-size='12' fill='#1A2332' text-anchor='middle'>F</text>\n<text x='80' y='92' font-size='12' fill='#0F766E' text-anchor='middle'>40°</text>\n<text x='42' y='105' font-size='12' fill='#0F766E' text-anchor='middle'>5</text>"
  },
  {
    id: "q-m8-51",
    knowledgePointId: "kp-m8-7",
    subject: "math",
    difficulty: "basic",
    stem: "若 △ABC ≌ △DEF，∠B = 70°，∠C = 60°，则 ∠E = （　）",
    options: [
      "60°",
      "80°",
      "70°",
      "50°"
    ],
    answerIndex: 2,
    explanation: "对应角相等：∠E = ∠B = 70°。注意对应顶点顺序 A↔D，B↔E，C↔F。",
    errorTypeHint: "concept",
    figure: "<line x1='104.8' y1='79.4' x2='70' y2='175' stroke='#1A2332' stroke-width='1.5' fill='none'/>\n<line x1='104.8' y1='79.4' x2='160' y2='175' stroke='#1A2332' stroke-width='1.5' fill='none'/>\n<line x1='70' y1='175' x2='160' y2='175' stroke='#1A2332' stroke-width='1.5' fill='none'/>\n<line x1='244.8' y1='79.4' x2='210' y2='175' stroke='#1A2332' stroke-width='1.5' fill='none'/>\n<line x1='244.8' y1='79.4' x2='300' y2='175' stroke='#1A2332' stroke-width='1.5' fill='none'/>\n<line x1='210' y1='175' x2='300' y2='175' stroke='#1A2332' stroke-width='1.5' fill='none'/>\n<path d='M84,175 A14,14 0 0,0 78.7,162.9' stroke='#1A2332' stroke-width='1.2' fill='none'/>\n<path d='M146,175 A14,14 0 0,1 151.8,163.2' stroke='#1A2332' stroke-width='1.2' fill='none'/>\n<text x='104' y='68' font-size='12' fill='#1A2332' text-anchor='middle'>A</text>\n<text x='58' y='189' font-size='12' fill='#1A2332' text-anchor='middle'>B</text>\n<text x='172' y='189' font-size='12' fill='#1A2332' text-anchor='middle'>C</text>\n<text x='244' y='68' font-size='12' fill='#1A2332' text-anchor='middle'>D</text>\n<text x='198' y='189' font-size='12' fill='#1A2332' text-anchor='middle'>E</text>\n<text x='312' y='189' font-size='12' fill='#1A2332' text-anchor='middle'>F</text>\n<text x='86' y='158' font-size='12' fill='#0F766E' text-anchor='middle'>70°</text>\n<text x='146' y='158' font-size='12' fill='#0F766E' text-anchor='middle'>60°</text>"
  },
  {
    id: "q-m8-52",
    knowledgePointId: "kp-m8-7",
    subject: "math",
    difficulty: "advanced",
    stem: "若 △ABC ≌ △DEF，且 ∠A + ∠B = 110°，则 ∠F = （　）",
    options: [
      "70°",
      "110°",
      "35°",
      "55°"
    ],
    answerIndex: 0,
    explanation: "∠A + ∠B = 110°，则 ∠C = 180° − 110° = 70°。∠F = ∠C = 70°（对应角相等）。",
    errorTypeHint: "calculation"
  },
  {
    id: "q-m8-53",
    knowledgePointId: "kp-m8-7",
    subject: "math",
    difficulty: "advanced",
    stem: "已知 △ABC ≌ △DEF，△ABC 的周长为 20，AB = 6，BC = 8，则 EF = （　）",
    options: [
      "4",
      "6",
      "5",
      "8"
    ],
    answerIndex: 1,
    explanation: "AC = 20 − 6 − 8 = 6。对应边 EF = AC = 6。（注意对应关系：A↔D, B↔E, C↔F，所以 EF 对应 AC。）",
    errorTypeHint: "method",
    figure: "<line x1='90' y1='104' x2='25' y2='180' stroke='#1A2332' stroke-width='1.5' fill='none'/>\n<line x1='90' y1='104' x2='155' y2='180' stroke='#1A2332' stroke-width='1.5' fill='none'/>\n<line x1='25' y1='180' x2='155' y2='180' stroke='#1A2332' stroke-width='1.5' fill='none'/>\n<line x1='230' y1='104' x2='165' y2='180' stroke='#1A2332' stroke-width='1.5' fill='none'/>\n<line x1='230' y1='104' x2='295' y2='180' stroke='#1A2332' stroke-width='1.5' fill='none'/>\n<line x1='165' y1='180' x2='295' y2='180' stroke='#1A2332' stroke-width='1.5' fill='none'/>\n<text x='90' y='94' font-size='12' fill='#1A2332' text-anchor='middle'>A</text>\n<text x='14' y='194' font-size='12' fill='#1A2332' text-anchor='middle'>B</text>\n<text x='166' y='194' font-size='12' fill='#1A2332' text-anchor='middle'>C</text>\n<text x='230' y='94' font-size='12' fill='#1A2332' text-anchor='middle'>D</text>\n<text x='154' y='194' font-size='12' fill='#1A2332' text-anchor='middle'>E</text>\n<text x='306' y='194' font-size='12' fill='#1A2332' text-anchor='middle'>F</text>\n<text x='44' y='138' font-size='12' fill='#0F766E' text-anchor='middle'>6</text>\n<text x='90' y='198' font-size='12' fill='#0F766E' text-anchor='middle'>8</text>\n<text x='90' y='78' font-size='12' fill='#0F766E' text-anchor='middle'>周长 20</text>"
  },
  {
    id: "q-m8-54",
    knowledgePointId: "kp-m8-7",
    subject: "math",
    difficulty: "basic",
    stem: "下列说法正确的是（　）",
    options: [
      "能够完全重合的两个三角形全等",
      "面积相等的两个三角形全等",
      "周长相等的两个三角形全等",
      "三个角分别相等的两个三角形全等"
    ],
    answerIndex: 0,
    explanation: "全等的定义是\"能够完全重合\"。面积相等、周长相等、三角分别相等都不能保证全等。",
    errorTypeHint: "concept"
  },
  {
    id: "q-m8-55",
    knowledgePointId: "kp-m8-7",
    subject: "math",
    difficulty: "challenge",
    stem: "若 △ABC ≌ △DEF，∠A : ∠B : ∠C = 2 : 3 : 4，AB = 10，则 DE = （　）",
    options: [
      "10",
      "8",
      "无法确定",
      "6"
    ],
    answerIndex: 0,
    explanation: "全等三角形对应边相等，与角度无关。DE = AB = 10。角度比例只影响角的大小，不影响对应边的长度关系。",
    errorTypeHint: "concept"
  },
  {
    id: "q-m8-56",
    knowledgePointId: "kp-m8-7",
    subject: "math",
    difficulty: "challenge",
    stem: "若 △ABC ≌ △DEF，△ABC 的面积为 24 cm²，则 △DEF 的面积为（　）",
    options: [
      "24 cm²",
      "12 cm²",
      "无法确定",
      "48 cm²"
    ],
    answerIndex: 0,
    explanation: "全等三角形能够完全重合，所以面积相等。△DEF 的面积也是 24 cm²。",
    errorTypeHint: "concept"
  },
  {
    id: "q-m8-57",
    knowledgePointId: "kp-m8-8",
    subject: "math",
    difficulty: "basic",
    stem: "下列条件中，不能判定两个三角形全等的是（　）",
    options: [
      "三边分别相等",
      "两边和其中一边的对角分别相等",
      "两角和夹边分别相等",
      "两边和夹角分别相等"
    ],
    answerIndex: 1,
    explanation: "两边和其中一边的对角（SSA）不能判定全等，因为可能有两种三角形满足条件。其余选项都是正确的判定方法。",
    errorTypeHint: "concept"
  },
  {
    id: "q-m8-58",
    knowledgePointId: "kp-m8-8",
    subject: "math",
    difficulty: "basic",
    stem: "在 △ABC 和 △DEF 中，AB = DE，BC = EF，AC = DF，则两个三角形的关系是（　）",
    options: [
      "面积相等但不一定全等",
      "相似",
      "全等",
      "无法确定"
    ],
    answerIndex: 2,
    explanation: "三边分别相等（SSS），两个三角形全等。",
    errorTypeHint: "concept"
  },
  {
    id: "q-m8-59",
    knowledgePointId: "kp-m8-8",
    subject: "math",
    difficulty: "basic",
    stem: "SSS 的含义是（　）",
    options: [
      "三角分别相等的两个三角形全等",
      "三边分别相等的两个三角形全等",
      "两边和夹角分别相等的两个三角形全等",
      "两角和夹边分别相等的两个三角形全等"
    ],
    answerIndex: 1,
    explanation: "SSS（Side-Side-Side）即三边分别相等的两个三角形全等。",
    errorTypeHint: "concept"
  },
  {
    id: "q-m8-60",
    knowledgePointId: "kp-m8-8",
    subject: "math",
    difficulty: "advanced",
    stem: "在 △ABC 和 △DEF 中，AB = DE，BC = EF，还需添加一个条件可由 SSS 判定全等，这个条件是（　）",
    options: [
      "∠C = ∠F",
      "∠B = ∠E",
      "AC = DF",
      "∠A = ∠D"
    ],
    answerIndex: 2,
    explanation: "SSS 需要三边分别相等。已有 AB = DE，BC = EF，还需 AC = DF。",
    errorTypeHint: "method"
  },
  {
    id: "q-m8-61",
    knowledgePointId: "kp-m8-8",
    subject: "math",
    difficulty: "advanced",
    stem: "点 B、E、C、F 在同一条直线上，AB = DE，AC = DF，BE = CF。求证 △ABC ≌ △DEF，其关键步骤是（　）",
    options: [
      "利用 BE = CF 推出 BC = EF",
      "利用 AB = DE 推出 ∠A = ∠D",
      "利用对顶角相等",
      "利用平行线性质"
    ],
    answerIndex: 0,
    explanation: "BE = CF 两边同时加 EC 得 BC = EF，这样三边分别相等，由 SSS 判定全等。",
    errorTypeHint: "method",
    figure: "<line x1='30' y1='180' x2='260' y2='180' stroke='#1A2332' stroke-width='1.5' fill='none'/>\n<line x1='80' y1='60' x2='50' y2='180' stroke='#1A2332' stroke-width='1.5' fill='none'/>\n<line x1='80' y1='60' x2='180' y2='180' stroke='#1A2332' stroke-width='1.5' fill='none'/>\n<line x1='140' y1='60' x2='110' y2='180' stroke='#1A2332' stroke-width='1.5' fill='none'/>\n<line x1='140' y1='60' x2='240' y2='180' stroke='#1A2332' stroke-width='1.5' fill='none'/>\n<line x1='64' y1='120' x2='68' y2='117' stroke='#1A2332' stroke-width='1.5'/>\n<line x1='123' y1='121.5' x2='127' y2='118.5' stroke='#1A2332' stroke-width='1.5'/>\n<line x1='113' y1='103.5' x2='117' y2='100.5' stroke='#1A2332' stroke-width='1.5'/>\n<line x1='118' y1='105.5' x2='122' y2='102.5' stroke='#1A2332' stroke-width='1.5'/>\n<line x1='188' y1='121.5' x2='192' y2='118.5' stroke='#1A2332' stroke-width='1.5'/>\n<line x1='193' y1='123.5' x2='197' y2='120.5' stroke='#1A2332' stroke-width='1.5'/>\n<line x1='80' y1='187' x2='80' y2='193' stroke='#1A2332' stroke-width='1.5'/>\n<line x1='210' y1='187' x2='210' y2='193' stroke='#1A2332' stroke-width='1.5'/>\n<text x='80' y='50' font-size='12' fill='#1A2332' text-anchor='middle'>A</text>\n<text x='140' y='50' font-size='12' fill='#1A2332' text-anchor='middle'>D</text>\n<text x='50' y='196' font-size='12' fill='#1A2332' text-anchor='middle'>B</text>\n<text x='110' y='196' font-size='12' fill='#1A2332' text-anchor='middle'>E</text>\n<text x='180' y='196' font-size='12' fill='#1A2332' text-anchor='middle'>C</text>\n<text x='240' y='196' font-size='12' fill='#1A2332' text-anchor='middle'>F</text>"
  },
  {
    id: "q-m8-62",
    knowledgePointId: "kp-m8-8",
    subject: "math",
    difficulty: "advanced",
    stem: "如图，AB = AD，CB = CD，AC 是公共边。由 SSS 可判定全等的两个三角形是（　）",
    options: [
      "△ACB ≌ △ABD",
      "△ABC ≌ △ADC",
      "△ABC ≌ △ACD",
      "△ABD ≌ △ACD"
    ],
    answerIndex: 1,
    explanation: "AB = AD，CB = CD，AC = AC（公共边），由 SSS 得 △ABC ≌ △ADC。",
    errorTypeHint: "method",
    figure: "<line x1='160' y1='50' x2='70' y2='120' stroke='#1A2332' stroke-width='1.5' fill='none'/>\n<line x1='160' y1='50' x2='250' y2='120' stroke='#1A2332' stroke-width='1.5' fill='none'/>\n<line x1='160' y1='180' x2='70' y2='120' stroke='#1A2332' stroke-width='1.5' fill='none'/>\n<line x1='160' y1='180' x2='250' y2='120' stroke='#1A2332' stroke-width='1.5' fill='none'/>\n<line x1='160' y1='50' x2='160' y2='180' stroke='#1A2332' stroke-width='1.5' fill='none'/>\n<line x1='107' y1='78' x2='110' y2='75' stroke='#1A2332' stroke-width='1.5'/>\n<line x1='213' y1='78' x2='216' y2='75' stroke='#1A2332' stroke-width='1.5'/>\n<line x1='108' y1='157' x2='111' y2='154' stroke='#1A2332' stroke-width='1.5'/>\n<line x1='212' y1='157' x2='215' y2='154' stroke='#1A2332' stroke-width='1.5'/>\n<line x1='108' y1='82' x2='111' y2='79' stroke='#1A2332' stroke-width='1.5'/>\n<line x1='212' y1='82' x2='215' y2='79' stroke='#1A2332' stroke-width='1.5'/>\n<text x='160' y='40' font-size='12' fill='#1A2332' text-anchor='middle'>A</text>\n<text x='160' y='198' font-size='12' fill='#1A2332' text-anchor='middle'>C</text>\n<text x='58' y='124' font-size='12' fill='#1A2332' text-anchor='middle'>B</text>\n<text x='262' y='124' font-size='12' fill='#1A2332' text-anchor='middle'>D</text>"
  },
  {
    id: "q-m8-63",
    knowledgePointId: "kp-m8-8",
    subject: "math",
    difficulty: "basic",
    stem: "在证明两个三角形全等时，若用 SSS，则需要（　）组边相等",
    options: [
      "3",
      "1",
      "4",
      "2"
    ],
    answerIndex: 0,
    explanation: "SSS 需要三组边分别相等，即三边对应相等。",
    errorTypeHint: "concept"
  },
  {
    id: "q-m8-64",
    knowledgePointId: "kp-m8-8",
    subject: "math",
    difficulty: "challenge",
    stem: "如图，点 E、F 在 AC 上，AE = CF，AB = CD，BF = DE。用 SSS 证明 △ABF ≌ △CDE 的关键转化是（　）",
    options: [
      "由 AB = CD 推出 ∠A = ∠C",
      "由 AE = CF 推出 AF = CE",
      "利用平行线",
      "由 BF = DE 推出 ∠B = ∠D"
    ],
    answerIndex: 1,
    explanation: "AE = CF，两边同时加 EF 得 AF = CE。这样在 △ABF 和 △CDE 中：AB = CD，BF = DE，AF = CE，由 SSS 全等。",
    errorTypeHint: "method",
    figure: "<line x1='40' y1='180' x2='220' y2='180' stroke='#1A2332' stroke-width='1.5' fill='none'/>\n<line x1='40' y1='180' x2='70' y2='60' stroke='#1A2332' stroke-width='1.5' fill='none'/>\n<line x1='70' y1='60' x2='160' y2='180' stroke='#1A2332' stroke-width='1.5' fill='none'/>\n<line x1='220' y1='180' x2='190' y2='60' stroke='#1A2332' stroke-width='1.5' fill='none'/>\n<line x1='190' y1='60' x2='100' y2='180' stroke='#1A2332' stroke-width='1.5' fill='none'/>\n<line x1='54' y1='120' x2='57' y2='117' stroke='#1A2332' stroke-width='1.5'/>\n<line x1='203' y1='121.5' x2='207' y2='118.5' stroke='#1A2332' stroke-width='1.5'/>\n<line x1='110.6' y1='119.8' x2='115.4' y2='116.2' stroke='#1A2332' stroke-width='1.5'/>\n<line x1='114.6' y1='123.8' x2='119.4' y2='120.2' stroke='#1A2332' stroke-width='1.5'/>\n<line x1='140.6' y1='116.2' x2='145.4' y2='119.8' stroke='#1A2332' stroke-width='1.5'/>\n<line x1='144.6' y1='120.2' x2='149.4' y2='123.8' stroke='#1A2332' stroke-width='1.5'/>\n<line x1='70' y1='187' x2='70' y2='193' stroke='#1A2332' stroke-width='1.5'/>\n<line x1='190' y1='187' x2='190' y2='193' stroke='#1A2332' stroke-width='1.5'/>\n<text x='40' y='196' font-size='12' fill='#1A2332' text-anchor='middle'>A</text>\n<text x='100' y='196' font-size='12' fill='#1A2332' text-anchor='middle'>E</text>\n<text x='160' y='196' font-size='12' fill='#1A2332' text-anchor='middle'>F</text>\n<text x='220' y='196' font-size='12' fill='#1A2332' text-anchor='middle'>C</text>\n<text x='58' y='52' font-size='12' fill='#1A2332' text-anchor='middle'>B</text>\n<text x='202' y='52' font-size='12' fill='#1A2332' text-anchor='middle'>D</text>"
  },
  {
    id: "q-m8-65",
    knowledgePointId: "kp-m8-9",
    subject: "math",
    difficulty: "basic",
    stem: "SAS 判定的含义是（　）",
    options: [
      "两边和它们的夹角分别相等的两个三角形全等",
      "三边分别相等的两个三角形全等",
      "两边和任意一角分别相等的两个三角形全等",
      "两角和一边分别相等的两个三角形全等"
    ],
    answerIndex: 0,
    explanation: "SAS 要求两边和它们的\"夹角\"（两边中间的角）分别相等，不是任意角。",
    errorTypeHint: "concept"
  },
  {
    id: "q-m8-66",
    knowledgePointId: "kp-m8-9",
    subject: "math",
    difficulty: "basic",
    stem: "在 △ABC 和 △DEF 中，AB = DE，∠B = ∠E，BC = EF，则两个三角形的关系是（　）",
    options: [
      "全等",
      "相似",
      "面积相等",
      "无法确定"
    ],
    answerIndex: 0,
    explanation: "AB = DE，∠B = ∠E（AB 与 BC 的夹角），BC = EF，由 SAS 全等。",
    errorTypeHint: "concept"
  },
  {
    id: "q-m8-67",
    knowledgePointId: "kp-m8-9",
    subject: "math",
    difficulty: "basic",
    stem: "下列条件中，能用 SAS 判定全等的是（　）",
    options: [
      "∠A = ∠D，∠B = ∠E，AB = DE",
      "AB = DE，BC = EF，AC = DF",
      "AB = DE，∠B = ∠E，BC = EF",
      "AB = DE，∠A = ∠D，BC = EF"
    ],
    answerIndex: 2,
    explanation: "B 中 AB = DE，∠B = ∠E 是 AB 与 BC 的夹角，BC = EF，符合 SAS。A 中 ∠A 不是 AB 和 BC 的夹角。",
    errorTypeHint: "concept"
  },
  {
    id: "q-m8-68",
    knowledgePointId: "kp-m8-9",
    subject: "math",
    difficulty: "advanced",
    stem: "如图，AB = AD，∠BAC = ∠DAC，AC 是公共边。由 SAS 可判定（　）",
    options: [
      "无法判定",
      "△ABC ≌ △ADC",
      "△ABC ≌ △ACD",
      "△ABD ≌ △ACD"
    ],
    answerIndex: 1,
    explanation: "AB = AD，∠BAC = ∠DAC（夹角），AC = AC（公共边），由 SAS 得 △ABC ≌ △ADC。",
    errorTypeHint: "method",
    figure: "<line x1='160' y1='50' x2='70' y2='120' stroke='#1A2332' stroke-width='1.5' fill='none'/>\n<line x1='160' y1='50' x2='250' y2='120' stroke='#1A2332' stroke-width='1.5' fill='none'/>\n<line x1='160' y1='180' x2='70' y2='120' stroke='#1A2332' stroke-width='1.5' fill='none'/>\n<line x1='160' y1='180' x2='250' y2='120' stroke='#1A2332' stroke-width='1.5' fill='none'/>\n<line x1='160' y1='50' x2='160' y2='180' stroke='#1A2332' stroke-width='1.5' fill='none'/>\n<path d='M147.1,60.7 A14,14 0 0,0 160,64' stroke='#1A2332' stroke-width='1.2' fill='none'/>\n<path d='M172.9,60.7 A14,14 0 0,1 160,64' stroke='#1A2332' stroke-width='1.2' fill='none'/>\n<line x1='107' y1='78' x2='110' y2='75' stroke='#1A2332' stroke-width='1.5'/>\n<line x1='213' y1='78' x2='216' y2='75' stroke='#1A2332' stroke-width='1.5'/>\n<line x1='108' y1='82' x2='111' y2='79' stroke='#1A2332' stroke-width='1.5'/>\n<line x1='212' y1='82' x2='215' y2='79' stroke='#1A2332' stroke-width='1.5'/>\n<text x='160' y='40' font-size='12' fill='#1A2332' text-anchor='middle'>A</text>\n<text x='160' y='198' font-size='12' fill='#1A2332' text-anchor='middle'>C</text>\n<text x='58' y='124' font-size='12' fill='#1A2332' text-anchor='middle'>B</text>\n<text x='262' y='124' font-size='12' fill='#1A2332' text-anchor='middle'>D</text>"
  },
  {
    id: "q-m8-69",
    knowledgePointId: "kp-m8-9",
    subject: "math",
    difficulty: "advanced",
    stem: "\"边边角\"（SSA）不能判定两个三角形全等的原因是（　）",
    options: [
      "角度不确定",
      "边太短",
      "可能有两种不同形状的三角形满足条件",
      "条件不够"
    ],
    answerIndex: 2,
    explanation: "两边和其中一边的对角确定后，第三边可能有两种取值（大角对大边的歧义），导致两种不同的三角形。",
    errorTypeHint: "concept"
  },
  {
    id: "q-m8-70",
    knowledgePointId: "kp-m8-9",
    subject: "math",
    difficulty: "advanced",
    stem: "在 △ABC 和 △DEF 中，AB = DE，BC = EF，若要用 SAS 判定全等，还需的条件是（　）",
    options: [
      "∠A = ∠D",
      "AC = DF",
      "∠B = ∠E",
      "∠C = ∠F"
    ],
    answerIndex: 2,
    explanation: "SAS 需要两边的夹角。AB 和 BC 的夹角是 ∠B，DE 和 EF 的夹角是 ∠E，所以需要 ∠B = ∠E。",
    errorTypeHint: "method"
  },
  {
    id: "q-m8-71",
    knowledgePointId: "kp-m8-9",
    subject: "math",
    difficulty: "basic",
    stem: "SAS 中的\"A\"代表的是（　）",
    options: [
      "直角",
      "两边的夹角",
      "任意一个角",
      "最大角"
    ],
    answerIndex: 1,
    explanation: "SAS 中的角必须是两边的\"夹角\"（Angle），即两条已知边中间的那个角。",
    errorTypeHint: "concept"
  },
  {
    id: "q-m8-72",
    knowledgePointId: "kp-m8-9",
    subject: "math",
    difficulty: "challenge",
    stem: "如图，OA = OB，OC = OD，∠AOB = ∠COD。若要证明 △AOC ≌ △BOD，关键转化是（　）",
    options: [
      "利用对顶角",
      "利用平行",
      "利用公共角",
      "由 ∠AOB = ∠COD 推出 ∠AOC = ∠BOD"
    ],
    answerIndex: 3,
    explanation: "∠AOC = ∠AOB + ∠BOC，∠BOD = ∠COD + ∠BOC。因为 ∠AOB = ∠COD，所以 ∠AOC = ∠BOD。然后 OA = OB，OC = OD，∠AOC = ∠BOD，由 SAS 全等。",
    errorTypeHint: "method",
    figure: "<line x1='60' y1='120' x2='130.7' y2='35.7' stroke='#1A2332' stroke-width='1.5' fill='none'/>\n<line x1='60' y1='120' x2='168.3' y2='100.9' stroke='#1A2332' stroke-width='1.5' fill='none'/>\n<line x1='60' y1='120' x2='144.6' y2='150.8' stroke='#1A2332' stroke-width='1.5' fill='none'/>\n<line x1='60' y1='120' x2='105' y2='197.9' stroke='#1A2332' stroke-width='1.5' fill='none'/>\n<line x1='130.7' y1='35.7' x2='144.6' y2='150.8' stroke='#1A2332' stroke-width='1.5' fill='none'/>\n<line x1='168.3' y1='100.9' x2='105' y2='197.9' stroke='#1A2332' stroke-width='1.5' fill='none'/>\n<path d='M67.1,111.6 A11,11 0 0,1 70.8,118.1' stroke='#1A2332' stroke-width='1.2' fill='none'/>\n<path d='M70.3,123.8 A11,11 0 0,1 65.5,129.5' stroke='#1A2332' stroke-width='1.2' fill='none'/>\n<line x1='93' y1='80' x2='95' y2='77' stroke='#1A2332' stroke-width='1.5'/>\n<line x1='112' y1='111.5' x2='116' y2='108.5' stroke='#1A2332' stroke-width='1.5'/>\n<line x1='99' y1='134' x2='102' y2='135' stroke='#1A2332' stroke-width='1.5'/>\n<line x1='103' y1='138' x2='106' y2='139' stroke='#1A2332' stroke-width='1.5'/>\n<line x1='80' y1='159' x2='83' y2='160' stroke='#1A2332' stroke-width='1.5'/>\n<line x1='84' y1='162' x2='87' y2='163' stroke='#1A2332' stroke-width='1.5'/>\n<text x='48' y='116' font-size='12' fill='#1A2332' text-anchor='middle'>O</text>\n<text x='132' y='28' font-size='12' fill='#1A2332' text-anchor='middle'>A</text>\n<text x='180' y='98' font-size='12' fill='#1A2332' text-anchor='middle'>B</text>\n<text x='152' y='166' font-size='12' fill='#1A2332' text-anchor='middle'>C</text>\n<text x='105' y='210' font-size='12' fill='#1A2332' text-anchor='middle'>D</text>"
  },
  {
    id: "q-m8-73",
    knowledgePointId: "kp-m8-10",
    subject: "math",
    difficulty: "basic",
    stem: "ASA 判定的含义是（　）",
    options: [
      "两角和任意一边分别相等",
      "两角和它们的夹边分别相等",
      "三角和一边分别相等",
      "两角和其中一角的对边分别相等"
    ],
    answerIndex: 1,
    explanation: "ASA（Angle-Side-Angle）要求两角和它们的\"夹边\"（两角中间的边）分别相等。",
    errorTypeHint: "concept"
  },
  {
    id: "q-m8-74",
    knowledgePointId: "kp-m8-10",
    subject: "math",
    difficulty: "basic",
    stem: "AAS 判定的含义是（　）",
    options: [
      "两角和其中一个角的对边分别相等",
      "两角和它们的夹边分别相等",
      "两边和夹角分别相等",
      "三边分别相等"
    ],
    answerIndex: 0,
    explanation: "AAS（Angle-Angle-Side）是两角和其中一个角的对边分别相等。因为三角形内角和为 180°，AAS 可转化为 ASA。",
    errorTypeHint: "concept"
  },
  {
    id: "q-m8-75",
    knowledgePointId: "kp-m8-10",
    subject: "math",
    difficulty: "basic",
    stem: "下列条件中，不能判定两个三角形全等的是（　）",
    options: [
      "SSS",
      "AAS",
      "ASA",
      "AAA"
    ],
    answerIndex: 3,
    explanation: "AAA（三角分别相等）只能判定相似，不能判定全等——大小可能不同。",
    errorTypeHint: "concept"
  },
  {
    id: "q-m8-76",
    knowledgePointId: "kp-m8-10",
    subject: "math",
    difficulty: "advanced",
    stem: "在 △ABC 和 △DEF 中，∠A = ∠D，∠B = ∠E，AB = DE，则两个三角形的关系是（　）",
    options: [
      "全等（ASA）",
      "无法判定",
      "全等（AAS）",
      "相似但不一定全等"
    ],
    answerIndex: 0,
    explanation: "∠A = ∠D，AB = DE（∠A 和 ∠B 的夹边），∠B = ∠E，符合 ASA（两角和夹边）。",
    errorTypeHint: "concept"
  },
  {
    id: "q-m8-77",
    knowledgePointId: "kp-m8-10",
    subject: "math",
    difficulty: "advanced",
    stem: "在 △ABC 和 △DEF 中，∠A = ∠D，∠B = ∠E，BC = EF，则两个三角形全等的依据是（　）",
    options: [
      "AAS",
      "SAS",
      "ASA",
      "SSS"
    ],
    answerIndex: 0,
    explanation: "∠A = ∠D，∠B = ∠E，BC = EF（∠A 的对边与 ∠D 的对边），符合 AAS（两角和其中一角的对边）。",
    errorTypeHint: "concept"
  },
  {
    id: "q-m8-78",
    knowledgePointId: "kp-m8-10",
    subject: "math",
    difficulty: "advanced",
    stem: "如图，∠1 = ∠2，∠3 = ∠4，AB = AC。要证明 △ABD ≌ △ACE，应选用的判定方法是（　）",
    options: [
      "ASA",
      "SAS",
      "AAS",
      "SSS"
    ],
    answerIndex: 0,
    explanation: "∠1 = ∠2（即 ∠BAD = ∠CAE），AB = AC（夹边），∠3 = ∠4（即 ∠B = ∠C），符合 ASA。",
    errorTypeHint: "method",
    figure: "<line x1='160' y1='50' x2='70' y2='175' stroke='#1A2332' stroke-width='1.5' fill='none'/>\n<line x1='160' y1='50' x2='250' y2='175' stroke='#1A2332' stroke-width='1.5' fill='none'/>\n<line x1='70' y1='175' x2='250' y2='175' stroke='#1A2332' stroke-width='1.5' fill='none'/>\n<line x1='160' y1='50' x2='210' y2='175' stroke='#1A2332' stroke-width='1.5' fill='none'/>\n<line x1='160' y1='50' x2='110' y2='175' stroke='#1A2332' stroke-width='1.5' fill='none'/>\n<path d='M167.4,68.6 A20,20 0 0,1 148.3,66.2' stroke='#1A2332' stroke-width='1.2' fill='none'/>\n<path d='M175.2,71.1 A26,26 0 0,1 150.4,74.2' stroke='#1A2332' stroke-width='1.2' fill='none'/>\n<path d='M84,175 A14,14 0 0,0 78.6,163.1' stroke='#1A2332' stroke-width='1.2' fill='none'/>\n<path d='M236,175 A14,14 0 0,1 241.4,163.1' stroke='#1A2332' stroke-width='1.2' fill='none'/>\n<line x1='113' y1='103' x2='116' y2='106' stroke='#1A2332' stroke-width='1.5'/>\n<line x1='204' y1='103' x2='207' y2='106' stroke='#1A2332' stroke-width='1.5'/>\n<text x='160' y='40' font-size='12' fill='#1A2332' text-anchor='middle'>A</text>\n<text x='58' y='189' font-size='12' fill='#1A2332' text-anchor='middle'>B</text>\n<text x='262' y='189' font-size='12' fill='#1A2332' text-anchor='middle'>C</text>\n<text x='210' y='192' font-size='12' fill='#1A2332' text-anchor='middle'>D</text>\n<text x='110' y='192' font-size='12' fill='#1A2332' text-anchor='middle'>E</text>\n<text x='140' y='86' font-size='12' fill='#0F766E' text-anchor='middle'>1</text>\n<text x='180' y='86' font-size='12' fill='#0F766E' text-anchor='middle'>2</text>\n<text x='86' y='158' font-size='12' fill='#0F766E' text-anchor='middle'>3</text>\n<text x='234' y='158' font-size='12' fill='#0F766E' text-anchor='middle'>4</text>"
  },
  {
    id: "q-m8-79",
    knowledgePointId: "kp-m8-10",
    subject: "math",
    difficulty: "basic",
    stem: "AAS 可以转化为 ASA 的原因是（　）",
    options: [
      "利用勾股定理",
      "利用三角形内角和为 180°",
      "利用外角定理",
      "利用平行线"
    ],
    answerIndex: 1,
    explanation: "已知两角后第三角由内角和 180° 唯一确定，所以 AAS（两角和对边）可推出 ASA（两角和夹边）。",
    errorTypeHint: "concept"
  },
  {
    id: "q-m8-80",
    knowledgePointId: "kp-m8-10",
    subject: "math",
    difficulty: "challenge",
    stem: "在 △ABC 和 △DEF 中，∠B = ∠E，BC = EF，∠C = ∠F。若 △ABC 的面积为 15，则 △DEF 的面积为（　）",
    options: [
      "无法确定",
      "30",
      "7.5",
      "15"
    ],
    answerIndex: 3,
    explanation: "∠B = ∠E，BC = EF，∠C = ∠F，由 ASA 全等。全等三角形面积相等，所以 △DEF 面积 = 15。",
    errorTypeHint: "calculation"
  },
  {
    id: "q-m8-81",
    knowledgePointId: "kp-m8-11",
    subject: "math",
    difficulty: "basic",
    stem: "HL 判定适用于（　）",
    options: [
      "直角三角形",
      "等边三角形",
      "等腰三角形",
      "任意三角形"
    ],
    answerIndex: 0,
    explanation: "HL（斜边直角边）是直角三角形特有的判定方法，要求两个三角形都是直角三角形。",
    errorTypeHint: "concept"
  },
  {
    id: "q-m8-82",
    knowledgePointId: "kp-m8-11",
    subject: "math",
    difficulty: "basic",
    stem: "在 Rt△ABC 和 Rt△DEF 中，∠C = ∠F = 90°，AB = DE，AC = DF，则两个三角形的关系是（　）",
    options: [
      "面积相等",
      "相似",
      "无法判定",
      "全等（HL）"
    ],
    answerIndex: 3,
    explanation: "两个直角三角形，斜边 AB = DE，直角边 AC = DF，由 HL 全等。",
    errorTypeHint: "concept"
  },
  {
    id: "q-m8-83",
    knowledgePointId: "kp-m8-11",
    subject: "math",
    difficulty: "basic",
    stem: "HL 中的\"H\"和\"L\"分别代表（　）",
    options: [
      "斜边和直角边",
      "水平边和竖直线",
      "底和高",
      "高和长"
    ],
    answerIndex: 0,
    explanation: "H 是 Hypotenuse（斜边），L 是 Leg（直角边）。HL 即斜边和一条直角边对应相等。",
    errorTypeHint: "concept"
  },
  {
    id: "q-m8-84",
    knowledgePointId: "kp-m8-11",
    subject: "math",
    difficulty: "advanced",
    stem: "用 HL 判定两个直角三角形全等时，需要的条件是（　）",
    options: [
      "一个锐角和斜边分别相等",
      "两条直角边分别相等",
      "斜边和一条直角边分别相等",
      "两个锐角分别相等"
    ],
    answerIndex: 2,
    explanation: "HL 需要斜边和一条直角边分别相等。A 是 SAS（或 SSS），C 是 AAS，D 只能判定相似。",
    errorTypeHint: "concept"
  },
  {
    id: "q-m8-85",
    knowledgePointId: "kp-m8-11",
    subject: "math",
    difficulty: "advanced",
    stem: "在 Rt△ABC 和 Rt△DEF 中，∠C = ∠F = 90°，AC = DF，BC = EF，则判定全等的方法是（　）",
    options: [
      "HL",
      "SAS",
      "SSS",
      "AAS"
    ],
    answerIndex: 1,
    explanation: "两边及其夹角（∠C = ∠F = 90°）分别相等，由 SAS 全等。也可用 SSS（由勾股定理推出 AB = DE），但直接条件是 SAS。",
    errorTypeHint: "method"
  },
  {
    id: "q-m8-86",
    knowledgePointId: "kp-m8-11",
    subject: "math",
    difficulty: "basic",
    stem: "对非直角三角形使用 HL 判定是（　）",
    options: [
      "正确的",
      "无法判断",
      "错误的",
      "有时正确"
    ],
    answerIndex: 2,
    explanation: "HL 是直角三角形特有的判定方法，对非直角三角形不适用。",
    errorTypeHint: "concept"
  },
  {
    id: "q-m8-87",
    knowledgePointId: "kp-m8-11",
    subject: "math",
    difficulty: "challenge",
    stem: "如图，在 △ABC 中，AD ⊥ BC 于 D，BE ⊥ AC 于 E，且 AD = BE。若要证明 Rt△ABD ≌ Rt△BAE，应选用的判定方法是（　）",
    options: [
      "AAS",
      "HL",
      "SSS",
      "SAS"
    ],
    answerIndex: 1,
    explanation: "AD ⊥ BC、BE ⊥ AC，所以 △ABD 和 △BAE 都是直角三角形。斜边 AB = BA（公共边），直角边 AD = BE，由 HL（斜边和一条直角边分别相等）判定 Rt△ABD ≌ Rt△BAE。",
    errorTypeHint: "method",
    figure: "<line x1='160' y1='50' x2='60' y2='180' stroke='#1A2332' stroke-width='1.5' fill='none'/>\n<line x1='160' y1='50' x2='260' y2='180' stroke='#1A2332' stroke-width='1.5' fill='none'/>\n<line x1='60' y1='180' x2='260' y2='180' stroke='#1A2332' stroke-width='1.5' fill='none'/>\n<line x1='60' y1='180' x2='185.6' y2='83.3' stroke='#1A2332' stroke-width='1.5' fill='none'/>\n<line x1='260' y1='180' x2='134.3' y2='83.4' stroke='#1A2332' stroke-width='1.5' fill='none'/>\n<path d='M177,86 L180,92 L186,89' stroke='#1A2332' stroke-width='1.2' fill='none'/>\n<path d='M143,87 L139,92 L133,89' stroke='#1A2332' stroke-width='1.2' fill='none'/>\n<line x1='124' y1='133' x2='127' y2='130' stroke='#1A2332' stroke-width='1.5'/>\n<line x1='197' y1='133' x2='200' y2='130' stroke='#1A2332' stroke-width='1.5'/>\n<text x='160' y='40' font-size='12' fill='#1A2332' text-anchor='middle'>A</text>\n<text x='48' y='194' font-size='12' fill='#1A2332' text-anchor='middle'>B</text>\n<text x='272' y='194' font-size='12' fill='#1A2332' text-anchor='middle'>C</text>\n<text x='190' y='76' font-size='12' fill='#1A2332' text-anchor='middle'>D</text>\n<text x='128' y='76' font-size='12' fill='#1A2332' text-anchor='middle'>E</text>"
  },
  {
    id: "q-m8-88",
    knowledgePointId: "kp-m8-11",
    subject: "math",
    difficulty: "challenge",
    stem: "已知 Rt△ABC ≌ Rt△DEF（∠C = ∠F = 90°），若 AB = 10，BC = 6，则 DF = （　）",
    options: [
      "10",
      "4",
      "8",
      "6"
    ],
    answerIndex: 2,
    explanation: "由勾股定理 AC = √(10² − 6²) = 8。对应关系 A↔D，C↔F，所以 DF = AC = 8。",
    errorTypeHint: "calculation",
    figure: "<line x1='60' y1='55' x2='60' y2='175' stroke='#1A2332' stroke-width='1.5' fill='none'/>\n<line x1='60' y1='175' x2='150' y2='175' stroke='#1A2332' stroke-width='1.5' fill='none'/>\n<line x1='60' y1='55' x2='150' y2='175' stroke='#1A2332' stroke-width='1.5' fill='none'/>\n<line x1='210' y1='55' x2='210' y2='175' stroke='#1A2332' stroke-width='1.5' fill='none'/>\n<line x1='210' y1='175' x2='300' y2='175' stroke='#1A2332' stroke-width='1.5' fill='none'/>\n<line x1='210' y1='55' x2='300' y2='175' stroke='#1A2332' stroke-width='1.5' fill='none'/>\n<path d='M60,163 L72,163 L72,175' stroke='#1A2332' stroke-width='1.2' fill='none'/>\n<path d='M210,163 L222,163 L222,175' stroke='#1A2332' stroke-width='1.2' fill='none'/>\n<text x='48' y='50' font-size='12' fill='#1A2332' text-anchor='middle'>A</text>\n<text x='48' y='190' font-size='12' fill='#1A2332' text-anchor='middle'>C</text>\n<text x='162' y='190' font-size='12' fill='#1A2332' text-anchor='middle'>B</text>\n<text x='198' y='50' font-size='12' fill='#1A2332' text-anchor='middle'>D</text>\n<text x='198' y='190' font-size='12' fill='#1A2332' text-anchor='middle'>F</text>\n<text x='312' y='190' font-size='12' fill='#1A2332' text-anchor='middle'>E</text>\n<text x='118' y='192' font-size='12' fill='#0F766E' text-anchor='middle'>6</text>\n<text x='88' y='108' font-size='12' fill='#0F766E' text-anchor='middle'>10</text>"
  },
  {
    id: "q-m8-89",
    knowledgePointId: "kp-m8-12",
    subject: "math",
    difficulty: "basic",
    stem: "角平分线上的点到角两边的距离（　）",
    options: [
      "无法确定",
      "互补",
      "相等",
      "不相等"
    ],
    answerIndex: 2,
    explanation: "角平分线性质：角平分线上的点到角两边的距离相等。",
    errorTypeHint: "concept"
  },
  {
    id: "q-m8-90",
    knowledgePointId: "kp-m8-12",
    subject: "math",
    difficulty: "basic",
    stem: "到角两边距离相等的点在（　）",
    options: [
      "角的顶点",
      "角的外部",
      "角的平分线上",
      "角的对边的中垂线上"
    ],
    answerIndex: 2,
    explanation: "这是角平分线的判定定理：到角两边距离相等的点在角的平分线上。",
    errorTypeHint: "concept"
  },
  {
    id: "q-m8-91",
    knowledgePointId: "kp-m8-12",
    subject: "math",
    difficulty: "basic",
    stem: "OC 是 ∠AOB 的平分线，P 在 OC 上，PD ⊥ OA，PE ⊥ OB，PD = 3 cm。则 PE = （　）",
    options: [
      "3 cm",
      "1.5 cm",
      "6 cm",
      "无法确定"
    ],
    answerIndex: 0,
    explanation: "P 在角平分线上，PD ⊥ OA，PE ⊥ OB，由角平分线性质得 PE = PD = 3 cm。",
    errorTypeHint: "calculation",
    figure: "<line x1='70' y1='130' x2='270' y2='130' stroke='#1A2332' stroke-width='1.5' fill='none'/>\n<line x1='70' y1='130' x2='196.8' y2='70.8' stroke='#1A2332' stroke-width='1.5' fill='none'/>\n<line x1='70' y1='130' x2='196.8' y2='189.2' stroke='#1A2332' stroke-width='1.5' fill='none'/>\n<line x1='170' y1='130' x2='152.1' y2='91.7' stroke='#1A2332' stroke-width='1.5' fill='none'/>\n<line x1='170' y1='130' x2='152.1' y2='168.3' stroke='#1A2332' stroke-width='1.5' fill='none'/>\n<path d='M147,96 L153,92 L157,98' stroke='#1A2332' stroke-width='1.2' fill='none'/>\n<path d='M147,164 L153,168 L157,162' stroke='#1A2332' stroke-width='1.2' fill='none'/>\n<text x='58' y='126' font-size='12' fill='#1A2332' text-anchor='middle'>O</text>\n<text x='204' y='66' font-size='12' fill='#1A2332' text-anchor='middle'>A</text>\n<text x='204' y='202' font-size='12' fill='#1A2332' text-anchor='middle'>B</text>\n<text x='274' y='126' font-size='12' fill='#1A2332' text-anchor='middle'>C</text>\n<text x='172' y='122' font-size='12' fill='#1A2332' text-anchor='middle'>P</text>\n<text x='142' y='84' font-size='12' fill='#1A2332' text-anchor='middle'>D</text>\n<text x='142' y='182' font-size='12' fill='#1A2332' text-anchor='middle'>E</text>\n<text x='142' y='108' font-size='12' fill='#0F766E' text-anchor='middle'>3</text>"
  },
  {
    id: "q-m8-92",
    knowledgePointId: "kp-m8-12",
    subject: "math",
    difficulty: "advanced",
    stem: "在 △ABC 中，AD 是 ∠BAC 的平分线，DE ⊥ AB，DF ⊥ AC，DE = 5。若 △ABC 的面积为 40，AB = 8，则 AC = （　）",
    options: [
      "12",
      "8",
      "20",
      "10"
    ],
    answerIndex: 1,
    explanation: "AD 是角平分线，DE = DF = 5。面积 = (1/2)AB·DE + (1/2)AC·DF = (1/2)(8 + AC) × 5 = 40。解得 8 + AC = 16，AC = 8。",
    errorTypeHint: "calculation",
    figure: "<line x1='160' y1='50' x2='60' y2='180' stroke='#1A2332' stroke-width='1.5' fill='none'/>\n<line x1='160' y1='50' x2='260' y2='180' stroke='#1A2332' stroke-width='1.5' fill='none'/>\n<line x1='60' y1='180' x2='260' y2='180' stroke='#1A2332' stroke-width='1.5' fill='none'/>\n<line x1='160' y1='50' x2='160' y2='180' stroke='#1A2332' stroke-width='1.5' fill='none'/>\n<line x1='160' y1='180' x2='97.1' y2='131.8' stroke='#1A2332' stroke-width='1.5' fill='none'/>\n<line x1='160' y1='180' x2='222.9' y2='131.8' stroke='#1A2332' stroke-width='1.5' fill='none'/>\n<path d='M103,136 L98,133 L95,138' stroke='#1A2332' stroke-width='1.2' fill='none'/>\n<path d='M217,136 L222,133 L225,138' stroke='#1A2332' stroke-width='1.2' fill='none'/>\n<text x='160' y='40' font-size='12' fill='#1A2332' text-anchor='middle'>A</text>\n<text x='48' y='194' font-size='12' fill='#1A2332' text-anchor='middle'>B</text>\n<text x='272' y='194' font-size='12' fill='#1A2332' text-anchor='middle'>C</text>\n<text x='160' y='198' font-size='12' fill='#1A2332' text-anchor='middle'>D</text>\n<text x='88' y='124' font-size='12' fill='#1A2332' text-anchor='middle'>E</text>\n<text x='232' y='124' font-size='12' fill='#1A2332' text-anchor='middle'>F</text>\n<text x='122' y='152' font-size='12' fill='#0F766E' text-anchor='middle'>5</text>\n<text x='96' y='112' font-size='12' fill='#0F766E' text-anchor='middle'>8</text>\n<text x='139' y='121' font-size='12' fill='#0F766E' text-anchor='middle'>40</text>"
  },
  {
    id: "q-m8-93",
    knowledgePointId: "kp-m8-12",
    subject: "math",
    difficulty: "advanced",
    stem: "在 △ABC 中，AD 是角平分线，AB = 10，AC = 6，DE ⊥ AB，DF ⊥ AC。则 DE : DF = （　）",
    options: [
      "5 : 3",
      "3 : 5",
      "1 : 1",
      "2 : 1"
    ],
    answerIndex: 2,
    explanation: "D 在角平分线上，DE ⊥ AB，DF ⊥ AC，由角平分线性质 DE = DF，所以 DE : DF = 1 : 1。",
    errorTypeHint: "concept",
    figure: "<line x1='160' y1='50' x2='60' y2='180' stroke='#1A2332' stroke-width='1.5' fill='none'/>\n<line x1='160' y1='50' x2='260' y2='180' stroke='#1A2332' stroke-width='1.5' fill='none'/>\n<line x1='60' y1='180' x2='260' y2='180' stroke='#1A2332' stroke-width='1.5' fill='none'/>\n<line x1='160' y1='50' x2='160' y2='180' stroke='#1A2332' stroke-width='1.5' fill='none'/>\n<line x1='160' y1='180' x2='97.1' y2='131.8' stroke='#1A2332' stroke-width='1.5' fill='none'/>\n<line x1='160' y1='180' x2='222.9' y2='131.8' stroke='#1A2332' stroke-width='1.5' fill='none'/>\n<path d='M103,136 L98,133 L95,138' stroke='#1A2332' stroke-width='1.2' fill='none'/>\n<path d='M217,136 L222,133 L225,138' stroke='#1A2332' stroke-width='1.2' fill='none'/>\n<text x='160' y='40' font-size='12' fill='#1A2332' text-anchor='middle'>A</text>\n<text x='48' y='194' font-size='12' fill='#1A2332' text-anchor='middle'>B</text>\n<text x='272' y='194' font-size='12' fill='#1A2332' text-anchor='middle'>C</text>\n<text x='160' y='198' font-size='12' fill='#1A2332' text-anchor='middle'>D</text>\n<text x='88' y='124' font-size='12' fill='#1A2332' text-anchor='middle'>E</text>\n<text x='232' y='124' font-size='12' fill='#1A2332' text-anchor='middle'>F</text>\n<text x='96' y='112' font-size='12' fill='#0F766E' text-anchor='middle'>10</text>\n<text x='224' y='112' font-size='12' fill='#0F766E' text-anchor='middle'>6</text>"
  },
  {
    id: "q-m8-94",
    knowledgePointId: "kp-m8-12",
    subject: "math",
    difficulty: "basic",
    stem: "在 △ABC 中，AD 是 ∠BAC 的平分线，DE ⊥ AB 于 E，DF ⊥ AC 于 F。若 DE = 4，则 DF = （　）",
    options: [
      "4",
      "无法确定",
      "2",
      "8"
    ],
    answerIndex: 0,
    explanation: "AD 是角平分线，DE ⊥ AB，DF ⊥ AC，由角平分线性质得 DF = DE = 4。",
    errorTypeHint: "concept",
    figure: "<line x1='160' y1='50' x2='60' y2='180' stroke='#1A2332' stroke-width='1.5' fill='none'/>\n<line x1='160' y1='50' x2='260' y2='180' stroke='#1A2332' stroke-width='1.5' fill='none'/>\n<line x1='60' y1='180' x2='260' y2='180' stroke='#1A2332' stroke-width='1.5' fill='none'/>\n<line x1='160' y1='50' x2='160' y2='180' stroke='#1A2332' stroke-width='1.5' fill='none'/>\n<line x1='160' y1='180' x2='97.1' y2='131.8' stroke='#1A2332' stroke-width='1.5' fill='none'/>\n<line x1='160' y1='180' x2='222.9' y2='131.8' stroke='#1A2332' stroke-width='1.5' fill='none'/>\n<path d='M103,136 L98,133 L95,138' stroke='#1A2332' stroke-width='1.2' fill='none'/>\n<path d='M217,136 L222,133 L225,138' stroke='#1A2332' stroke-width='1.2' fill='none'/>\n<text x='160' y='40' font-size='12' fill='#1A2332' text-anchor='middle'>A</text>\n<text x='48' y='194' font-size='12' fill='#1A2332' text-anchor='middle'>B</text>\n<text x='272' y='194' font-size='12' fill='#1A2332' text-anchor='middle'>C</text>\n<text x='160' y='198' font-size='12' fill='#1A2332' text-anchor='middle'>D</text>\n<text x='88' y='124' font-size='12' fill='#1A2332' text-anchor='middle'>E</text>\n<text x='232' y='124' font-size='12' fill='#1A2332' text-anchor='middle'>F</text>\n<text x='122' y='152' font-size='12' fill='#0F766E' text-anchor='middle'>4</text>"
  },
  {
    id: "q-m8-95",
    knowledgePointId: "kp-m8-12",
    subject: "math",
    difficulty: "advanced",
    stem: "角的平分线上的点到角的两边的距离（　）",
    options: [
      "相等",
      "不相等",
      "无法确定",
      "互为相反数"
    ],
    answerIndex: 0,
    explanation: "这是角平分线的性质定理：角的平分线上的点到角的两边的距离相等。",
    errorTypeHint: "concept"
  },
  {
    id: "q-m8-96",
    knowledgePointId: "kp-m8-12",
    subject: "math",
    difficulty: "challenge",
    stem: "在 △ABC 中，∠C = 90°，AD 是角平分线，BD = 3，DC = 2。若 DE ⊥ AB 于 E，则 DE = （　）",
    options: [
      "5",
      "2",
      "3",
      "2.5"
    ],
    answerIndex: 1,
    explanation: "AD 是角平分线，D 在角平分线上，DC ⊥ AC，DE ⊥ AB。由角平分线性质 DE = DC = 2。",
    errorTypeHint: "method",
    figure: "<line x1='80' y1='60' x2='80' y2='180' stroke='#1A2332' stroke-width='1.5' fill='none'/>\n<line x1='80' y1='180' x2='214' y2='180' stroke='#1A2332' stroke-width='1.5' fill='none'/>\n<line x1='80' y1='60' x2='214' y2='180' stroke='#1A2332' stroke-width='1.5' fill='none'/>\n<line x1='80' y1='60' x2='133.7' y2='180' stroke='#1A2332' stroke-width='1.5' fill='none'/>\n<line x1='133.7' y1='180' x2='169.6' y2='140.1' stroke='#1A2332' stroke-width='1.5' fill='none'/>\n<path d='M80,168 L92,168 L92,180' stroke='#1A2332' stroke-width='1.2' fill='none'/>\n<path d='M165,145 L170,141 L174,146' stroke='#1A2332' stroke-width='1.2' fill='none'/>\n<text x='68' y='54' font-size='12' fill='#1A2332' text-anchor='middle'>A</text>\n<text x='68' y='196' font-size='12' fill='#1A2332' text-anchor='middle'>C</text>\n<text x='226' y='196' font-size='12' fill='#1A2332' text-anchor='middle'>B</text>\n<text x='133' y='198' font-size='12' fill='#1A2332' text-anchor='middle'>D</text>\n<text x='178' y='136' font-size='12' fill='#1A2332' text-anchor='middle'>E</text>\n<text x='108' y='198' font-size='12' fill='#0F766E' text-anchor='middle'>2</text>\n<text x='176' y='198' font-size='12' fill='#0F766E' text-anchor='middle'>3</text>"
  },
  {
    id: "q-m8-97",
    knowledgePointId: "kp-m8-13",
    subject: "math",
    difficulty: "basic",
    stem: "下列图形中，是轴对称图形的是（　）",
    options: [
      "一般三角形",
      "等腰三角形",
      "平行四边形",
      "一般梯形"
    ],
    answerIndex: 1,
    explanation: "等腰三角形沿顶角平分线对折两旁重合，是轴对称图形。平行四边形是中心对称图形但不是轴对称图形。",
    errorTypeHint: "concept"
  },
  {
    id: "q-m8-98",
    knowledgePointId: "kp-m8-13",
    subject: "math",
    difficulty: "basic",
    stem: "成轴对称的两个图形的对应点连线与对称轴的关系是（　）",
    options: [
      "垂直",
      "垂直且平分",
      "平行",
      "相交但不一定垂直"
    ],
    answerIndex: 1,
    explanation: "轴对称的性质：对应点的连线被对称轴垂直平分。",
    errorTypeHint: "concept"
  },
  {
    id: "q-m8-99",
    knowledgePointId: "kp-m8-13",
    subject: "math",
    difficulty: "basic",
    stem: "点 A 与点 A' 关于直线 l 对称，若 AA' = 10 cm，则点 A 到 l 的距离是（　）",
    options: [
      "10 cm",
      "5 cm",
      "不确定",
      "20 cm"
    ],
    answerIndex: 1,
    explanation: "对称轴垂直平分 AA'，所以 A 到 l 的距离 = AA' ÷ 2 = 5 cm。",
    errorTypeHint: "calculation"
  },
  {
    id: "q-m8-100",
    knowledgePointId: "kp-m8-13",
    subject: "math",
    difficulty: "advanced",
    stem: "下列说法正确的是（　）",
    options: [
      "面积相等的两个图形成轴对称",
      "成轴对称的两个图形全等",
      "成轴对称的两个图形不一定全等",
      "全等的两个图形一定成轴对称"
    ],
    answerIndex: 1,
    explanation: "成轴对称的两个图形一定全等（能完全重合），但全等的图形不一定成轴对称（可能只是平移或旋转的关系）。",
    errorTypeHint: "concept"
  },
  {
    id: "q-m8-101",
    knowledgePointId: "kp-m8-13",
    subject: "math",
    difficulty: "advanced",
    stem: "一个轴对称图形的对称轴有 4 条，这个图形可能是（　）",
    options: [
      "长方形",
      "正三角形",
      "平行四边形",
      "正方形"
    ],
    answerIndex: 3,
    explanation: "正方形有 4 条对称轴（两条对角线、两组对边中点连线）。正三角形有 3 条，长方形有 2 条，平行四边形没有对称轴。",
    errorTypeHint: "concept"
  },
  {
    id: "q-m8-102",
    knowledgePointId: "kp-m8-14",
    subject: "math",
    difficulty: "basic",
    stem: "点 (3, −2) 关于 x 轴的对称点是（　）",
    options: [
      "(2, 3)",
      "(3, 2)",
      "(−3, 2)",
      "(−3, −2)"
    ],
    answerIndex: 1,
    explanation: "关于 x 轴对称：x 不变，y 变号。(3, −2) → (3, 2)。",
    errorTypeHint: "concept"
  },
  {
    id: "q-m8-103",
    knowledgePointId: "kp-m8-14",
    subject: "math",
    difficulty: "basic",
    stem: "点 (−4, 5) 关于 y 轴的对称点是（　）",
    options: [
      "(4, −5)",
      "(−4, −5)",
      "(5, −4)",
      "(4, 5)"
    ],
    answerIndex: 3,
    explanation: "关于 y 轴对称：y 不变，x 变号。(−4, 5) → (4, 5)。",
    errorTypeHint: "concept"
  },
  {
    id: "q-m8-104",
    knowledgePointId: "kp-m8-14",
    subject: "math",
    difficulty: "basic",
    stem: "点 (2, 3) 关于 x 轴的对称点是（　）",
    options: [
      "(−2, −3)",
      "(−2, 3)",
      "(2, −3)",
      "(3, 2)"
    ],
    answerIndex: 2,
    explanation: "关于 x 轴对称：x 不变，y 变号。(2, 3) → (2, −3)。",
    errorTypeHint: "concept"
  },
  {
    id: "q-m8-105",
    knowledgePointId: "kp-m8-14",
    subject: "math",
    difficulty: "advanced",
    stem: "点 P(a, b) 关于 x 轴对称后再关于 y 轴对称，所得点的坐标是（　）",
    options: [
      "(a, b)",
      "(−a, −b)",
      "(−a, b)",
      "(a, −b)"
    ],
    answerIndex: 1,
    explanation: "关于 x 轴：(a, b) → (a, −b)。再关于 y 轴：(a, −b) → (−a, −b)。相当于关于原点对称。",
    errorTypeHint: "method"
  },
  {
    id: "q-m8-106",
    knowledgePointId: "kp-m8-14",
    subject: "math",
    difficulty: "advanced",
    stem: "点 (m + 1, 2m − 3) 在 x 轴上，则它关于 y 轴的对称点是（　）",
    options: [
      "(5/2, 5/2)",
      "(0, 5/2)",
      "(−5/2, 0)",
      "(5/2, 0)"
    ],
    answerIndex: 2,
    explanation: "x 轴上 y = 0：2m − 3 = 0，m = 3/2。点为 (5/2, 0)。关于 y 轴对称：(−5/2, 0)。",
    errorTypeHint: "calculation"
  },
  {
    id: "q-m8-107",
    knowledgePointId: "kp-m8-15",
    subject: "math",
    difficulty: "basic",
    stem: "等腰三角形的一个底角是 50°，则顶角是（　）",
    options: [
      "100°",
      "80°",
      "50°",
      "65°"
    ],
    answerIndex: 1,
    explanation: "两个底角相等，各 50°。顶角 = 180° − 50° − 50° = 80°。",
    errorTypeHint: "calculation",
    figure: "<line x1='160' y1='60' x2='70' y2='180' stroke='#1A2332' stroke-width='1.5' fill='none'/>\n<line x1='160' y1='60' x2='250' y2='180' stroke='#1A2332' stroke-width='1.5' fill='none'/>\n<line x1='70' y1='180' x2='250' y2='180' stroke='#1A2332' stroke-width='1.5' fill='none'/>\n<path d='M84,180 A14,14 0 0,0 78.7,167.9' stroke='#1A2332' stroke-width='1.2' fill='none'/>\n<path d='M236,180 A14,14 0 0,1 241.3,167.9' stroke='#1A2332' stroke-width='1.2' fill='none'/>\n<text x='160' y='50' font-size='12' fill='#1A2332' text-anchor='middle'>A</text>\n<text x='58' y='194' font-size='12' fill='#1A2332' text-anchor='middle'>B</text>\n<text x='262' y='194' font-size='12' fill='#1A2332' text-anchor='middle'>C</text>\n<text x='88' y='164' font-size='12' fill='#0F766E' text-anchor='middle'>50°</text>\n<text x='232' y='164' font-size='12' fill='#0F766E' text-anchor='middle'>50°</text>"
  },
  {
    id: "q-m8-108",
    knowledgePointId: "kp-m8-15",
    subject: "math",
    difficulty: "basic",
    stem: "等腰三角形的顶角是 40°，则底角是（　）",
    options: [
      "40°",
      "70°",
      "50°",
      "80°"
    ],
    answerIndex: 1,
    explanation: "底角 = (180° − 40°) ÷ 2 = 70°。",
    errorTypeHint: "calculation",
    figure: "<line x1='160' y1='55' x2='112.1' y2='186.6' stroke='#1A2332' stroke-width='1.5' fill='none'/>\n<line x1='160' y1='55' x2='207.9' y2='186.6' stroke='#1A2332' stroke-width='1.5' fill='none'/>\n<line x1='112.1' y1='186.6' x2='207.9' y2='186.6' stroke='#1A2332' stroke-width='1.5' fill='none'/>\n<path d='M164.7,68.2 A14,14 0 0,1 155.3,68.2' stroke='#1A2332' stroke-width='1.2' fill='none'/>\n<text x='160' y='45' font-size='12' fill='#1A2332' text-anchor='middle'>A</text>\n<text x='100' y='200' font-size='12' fill='#1A2332' text-anchor='middle'>B</text>\n<text x='220' y='200' font-size='12' fill='#1A2332' text-anchor='middle'>C</text>\n<text x='160' y='90' font-size='12' fill='#0F766E' text-anchor='middle'>40°</text>"
  },
  {
    id: "q-m8-109",
    knowledgePointId: "kp-m8-15",
    subject: "math",
    difficulty: "basic",
    stem: "\"等边对等角\"的含义是（　）",
    options: [
      "直角三角形两锐角互余",
      "等腰三角形的两个底角相等",
      "等边三角形三个角相等",
      "等角对等边"
    ],
    answerIndex: 1,
    explanation: "等边对等角：等腰三角形中，相等的两条边所对的角相等（两个底角相等）。",
    errorTypeHint: "concept"
  },
  {
    id: "q-m8-110",
    knowledgePointId: "kp-m8-15",
    subject: "math",
    difficulty: "advanced",
    stem: "在 △ABC 中，AB = AC，∠A = 40°，则 ∠B = （　）",
    options: [
      "80°",
      "40°",
      "50°",
      "70°"
    ],
    answerIndex: 3,
    explanation: "等腰三角形 AB = AC，∠B = ∠C。∠B = (180° − 40°) ÷ 2 = 70°。",
    errorTypeHint: "calculation",
    figure: "<line x1='160' y1='55' x2='112.1' y2='186.6' stroke='#1A2332' stroke-width='1.5' fill='none'/>\n<line x1='160' y1='55' x2='207.9' y2='186.6' stroke='#1A2332' stroke-width='1.5' fill='none'/>\n<line x1='112.1' y1='186.6' x2='207.9' y2='186.6' stroke='#1A2332' stroke-width='1.5' fill='none'/>\n<path d='M164.7,68.2 A14,14 0 0,1 155.3,68.2' stroke='#1A2332' stroke-width='1.2' fill='none'/>\n<line x1='128' y1='120' x2='131' y2='123' stroke='#1A2332' stroke-width='1.5'/>\n<line x1='192' y1='120' x2='189' y2='123' stroke='#1A2332' stroke-width='1.5'/>\n<text x='160' y='45' font-size='12' fill='#1A2332' text-anchor='middle'>A</text>\n<text x='100' y='200' font-size='12' fill='#1A2332' text-anchor='middle'>B</text>\n<text x='220' y='200' font-size='12' fill='#1A2332' text-anchor='middle'>C</text>\n<text x='160' y='90' font-size='12' fill='#0F766E' text-anchor='middle'>40°</text>"
  },
  {
    id: "q-m8-111",
    knowledgePointId: "kp-m8-15",
    subject: "math",
    difficulty: "advanced",
    stem: "等腰三角形的两边长分别为 4 和 8，它的周长是（　）",
    options: [
      "12",
      "16 或 20",
      "20",
      "16"
    ],
    answerIndex: 2,
    explanation: "若腰为 4：4 + 4 = 8，不大于 8，不能组成三角形。若腰为 8：8 + 4 > 8 ✓，周长 = 8 + 8 + 4 = 20。",
    errorTypeHint: "method"
  },
  {
    id: "q-m8-112",
    knowledgePointId: "kp-m8-16",
    subject: "math",
    difficulty: "basic",
    stem: "等边三角形的每个内角是（　）",
    options: [
      "90°",
      "45°",
      "120°",
      "60°"
    ],
    answerIndex: 3,
    explanation: "等边三角形三个角相等，每个角 = 180° ÷ 3 = 60°。",
    errorTypeHint: "concept"
  },
  {
    id: "q-m8-113",
    knowledgePointId: "kp-m8-16",
    subject: "math",
    difficulty: "basic",
    stem: "有一个角是 60° 的等腰三角形是（　）",
    options: [
      "钝角三角形",
      "直角三角形",
      "等边三角形",
      "无法确定"
    ],
    answerIndex: 2,
    explanation: "有一个角是 60° 的等腰三角形一定是等边三角形。若顶角 60°，则底角各 60°；若底角 60°，则另一底角也是 60°，顶角 60°。",
    errorTypeHint: "concept"
  },
  {
    id: "q-m8-114",
    knowledgePointId: "kp-m8-16",
    subject: "math",
    difficulty: "basic",
    stem: "等边三角形有（　）条对称轴",
    options: [
      "4",
      "1",
      "2",
      "3"
    ],
    answerIndex: 3,
    explanation: "等边三角形有 3 条对称轴（三条角平分线/中线/高所在直线）。",
    errorTypeHint: "concept"
  },
  {
    id: "q-m8-115",
    knowledgePointId: "kp-m8-16",
    subject: "math",
    difficulty: "advanced",
    stem: "在 △ABC 中，∠A = ∠B = 60°，则 △ABC 是（　）",
    options: [
      "无法确定",
      "等边三角形",
      "直角三角形",
      "等腰三角形"
    ],
    answerIndex: 1,
    explanation: "∠C = 180° − 60° − 60° = 60°，三个角都是 60°，所以是等边三角形。",
    errorTypeHint: "concept"
  },
  {
    id: "q-m8-116",
    knowledgePointId: "kp-m8-16",
    subject: "math",
    difficulty: "advanced",
    stem: "等边三角形的边长为 6 cm，则它的高是（　）",
    options: [
      "3√3 cm",
      "3 cm",
      "3√2 cm",
      "6√3 cm"
    ],
    answerIndex: 0,
    explanation: "高 = 边长 × (√3/2) = 6 × (√3/2) = 3√3 cm。也可用勾股定理：高 = √(6² − 3²) = √27 = 3√3。",
    errorTypeHint: "calculation",
    figure: "<line x1='160' y1='50' x2='85' y2='180' stroke='#1A2332' stroke-width='1.5' fill='none'/>\n<line x1='160' y1='50' x2='235' y2='180' stroke='#1A2332' stroke-width='1.5' fill='none'/>\n<line x1='85' y1='180' x2='235' y2='180' stroke='#1A2332' stroke-width='1.5' fill='none'/>\n<line x1='113' y1='123' x2='116' y2='120' stroke='#1A2332' stroke-width='1.5'/>\n<line x1='207' y1='123' x2='204' y2='120' stroke='#1A2332' stroke-width='1.5'/>\n<line x1='113' y1='120' x2='116' y2='117' stroke='#1A2332' stroke-width='1.5'/>\n<line x1='207' y1='120' x2='204' y2='117' stroke='#1A2332' stroke-width='1.5'/>\n<line x1='113' y1='117' x2='116' y2='114' stroke='#1A2332' stroke-width='1.5'/>\n<line x1='207' y1='117' x2='204' y2='114' stroke='#1A2332' stroke-width='1.5'/>\n<text x='160' y='40' font-size='12' fill='#1A2332' text-anchor='middle'>A</text>\n<text x='73' y='194' font-size='12' fill='#1A2332' text-anchor='middle'>B</text>\n<text x='247' y='194' font-size='12' fill='#1A2332' text-anchor='middle'>C</text>\n<text x='160' y='198' font-size='12' fill='#0F766E' text-anchor='middle'>6 cm</text>"
  },
  {
    id: "q-m8-117",
    knowledgePointId: "kp-m8-17",
    subject: "math",
    difficulty: "basic",
    stem: "\"将军饮马\"问题的核心思想是（　）",
    options: [
      "平行线性质",
      "三角形内角和",
      "轴对称 + 两点之间线段最短",
      "勾股定理"
    ],
    answerIndex: 2,
    explanation: "通过作对称点把折线路径转化为直线路径，再利用\"两点之间线段最短\"求最小值。",
    errorTypeHint: "concept"
  },
  {
    id: "q-m8-118",
    knowledgePointId: "kp-m8-17",
    subject: "math",
    difficulty: "basic",
    stem: "在直线 l 上找一点 P，使 PA + PB 最小（A、B 在 l 同侧），方法是（　）",
    options: [
      "连接 AB 与 l 的交点",
      "过 A 作 l 的垂线",
      "作 A 关于 l 的对称点 A'，连接 A'B 与 l 的交点",
      "取 AB 的中点"
    ],
    answerIndex: 2,
    explanation: "作 A 关于 l 的对称点 A'，PA = PA'，所以 PA + PB = PA' + PB = A'B（直线最短），交点即为 P。",
    errorTypeHint: "method"
  },
  {
    id: "q-m8-119",
    knowledgePointId: "kp-m8-17",
    subject: "math",
    difficulty: "basic",
    stem: "若 A、B 在直线 l 的异侧，要使 PA + PB 最小（P 在 l 上），方法是（　）",
    options: [
      "取 AB 的中点",
      "连接 AB 与 l 的交点即为 P",
      "过 A 作 l 的垂线",
      "作 A 关于 l 的对称点再连接"
    ],
    answerIndex: 1,
    explanation: "点 A、B 在异侧时，直接连接 AB 与 l 的交点即为所求，因为 AB 本身就是最短路径。",
    errorTypeHint: "method"
  },
  {
    id: "q-m8-120",
    knowledgePointId: "kp-m8-17",
    subject: "math",
    difficulty: "advanced",
    stem: "在直线 l 同侧有 A、B 两点，PA + PB 的最小值为 10 cm。则 A'B = （　）（A' 是 A 关于 l 的对称点）",
    options: [
      "不确定",
      "10 cm",
      "5 cm",
      "20 cm"
    ],
    answerIndex: 1,
    explanation: "PA + PB 的最小值 = A'B = 10 cm。这是将军饮马问题的直接应用。",
    errorTypeHint: "concept",
    figure: "<line x1='30' y1='155' x2='290' y2='155' stroke='#1A2332' stroke-width='1.5' fill='none'/>\n<line x1='90' y1='115' x2='230' y2='115' stroke='#1A2332' stroke-width='1.5' fill='none' stroke-dasharray='4 3'/>\n<line x1='90' y1='115' x2='90' y2='195' stroke='#1A2332' stroke-width='1.5' fill='none' stroke-dasharray='4 3'/>\n<line x1='90' y1='195' x2='230' y2='115' stroke='#1A2332' stroke-width='1.5' fill='none' stroke-dasharray='4 3'/>\n<line x1='90' y1='155' x2='90' y2='148' stroke='#1A2332' stroke-width='1.5'/>\n<line x1='90' y1='155' x2='97' y2='155' stroke='#1A2332' stroke-width='1.5'/>\n<text x='30' y='148' font-size='12' fill='#1A2332' text-anchor='middle'>l</text>\n<text x='78' y='110' font-size='12' fill='#1A2332' text-anchor='middle'>A</text>\n<text x='242' y='110' font-size='12' fill='#1A2332' text-anchor='middle'>B</text>\n<text x='78' y='206' font-size='12' fill='#1A2332' text-anchor='middle'>A′</text>\n<text x='162' y='148' font-size='12' fill='#1A2332' text-anchor='middle'>P</text>"
  },
  {
    id: "q-m8-121",
    knowledgePointId: "kp-m8-17",
    subject: "math",
    difficulty: "challenge",
    stem: "在直线 l 的同侧有两个村庄 A、B，在 l 上建两个水站 P、Q，求 PA + PQ + QB 的最小值，方法是（　）",
    options: [
      "直接连接 AB",
      "作 A 关于 l 的对称点 A'，连接 A'B",
      "在 l 上取中点",
      "分别作 A、B 关于 l 的对称点，连接"
    ],
    answerIndex: 1,
    explanation: "当 P、Q 重合时，PA + PQ + QB = PA + PB。作 A 关于 l 的对称点 A'，则 PA = PA'，PA + PB = PA' + PB ≥ A'B（两点之间线段最短），故最小值为 A'B，此时 P、Q 重合于 A'B 与 l 的交点。",
    errorTypeHint: "method"
  },
  {
    id: "q-m8-122",
    knowledgePointId: "kp-m8-18",
    subject: "math",
    difficulty: "basic",
    stem: "a³ × a⁵ = （　）",
    options: [
      "a²",
      "a⁸ˣ",
      "a⁸",
      "a¹⁵"
    ],
    answerIndex: 2,
    explanation: "同底数幂乘法：底数不变，指数相加。a³ × a⁵ = a³⁺⁵ = a⁸。",
    errorTypeHint: "concept"
  },
  {
    id: "q-m8-123",
    knowledgePointId: "kp-m8-18",
    subject: "math",
    difficulty: "basic",
    stem: "x² × x⁴ × x = （　）",
    options: [
      "x⁸",
      "x⁷",
      "x⁶",
      "x⁵"
    ],
    answerIndex: 1,
    explanation: "指数相加：2 + 4 + 1 = 7，所以 x² × x⁴ × x = x⁷。",
    errorTypeHint: "calculation"
  },
  {
    id: "q-m8-124",
    knowledgePointId: "kp-m8-18",
    subject: "math",
    difficulty: "basic",
    stem: "同底数幂相乘，底数不变，指数（　）",
    options: [
      "相乘",
      "相加",
      "相减",
      "不变"
    ],
    answerIndex: 1,
    explanation: "同底数幂的乘法法则：aᵐ × aⁿ = aᵐ⁺ⁿ，底数不变，指数相加。",
    errorTypeHint: "concept"
  },
  {
    id: "q-m8-125",
    knowledgePointId: "kp-m8-18",
    subject: "math",
    difficulty: "advanced",
    stem: "若 aᵐ × a³ = a¹⁰，则 m = （　）",
    options: [
      "13",
      "7",
      "3",
      "10"
    ],
    answerIndex: 1,
    explanation: "aᵐ⁺³ = a¹⁰，所以 m + 3 = 10，m = 7。",
    errorTypeHint: "calculation"
  },
  {
    id: "q-m8-126",
    knowledgePointId: "kp-m8-18",
    subject: "math",
    difficulty: "advanced",
    stem: "计算：(−x)² × (−x)³ = （　）",
    options: [
      "−x⁶",
      "−x⁵",
      "x⁶",
      "x⁵"
    ],
    answerIndex: 1,
    explanation: "(−x)² = x²，(−x)³ = −x³。x² × (−x³) = −x⁵。或直接：(−x)²⁺³ = (−x)⁵ = −x⁵。",
    errorTypeHint: "calculation"
  },
  {
    id: "q-m8-127",
    knowledgePointId: "kp-m8-19",
    subject: "math",
    difficulty: "basic",
    stem: "(a²)³ = （　）",
    options: [
      "a⁶",
      "a⁸",
      "a⁵",
      "a⁹"
    ],
    answerIndex: 0,
    explanation: "幂的乘方：底数不变，指数相乘。(a²)³ = a²ˣ³ = a⁶。",
    errorTypeHint: "concept"
  },
  {
    id: "q-m8-128",
    knowledgePointId: "kp-m8-19",
    subject: "math",
    difficulty: "basic",
    stem: "(2x)³ = （　）",
    options: [
      "6x³",
      "8x",
      "8x³",
      "2x³"
    ],
    answerIndex: 2,
    explanation: "积的乘方：(2x)³ = 2³ × x³ = 8x³。",
    errorTypeHint: "calculation"
  },
  {
    id: "q-m8-129",
    knowledgePointId: "kp-m8-19",
    subject: "math",
    difficulty: "basic",
    stem: "幂的乘方，底数不变，指数（　）",
    options: [
      "相乘",
      "相减",
      "相加",
      "不变"
    ],
    answerIndex: 0,
    explanation: "(aᵐ)ⁿ = aᵐⁿ，幂的乘方，底数不变，指数相乘。",
    errorTypeHint: "concept"
  },
  {
    id: "q-m8-130",
    knowledgePointId: "kp-m8-19",
    subject: "math",
    difficulty: "advanced",
    stem: "计算：(x²y³)² = （　）",
    options: [
      "x⁴y⁵",
      "x²y⁶",
      "x⁴y⁶",
      "x⁴y⁹"
    ],
    answerIndex: 2,
    explanation: "积的乘方再幂的乘方：(x²)² × (y³)² = x⁴y⁶。",
    errorTypeHint: "calculation"
  },
  {
    id: "q-m8-131",
    knowledgePointId: "kp-m8-19",
    subject: "math",
    difficulty: "advanced",
    stem: "若 (aᵐ)² = a¹⁰，则 m = （　）",
    options: [
      "8",
      "12",
      "5",
      "20"
    ],
    answerIndex: 2,
    explanation: "2m = 10，m = 5。",
    errorTypeHint: "calculation"
  },
  {
    id: "q-m8-132",
    knowledgePointId: "kp-m8-20",
    subject: "math",
    difficulty: "basic",
    stem: "3x² × 2x³ = （　）",
    options: [
      "6x⁵",
      "5x⁶",
      "5x⁵",
      "6x⁶"
    ],
    answerIndex: 0,
    explanation: "系数相乘 3 × 2 = 6，同底数幂指数相加 x²⁺³ = x⁵，所以 6x⁵。",
    errorTypeHint: "calculation"
  },
  {
    id: "q-m8-133",
    knowledgePointId: "kp-m8-20",
    subject: "math",
    difficulty: "basic",
    stem: "x(x − 3) = （　）",
    options: [
      "x² − 3",
      "x − 3x",
      "x² − 3x",
      "x² + 3x"
    ],
    answerIndex: 2,
    explanation: "单项式乘多项式：x × x + x × (−3) = x² − 3x。",
    errorTypeHint: "calculation"
  },
  {
    id: "q-m8-134",
    knowledgePointId: "kp-m8-20",
    subject: "math",
    difficulty: "basic",
    stem: "(x + 2)(x + 3) = （　）",
    options: [
      "x² + 5x − 6",
      "x² − 5x + 6",
      "x² + 5x + 6",
      "x² + 6x + 5"
    ],
    answerIndex: 2,
    explanation: "展开：x² + 3x + 2x + 6 = x² + 5x + 6。",
    errorTypeHint: "calculation"
  },
  {
    id: "q-m8-135",
    knowledgePointId: "kp-m8-20",
    subject: "math",
    difficulty: "advanced",
    stem: "(x − 4)(x + 5) = （　）",
    options: [
      "x² − x − 20",
      "x² + 9x − 20",
      "x² + x − 20",
      "x² + x + 20"
    ],
    answerIndex: 2,
    explanation: "展开：x² + 5x − 4x − 20 = x² + x − 20。",
    errorTypeHint: "calculation"
  },
  {
    id: "q-m8-136",
    knowledgePointId: "kp-m8-20",
    subject: "math",
    difficulty: "advanced",
    stem: "若 (x + 3)(x + a) = x² + 8x + 15，则 a = （　）",
    options: [
      "15",
      "8",
      "3",
      "5"
    ],
    answerIndex: 3,
    explanation: "展开：x² + (3 + a)x + 3a = x² + 8x + 15。比较系数：3 + a = 8，a = 5。检验 3a = 15 ✓。",
    errorTypeHint: "method"
  },
  {
    id: "q-m8-137",
    knowledgePointId: "kp-m8-21",
    subject: "math",
    difficulty: "basic",
    stem: "(a + b)(a − b) = （　）",
    options: [
      "a² − b²",
      "a² + 2ab + b²",
      "a² + b²",
      "a² − 2ab + b²"
    ],
    answerIndex: 0,
    explanation: "平方差公式：(a + b)(a − b) = a² − b²。",
    errorTypeHint: "concept"
  },
  {
    id: "q-m8-138",
    knowledgePointId: "kp-m8-21",
    subject: "math",
    difficulty: "basic",
    stem: "(x + 3)² = （　）",
    options: [
      "x² + 3x + 9",
      "x² + 6x + 9",
      "x² + 6x + 3",
      "x² + 9"
    ],
    answerIndex: 1,
    explanation: "完全平方公式：(x + 3)² = x² + 2 × 3 × x + 3² = x² + 6x + 9。",
    errorTypeHint: "calculation"
  },
  {
    id: "q-m8-139",
    knowledgePointId: "kp-m8-21",
    subject: "math",
    difficulty: "basic",
    stem: "(x − 5)² = （　）",
    options: [
      "x² − 10x + 25",
      "x² − 25",
      "x² + 10x + 25",
      "x² − 5x + 25"
    ],
    answerIndex: 0,
    explanation: "(x − 5)² = x² − 2 × 5 × x + 25 = x² − 10x + 25。",
    errorTypeHint: "calculation"
  },
  {
    id: "q-m8-140",
    knowledgePointId: "kp-m8-21",
    subject: "math",
    difficulty: "advanced",
    stem: "用平方差公式计算 99 × 101 = （　）",
    options: [
      "9999",
      "10000",
      "9998",
      "9899"
    ],
    answerIndex: 0,
    explanation: "99 × 101 = (100 − 1)(100 + 1) = 100² − 1² = 10000 − 1 = 9999。",
    errorTypeHint: "calculation"
  },
  {
    id: "q-m8-141",
    knowledgePointId: "kp-m8-21",
    subject: "math",
    difficulty: "advanced",
    stem: "若 x + 1/x = 3，则 x² + 1/x² = （　）",
    options: [
      "9",
      "5",
      "7",
      "11"
    ],
    answerIndex: 2,
    explanation: "(x + 1/x)² = x² + 2 + 1/x² = 9，所以 x² + 1/x² = 9 − 2 = 7。",
    errorTypeHint: "method"
  },
  {
    id: "q-m8-142",
    knowledgePointId: "kp-m8-22",
    subject: "math",
    difficulty: "basic",
    stem: "分解因式 6x² + 9x = （　）",
    options: [
      "3(2x² + 3x)",
      "x(6x + 9)",
      "3x(2x − 3)",
      "3x(2x + 3)"
    ],
    answerIndex: 3,
    explanation: "公因式为 3x：6x² + 9x = 3x(2x + 3)。",
    errorTypeHint: "calculation"
  },
  {
    id: "q-m8-143",
    knowledgePointId: "kp-m8-22",
    subject: "math",
    difficulty: "basic",
    stem: "分解因式 ma + mb + mc = （　）",
    options: [
      "m + a + b + c",
      "m(a + b + c)",
      "a(m + m + m)",
      "m(a + b)"
    ],
    answerIndex: 1,
    explanation: "提公因式 m：ma + mb + mc = m(a + b + c)。",
    errorTypeHint: "concept"
  },
  {
    id: "q-m8-144",
    knowledgePointId: "kp-m8-22",
    subject: "math",
    difficulty: "basic",
    stem: "下列因式分解正确的是（　）",
    options: [
      "x² + x = x²(1 + x)",
      "x² + x = (x + 1)²",
      "x² + x = x(x + x)",
      "x² + x = x(x + 1)"
    ],
    answerIndex: 3,
    explanation: "x² + x = x(x + 1)。提公因式 x，括号内为 x + 1。",
    errorTypeHint: "concept"
  },
  {
    id: "q-m8-145",
    knowledgePointId: "kp-m8-22",
    subject: "math",
    difficulty: "advanced",
    stem: "分解因式 12a²b − 6ab² = （　）",
    options: [
      "12ab(a − b)",
      "6ab(2a + b)",
      "ab(12a − 6b)",
      "6ab(2a − b)"
    ],
    answerIndex: 3,
    explanation: "公因式为 6ab：12a²b − 6ab² = 6ab(2a − b)。",
    errorTypeHint: "calculation"
  },
  {
    id: "q-m8-146",
    knowledgePointId: "kp-m8-22",
    subject: "math",
    difficulty: "advanced",
    stem: "分解因式 −x² + xy = （　）",
    options: [
      "x(y − x)",
      "−x(y + x)",
      "x(x + y)",
      "x(x − y)"
    ],
    answerIndex: 0,
    explanation: "−x² + xy = x(−x + y) = x(y − x)。也可提取负号写成 −x(x − y)，但选项中只有 A 正确。",
    errorTypeHint: "calculation"
  },
  {
    id: "q-m8-147",
    knowledgePointId: "kp-m8-23",
    subject: "math",
    difficulty: "basic",
    stem: "分解因式 x² − 4 = （　）",
    options: [
      "(x + 2)²",
      "(x − 2)²",
      "(x + 2)(x − 2)",
      "(x + 4)(x − 4)"
    ],
    answerIndex: 2,
    explanation: "平方差公式：x² − 4 = x² − 2² = (x + 2)(x − 2)。",
    errorTypeHint: "concept"
  },
  {
    id: "q-m8-148",
    knowledgePointId: "kp-m8-23",
    subject: "math",
    difficulty: "basic",
    stem: "分解因式 x² + 6x + 9 = （　）",
    options: [
      "(x − 3)²",
      "(x + 9)²",
      "(x + 3)(x − 3)",
      "(x + 3)²"
    ],
    answerIndex: 3,
    explanation: "完全平方公式：x² + 6x + 9 = x² + 2 × 3 × x + 3² = (x + 3)²。",
    errorTypeHint: "concept"
  },
  {
    id: "q-m8-149",
    knowledgePointId: "kp-m8-23",
    subject: "math",
    difficulty: "basic",
    stem: "分解因式 x² − 6x + 9 = （　）",
    options: [
      "(x − 3)²",
      "(x − 3)(x + 3)",
      "(x + 3)²",
      "(x − 9)²"
    ],
    answerIndex: 0,
    explanation: "完全平方公式：x² − 6x + 9 = (x − 3)²。",
    errorTypeHint: "concept"
  },
  {
    id: "q-m8-150",
    knowledgePointId: "kp-m8-23",
    subject: "math",
    difficulty: "advanced",
    stem: "分解因式 x⁴ − 1 = （　）",
    options: [
      "(x² + 1)(x + 1)(x − 1)",
      "(x − 1)⁴",
      "(x² + 1)(x² − 1)",
      "(x + 1)⁴"
    ],
    answerIndex: 0,
    explanation: "x⁴ − 1 = (x² + 1)(x² − 1) = (x² + 1)(x + 1)(x − 1)。要分解彻底，(x² − 1) 还能继续分解。",
    errorTypeHint: "method"
  },
  {
    id: "q-m8-151",
    knowledgePointId: "kp-m8-23",
    subject: "math",
    difficulty: "advanced",
    stem: "分解因式 ax² − a = （　）",
    options: [
      "a(x + 1)(x − 1)",
      "a(x² − 1)",
      "a(x − 1)²",
      "(ax + 1)(ax − 1)"
    ],
    answerIndex: 0,
    explanation: "ax² − a = a(x² − 1) = a(x + 1)(x − 1)。先提公因式再用平方差公式，要分解彻底。",
    errorTypeHint: "method"
  },
  {
    id: "q-m8-152",
    knowledgePointId: "kp-m8-24",
    subject: "math",
    difficulty: "basic",
    stem: "下列各式中，是分式的是（　）",
    options: [
      "2/x",
      "π/3",
      "x/2",
      "x + 1"
    ],
    answerIndex: 0,
    explanation: "分式的分母必须含字母。2/x 的分母 x 是字母，是分式。x/2 分母是常数，π/3 中 π 是常数，都不是分式。",
    errorTypeHint: "concept"
  },
  {
    id: "q-m8-153",
    knowledgePointId: "kp-m8-24",
    subject: "math",
    difficulty: "basic",
    stem: "分式 (x + 1)/(x − 2) 有意义的条件是（　）",
    options: [
      "x ≠ ±2",
      "x ≠ 2",
      "x ≠ 0",
      "x ≠ −1"
    ],
    answerIndex: 1,
    explanation: "分式有意义的条件是分母不为 0：x − 2 ≠ 0，即 x ≠ 2。",
    errorTypeHint: "concept"
  },
  {
    id: "q-m8-154",
    knowledgePointId: "kp-m8-24",
    subject: "math",
    difficulty: "basic",
    stem: "当 x = （　）时，分式 (x − 3)/(x + 1) 的值为 0",
    options: [
      "1",
      "3",
      "−1",
      "0"
    ],
    answerIndex: 1,
    explanation: "分式值为 0 的条件：分子 = 0 且分母 ≠ 0。x − 3 = 0 得 x = 3，此时分母 = 4 ≠ 0 ✓。",
    errorTypeHint: "concept"
  },
  {
    id: "q-m8-155",
    knowledgePointId: "kp-m8-24",
    subject: "math",
    difficulty: "advanced",
    stem: "若分式 (x² − 4)/(x + 2) 的值为 0，则 x = （　）",
    options: [
      "0",
      "2",
      "±2",
      "−2"
    ],
    answerIndex: 1,
    explanation: "分子 = 0：x² − 4 = 0，x = ±2。分母 ≠ 0：x ≠ −2。所以 x = 2。",
    errorTypeHint: "method"
  },
  {
    id: "q-m8-156",
    knowledgePointId: "kp-m8-24",
    subject: "math",
    difficulty: "advanced",
    stem: "要使分式 (x − 1)/(x² − 9) 有意义，x 不能取的值是（　）",
    options: [
      "±3",
      "0",
      "±3 和 1",
      "1"
    ],
    answerIndex: 0,
    explanation: "x² − 9 ≠ 0，即 x ≠ ±3。分子 x − 1 = 0 不影响有意义性。",
    errorTypeHint: "concept"
  },
  {
    id: "q-m8-157",
    knowledgePointId: "kp-m8-24",
    subject: "math",
    difficulty: "basic",
    stem: "下列各式中，属于分式的是（　）",
    options: [
      "1/a",
      "a/2",
      "(a + b)/3",
      "a + b"
    ],
    answerIndex: 0,
    explanation: "1/a 的分母含字母 a，是分式。a/2、(a + b)/3 的分母都是常数，是整式。",
    errorTypeHint: "concept"
  },
  {
    id: "q-m8-158",
    knowledgePointId: "kp-m8-24",
    subject: "math",
    difficulty: "challenge",
    stem: "若分式 (|x| − 1)/(x + 1) 的值为 0，则 x = （　）",
    options: [
      "±1",
      "1",
      "−1",
      "0"
    ],
    answerIndex: 1,
    explanation: "分子 = 0：|x| = 1，x = ±1。分母 ≠ 0：x ≠ −1。所以 x = 1。",
    errorTypeHint: "method"
  },
  {
    id: "q-m8-159",
    knowledgePointId: "kp-m8-24",
    subject: "math",
    difficulty: "challenge",
    stem: "若分式 x/(x² + 1) 有意义，则 x 的取值范围是（　）",
    options: [
      "x ≠ 0",
      "全体实数",
      "x > 0",
      "x ≠ ±1"
    ],
    answerIndex: 1,
    explanation: "x² + 1 ≥ 1 > 0 对任意实数 x 都成立，所以分母永远不为 0，x 可取全体实数。",
    errorTypeHint: "concept"
  },
  {
    id: "q-m8-160",
    knowledgePointId: "kp-m8-25",
    subject: "math",
    difficulty: "basic",
    stem: "分式的基本性质是（　）",
    options: [
      "分子分母同乘同一个整式，值不变",
      "分子分母互换位置，值不变",
      "分子分母同加同一个整式，值不变",
      "分子分母同乘（除以）同一个不为 0 的整式，值不变"
    ],
    answerIndex: 3,
    explanation: "分式基本性质：分子分母同乘（或除以）一个不等于 0 的整式，分式的值不变。关键是\"不为 0\"。",
    errorTypeHint: "concept"
  },
  {
    id: "q-m8-161",
    knowledgePointId: "kp-m8-25",
    subject: "math",
    difficulty: "basic",
    stem: "化简 (x² − 4)/(x + 2) = （　）",
    options: [
      "x − 2",
      "x² − 2",
      "x + 2",
      "x − 4"
    ],
    answerIndex: 0,
    explanation: "分子分解：x² − 4 = (x + 2)(x − 2)。约去公因式 (x + 2)：得 x − 2（x ≠ −2）。",
    errorTypeHint: "calculation"
  },
  {
    id: "q-m8-162",
    knowledgePointId: "kp-m8-25",
    subject: "math",
    difficulty: "basic",
    stem: "化简 ab/bc = （　）",
    options: [
      "a/b",
      "b/c",
      "ab/c",
      "a/c"
    ],
    answerIndex: 3,
    explanation: "约去公因式 b：ab/(bc) = a/c（b ≠ 0）。",
    errorTypeHint: "calculation"
  },
  {
    id: "q-m8-163",
    knowledgePointId: "kp-m8-25",
    subject: "math",
    difficulty: "advanced",
    stem: "化简 (x² − 2x + 1)/(x² − 1) = （　）",
    options: [
      "(x − 1)/(x + 1)",
      "1",
      "(x − 1)²",
      "(x + 1)/(x − 1)"
    ],
    answerIndex: 0,
    explanation: "分子 = (x − 1)²，分母 = (x + 1)(x − 1)。约去 (x − 1)：得 (x − 1)/(x + 1)。",
    errorTypeHint: "calculation"
  },
  {
    id: "q-m8-164",
    knowledgePointId: "kp-m8-25",
    subject: "math",
    difficulty: "advanced",
    stem: "若 a/b = 2，则 (a + b)/b = （　）",
    options: [
      "1/2",
      "3",
      "2",
      "4"
    ],
    answerIndex: 1,
    explanation: "(a + b)/b = a/b + b/b = 2 + 1 = 3。或令 a = 2b，则 (2b + b)/b = 3b/b = 3。",
    errorTypeHint: "method"
  },
  {
    id: "q-m8-165",
    knowledgePointId: "kp-m8-25",
    subject: "math",
    difficulty: "basic",
    stem: "在分式 A/B = (A×C)/(B×C) 中，C 满足的条件是（　）",
    options: [
      "C = 1",
      "C > 0",
      "C 是任意整式",
      "C ≠ 0"
    ],
    answerIndex: 3,
    explanation: "分式基本性质要求 C ≠ 0（同乘或除以的整式不能为 0，否则分母可能变为 0）。",
    errorTypeHint: "concept"
  },
  {
    id: "q-m8-166",
    knowledgePointId: "kp-m8-25",
    subject: "math",
    difficulty: "challenge",
    stem: "化简 (a² − b²)/(a² + 2ab + b²) = （　）",
    options: [
      "(a − b)²/(a + b)²",
      "1",
      "(a + b)/(a − b)",
      "(a − b)/(a + b)"
    ],
    answerIndex: 3,
    explanation: "分子 = (a + b)(a − b)，分母 = (a + b)²。约去 (a + b)：得 (a − b)/(a + b)。",
    errorTypeHint: "calculation"
  },
  {
    id: "q-m8-167",
    knowledgePointId: "kp-m8-25",
    subject: "math",
    difficulty: "challenge",
    stem: "若 x/y = 3，则 (2x − y)/(x + y) = （　）",
    options: [
      "4/5",
      "5/4",
      "1",
      "3/2"
    ],
    answerIndex: 1,
    explanation: "令 x = 3y。(2 × 3y − y)/(3y + y) = 5y/4y = 5/4。",
    errorTypeHint: "method"
  },
  {
    id: "q-m8-168",
    knowledgePointId: "kp-m8-26",
    subject: "math",
    difficulty: "basic",
    stem: "1/a + 2/a = （　）",
    options: [
      "3/a²",
      "2/a²",
      "3/2a",
      "3/a"
    ],
    answerIndex: 3,
    explanation: "同分母分式加减，分子相加减：1/a + 2/a = 3/a。",
    errorTypeHint: "calculation"
  },
  {
    id: "q-m8-169",
    knowledgePointId: "kp-m8-26",
    subject: "math",
    difficulty: "basic",
    stem: "(a/b) × (c/d) = （　）",
    options: [
      "ad/bc",
      "(a + c)/(b + d)",
      "ac/bd",
      "bc/ad"
    ],
    answerIndex: 2,
    explanation: "分式乘法：分子乘分子，分母乘分母。(a/b) × (c/d) = ac/(bd)。",
    errorTypeHint: "concept"
  },
  {
    id: "q-m8-170",
    knowledgePointId: "kp-m8-26",
    subject: "math",
    difficulty: "basic",
    stem: "(a/b) ÷ (c/d) = （　）",
    options: [
      "ac/bd",
      "(a/b) × (d/c)",
      "bc/ad",
      "(a/b) × (c/d)"
    ],
    answerIndex: 1,
    explanation: "分式除法：除以一个分式等于乘以它的倒数。(a/b) ÷ (c/d) = (a/b) × (d/c)。",
    errorTypeHint: "concept"
  },
  {
    id: "q-m8-171",
    knowledgePointId: "kp-m8-26",
    subject: "math",
    difficulty: "advanced",
    stem: "1/(x − 1) − 1/(x + 1) = （　）",
    options: [
      "2/(x² − 1)",
      "−2/(x² − 1)",
      "2/(x − 1)",
      "0"
    ],
    answerIndex: 0,
    explanation: "通分：(x + 1)/[(x − 1)(x + 1)] − (x − 1)/[(x − 1)(x + 1)] = 2/[(x − 1)(x + 1)] = 2/(x² − 1)。",
    errorTypeHint: "calculation"
  },
  {
    id: "q-m8-172",
    knowledgePointId: "kp-m8-26",
    subject: "math",
    difficulty: "advanced",
    stem: "计算 (x²/y) ÷ (x/y²) = （　）",
    options: [
      "y/x",
      "x²y²",
      "x/y",
      "xy"
    ],
    answerIndex: 3,
    explanation: "(x²/y) ÷ (x/y²) = (x²/y) × (y²/x) = x²y²/(xy) = xy。",
    errorTypeHint: "calculation"
  },
  {
    id: "q-m8-173",
    knowledgePointId: "kp-m8-26",
    subject: "math",
    difficulty: "basic",
    stem: "异分母分式加减法的关键步骤是（　）",
    options: [
      "约分",
      "通分",
      "去分母",
      "分解因式"
    ],
    answerIndex: 1,
    explanation: "异分母分式加减要先通分（化为同分母），再按同分母法则加减。",
    errorTypeHint: "concept"
  },
  {
    id: "q-m8-174",
    knowledgePointId: "kp-m8-26",
    subject: "math",
    difficulty: "challenge",
    stem: "计算 (1 + 1/(x − 1)) ÷ (1 − 1/(x + 1)) = （　）",
    options: [
      "x/(x − 1)",
      "x(x − 1)/(x + 1)²",
      "(x + 1)/(x − 1)",
      "x(x + 1)/(x − 1)²"
    ],
    answerIndex: 2,
    explanation: "1 + 1/(x − 1) = x/(x − 1)；1 − 1/(x + 1) = x/(x + 1)。相除：[x/(x − 1)] × [(x + 1)/x] = (x + 1)/(x − 1)。",
    errorTypeHint: "method"
  },
  {
    id: "q-m8-175",
    knowledgePointId: "kp-m8-26",
    subject: "math",
    difficulty: "challenge",
    stem: "化简 (a/(a − b) + b/(b − a)) = （　）",
    options: [
      "−1",
      "0",
      "(a + b)/(a − b)",
      "1"
    ],
    answerIndex: 3,
    explanation: "b/(b − a) = −b/(a − b)。原式 = a/(a − b) − b/(a − b) = (a − b)/(a − b) = 1。",
    errorTypeHint: "method"
  },
  {
    id: "q-m8-176",
    knowledgePointId: "kp-m8-27",
    subject: "math",
    difficulty: "basic",
    stem: "下列方程中，是分式方程的是（　）",
    options: [
      "x² + 1 = 2",
      "2x = 3",
      "x + 1 = 2",
      "1/x + 1 = 2"
    ],
    answerIndex: 3,
    explanation: "分母中含有未知数的方程是分式方程。1/x + 1 = 2 的分母 x 含未知数。",
    errorTypeHint: "concept"
  },
  {
    id: "q-m8-177",
    knowledgePointId: "kp-m8-27",
    subject: "math",
    difficulty: "basic",
    stem: "解分式方程时，去分母的依据是（　）",
    options: [
      "分配律",
      "等式性质",
      "不等式性质",
      "分式基本性质"
    ],
    answerIndex: 1,
    explanation: "方程两边同乘最简公分母（不为 0 时），依据的是等式基本性质。注意乘以含未知数的式子可能引入增根。",
    errorTypeHint: "concept"
  },
  {
    id: "q-m8-178",
    knowledgePointId: "kp-m8-27",
    subject: "math",
    difficulty: "basic",
    stem: "解分式方程后必须（　）",
    options: [
      "求面积",
      "画图",
      "验根",
      "分解因式"
    ],
    answerIndex: 2,
    explanation: "去分母可能引入增根（使最简公分母为 0 的根），所以解分式方程后必须验根。",
    errorTypeHint: "concept"
  },
  {
    id: "q-m8-179",
    knowledgePointId: "kp-m8-27",
    subject: "math",
    difficulty: "advanced",
    stem: "解方程 2/(x − 1) = 3/x，则 x = （　）",
    options: [
      "4",
      "1",
      "3",
      "2"
    ],
    answerIndex: 2,
    explanation: "去分母：2x = 3(x − 1)，2x = 3x − 3，x = 3。验根：x(x − 1) = 6 ≠ 0 ✓。",
    errorTypeHint: "calculation"
  },
  {
    id: "q-m8-180",
    knowledgePointId: "kp-m8-27",
    subject: "math",
    difficulty: "advanced",
    stem: "解方程 1/(x − 2) = 3/(x + 2)，则 x = （　）",
    options: [
      "3",
      "2",
      "5",
      "4"
    ],
    answerIndex: 3,
    explanation: "去分母：x + 2 = 3(x − 2)，x + 2 = 3x − 6，2x = 8，x = 4。验根：(x − 2)(x + 2) = 2 × 6 = 12 ≠ 0 ✓。",
    errorTypeHint: "calculation"
  },
  {
    id: "q-m8-181",
    knowledgePointId: "kp-m8-27",
    subject: "math",
    difficulty: "advanced",
    stem: "解方程 1/(x − 2) = 2/x，则 x = （　）",
    options: [
      "4",
      "3",
      "1",
      "2"
    ],
    answerIndex: 0,
    explanation: "去分母：x = 2(x − 2)，x = 2x − 4，x = 4。验根：x(x − 2) = 8 ≠ 0 ✓。",
    errorTypeHint: "concept"
  },
  {
    id: "q-m8-182",
    knowledgePointId: "kp-m8-27",
    subject: "math",
    difficulty: "basic",
    stem: "方程 (x + 1)/(x − 1) = 0 的解是（　）",
    options: [
      "x = −1",
      "x = 1",
      "无解",
      "x = 0"
    ],
    answerIndex: 0,
    explanation: "分式值为 0：分子 = 0，分母 ≠ 0。x + 1 = 0，x = −1。验根：分母 = −2 ≠ 0 ✓。",
    errorTypeHint: "concept"
  },
  {
    id: "q-m8-183",
    knowledgePointId: "kp-m8-27",
    subject: "math",
    difficulty: "challenge",
    stem: "解方程 3/(x − 2) = 1 + 2/(2 − x)，则 x = （　）",
    options: [
      "1",
      "2",
      "7",
      "无解"
    ],
    answerIndex: 2,
    explanation: "2/(2 − x) = −2/(x − 2)。原方程化为 3/(x − 2) = 1 − 2/(x − 2)。去分母：3 = (x − 2) − 2，x = 7。验根：x − 2 = 5 ≠ 0 ✓。",
    errorTypeHint: "calculation"
  },
  {
    id: "q-m8-184",
    knowledgePointId: "kp-m8-28",
    subject: "math",
    difficulty: "basic",
    stem: "下列各式中，是二次根式的是（　）",
    options: [
      "x + 1",
      "∛2",
      "√3",
      "√(−1)"
    ],
    answerIndex: 2,
    explanation: "形如 √a（a ≥ 0）的式子是二次根式。√3 中 3 > 0 ✓。√(−1) 无意义，∛2 是三次根式。",
    errorTypeHint: "concept"
  },
  {
    id: "q-m8-185",
    knowledgePointId: "kp-m8-28",
    subject: "math",
    difficulty: "basic",
    stem: "√a 有意义的条件是（　）",
    options: [
      "a ≥ 0",
      "a > 0",
      "a 为任意实数",
      "a ≠ 0"
    ],
    answerIndex: 0,
    explanation: "二次根式有意义的条件是被开方数非负：a ≥ 0。",
    errorTypeHint: "concept"
  },
  {
    id: "q-m8-186",
    knowledgePointId: "kp-m8-28",
    subject: "math",
    difficulty: "basic",
    stem: "(√5)² = （　）",
    options: [
      "25",
      "√5",
      "5",
      "±5"
    ],
    answerIndex: 2,
    explanation: "(√a)² = a（a ≥ 0）。所以 (√5)² = 5。",
    errorTypeHint: "concept"
  },
  {
    id: "q-m8-187",
    knowledgePointId: "kp-m8-28",
    subject: "math",
    difficulty: "advanced",
    stem: "当 x < 0 时，√(x²) = （　）",
    options: [
      "±x",
      "x²",
      "−x",
      "x"
    ],
    answerIndex: 2,
    explanation: "√(x²) = |x|。当 x < 0 时，|x| = −x。D 错（x < 0 时 x 是负数，而 √(x²) ≥ 0）；A 错（算术平方根是唯一非负值）；B 错（x² 与 √(x²) = |x| 不相等，例如 x = −2 时 √(x²) = 2 而 x² = 4）。",
    errorTypeHint: "concept"
  },
  {
    id: "q-m8-188",
    knowledgePointId: "kp-m8-28",
    subject: "math",
    difficulty: "advanced",
    stem: "√(x − 2) 有意义的条件是（　）",
    options: [
      "x ≤ 2",
      "x ≥ 2",
      "x ≠ 2",
      "x > 2"
    ],
    answerIndex: 1,
    explanation: "x − 2 ≥ 0，即 x ≥ 2。",
    errorTypeHint: "concept"
  },
  {
    id: "q-m8-189",
    knowledgePointId: "kp-m8-29",
    subject: "math",
    difficulty: "basic",
    stem: "√2 × √8 = （　）",
    options: [
      "√10",
      "4",
      "10",
      "2√2"
    ],
    answerIndex: 1,
    explanation: "√2 × √8 = √(2 × 8) = √16 = 4。",
    errorTypeHint: "calculation"
  },
  {
    id: "q-m8-190",
    knowledgePointId: "kp-m8-29",
    subject: "math",
    difficulty: "basic",
    stem: "√12 化为最简二次根式是（　）",
    options: [
      "4√3",
      "√6",
      "2√3",
      "3√2"
    ],
    answerIndex: 2,
    explanation: "√12 = √(4 × 3) = 2√3。",
    errorTypeHint: "calculation"
  },
  {
    id: "q-m8-191",
    knowledgePointId: "kp-m8-29",
    subject: "math",
    difficulty: "basic",
    stem: "√8 ÷ √2 = （　）",
    options: [
      "√4",
      "4",
      "2",
      "1"
    ],
    answerIndex: 2,
    explanation: "√8 ÷ √2 = √(8 ÷ 2) = √4 = 2。",
    errorTypeHint: "calculation"
  },
  {
    id: "q-m8-192",
    knowledgePointId: "kp-m8-29",
    subject: "math",
    difficulty: "advanced",
    stem: "√(1/2) 化为最简二次根式是（　）",
    options: [
      "√2",
      "2√2",
      "1/√2",
      "√2/2"
    ],
    answerIndex: 3,
    explanation: "√(1/2) = 1/√2 = √2/2（分母有理化）。",
    errorTypeHint: "calculation"
  },
  {
    id: "q-m8-193",
    knowledgePointId: "kp-m8-29",
    subject: "math",
    difficulty: "advanced",
    stem: "若 √a × √3 = √12，则 a = （　）",
    options: [
      "6",
      "3",
      "2",
      "4"
    ],
    answerIndex: 3,
    explanation: "√a × √3 = √(3a) = √12，所以 3a = 12，a = 4。",
    errorTypeHint: "calculation"
  },
  {
    id: "q-m8-194",
    knowledgePointId: "kp-m8-30",
    subject: "math",
    difficulty: "basic",
    stem: "√2 + 3√2 = （　）",
    options: [
      "5√2",
      "3√4",
      "4√2",
      "4√4"
    ],
    answerIndex: 2,
    explanation: "合并同类二次根式：(1 + 3)√2 = 4√2。",
    errorTypeHint: "calculation"
  },
  {
    id: "q-m8-195",
    knowledgePointId: "kp-m8-30",
    subject: "math",
    difficulty: "basic",
    stem: "√18 − √2 = （　）",
    options: [
      "2√2",
      "2√3",
      "√16",
      "3√2"
    ],
    answerIndex: 0,
    explanation: "√18 = 3√2。3√2 − √2 = 2√2。",
    errorTypeHint: "calculation"
  },
  {
    id: "q-m8-196",
    knowledgePointId: "kp-m8-30",
    subject: "math",
    difficulty: "basic",
    stem: "√8 + √2 = （　）",
    options: [
      "3√2",
      "2√5",
      "4",
      "√10"
    ],
    answerIndex: 0,
    explanation: "√8 = 2√2。2√2 + √2 = 3√2。",
    errorTypeHint: "calculation"
  },
  {
    id: "q-m8-197",
    knowledgePointId: "kp-m8-30",
    subject: "math",
    difficulty: "advanced",
    stem: "√12 + √27 − √3 = （　）",
    options: [
      "3√3",
      "2√3",
      "4√3",
      "5√3"
    ],
    answerIndex: 2,
    explanation: "√12 = 2√3，√27 = 3√3。2√3 + 3√3 − √3 = 4√3。",
    errorTypeHint: "calculation"
  },
  {
    id: "q-m8-198",
    knowledgePointId: "kp-m8-30",
    subject: "math",
    difficulty: "advanced",
    stem: "下列计算正确的是（　）",
    options: [
      "2√2 − √2 = 2",
      "√2 + √3 = √5",
      "√8 + √2 = √10",
      "√2 + √3 不能再化简"
    ],
    answerIndex: 3,
    explanation: "√2 和 √3 被开方数不同，不能合并。√2 + √3 就是最简形式。",
    errorTypeHint: "concept"
  },
  {
    id: "q-m8-199",
    knowledgePointId: "kp-m8-31",
    subject: "math",
    difficulty: "basic",
    stem: "直角三角形两直角边分别为 3 和 4，则斜边为（　）",
    options: [
      "7",
      "5",
      "25",
      "6"
    ],
    answerIndex: 1,
    explanation: "由勾股定理：c² = 3² + 4² = 9 + 16 = 25，c = 5。",
    errorTypeHint: "calculation",
    figure: "<line x1='60' y1='60' x2='60' y2='180' stroke='#1A2332' stroke-width='1.5' fill='none'/>\n<line x1='60' y1='180' x2='220' y2='180' stroke='#1A2332' stroke-width='1.5' fill='none'/>\n<line x1='60' y1='60' x2='220' y2='180' stroke='#1A2332' stroke-width='1.5' fill='none'/>\n<path d='M60,168 L72,168 L72,180' stroke='#1A2332' stroke-width='1.2' fill='none'/>\n<text x='48' y='54' font-size='12' fill='#1A2332' text-anchor='middle'>A</text>\n<text x='48' y='196' font-size='12' fill='#1A2332' text-anchor='middle'>C</text>\n<text x='232' y='196' font-size='12' fill='#1A2332' text-anchor='middle'>B</text>\n<text x='42' y='124' font-size='12' fill='#0F766E' text-anchor='middle'>3</text>\n<text x='140' y='198' font-size='12' fill='#0F766E' text-anchor='middle'>4</text>"
  },
  {
    id: "q-m8-200",
    knowledgePointId: "kp-m8-31",
    subject: "math",
    difficulty: "basic",
    stem: "直角三角形斜边为 10，一条直角边为 6，则另一条直角边为（　）",
    options: [
      "16",
      "4",
      "8",
      "12"
    ],
    answerIndex: 2,
    explanation: "b² = 10² − 6² = 100 − 36 = 64，b = 8。",
    errorTypeHint: "calculation",
    figure: "<line x1='60' y1='45' x2='60' y2='185' stroke='#1A2332' stroke-width='1.5' fill='none'/>\n<line x1='60' y1='185' x2='165' y2='185' stroke='#1A2332' stroke-width='1.5' fill='none'/>\n<line x1='60' y1='45' x2='165' y2='185' stroke='#1A2332' stroke-width='1.5' fill='none'/>\n<path d='M60,173 L72,173 L72,185' stroke='#1A2332' stroke-width='1.2' fill='none'/>\n<text x='48' y='40' font-size='12' fill='#1A2332' text-anchor='middle'>A</text>\n<text x='48' y='200' font-size='12' fill='#1A2332' text-anchor='middle'>C</text>\n<text x='177' y='200' font-size='12' fill='#1A2332' text-anchor='middle'>B</text>\n<text x='112' y='200' font-size='12' fill='#0F766E' text-anchor='middle'>6</text>\n<text x='98' y='108' font-size='12' fill='#0F766E' text-anchor='middle'>10</text>"
  },
  {
    id: "q-m8-201",
    knowledgePointId: "kp-m8-31",
    subject: "math",
    difficulty: "basic",
    stem: "勾股定理的内容是（　）",
    options: [
      "直角三角形两直角边的平方和等于斜边的平方",
      "三角形两边之和大于第三边",
      "直角三角形两直角边之和等于斜边",
      "三角形内角和为 180°"
    ],
    answerIndex: 0,
    explanation: "勾股定理：a² + b² = c²（a、b 为直角边，c 为斜边）。",
    errorTypeHint: "concept"
  },
  {
    id: "q-m8-202",
    knowledgePointId: "kp-m8-31",
    subject: "math",
    difficulty: "advanced",
    stem: "等腰直角三角形的直角边为 5，则斜边为（　）",
    options: [
      "5√3",
      "5√2",
      "10",
      "25"
    ],
    answerIndex: 1,
    explanation: "c² = 5² + 5² = 50，c = √50 = 5√2。",
    errorTypeHint: "calculation",
    figure: "<line x1='80' y1='60' x2='80' y2='180' stroke='#1A2332' stroke-width='1.5' fill='none'/>\n<line x1='80' y1='180' x2='200' y2='180' stroke='#1A2332' stroke-width='1.5' fill='none'/>\n<line x1='80' y1='60' x2='200' y2='180' stroke='#1A2332' stroke-width='1.5' fill='none'/>\n<path d='M80,168 L92,168 L92,180' stroke='#1A2332' stroke-width='1.2' fill='none'/>\n<line x1='74' y1='120' x2='86' y2='120' stroke='#1A2332' stroke-width='1.5'/>\n<line x1='140' y1='174' x2='140' y2='186' stroke='#1A2332' stroke-width='1.5'/>\n<text x='68' y='54' font-size='12' fill='#1A2332' text-anchor='middle'>A</text>\n<text x='68' y='196' font-size='12' fill='#1A2332' text-anchor='middle'>C</text>\n<text x='212' y='196' font-size='12' fill='#1A2332' text-anchor='middle'>B</text>\n<text x='60' y='124' font-size='12' fill='#0F766E' text-anchor='middle'>5</text>"
  },
  {
    id: "q-m8-203",
    knowledgePointId: "kp-m8-31",
    subject: "math",
    difficulty: "advanced",
    stem: "在 Rt△ABC 中，∠C = 90°，a = 8，c = 17，则 b = （　）",
    options: [
      "9",
      "12",
      "25",
      "15"
    ],
    answerIndex: 3,
    explanation: "b² = c² − a² = 289 − 64 = 225，b = 15。",
    errorTypeHint: "calculation",
    figure: "<line x1='80' y1='30' x2='80' y2='180' stroke='#1A2332' stroke-width='1.5' fill='none'/>\n<line x1='80' y1='180' x2='160' y2='180' stroke='#1A2332' stroke-width='1.5' fill='none'/>\n<line x1='80' y1='30' x2='160' y2='180' stroke='#1A2332' stroke-width='1.5' fill='none'/>\n<path d='M80,168 L92,168 L92,180' stroke='#1A2332' stroke-width='1.2' fill='none'/>\n<text x='68' y='26' font-size='12' fill='#1A2332' text-anchor='middle'>A</text>\n<text x='68' y='196' font-size='12' fill='#1A2332' text-anchor='middle'>C</text>\n<text x='172' y='196' font-size='12' fill='#1A2332' text-anchor='middle'>B</text>\n<text x='120' y='198' font-size='12' fill='#0F766E' text-anchor='middle'>8</text>\n<text x='110' y='102' font-size='12' fill='#0F766E' text-anchor='middle'>17</text>"
  },
  {
    id: "q-m8-204",
    knowledgePointId: "kp-m8-32",
    subject: "math",
    difficulty: "basic",
    stem: "三角形三边为 5、12、13，则此三角形是（　）",
    options: [
      "无法判断",
      "直角三角形",
      "钝角三角形",
      "锐角三角形"
    ],
    answerIndex: 1,
    explanation: "5² + 12² = 25 + 144 = 169 = 13²。由逆定理，是直角三角形。",
    errorTypeHint: "concept"
  },
  {
    id: "q-m8-205",
    knowledgePointId: "kp-m8-32",
    subject: "math",
    difficulty: "basic",
    stem: "下列各组数中，能构成直角三角形的是（　）",
    options: [
      "1，2，3",
      "4，5，6",
      "2，3，4",
      "3，4，5"
    ],
    answerIndex: 3,
    explanation: "3² + 4² = 9 + 16 = 25 = 5²。由逆定理，能构成直角三角形。",
    errorTypeHint: "concept"
  },
  {
    id: "q-m8-206",
    knowledgePointId: "kp-m8-32",
    subject: "math",
    difficulty: "basic",
    stem: "勾股定理的逆定理用于（　）",
    options: [
      "求角度",
      "求直角三角形的边长",
      "求三角形面积",
      "判定三角形是否为直角三角形"
    ],
    answerIndex: 3,
    explanation: "逆定理由三边关系 a² + b² = c² 判定三角形是直角三角形。",
    errorTypeHint: "concept"
  },
  {
    id: "q-m8-207",
    knowledgePointId: "kp-m8-32",
    subject: "math",
    difficulty: "advanced",
    stem: "三角形三边为 8、15、17，则此三角形的最大角是（　）",
    options: [
      "60°",
      "120°",
      "90°",
      "45°"
    ],
    answerIndex: 2,
    explanation: "8² + 15² = 64 + 225 = 289 = 17²。由逆定理是直角三角形，最大角（17 的对角）= 90°。",
    errorTypeHint: "calculation"
  },
  {
    id: "q-m8-208",
    knowledgePointId: "kp-m8-32",
    subject: "math",
    difficulty: "advanced",
    stem: "三角形三边为 7、24、25，则此三角形是（　）",
    options: [
      "钝角三角形",
      "锐角三角形",
      "直角三角形",
      "等腰三角形"
    ],
    answerIndex: 2,
    explanation: "7² + 24² = 49 + 576 = 625 = 25²。由逆定理，是直角三角形。",
    errorTypeHint: "concept"
  },
  {
    id: "q-m8-209",
    knowledgePointId: "kp-m8-33",
    subject: "math",
    difficulty: "basic",
    stem: "平行四边形的对边（　）",
    options: [
      "垂直",
      "相等但不平行",
      "平行但不相等",
      "平行且相等"
    ],
    answerIndex: 3,
    explanation: "平行四边形的性质：对边平行且相等。",
    errorTypeHint: "concept"
  },
  {
    id: "q-m8-210",
    knowledgePointId: "kp-m8-33",
    subject: "math",
    difficulty: "basic",
    stem: "平行四边形的对角线（　）",
    options: [
      "相等",
      "互相垂直",
      "互相平分",
      "互相垂直且平分"
    ],
    answerIndex: 2,
    explanation: "平行四边形的对角线互相平分（但不一定相等或垂直）。",
    errorTypeHint: "concept"
  },
  {
    id: "q-m8-211",
    knowledgePointId: "kp-m8-33",
    subject: "math",
    difficulty: "basic",
    stem: "平行四边形 ABCD 中，∠A = 60°，则 ∠B = （　）",
    options: [
      "60°",
      "30°",
      "90°",
      "120°"
    ],
    answerIndex: 3,
    explanation: "平行四边形邻角互补：∠A + ∠B = 180°，∠B = 120°。",
    errorTypeHint: "calculation",
    figure: "<line x1='80' y1='70' x2='230' y2='70' stroke='#1A2332' stroke-width='1.5' fill='none'/>\n<line x1='230' y1='70' x2='280' y2='156.6' stroke='#1A2332' stroke-width='1.5' fill='none'/>\n<line x1='280' y1='156.6' x2='130' y2='156.6' stroke='#1A2332' stroke-width='1.5' fill='none'/>\n<line x1='130' y1='156.6' x2='80' y2='70' stroke='#1A2332' stroke-width='1.5' fill='none'/>\n<path d='M94,70 A14,14 0 0,1 87,82.1' stroke='#1A2332' stroke-width='1.2' fill='none'/>\n<text x='68' y='66' font-size='12' fill='#1A2332' text-anchor='middle'>A</text>\n<text x='242' y='66' font-size='12' fill='#1A2332' text-anchor='middle'>B</text>\n<text x='292' y='162' font-size='12' fill='#1A2332' text-anchor='middle'>C</text>\n<text x='118' y='172' font-size='12' fill='#1A2332' text-anchor='middle'>D</text>\n<text x='102' y='92' font-size='12' fill='#0F766E' text-anchor='middle'>60°</text>"
  },
  {
    id: "q-m8-212",
    knowledgePointId: "kp-m8-33",
    subject: "math",
    difficulty: "advanced",
    stem: "平行四边形 ABCD 的周长为 40，AB = 12，则 BC = （　）",
    options: [
      "8",
      "12",
      "16",
      "10"
    ],
    answerIndex: 0,
    explanation: "周长 = 2(AB + BC) = 40，AB + BC = 20，BC = 20 − 12 = 8。",
    errorTypeHint: "calculation",
    figure: "<line x1='70' y1='70' x2='220' y2='70' stroke='#1A2332' stroke-width='1.5' fill='none'/>\n<line x1='220' y1='70' x2='280' y2='150' stroke='#1A2332' stroke-width='1.5' fill='none'/>\n<line x1='280' y1='150' x2='130' y2='150' stroke='#1A2332' stroke-width='1.5' fill='none'/>\n<line x1='130' y1='150' x2='70' y2='70' stroke='#1A2332' stroke-width='1.5' fill='none'/>\n<text x='58' y='66' font-size='12' fill='#1A2332' text-anchor='middle'>A</text>\n<text x='232' y='66' font-size='12' fill='#1A2332' text-anchor='middle'>B</text>\n<text x='292' y='156' font-size='12' fill='#1A2332' text-anchor='middle'>C</text>\n<text x='118' y='166' font-size='12' fill='#1A2332' text-anchor='middle'>D</text>\n<text x='145' y='58' font-size='12' fill='#0F766E' text-anchor='middle'>12</text>\n<text x='145' y='40' font-size='12' fill='#0F766E' text-anchor='middle'>周长 40</text>"
  },
  {
    id: "q-m8-213",
    knowledgePointId: "kp-m8-33",
    subject: "math",
    difficulty: "advanced",
    stem: "平行四边形 ABCD 中，对角线 AC = 10，BD = 6，交于点 O。则 OA = （　）",
    options: [
      "3",
      "5",
      "8",
      "10"
    ],
    answerIndex: 1,
    explanation: "对角线互相平分：OA = AC ÷ 2 = 5。",
    errorTypeHint: "calculation",
    figure: "<line x1='80' y1='70' x2='230' y2='70' stroke='#1A2332' stroke-width='1.5' fill='none'/>\n<line x1='230' y1='70' x2='260' y2='155' stroke='#1A2332' stroke-width='1.5' fill='none'/>\n<line x1='260' y1='155' x2='110' y2='155' stroke='#1A2332' stroke-width='1.5' fill='none'/>\n<line x1='110' y1='155' x2='80' y2='70' stroke='#1A2332' stroke-width='1.5' fill='none'/>\n<line x1='80' y1='70' x2='260' y2='155' stroke='#1A2332' stroke-width='1.5' fill='none'/>\n<line x1='230' y1='70' x2='110' y2='155' stroke='#1A2332' stroke-width='1.5' fill='none'/>\n<text x='68' y='66' font-size='12' fill='#1A2332' text-anchor='middle'>A</text>\n<text x='242' y='66' font-size='12' fill='#1A2332' text-anchor='middle'>B</text>\n<text x='272' y='162' font-size='12' fill='#1A2332' text-anchor='middle'>C</text>\n<text x='98' y='172' font-size='12' fill='#1A2332' text-anchor='middle'>D</text>\n<text x='172' y='104' font-size='12' fill='#1A2332' text-anchor='middle'>O</text>\n<text x='130' y='106' font-size='12' fill='#0F766E' text-anchor='middle'>10</text>\n<text x='207' y='101' font-size='12' fill='#0F766E' text-anchor='middle'>6</text>"
  },
  {
    id: "q-m8-214",
    knowledgePointId: "kp-m8-33",
    subject: "math",
    difficulty: "basic",
    stem: "平行四边形的对角（　）",
    options: [
      "互补",
      "相等",
      "不确定",
      "互余"
    ],
    answerIndex: 1,
    explanation: "平行四边形的对角相等，邻角互补。",
    errorTypeHint: "concept"
  },
  {
    id: "q-m8-215",
    knowledgePointId: "kp-m8-33",
    subject: "math",
    difficulty: "challenge",
    stem: "平行四边形 ABCD 中，∠A − ∠B = 30°，则 ∠A = （　）",
    options: [
      "105°",
      "80°",
      "100°",
      "75°"
    ],
    answerIndex: 0,
    explanation: "∠A + ∠B = 180°（邻角互补），∠A − ∠B = 30°。两式相加：2∠A = 210°，∠A = 105°。",
    errorTypeHint: "calculation"
  },
  {
    id: "q-m8-216",
    knowledgePointId: "kp-m8-33",
    subject: "math",
    difficulty: "challenge",
    stem: "平行四边形 ABCD 中，周长为 24，△AOB 的周长比 △BOC 的周长大 4（O 为对角线交点），则 AB = （　）",
    options: [
      "6",
      "8",
      "4",
      "7"
    ],
    answerIndex: 1,
    explanation: "△AOB 周长 = OA + OB + AB，△BOC 周长 = OB + OC + BC。OA = OC，所以差 = AB − BC = 4。又 AB + BC = 12。解得 AB = 8。",
    errorTypeHint: "method",
    figure: "<line x1='80' y1='70' x2='230' y2='70' stroke='#1A2332' stroke-width='1.5' fill='none'/>\n<line x1='230' y1='70' x2='260' y2='155' stroke='#1A2332' stroke-width='1.5' fill='none'/>\n<line x1='260' y1='155' x2='110' y2='155' stroke='#1A2332' stroke-width='1.5' fill='none'/>\n<line x1='110' y1='155' x2='80' y2='70' stroke='#1A2332' stroke-width='1.5' fill='none'/>\n<line x1='80' y1='70' x2='260' y2='155' stroke='#1A2332' stroke-width='1.5' fill='none'/>\n<line x1='230' y1='70' x2='110' y2='155' stroke='#1A2332' stroke-width='1.5' fill='none'/>\n<text x='68' y='66' font-size='12' fill='#1A2332' text-anchor='middle'>A</text>\n<text x='242' y='66' font-size='12' fill='#1A2332' text-anchor='middle'>B</text>\n<text x='272' y='162' font-size='12' fill='#1A2332' text-anchor='middle'>C</text>\n<text x='98' y='172' font-size='12' fill='#1A2332' text-anchor='middle'>D</text>\n<text x='172' y='104' font-size='12' fill='#1A2332' text-anchor='middle'>O</text>\n<text x='155' y='52' font-size='12' fill='#0F766E' text-anchor='middle'>周长 24</text>"
  },
  {
    id: "q-m8-217",
    knowledgePointId: "kp-m8-34",
    subject: "math",
    difficulty: "basic",
    stem: "判定平行四边形的方法不包括（　）",
    options: [
      "两组对边分别平行",
      "一组对边平行且相等",
      "两组对边分别相等",
      "对角线相等"
    ],
    answerIndex: 3,
    explanation: "对角线相等是矩形的判定条件，不是平行四边形的判定条件。平行四边形的判定条件之一是\"对角线互相平分\"。",
    errorTypeHint: "concept"
  },
  {
    id: "q-m8-218",
    knowledgePointId: "kp-m8-34",
    subject: "math",
    difficulty: "basic",
    stem: "一组对边平行且相等的四边形是（　）",
    options: [
      "平行四边形",
      "矩形",
      "菱形",
      "梯形"
    ],
    answerIndex: 0,
    explanation: "\"一组对边平行且相等\"是平行四边形的判定定理之一。",
    errorTypeHint: "concept"
  },
  {
    id: "q-m8-219",
    knowledgePointId: "kp-m8-34",
    subject: "math",
    difficulty: "basic",
    stem: "两组对边分别相等的四边形是（　）",
    options: [
      "梯形",
      "菱形",
      "矩形",
      "平行四边形"
    ],
    answerIndex: 3,
    explanation: "两组对边分别相等的四边形是平行四边形（SSS 全等可证对角相等）。",
    errorTypeHint: "concept"
  },
  {
    id: "q-m8-220",
    knowledgePointId: "kp-m8-34",
    subject: "math",
    difficulty: "advanced",
    stem: "在四边形 ABCD 中，AB = CD，AD = BC。则四边形 ABCD 是（　）",
    options: [
      "平行四边形",
      "梯形",
      "无法确定",
      "矩形"
    ],
    answerIndex: 0,
    explanation: "两组对边分别相等，是平行四边形的判定条件。",
    errorTypeHint: "concept"
  },
  {
    id: "q-m8-221",
    knowledgePointId: "kp-m8-34",
    subject: "math",
    difficulty: "advanced",
    stem: "\"一组对边平行，另一组对边相等\"的四边形（　）",
    options: [
      "可能是平行四边形也可能是等腰梯形",
      "一定是等腰梯形",
      "一定不是平行四边形",
      "一定是平行四边形"
    ],
    answerIndex: 0,
    explanation: "可能是平行四边形（对边平行且相等），也可能是等腰梯形。",
    errorTypeHint: "concept"
  },
  {
    id: "q-m8-222",
    knowledgePointId: "kp-m8-34",
    subject: "math",
    difficulty: "advanced",
    stem: "对角线互相平分的四边形是（　）",
    options: [
      "平行四边形",
      "正方形",
      "菱形",
      "矩形"
    ],
    answerIndex: 0,
    explanation: "对角线互相平分是平行四边形的判定条件（矩形、菱形、正方形也满足，但最基本的判定是平行四边形）。",
    errorTypeHint: "concept"
  },
  {
    id: "q-m8-223",
    knowledgePointId: "kp-m8-34",
    subject: "math",
    difficulty: "basic",
    stem: "两组对角分别相等的四边形是（　）",
    options: [
      "矩形",
      "梯形",
      "平行四边形",
      "菱形"
    ],
    answerIndex: 2,
    explanation: "两组对角分别相等的四边形是平行四边形。",
    errorTypeHint: "concept"
  },
  {
    id: "q-m8-224",
    knowledgePointId: "kp-m8-34",
    subject: "math",
    difficulty: "challenge",
    stem: "在 □ABCD 中，E、F 分别是 AD、BC 的中点。求证四边形 BFDE 是平行四边形，关键条件是（　）",
    options: [
      "BF = DE 且 ∠B = ∠D",
      "EF ⊥ BD",
      "DE ∥ BF 且 DE = BF",
      "BD 平分 EF"
    ],
    answerIndex: 2,
    explanation: "AD = BC 且 AD ∥ BC，E、F 是中点，所以 DE = BF 且 DE ∥ BF。一组对边平行且相等，是平行四边形。",
    errorTypeHint: "method",
    figure: "<line x1='80' y1='70' x2='230' y2='70' stroke='#1A2332' stroke-width='1.5' fill='none'/>\n<line x1='230' y1='70' x2='260' y2='155' stroke='#1A2332' stroke-width='1.5' fill='none'/>\n<line x1='260' y1='155' x2='110' y2='155' stroke='#1A2332' stroke-width='1.5' fill='none'/>\n<line x1='110' y1='155' x2='80' y2='70' stroke='#1A2332' stroke-width='1.5' fill='none'/>\n<line x1='230' y1='70' x2='95' y2='112.5' stroke='#1A2332' stroke-width='1.5' fill='none'/>\n<line x1='110' y1='155' x2='245' y2='112.5' stroke='#1A2332' stroke-width='1.5' fill='none'/>\n<line x1='88' y1='105' x2='91' y2='108' stroke='#1A2332' stroke-width='1.5'/>\n<line x1='242' y1='105' x2='245' y2='108' stroke='#1A2332' stroke-width='1.5'/>\n<line x1='104' y1='128' x2='107' y2='125' stroke='#1A2332' stroke-width='1.5'/>\n<line x1='252' y1='128' x2='255' y2='125' stroke='#1A2332' stroke-width='1.5'/>\n<text x='68' y='66' font-size='12' fill='#1A2332' text-anchor='middle'>A</text>\n<text x='242' y='66' font-size='12' fill='#1A2332' text-anchor='middle'>B</text>\n<text x='272' y='162' font-size='12' fill='#1A2332' text-anchor='middle'>C</text>\n<text x='98' y='172' font-size='12' fill='#1A2332' text-anchor='middle'>D</text>\n<text x='82' y='118' font-size='12' fill='#1A2332' text-anchor='middle'>E</text>\n<text x='258' y='118' font-size='12' fill='#1A2332' text-anchor='middle'>F</text>"
  },
  {
    id: "q-m8-225",
    knowledgePointId: "kp-m8-35",
    subject: "math",
    difficulty: "basic",
    stem: "矩形的四个角都是（　）",
    options: [
      "钝角",
      "锐角",
      "直角",
      "60°"
    ],
    answerIndex: 2,
    explanation: "矩形的四个角都是直角（90°）。",
    errorTypeHint: "concept"
  },
  {
    id: "q-m8-226",
    knowledgePointId: "kp-m8-35",
    subject: "math",
    difficulty: "basic",
    stem: "矩形的对角线（　）",
    options: [
      "互相垂直且相等",
      "互相平分但不相等",
      "互相垂直",
      "相等"
    ],
    answerIndex: 3,
    explanation: "矩形的对角线相等且互相平分（但不一定垂直）。",
    errorTypeHint: "concept"
  },
  {
    id: "q-m8-227",
    knowledgePointId: "kp-m8-35",
    subject: "math",
    difficulty: "basic",
    stem: "有一个角是直角的平行四边形是（　）",
    options: [
      "梯形",
      "菱形",
      "矩形",
      "正方形"
    ],
    answerIndex: 2,
    explanation: "有一个角是直角的平行四边形是矩形。",
    errorTypeHint: "concept"
  },
  {
    id: "q-m8-228",
    knowledgePointId: "kp-m8-35",
    subject: "math",
    difficulty: "advanced",
    stem: "矩形 ABCD 中，AB = 6，BC = 8，则对角线 AC = （　）",
    options: [
      "14",
      "12",
      "48",
      "10"
    ],
    answerIndex: 3,
    explanation: "矩形四个角是直角，由勾股定理：AC = √(6² + 8²) = √100 = 10。",
    errorTypeHint: "calculation",
    figure: "<line x1='80' y1='50' x2='200' y2='50' stroke='#1A2332' stroke-width='1.5' fill='none'/>\n<line x1='200' y1='50' x2='200' y2='190' stroke='#1A2332' stroke-width='1.5' fill='none'/>\n<line x1='200' y1='190' x2='80' y2='190' stroke='#1A2332' stroke-width='1.5' fill='none'/>\n<line x1='80' y1='190' x2='80' y2='50' stroke='#1A2332' stroke-width='1.5' fill='none'/>\n<line x1='80' y1='50' x2='200' y2='190' stroke='#1A2332' stroke-width='1.5' fill='none'/>\n<path d='M80,62 L92,62 L92,50' stroke='#1A2332' stroke-width='1.2' fill='none'/>\n<text x='68' y='44' font-size='12' fill='#1A2332' text-anchor='middle'>A</text>\n<text x='212' y='44' font-size='12' fill='#1A2332' text-anchor='middle'>B</text>\n<text x='212' y='202' font-size='12' fill='#1A2332' text-anchor='middle'>C</text>\n<text x='68' y='202' font-size='12' fill='#1A2332' text-anchor='middle'>D</text>\n<text x='140' y='38' font-size='12' fill='#0F766E' text-anchor='middle'>6</text>\n<text x='218' y='124' font-size='12' fill='#0F766E' text-anchor='middle'>8</text>"
  },
  {
    id: "q-m8-229",
    knowledgePointId: "kp-m8-35",
    subject: "math",
    difficulty: "advanced",
    stem: "矩形的对角线把矩形分成（　）个面积相等的三角形",
    options: [
      "3",
      "6",
      "4",
      "2"
    ],
    answerIndex: 2,
    explanation: "对角线把矩形分成 4 个三角形，两两全等，面积各为矩形面积的 1/4。",
    errorTypeHint: "concept"
  },
  {
    id: "q-m8-230",
    knowledgePointId: "kp-m8-35",
    subject: "math",
    difficulty: "basic",
    stem: "矩形不具有的性质是（　）",
    options: [
      "对角线相等",
      "对角线互相垂直",
      "四个角都是直角",
      "对角线互相平分"
    ],
    answerIndex: 1,
    explanation: "矩形的对角线不一定互相垂直（那是菱形的性质）。",
    errorTypeHint: "concept"
  },
  {
    id: "q-m8-231",
    knowledgePointId: "kp-m8-35",
    subject: "math",
    difficulty: "challenge",
    stem: "在矩形 ABCD 中，对角线 AC、BD 交于 O，∠AOB = 60°，AB = 4。则 AC = （　）",
    options: [
      "8",
      "4",
      "16",
      "4√3"
    ],
    answerIndex: 0,
    explanation: "矩形对角线互相平分且相等，OA = OB。∠AOB = 60°，所以 △AOB 是等边三角形，OA = AB = 4。AC = 2 × OA = 8。",
    errorTypeHint: "method",
    figure: "<line x1='110' y1='50' x2='190' y2='50' stroke='#1A2332' stroke-width='1.5' fill='none'/>\n<line x1='190' y1='50' x2='190' y2='188.6' stroke='#1A2332' stroke-width='1.5' fill='none'/>\n<line x1='190' y1='188.6' x2='110' y2='188.6' stroke='#1A2332' stroke-width='1.5' fill='none'/>\n<line x1='110' y1='188.6' x2='110' y2='50' stroke='#1A2332' stroke-width='1.5' fill='none'/>\n<line x1='110' y1='50' x2='190' y2='188.6' stroke='#1A2332' stroke-width='1.5' fill='none'/>\n<line x1='190' y1='50' x2='110' y2='188.6' stroke='#1A2332' stroke-width='1.5' fill='none'/>\n<path d='M144,108.9 A12,12 0 0,1 156,108.9' stroke='#1A2332' stroke-width='1.2' fill='none'/>\n<text x='98' y='44' font-size='12' fill='#1A2332' text-anchor='middle'>A</text>\n<text x='202' y='44' font-size='12' fill='#1A2332' text-anchor='middle'>B</text>\n<text x='202' y='200' font-size='12' fill='#1A2332' text-anchor='middle'>C</text>\n<text x='98' y='200' font-size='12' fill='#1A2332' text-anchor='middle'>D</text>\n<text x='150' y='116' font-size='12' fill='#1A2332' text-anchor='middle'>O</text>\n<text x='150' y='38' font-size='12' fill='#0F766E' text-anchor='middle'>4</text>\n<text x='152' y='97' font-size='12' fill='#0F766E' text-anchor='middle'>60°</text>"
  },
  {
    id: "q-m8-232",
    knowledgePointId: "kp-m8-35",
    subject: "math",
    difficulty: "challenge",
    stem: "有三个角是直角的四边形是（　）",
    options: [
      "菱形",
      "矩形",
      "正方形",
      "梯形"
    ],
    answerIndex: 1,
    explanation: "三个角是直角 → 第四个角也是 360° − 270° = 90° → 四个角都是直角 → 是矩形。",
    errorTypeHint: "concept"
  },
  {
    id: "q-m8-233",
    knowledgePointId: "kp-m8-36",
    subject: "math",
    difficulty: "basic",
    stem: "菱形的四条边（　）",
    options: [
      "互相垂直",
      "不相等",
      "相等",
      "互相平行"
    ],
    answerIndex: 2,
    explanation: "菱形的四条边都相等。",
    errorTypeHint: "concept"
  },
  {
    id: "q-m8-234",
    knowledgePointId: "kp-m8-36",
    subject: "math",
    difficulty: "basic",
    stem: "菱形的对角线（　）",
    options: [
      "相等",
      "互相平分但不垂直",
      "互相垂直平分",
      "互相垂直但不平分"
    ],
    answerIndex: 2,
    explanation: "菱形的对角线互相垂直平分，且每条对角线平分一组对角。",
    errorTypeHint: "concept"
  },
  {
    id: "q-m8-235",
    knowledgePointId: "kp-m8-36",
    subject: "math",
    difficulty: "basic",
    stem: "有一组邻边相等的平行四边形是（　）",
    options: [
      "矩形",
      "菱形",
      "正方形",
      "梯形"
    ],
    answerIndex: 1,
    explanation: "有一组邻边相等的平行四边形是菱形。",
    errorTypeHint: "concept"
  },
  {
    id: "q-m8-236",
    knowledgePointId: "kp-m8-36",
    subject: "math",
    difficulty: "advanced",
    stem: "菱形 ABCD 的对角线 AC = 8，BD = 6，则菱形的面积是（　）",
    options: [
      "48",
      "28",
      "24",
      "14"
    ],
    answerIndex: 2,
    explanation: "菱形面积 = 对角线乘积 ÷ 2 = (8 × 6) ÷ 2 = 24。",
    errorTypeHint: "calculation",
    figure: "<line x1='160' y1='55' x2='115' y2='115' stroke='#1A2332' stroke-width='1.5' fill='none'/>\n<line x1='115' y1='115' x2='160' y2='175' stroke='#1A2332' stroke-width='1.5' fill='none'/>\n<line x1='160' y1='175' x2='205' y2='115' stroke='#1A2332' stroke-width='1.5' fill='none'/>\n<line x1='205' y1='115' x2='160' y2='55' stroke='#1A2332' stroke-width='1.5' fill='none'/>\n<line x1='160' y1='55' x2='160' y2='175' stroke='#1A2332' stroke-width='1.5' fill='none'/>\n<line x1='115' y1='115' x2='205' y2='115' stroke='#1A2332' stroke-width='1.5' fill='none'/>\n<text x='160' y='44' font-size='12' fill='#1A2332' text-anchor='middle'>A</text>\n<text x='102' y='118' font-size='12' fill='#1A2332' text-anchor='middle'>B</text>\n<text x='160' y='192' font-size='12' fill='#1A2332' text-anchor='middle'>C</text>\n<text x='218' y='118' font-size='12' fill='#1A2332' text-anchor='middle'>D</text>\n<text x='164' y='72' font-size='12' fill='#0F766E' text-anchor='middle'>8</text>\n<text x='185' y='108' font-size='12' fill='#0F766E' text-anchor='middle'>6</text>"
  },
  {
    id: "q-m8-237",
    knowledgePointId: "kp-m8-36",
    subject: "math",
    difficulty: "advanced",
    stem: "菱形的边长为 5，一条对角线为 8，则另一条对角线为（　）",
    options: [
      "4",
      "10",
      "6",
      "12"
    ],
    answerIndex: 2,
    explanation: "对角线互相垂直平分。半条对角线 4 和半条另一对角线 x 构成直角三角形：4² + x² = 5²，x = 3。另一对角线 = 2 × 3 = 6。",
    errorTypeHint: "calculation",
    figure: "<line x1='160' y1='55' x2='115' y2='115' stroke='#1A2332' stroke-width='1.5' fill='none'/>\n<line x1='115' y1='115' x2='160' y2='175' stroke='#1A2332' stroke-width='1.5' fill='none'/>\n<line x1='160' y1='175' x2='205' y2='115' stroke='#1A2332' stroke-width='1.5' fill='none'/>\n<line x1='205' y1='115' x2='160' y2='55' stroke='#1A2332' stroke-width='1.5' fill='none'/>\n<line x1='160' y1='55' x2='160' y2='175' stroke='#1A2332' stroke-width='1.5' fill='none'/>\n<text x='160' y='44' font-size='12' fill='#1A2332' text-anchor='middle'>A</text>\n<text x='102' y='118' font-size='12' fill='#1A2332' text-anchor='middle'>B</text>\n<text x='160' y='192' font-size='12' fill='#1A2332' text-anchor='middle'>C</text>\n<text x='218' y='118' font-size='12' fill='#1A2332' text-anchor='middle'>D</text>\n<text x='172' y='112' font-size='12' fill='#0F766E' text-anchor='middle'>8</text>\n<text x='128' y='82' font-size='12' fill='#0F766E' text-anchor='middle'>5</text>"
  },
  {
    id: "q-m8-238",
    knowledgePointId: "kp-m8-36",
    subject: "math",
    difficulty: "basic",
    stem: "菱形具有而矩形不一定具有的性质是（　）",
    options: [
      "对边平行",
      "对角线互相垂直",
      "四个角都是直角",
      "对角线互相平分"
    ],
    answerIndex: 1,
    explanation: "菱形的对角线互相垂直，矩形的对角线不一定垂直。",
    errorTypeHint: "concept"
  },
  {
    id: "q-m8-239",
    knowledgePointId: "kp-m8-36",
    subject: "math",
    difficulty: "challenge",
    stem: "菱形 ABCD 中，∠A = 60°，AB = 4。则菱形的面积是（　）",
    options: [
      "4√3",
      "8√3",
      "16",
      "8"
    ],
    answerIndex: 1,
    explanation: "∠A = 60°，AB = AD = 4，所以 △ABD 是等边三角形。面积 = 2 × △ABD = 2 × (√3/4) × 4² = 8√3。",
    errorTypeHint: "method",
    figure: "<line x1='80' y1='120' x2='175.3' y2='65' stroke='#1A2332' stroke-width='1.5' fill='none'/>\n<line x1='175.3' y1='65' x2='270.6' y2='120' stroke='#1A2332' stroke-width='1.5' fill='none'/>\n<line x1='270.6' y1='120' x2='175.3' y2='175' stroke='#1A2332' stroke-width='1.5' fill='none'/>\n<line x1='175.3' y1='175' x2='80' y2='120' stroke='#1A2332' stroke-width='1.5' fill='none'/>\n<path d='M92.1,113 A14,14 0 0,1 92.1,127' stroke='#1A2332' stroke-width='1.2' fill='none'/>\n<text x='68' y='116' font-size='12' fill='#1A2332' text-anchor='middle'>A</text>\n<text x='175' y='54' font-size='12' fill='#1A2332' text-anchor='middle'>B</text>\n<text x='282' y='116' font-size='12' fill='#1A2332' text-anchor='middle'>C</text>\n<text x='175' y='192' font-size='12' fill='#1A2332' text-anchor='middle'>D</text>\n<text x='112' y='88' font-size='12' fill='#0F766E' text-anchor='middle'>4</text>\n<text x='104' y='120' font-size='12' fill='#0F766E' text-anchor='middle'>60°</text>"
  },
  {
    id: "q-m8-240",
    knowledgePointId: "kp-m8-36",
    subject: "math",
    difficulty: "challenge",
    stem: "对角线互相垂直的四边形（　）",
    options: [
      "一定是正方形",
      "一定是菱形",
      "一定是矩形",
      "不一定是菱形"
    ],
    answerIndex: 3,
    explanation: "对角线互相垂直的四边形不一定是菱形（如筝形），必须是\"对角线互相垂直的平行四边形\"才是菱形。",
    errorTypeHint: "concept"
  },
  {
    id: "q-m8-241",
    knowledgePointId: "kp-m8-37",
    subject: "math",
    difficulty: "basic",
    stem: "正方形的对角线（　）",
    options: [
      "相等但不垂直",
      "不相等也不垂直",
      "垂直但不相等",
      "相等且互相垂直平分"
    ],
    answerIndex: 3,
    explanation: "正方形既是矩形又是菱形，对角线相等且互相垂直平分。",
    errorTypeHint: "concept"
  },
  {
    id: "q-m8-242",
    knowledgePointId: "kp-m8-37",
    subject: "math",
    difficulty: "basic",
    stem: "既是矩形又是菱形的四边形是（　）",
    options: [
      "平行四边形",
      "一般四边形",
      "梯形",
      "正方形"
    ],
    answerIndex: 3,
    explanation: "正方形既是矩形（四个角是直角）又是菱形（四条边相等）。",
    errorTypeHint: "concept"
  },
  {
    id: "q-m8-243",
    knowledgePointId: "kp-m8-37",
    subject: "math",
    difficulty: "basic",
    stem: "正方形有（　）条对称轴",
    options: [
      "4",
      "3",
      "6",
      "2"
    ],
    answerIndex: 0,
    explanation: "正方形有 4 条对称轴：两条对角线、两组对边中点连线。",
    errorTypeHint: "concept"
  },
  {
    id: "q-m8-244",
    knowledgePointId: "kp-m8-37",
    subject: "math",
    difficulty: "advanced",
    stem: "正方形的边长为 4，则对角线长为（　）",
    options: [
      "8",
      "2√2",
      "4√3",
      "4√2"
    ],
    answerIndex: 3,
    explanation: "对角线 = 边长 × √2 = 4√2。或由勾股定理：√(4² + 4²) = √32 = 4√2。",
    errorTypeHint: "calculation",
    figure: "<line x1='90' y1='50' x2='210' y2='50' stroke='#1A2332' stroke-width='1.5' fill='none'/>\n<line x1='210' y1='50' x2='210' y2='170' stroke='#1A2332' stroke-width='1.5' fill='none'/>\n<line x1='210' y1='170' x2='90' y2='170' stroke='#1A2332' stroke-width='1.5' fill='none'/>\n<line x1='90' y1='170' x2='90' y2='50' stroke='#1A2332' stroke-width='1.5' fill='none'/>\n<line x1='90' y1='50' x2='210' y2='170' stroke='#1A2332' stroke-width='1.5' fill='none'/>\n<path d='M90,62 L102,62 L102,50' stroke='#1A2332' stroke-width='1.2' fill='none'/>\n<text x='78' y='44' font-size='12' fill='#1A2332' text-anchor='middle'>A</text>\n<text x='222' y='44' font-size='12' fill='#1A2332' text-anchor='middle'>B</text>\n<text x='222' y='184' font-size='12' fill='#1A2332' text-anchor='middle'>C</text>\n<text x='78' y='184' font-size='12' fill='#1A2332' text-anchor='middle'>D</text>\n<text x='150' y='38' font-size='12' fill='#0F766E' text-anchor='middle'>4</text>"
  },
  {
    id: "q-m8-245",
    knowledgePointId: "kp-m8-37",
    subject: "math",
    difficulty: "advanced",
    stem: "正方形的对角线为 6，则面积为（　）",
    options: [
      "18",
      "12",
      "24",
      "36"
    ],
    answerIndex: 0,
    explanation: "面积 = 对角线² ÷ 2 = 6² ÷ 2 = 18。",
    errorTypeHint: "calculation",
    figure: "<line x1='85' y1='55' x2='185' y2='55' stroke='#1A2332' stroke-width='1.5' fill='none'/>\n<line x1='185' y1='55' x2='185' y2='155' stroke='#1A2332' stroke-width='1.5' fill='none'/>\n<line x1='185' y1='155' x2='85' y2='155' stroke='#1A2332' stroke-width='1.5' fill='none'/>\n<line x1='85' y1='155' x2='85' y2='55' stroke='#1A2332' stroke-width='1.5' fill='none'/>\n<line x1='85' y1='55' x2='185' y2='155' stroke='#1A2332' stroke-width='1.5' fill='none'/>\n<line x1='185' y1='55' x2='85' y2='155' stroke='#1A2332' stroke-width='1.5' fill='none'/>\n<text x='73' y='48' font-size='12' fill='#1A2332' text-anchor='middle'>A</text>\n<text x='197' y='48' font-size='12' fill='#1A2332' text-anchor='middle'>B</text>\n<text x='197' y='170' font-size='12' fill='#1A2332' text-anchor='middle'>C</text>\n<text x='73' y='170' font-size='12' fill='#1A2332' text-anchor='middle'>D</text>\n<text x='112' y='88' font-size='12' fill='#0F766E' text-anchor='middle'>6</text>"
  },
  {
    id: "q-m8-246",
    knowledgePointId: "kp-m8-37",
    subject: "math",
    difficulty: "basic",
    stem: "正方形的边长为 a，则面积为（　）",
    options: [
      "(1/2)a²",
      "2a",
      "4a",
      "a²"
    ],
    answerIndex: 3,
    explanation: "正方形面积 = 边长 × 边长 = a²。",
    errorTypeHint: "concept"
  },
  {
    id: "q-m8-247",
    knowledgePointId: "kp-m8-37",
    subject: "math",
    difficulty: "challenge",
    stem: "对角线相等的菱形是（　）",
    options: [
      "梯形",
      "平行四边形",
      "正方形",
      "矩形"
    ],
    answerIndex: 2,
    explanation: "菱形的对角线互相垂直平分。再加上\"对角线相等\"（矩形性质），则是正方形。",
    errorTypeHint: "concept"
  },
  {
    id: "q-m8-248",
    knowledgePointId: "kp-m8-37",
    subject: "math",
    difficulty: "challenge",
    stem: "对角线互相垂直的矩形是（　）",
    options: [
      "菱形",
      "平行四边形",
      "正方形",
      "梯形"
    ],
    answerIndex: 2,
    explanation: "矩形的对角线相等且互相平分。再加上\"互相垂直\"（菱形性质），则是正方形。",
    errorTypeHint: "concept"
  },
  {
    id: "q-m8-249",
    knowledgePointId: "kp-m8-38",
    subject: "math",
    difficulty: "basic",
    stem: "三角形的中位线（　）第三边",
    options: [
      "垂直于",
      "等于",
      "平行且等于一半",
      "平行但不等于"
    ],
    answerIndex: 2,
    explanation: "三角形中位线定理：中位线平行于第三边且等于第三边的一半。",
    errorTypeHint: "concept"
  },
  {
    id: "q-m8-250",
    knowledgePointId: "kp-m8-38",
    subject: "math",
    difficulty: "basic",
    stem: "在 △ABC 中，D、E 分别是 AB、AC 的中点，BC = 10，则 DE = （　）",
    options: [
      "2.5",
      "5",
      "20",
      "10"
    ],
    answerIndex: 1,
    explanation: "DE 是中位线，DE = BC ÷ 2 = 10 ÷ 2 = 5。",
    errorTypeHint: "calculation",
    figure: "<line x1='160' y1='50' x2='70' y2='180' stroke='#1A2332' stroke-width='1.5' fill='none'/>\n<line x1='160' y1='50' x2='250' y2='180' stroke='#1A2332' stroke-width='1.5' fill='none'/>\n<line x1='70' y1='180' x2='250' y2='180' stroke='#1A2332' stroke-width='1.5' fill='none'/>\n<line x1='115' y1='115' x2='205' y2='115' stroke='#1A2332' stroke-width='1.5' fill='none'/>\n<line x1='107' y1='107' x2='110' y2='110' stroke='#1A2332' stroke-width='1.5'/>\n<line x1='121' y1='107' x2='118' y2='110' stroke='#1A2332' stroke-width='1.5'/>\n<line x1='210' y1='107' x2='207' y2='110' stroke='#1A2332' stroke-width='1.5'/>\n<line x1='196' y1='107' x2='199' y2='110' stroke='#1A2332' stroke-width='1.5'/>\n<text x='160' y='40' font-size='12' fill='#1A2332' text-anchor='middle'>A</text>\n<text x='58' y='194' font-size='12' fill='#1A2332' text-anchor='middle'>B</text>\n<text x='262' y='194' font-size='12' fill='#1A2332' text-anchor='middle'>C</text>\n<text x='105' y='128' font-size='12' fill='#1A2332' text-anchor='middle'>D</text>\n<text x='215' y='128' font-size='12' fill='#1A2332' text-anchor='middle'>E</text>\n<text x='160' y='198' font-size='12' fill='#0F766E' text-anchor='middle'>10</text>"
  },
  {
    id: "q-m8-251",
    knowledgePointId: "kp-m8-38",
    subject: "math",
    difficulty: "basic",
    stem: "连接三角形两边中点的线段叫做三角形的（　）",
    options: [
      "中位线",
      "角平分线",
      "中线",
      "高"
    ],
    answerIndex: 0,
    explanation: "连接三角形两边中点的线段是中位线。中线是顶点到对边中点的线段。",
    errorTypeHint: "concept"
  },
  {
    id: "q-m8-252",
    knowledgePointId: "kp-m8-38",
    subject: "math",
    difficulty: "advanced",
    stem: "在 △ABC 中，D、E、F 分别是 AB、BC、CA 的中点。若 △ABC 的周长为 18，则 △DEF 的周长为（　）",
    options: [
      "6",
      "12",
      "9",
      "18"
    ],
    answerIndex: 2,
    explanation: "三条中位线分别等于第三边的一半，所以 △DEF 的周长 = △ABC 周长 ÷ 2 = 18 ÷ 2 = 9。",
    errorTypeHint: "method",
    figure: "<line x1='160' y1='50' x2='70' y2='180' stroke='#1A2332' stroke-width='1.5' fill='none'/>\n<line x1='160' y1='50' x2='250' y2='180' stroke='#1A2332' stroke-width='1.5' fill='none'/>\n<line x1='70' y1='180' x2='250' y2='180' stroke='#1A2332' stroke-width='1.5' fill='none'/>\n<line x1='115' y1='115' x2='205' y2='115' stroke='#1A2332' stroke-width='1.5' fill='none'/>\n<line x1='115' y1='115' x2='160' y2='180' stroke='#1A2332' stroke-width='1.5' fill='none'/>\n<line x1='160' y1='180' x2='205' y2='115' stroke='#1A2332' stroke-width='1.5' fill='none'/>\n<text x='160' y='40' font-size='12' fill='#1A2332' text-anchor='middle'>A</text>\n<text x='58' y='194' font-size='12' fill='#1A2332' text-anchor='middle'>B</text>\n<text x='262' y='194' font-size='12' fill='#1A2332' text-anchor='middle'>C</text>\n<text x='105' y='110' font-size='12' fill='#1A2332' text-anchor='middle'>D</text>\n<text x='160' y='198' font-size='12' fill='#1A2332' text-anchor='middle'>E</text>\n<text x='215' y='110' font-size='12' fill='#1A2332' text-anchor='middle'>F</text>\n<text x='160' y='32' font-size='12' fill='#0F766E' text-anchor='middle'>周长 18</text>"
  },
  {
    id: "q-m8-253",
    knowledgePointId: "kp-m8-38",
    subject: "math",
    difficulty: "advanced",
    stem: "在 △ABC 中，D、E 分别是 AB、AC 的中点，DE = 3，则 BC = （　）",
    options: [
      "1.5",
      "6",
      "9",
      "3"
    ],
    answerIndex: 1,
    explanation: "DE = BC ÷ 2，所以 BC = 2 × DE = 6。",
    errorTypeHint: "calculation",
    figure: "<line x1='160' y1='50' x2='70' y2='180' stroke='#1A2332' stroke-width='1.5' fill='none'/>\n<line x1='160' y1='50' x2='250' y2='180' stroke='#1A2332' stroke-width='1.5' fill='none'/>\n<line x1='70' y1='180' x2='250' y2='180' stroke='#1A2332' stroke-width='1.5' fill='none'/>\n<line x1='115' y1='115' x2='205' y2='115' stroke='#1A2332' stroke-width='1.5' fill='none'/>\n<line x1='107' y1='107' x2='110' y2='110' stroke='#1A2332' stroke-width='1.5'/>\n<line x1='121' y1='107' x2='118' y2='110' stroke='#1A2332' stroke-width='1.5'/>\n<line x1='210' y1='107' x2='207' y2='110' stroke='#1A2332' stroke-width='1.5'/>\n<line x1='196' y1='107' x2='199' y2='110' stroke='#1A2332' stroke-width='1.5'/>\n<text x='160' y='40' font-size='12' fill='#1A2332' text-anchor='middle'>A</text>\n<text x='58' y='194' font-size='12' fill='#1A2332' text-anchor='middle'>B</text>\n<text x='262' y='194' font-size='12' fill='#1A2332' text-anchor='middle'>C</text>\n<text x='105' y='128' font-size='12' fill='#1A2332' text-anchor='middle'>D</text>\n<text x='215' y='128' font-size='12' fill='#1A2332' text-anchor='middle'>E</text>\n<text x='160' y='108' font-size='12' fill='#0F766E' text-anchor='middle'>3</text>"
  },
  {
    id: "q-m8-254",
    knowledgePointId: "kp-m8-38",
    subject: "math",
    difficulty: "basic",
    stem: "三角形的中位线与三角形的中线（　）",
    options: [
      "一定垂直",
      "一定平行",
      "是不同的线段",
      "是同一条线段"
    ],
    answerIndex: 2,
    explanation: "中位线是两边中点连线，中线是顶点到对边中点的线段。它们是不同的线段。",
    errorTypeHint: "concept"
  },
  {
    id: "q-m8-255",
    knowledgePointId: "kp-m8-38",
    subject: "math",
    difficulty: "challenge",
    stem: "在 △ABC 中，D 是 AB 的中点，E 是 AC 的中点，F 是 BC 的中点。若 AB = 8，BC = 10，AC = 6，则 △DEF 的形状是（　）",
    options: [
      "等边三角形",
      "直角三角形",
      "钝角三角形",
      "等腰三角形"
    ],
    answerIndex: 1,
    explanation: "DE = BC/2 = 5，EF = AC/2 = 3，DF = AB/2 = 4。3² + 4² = 25 = 5²，由逆定理是直角三角形。",
    errorTypeHint: "method",
    figure: "<line x1='55' y1='185' x2='260' y2='185' stroke='#1A2332' stroke-width='1.5' fill='none'/>\n<line x1='55' y1='185' x2='185' y2='55' stroke='#1A2332' stroke-width='1.5' fill='none'/>\n<line x1='260' y1='185' x2='185' y2='55' stroke='#1A2332' stroke-width='1.5' fill='none'/>\n<line x1='157.5' y1='185' x2='120' y2='120' stroke='#1A2332' stroke-width='1.5' fill='none'/>\n<line x1='120' y1='120' x2='222.5' y2='120' stroke='#1A2332' stroke-width='1.5' fill='none'/>\n<line x1='222.5' y1='120' x2='157.5' y2='185' stroke='#1A2332' stroke-width='1.5' fill='none'/>\n<line x1='150' y1='181' x2='153' y2='184' stroke='#1A2332' stroke-width='1.5'/>\n<line x1='165' y1='181' x2='162' y2='184' stroke='#1A2332' stroke-width='1.5'/>\n<line x1='123' y1='114' x2='126' y2='117' stroke='#1A2332' stroke-width='1.5'/>\n<line x1='117' y1='126' x2='114' y2='123' stroke='#1A2332' stroke-width='1.5'/>\n<line x1='217' y1='114' x2='220' y2='117' stroke='#1A2332' stroke-width='1.5'/>\n<line x1='228' y1='123' x2='225' y2='126' stroke='#1A2332' stroke-width='1.5'/>\n<text x='43' y='201' font-size='12' fill='#1A2332' text-anchor='middle'>A</text>\n<text x='272' y='201' font-size='12' fill='#1A2332' text-anchor='middle'>B</text>\n<text x='185' y='43' font-size='12' fill='#1A2332' text-anchor='middle'>C</text>\n<text x='139' y='197' font-size='12' fill='#1A2332' text-anchor='middle'>D</text>\n<text x='99' y='133' font-size='12' fill='#1A2332' text-anchor='middle'>E</text>\n<text x='241' y='133' font-size='12' fill='#1A2332' text-anchor='middle'>F</text>\n<text x='172' y='200' font-size='12' fill='#0F766E' text-anchor='middle'>8</text>\n<text x='105' y='110' font-size='12' fill='#0F766E' text-anchor='middle'>6</text>\n<text x='241' y='110' font-size='12' fill='#0F766E' text-anchor='middle'>10</text>"
  },
  {
    id: "q-m8-256",
    knowledgePointId: "kp-m8-38",
    subject: "math",
    difficulty: "challenge",
    stem: "在 △ABC 中，D、E 分别是 AB、AC 的中点，DE ∥ BC。若 △ADE 的面积为 4，则 △ABC 的面积为（　）",
    options: [
      "16",
      "8",
      "12",
      "4"
    ],
    answerIndex: 0,
    explanation: "DE 是中位线，相似比 1:2，面积比 1:4。△ABC 面积 = 4 × 4 = 16。",
    errorTypeHint: "method",
    figure: "<line x1='160' y1='50' x2='70' y2='180' stroke='#1A2332' stroke-width='1.5' fill='none'/>\n<line x1='160' y1='50' x2='250' y2='180' stroke='#1A2332' stroke-width='1.5' fill='none'/>\n<line x1='70' y1='180' x2='250' y2='180' stroke='#1A2332' stroke-width='1.5' fill='none'/>\n<line x1='115' y1='115' x2='205' y2='115' stroke='#1A2332' stroke-width='1.5' fill='none'/>\n<line x1='107' y1='107' x2='110' y2='110' stroke='#1A2332' stroke-width='1.5'/>\n<line x1='121' y1='107' x2='118' y2='110' stroke='#1A2332' stroke-width='1.5'/>\n<line x1='210' y1='107' x2='207' y2='110' stroke='#1A2332' stroke-width='1.5'/>\n<line x1='196' y1='107' x2='199' y2='110' stroke='#1A2332' stroke-width='1.5'/>\n<text x='160' y='40' font-size='12' fill='#1A2332' text-anchor='middle'>A</text>\n<text x='58' y='194' font-size='12' fill='#1A2332' text-anchor='middle'>B</text>\n<text x='262' y='194' font-size='12' fill='#1A2332' text-anchor='middle'>C</text>\n<text x='105' y='128' font-size='12' fill='#1A2332' text-anchor='middle'>D</text>\n<text x='215' y='128' font-size='12' fill='#1A2332' text-anchor='middle'>E</text>\n<text x='160' y='102' font-size='12' fill='#0F766E' text-anchor='middle'>4</text>"
  },
  {
    id: "q-m8-257",
    knowledgePointId: "kp-m8-39",
    subject: "math",
    difficulty: "basic",
    stem: "数据 2、4、6、8、10 的平均数是（　）",
    options: [
      "5",
      "8",
      "6",
      "30"
    ],
    answerIndex: 2,
    explanation: "(2 + 4 + 6 + 8 + 10) ÷ 5 = 30 ÷ 5 = 6。",
    errorTypeHint: "calculation"
  },
  {
    id: "q-m8-258",
    knowledgePointId: "kp-m8-39",
    subject: "math",
    difficulty: "basic",
    stem: "一组数据的平均数是 8，数据个数是 5，则数据总和是（　）",
    options: [
      "13",
      "32",
      "8",
      "40"
    ],
    answerIndex: 3,
    explanation: "总和 = 平均数 × 个数 = 8 × 5 = 40。",
    errorTypeHint: "calculation"
  },
  {
    id: "q-m8-259",
    knowledgePointId: "kp-m8-39",
    subject: "math",
    difficulty: "basic",
    stem: "加权平均数中，\"权\"的含义是（　）",
    options: [
      "数据出现的频数或重要程度",
      "数据的方差",
      "数据的个数",
      "数据的大小"
    ],
    answerIndex: 0,
    explanation: "\"权\"表示各数据的重要程度或出现频数，权越大该数据对平均数的影响越大。",
    errorTypeHint: "concept"
  },
  {
    id: "q-m8-260",
    knowledgePointId: "kp-m8-39",
    subject: "math",
    difficulty: "advanced",
    stem: "某次考试，平时成绩 80 分（占 30%），期末 90 分（占 70%），总评成绩是（　）",
    options: [
      "85",
      "88",
      "87",
      "86"
    ],
    answerIndex: 2,
    explanation: "加权平均：80 × 0.3 + 90 × 0.7 = 24 + 63 = 87。",
    errorTypeHint: "calculation"
  },
  {
    id: "q-m8-261",
    knowledgePointId: "kp-m8-39",
    subject: "math",
    difficulty: "advanced",
    stem: "一组数据中有极端值时，更能代表一般水平的统计量是（　）",
    options: [
      "平均数",
      "中位数",
      "众数",
      "方差"
    ],
    answerIndex: 1,
    explanation: "平均数容易受极端值影响（被拉高或拉低），中位数不受极端值影响，更能代表一般水平。",
    errorTypeHint: "concept"
  },
  {
    id: "q-m8-262",
    knowledgePointId: "kp-m8-40",
    subject: "math",
    difficulty: "basic",
    stem: "数据 3、5、5、7、9 的中位数是（　）",
    options: [
      "5",
      "6",
      "7",
      "9"
    ],
    answerIndex: 0,
    explanation: "数据已排序，共 5 个，中位数取第 3 个，即 5。",
    errorTypeHint: "calculation"
  },
  {
    id: "q-m8-263",
    knowledgePointId: "kp-m8-40",
    subject: "math",
    difficulty: "basic",
    stem: "数据 2、3、3、4、5、5、5、6 的众数是（　）",
    options: [
      "3",
      "6",
      "4",
      "5"
    ],
    answerIndex: 3,
    explanation: "5 出现 3 次（最多），所以众数是 5。",
    errorTypeHint: "calculation"
  },
  {
    id: "q-m8-264",
    knowledgePointId: "kp-m8-40",
    subject: "math",
    difficulty: "basic",
    stem: "将一组数据从小到大排列后，位于中间位置的数叫做这组数据的（　）",
    options: [
      "平均数",
      "方差",
      "中位数",
      "众数"
    ],
    answerIndex: 2,
    explanation: "中位数是排序后位于中间位置的数（偶数个取中间两个的平均数）。",
    errorTypeHint: "concept"
  },
  {
    id: "q-m8-265",
    knowledgePointId: "kp-m8-40",
    subject: "math",
    difficulty: "advanced",
    stem: "数据 1、2、3、4、5、6 的中位数是（　）",
    options: [
      "6",
      "3.5",
      "4",
      "3"
    ],
    answerIndex: 1,
    explanation: "共 6 个数据（偶数），中位数 = 中间两个数（3 和 4）的平均 = 3.5。",
    errorTypeHint: "calculation"
  },
  {
    id: "q-m8-266",
    knowledgePointId: "kp-m8-40",
    subject: "math",
    difficulty: "advanced",
    stem: "数据 2、3、3、4、x 的众数是 3，则 x 不能取的值是（　）",
    options: [
      "5",
      "1",
      "3",
      "4"
    ],
    answerIndex: 3,
    explanation: "众数是出现次数最多的数。3 已出现 2 次。若 x = 4，4 也出现 2 次，众数变为 3 和 4（两个众数），不再是唯一的 3。其他值不会影响众数为 3。",
    errorTypeHint: "concept"
  },
  {
    id: "q-m8-267",
    knowledgePointId: "kp-m8-41",
    subject: "math",
    difficulty: "basic",
    stem: "方差越小，说明数据（　）",
    options: [
      "平均数越大",
      "越分散",
      "个数越多",
      "越稳定"
    ],
    answerIndex: 3,
    explanation: "方差衡量数据的波动大小。方差越小，数据越集中在平均数附近，越稳定。",
    errorTypeHint: "concept"
  },
  {
    id: "q-m8-268",
    knowledgePointId: "kp-m8-41",
    subject: "math",
    difficulty: "basic",
    stem: "方差的计算公式中，每个数据先减去（　）",
    options: [
      "最大值",
      "平均数",
      "中位数",
      "最小值"
    ],
    answerIndex: 1,
    explanation: "方差 = 各数据与平均数之差的平方的平均数。",
    errorTypeHint: "concept"
  },
  {
    id: "q-m8-269",
    knowledgePointId: "kp-m8-41",
    subject: "math",
    difficulty: "basic",
    stem: "比较两组数据的波动大小，应比较它们的（　）",
    options: [
      "平均数",
      "众数",
      "中位数",
      "方差"
    ],
    answerIndex: 3,
    explanation: "方差是衡量数据波动大小的统计量，方差越大波动越大。",
    errorTypeHint: "concept"
  },
  {
    id: "q-m8-270",
    knowledgePointId: "kp-m8-41",
    subject: "math",
    difficulty: "advanced",
    stem: "数据 2、4、4、6、8 的方差是（　）",
    options: [
      "4",
      "4.16",
      "2.8",
      "5"
    ],
    answerIndex: 1,
    explanation: "平均数 = 4.8。S² = [(2−4.8)² + (4−4.8)² + (4−4.8)² + (6−4.8)² + (8−4.8)²] ÷ 5 = (7.84 + 0.64 + 0.64 + 1.44 + 10.24) ÷ 5 = 20.8 ÷ 5 = 4.16。",
    errorTypeHint: "calculation"
  },
  {
    id: "q-m8-271",
    knowledgePointId: "kp-m8-41",
    subject: "math",
    difficulty: "advanced",
    stem: "甲、乙两人射击，甲的平均成绩 85、方差 10；乙的平均成绩 85、方差 20。则（　）",
    options: [
      "无法判断",
      "两人一样稳定",
      "乙更稳定",
      "甲更稳定"
    ],
    answerIndex: 3,
    explanation: "平均成绩相同，甲的方差 10 < 乙的方差 20，甲的波动更小，更稳定。",
    errorTypeHint: "concept"
  }
]
