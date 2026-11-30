import type { KnowledgePoint, Question } from '../../db/types'

export const knowledgePoints: KnowledgePoint[] = [
  {
    id: "kp-m9-1",
    subject: "math",
    grade: "九年级上",
    chapter: "一元二次方程",
    name: "一元二次方程的概念",
    definition: "只含有一个未知数，并且未知数的最高次数是 2 的整式方程，叫做一元二次方程。一般形式为 ax² + bx + c = 0（a ≠ 0），其中 a 是二次项系数，b 是一次项系数，c 是常数项。",
    intuition: "三个关键词：一元（只有一个未知数）、二次（最高次数是 2）、整式方程（未知数不在分母、根号下）。把方程整理成一般式后，只要 x² 的系数 a 不是 0，它就是一元二次方程。",
    formulas: [
      "ax^2 + bx + c = 0 \\ (a \\neq 0)"
    ],
    examples: [
      {
        title: "化为一般式并指出各项系数",
        problem: "把方程 2x(x − 1) = 3x + 2 化为一般式，指出二次项系数、一次项系数和常数项。",
        steps: [
          "展开左边：2x² − 2x = 3x + 2",
          "把所有项移到左边：2x² − 2x − 3x − 2 = 0，即 2x² − 5x − 2 = 0",
          "对照一般式 ax² + bx + c = 0，得 a = 2，b = −5，c = −2"
        ],
        answer: "一般式为 2x² − 5x − 2 = 0，二次项系数 2，一次项系数 −5，常数项 −2。"
      }
    ],
    mistakes: [
      "忘记 a ≠ 0 这个前提，说 ax² + bx + c = 0 就是一元二次方程",
      "移项化一般式时符号出错，例如 2x² − 2x = 3x + 2 移项后写成 2x² + 5x − 2 = 0"
    ],
    prerequisites: [],
    nexts: [
      "kp-m9-2"
    ]
  },
  {
    id: "kp-m9-2",
    subject: "math",
    grade: "九年级上",
    chapter: "一元二次方程",
    name: "直接开平方法",
    definition: "对于形如 (x + m)² = n（n ≥ 0）的方程，两边直接开平方，得到 x + m = ±√n，从而解得 x = −m ± √n。这种解法叫直接开平方法。",
    intuition: "把方程看成\"某个整体的平方等于 n\"，开方就能把这个整体解出来。关键是开平方时要取正负两个值，否则会漏掉一个根。",
    formulas: [
      "(x+m)^2 = n \\ (n \\geq 0) \\Rightarrow x+m = \\pm\\sqrt{n}",
      "x = -m \\pm \\sqrt{n}"
    ],
    examples: [
      {
        title: "解形如 (x − a)² = n 的方程",
        problem: "用直接开平方法解方程 (x − 3)² = 16。",
        steps: [
          "两边开平方，得 x − 3 = ±4",
          "当 x − 3 = 4 时，x = 7",
          "当 x − 3 = −4 时，x = −1"
        ],
        answer: "x = 7 或 x = −1"
      }
    ],
    mistakes: [
      "开平方时忘记 ±，只写出一个根",
      "遇到 (x − a)² = −4 这类 n < 0 的方程仍然强行开方，实数范围内它没有解"
    ],
    prerequisites: [
      "kp-m9-1"
    ],
    nexts: [
      "kp-m9-3"
    ]
  },
  {
    id: "kp-m9-3",
    subject: "math",
    grade: "九年级上",
    chapter: "一元二次方程",
    name: "配方法",
    definition: "通过配成完全平方式来解一元二次方程的方法叫配方法。步骤：把二次项系数化为 1，移常数项到右边，两边加上一次项系数一半的平方，再用直接开平方法求解。",
    intuition: "配方就是\"造一个完全平方\"：把 x² + bx 凑成 (x + b/2)²，代价是多加了 (b/2)²，两边同时补上就平衡了。配好后就能开平方。",
    formulas: [
      "x^2 + bx = \\left(x + \\frac{b}{2}\\right)^2 - \\left(\\frac{b}{2}\\right)^2",
      "\\left(x + \\frac{b}{2}\\right)^2 = x^2 + bx + \\frac{b^2}{4}"
    ],
    examples: [
      {
        title: "用配方法解一元二次方程",
        problem: "用配方法解方程 x² − 6x + 4 = 0。",
        steps: [
          "移常数项：x² − 6x = −4",
          "两边加上一次项系数一半的平方 (−6/2)² = 9：x² − 6x + 9 = −4 + 9，即 (x − 3)² = 5",
          "开平方：x − 3 = ±√5，得 x = 3 ± √5"
        ],
        answer: "x = 3 + √5 或 x = 3 − √5"
      }
    ],
    mistakes: [
      "只在左边加上 (b/2)²，忘记右边也要加，破坏了等式",
      "二次项系数不为 1 时没有先化为 1 就直接配方"
    ],
    prerequisites: [
      "kp-m9-2"
    ],
    nexts: [
      "kp-m9-4"
    ]
  },
  {
    id: "kp-m9-4",
    subject: "math",
    grade: "九年级上",
    chapter: "一元二次方程",
    name: "公式法",
    definition: "一元二次方程 ax² + bx + c = 0（a ≠ 0）的求根公式为 x = (−b ± √(b² − 4ac)) / (2a)。其中 Δ = b² − 4ac 叫判别式：Δ > 0 时有两个不相等实根，Δ = 0 时有两个相等实根，Δ < 0 时没有实数根。",
    intuition: "公式法是把配方过程提前做完的\"成品结论\"：任何一元二次方程，只要确定 a、b、c 代入即可。判别式 Δ 像\"根的探测器\"，先算它就知道有几个根。",
    formulas: [
      "x = \\frac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}",
      "\\Delta = b^2 - 4ac"
    ],
    examples: [
      {
        title: "用求根公式解方程",
        problem: "用公式法解方程 2x² + 3x − 2 = 0。",
        steps: [
          "确定 a = 2，b = 3，c = −2",
          "Δ = 3² − 4 × 2 × (−2) = 9 + 16 = 25 > 0，有两个不相等实根",
          "代入公式：x = (−3 ± 5) / (2 × 2)，得 x = 1/2 或 x = −2"
        ],
        answer: "x = 1/2 或 x = −2"
      }
    ],
    mistakes: [
      "代入 a、b、c 时符号出错，尤其 c 为负数时 b² − 4ac 写成 b² − 4ac 变成加错号",
      "分母忘记是 2a，写成 (−b ± √Δ) / a"
    ],
    prerequisites: [
      "kp-m9-3"
    ],
    nexts: [
      "kp-m9-5"
    ]
  },
  {
    id: "kp-m9-5",
    subject: "math",
    grade: "九年级上",
    chapter: "一元二次方程",
    name: "因式分解法",
    definition: "如果一元二次方程一边可以化为两个因式的积、另一边为 0，那么使每个因式等于 0，分别求解。常用分解手段：提公因式、平方差公式、完全平方公式。",
    intuition: "核心依据是\"A × B = 0 则 A = 0 或 B = 0\"，把一个二次方程拆成两个一次方程。前提是右边必须先变成 0，才能\"因式为零\"。",
    formulas: [
      "AB = 0 \\Leftrightarrow A = 0 \\text{ 或 } B = 0"
    ],
    examples: [
      {
        title: "因式分解法解方程",
        problem: "用因式分解法解方程 x² − 5x + 6 = 0。",
        steps: [
          "分解二次三项式：x² − 5x + 6 = (x − 2)(x − 3)",
          "令每个因式为 0：x − 2 = 0 或 x − 3 = 0",
          "解得 x = 2 或 x = 3"
        ],
        answer: "x = 2 或 x = 3"
      }
    ],
    mistakes: [
      "方程右边不是 0 就直接分解，例如把 x² − 5x = −6 写成 (x − 2)(x − 3) = −6（错误，应先移项）",
      "两边同除以含未知数的因式导致丢根，如 x² = 3x 两边除以 x 只得 x = 3，漏了 x = 0"
    ],
    prerequisites: [
      "kp-m9-4"
    ],
    nexts: [
      "kp-m9-6"
    ]
  },
  {
    id: "kp-m9-6",
    subject: "math",
    grade: "九年级上",
    chapter: "一元二次方程",
    name: "根与系数的关系",
    definition: "若一元二次方程 ax² + bx + c = 0（a ≠ 0）的两个实数根为 x₁、x₂，则 x₁ + x₂ = −b/a，x₁ · x₂ = c/a。这就是根与系数的关系（韦达定理）。",
    intuition: "不用解方程就能知道两根的\"和与积\"：和看一次项系数（带负号），积看常数项，都要除以二次项系数。它把\"根的对称式\"变成系数的运算。",
    formulas: [
      "x_1 + x_2 = -\\frac{b}{a}",
      "x_1 x_2 = \\frac{c}{a}"
    ],
    examples: [
      {
        title: "利用根与系数求对称式的值",
        problem: "已知 x² − 3x − 4 = 0 的两根为 x₁、x₂，求 x₁² + x₂² 的值。",
        steps: [
          "由根与系数的关系：x₁ + x₂ = 3，x₁ x₂ = −4",
          "恒等变形：x₁² + x₂² = (x₁ + x₂)² − 2x₁x₂",
          "代入：3² − 2 × (−4) = 9 + 8 = 17"
        ],
        answer: "x₁² + x₂² = 17"
      }
    ],
    mistakes: [
      "两根之和忘记负号，写成 b/a（正确是 −b/a）",
      "方程没化成一般式就直接套公式"
    ],
    prerequisites: [
      "kp-m9-5"
    ],
    nexts: [
      "kp-m9-7"
    ]
  },
  {
    id: "kp-m9-7",
    subject: "math",
    grade: "九年级上",
    chapter: "一元二次方程",
    name: "一元二次方程的实际应用",
    definition: "用一元二次方程解决增长率、面积、传播、利润等实际问题。步骤：设未知数 → 找等量关系列方程 → 解方程 → 检验并取符合实际意义的解。",
    intuition: "应用题往往列出两个根，其中一个不符合实际（负数、超出范围、不符合题意），所以要\"双重检验\"：既验算方程，也用实际意义筛选。",
    formulas: [
      "a(1+x)^n = b \\text{（增长率模型）}"
    ],
    examples: [
      {
        title: "平均降价率问题",
        problem: "某商品原价 100 元，经过连续两次相同幅度的降价后售价为 81 元，求每次降价的百分率。",
        steps: [
          "设每次降价百分率为 x，则一次降价后为 100(1 − x) 元，两次后为 100(1 − x)² 元",
          "列方程：100(1 − x)² = 81，得 (1 − x)² = 0.81",
          "开平方 1 − x = 0.9（负值 1 − x = −0.9 舍去），x = 0.1 = 10%"
        ],
        answer: "每次降价 10%"
      }
    ],
    mistakes: [
      "两次增长/降价写成 100(1 + 2x)，正确应为 100(1 + x)²",
      "解出的根不检验实际意义，把负数或超范围的值当答案"
    ],
    prerequisites: [
      "kp-m9-6"
    ],
    nexts: []
  },
  {
    id: "kp-m9-8",
    subject: "math",
    grade: "九年级上",
    chapter: "旋转",
    name: "旋转及其性质",
    definition: "在平面内，把一个图形绕一个定点沿某个方向转动一个角度，这样的图形运动称为旋转。定点叫旋转中心，转动的角度叫旋转角。旋转前后的图形全等。",
    intuition: "旋转像转盘：图形上每一个点都绕同一个中心转过相同的角度，每个点到中心的距离都不变。抓住\"中心、方向、角度\"三要素就能复原整个运动。",
    formulas: [
      "\\text{对应点到旋转中心的距离相等}",
      "\\text{对应点与旋转中心连线所成的角等于旋转角}"
    ],
    examples: [
      {
        title: "旋转中的不变量",
        problem: "△ABC 绕点 O 顺时针旋转 60° 得到 △A′B′C′，若 OA = 3 cm，求 OA′ 的长及 ∠AOA′ 的度数。",
        steps: [
          "旋转不改变点到旋转中心的距离，所以 OA′ = OA = 3 cm",
          "对应点与旋转中心连线的夹角等于旋转角，所以 ∠AOA′ = 60°",
          "同理 OB′ = OB，∠BOB′ = 60°"
        ],
        answer: "OA′ = 3 cm，∠AOA′ = 60°"
      }
    ],
    mistakes: [
      "把\"对应点连线的夹角\"当成旋转角，正确的旋转角是对应点与旋转中心连线的夹角",
      "漏掉旋转三要素中的旋转方向（顺时针与逆时针结果不同）"
    ],
    prerequisites: [],
    nexts: [
      "kp-m9-9"
    ]
  },
  {
    id: "kp-m9-9",
    subject: "math",
    grade: "九年级上",
    chapter: "旋转",
    name: "中心对称",
    definition: "把一个图形绕某一点旋转 180°，如果旋转后的图形能与另一个图形重合，那么这两个图形关于这个点对称或中心对称，这个点叫对称中心。绕对称中心旋转 180° 能与自身重合的图形叫中心对称图形。",
    intuition: "中心对称就是\"绕点转半圈后重合\"，像风车相对的两片叶子。对称中心恰好是每一对对应点连线的中点。",
    formulas: [
      "\\text{对称中心是对应点连线的中点}"
    ],
    examples: [
      {
        title: "判断中心对称图形",
        problem: "判断平行四边形是否为中心对称图形，若是，指出对称中心。",
        steps: [
          "平行四边形的对角线互相平分，交点记为 O",
          "绕 O 旋转 180° 后，每个顶点都落在其对顶点上，图形与自身重合",
          "因此平行四边形是中心对称图形，对称中心是对角线的交点"
        ],
        answer: "平行四边形是中心对称图形，对称中心为两条对角线的交点。"
      }
    ],
    mistakes: [
      "混淆轴对称与中心对称：轴对称是\"对折重合\"，中心对称是\"旋转 180° 重合\"",
      "认为等边三角形是中心对称图形（它是轴对称图形，但不是中心对称图形）"
    ],
    prerequisites: [
      "kp-m9-8"
    ],
    nexts: []
  },
  {
    id: "kp-m9-10",
    subject: "math",
    grade: "九年级上",
    chapter: "圆",
    name: "圆的概念与性质",
    definition: "在平面内，到定点的距离等于定长的点的集合叫做圆。定点叫圆心，定长叫半径。连接圆上任意两点的线段叫弦，经过圆心的弦叫直径。同圆或等圆的半径相等，直径是圆中最长的弦，且 d = 2r。",
    intuition: "圆是\"到中心一样远的所有点\"：用绳子固定一端，拉直画一圈就得到圆。圆上每一点到圆心的距离都等于半径，这是圆最根本的性质。",
    formulas: [
      "d = 2r"
    ],
    examples: [
      {
        title: "圆中半径与直径的计算",
        problem: "矩形 ABCD 中，AB = 6，BC = 8，若 A、B、C、D 四点都在同一个圆上，求这个圆的半径。",
        steps: [
          "矩形的四个顶点共圆时，圆心是对角线的交点，直径就是对角线",
          "由勾股定理，AC = √(AB² + BC²) = √(36 + 64) = 10",
          "半径 r = AC / 2 = 5"
        ],
        answer: "圆的半径为 5"
      }
    ],
    mistakes: [
      "说\"直径是弦\"正确，但说\"弦是直径\"错误——只有过圆心的弦才是直径",
      "把\"半径相等的圆\"当作同一个圆（它们可能是等圆，圆心不同）"
    ],
    prerequisites: [],
    nexts: [
      "kp-m9-11"
    ],
    figure: "<circle cx='150' cy='105' r='72' stroke='#1A2332' stroke-width='1.5' fill='none'/>\n<circle cx='150' cy='105' r='2.2' fill='#1A2332' stroke='none'/>\n<line x1='78' y1='105' x2='222' y2='105' stroke='#1A2332' stroke-width='1.5' fill='none'/>\n<line x1='82.3' y1='80.4' x2='186' y2='167.4' stroke='#1A2332' stroke-width='1.5' fill='none'/>\n<line x1='150' y1='105' x2='205.2' y2='58.7' stroke='#1A2332' stroke-width='1.5' fill='none' stroke-dasharray='4 3'/>\n<text x='142' y='96' font-size='12' fill='#1A2332' text-anchor='middle'>O</text>\n<text x='68' y='98' font-size='12' fill='#1A2332' text-anchor='middle'>C</text>\n<text x='232' y='98' font-size='12' fill='#1A2332' text-anchor='middle'>D</text>\n<text x='72' y='74' font-size='12' fill='#1A2332' text-anchor='middle'>A</text>\n<text x='196' y='180' font-size='12' fill='#1A2332' text-anchor='middle'>B</text>\n<text x='180' y='76' font-size='12' fill='#0F766E' text-anchor='middle'>r</text>\n<text x='248' y='200' font-size='12' fill='#0F766E' text-anchor='middle'>d=2r</text>"
  },
  {
    id: "kp-m9-11",
    subject: "math",
    grade: "九年级上",
    chapter: "圆",
    name: "垂径定理",
    definition: "垂直于弦的直径平分这条弦，并且平分弦所对的两条弧。反之，平分弦（弦不是直径）的直径垂直于弦，并且平分弦所对的两条弧。",
    intuition: "圆沿任意直径对折都会重合，所以垂直于弦的直径就像对称轴，把弦和它对的弧一起\"对折平分\"。常用辅助线：过圆心作弦的垂线，构成\"半径、半弦、弦心距\"的直角三角形。",
    formulas: [
      "OM \\perp AB \\Rightarrow AM = MB",
      "r^2 = d^2 + \\left(\\frac{l}{2}\\right)^2"
    ],
    examples: [
      {
        title: "利用垂径定理求弦心距",
        problem: "⊙O 的半径为 5，弦 AB = 8，求圆心 O 到弦 AB 的距离。",
        steps: [
          "过 O 作 OM ⊥ AB 于 M，由垂径定理，M 是 AB 中点，AM = 4",
          "在 Rt△OAM 中，OA = 5，AM = 4",
          "由勾股定理，OM = √(OA² − AM²) = √(25 − 16) = 3"
        ],
        answer: "圆心到弦 AB 的距离为 3",
        figure: "<circle cx='160' cy='108' r='60' stroke='#1A2332' stroke-width='1.5' fill='none'/><circle cx='160' cy='108' r='3' fill='#1A2332'/><line x1='160' y1='108' x2='112' y2='144' stroke='#1A2332' stroke-width='1.5'/><line x1='112' y1='144' x2='208' y2='144' stroke='#1A2332' stroke-width='1.5'/><line x1='160' y1='108' x2='160' y2='144' stroke='#1A2332' stroke-width='1.5' stroke-dasharray='4 3'/><path d='M160,136 L168,136 L168,144' stroke='#1A2332' stroke-width='1.2' fill='none'/><text x='170' y='124' font-size='12' fill='#1A2332' text-anchor='middle'>O</text><text x='102' y='160' font-size='12' fill='#1A2332' text-anchor='middle'>A</text><text x='218' y='160' font-size='12' fill='#1A2332' text-anchor='middle'>B</text><text x='128' y='115' font-size='12' fill='#0F766E' text-anchor='middle'>5</text><text x='160' y='164' font-size='12' fill='#0F766E' text-anchor='middle'>8</text>"
      }
    ],
    mistakes: [
      "使用\"平分弦的直径垂直于弦\"时忘记弦不能是直径这一条件",
      "勾股定理中把半径、半弦、弦心距的对应关系弄混（半径是斜边）"
    ],
    prerequisites: [
      "kp-m9-10"
    ],
    nexts: [
      "kp-m9-12"
    ],
    figure: "<circle cx='150' cy='80' r='75' stroke='#1A2332' stroke-width='1.5' fill='none'/>\n<circle cx='150' cy='80' r='2.2' fill='#1A2332' stroke='none'/>\n<line x1='96' y1='132' x2='204' y2='132' stroke='#1A2332' stroke-width='1.5' fill='none'/>\n<line x1='150' y1='80' x2='150' y2='132' stroke='#1A2332' stroke-width='1.5' fill='none'/>\n<line x1='150' y1='80' x2='96' y2='132' stroke='#1A2332' stroke-width='1.5' fill='none' stroke-dasharray='4 3'/>\n<path d='M150,122 L140,122 L140,132' stroke='#1A2332' stroke-width='1.2' fill='none'/>\n<text x='158' y='72' font-size='12' fill='#1A2332' text-anchor='middle'>O</text>\n<text x='158' y='146' font-size='12' fill='#1A2332' text-anchor='middle'>M</text>\n<text x='86' y='146' font-size='12' fill='#1A2332' text-anchor='middle'>A</text>\n<text x='214' y='146' font-size='12' fill='#1A2332' text-anchor='middle'>B</text>\n<text x='140' y='106' font-size='12' fill='#0F766E' text-anchor='middle'>d</text>\n<text x='112' y='100' font-size='12' fill='#0F766E' text-anchor='middle'>r</text>\n<text x='150' y='200' font-size='12' fill='#0F766E' text-anchor='middle'>OM⊥AB ⇒ AM=MB</text>\n<line x1='123' y1='128.5' x2='123' y2='135.5' stroke='#1A2332' stroke-width='1.5' fill='none'/>\n<line x1='177' y1='128.5' x2='177' y2='135.5' stroke='#1A2332' stroke-width='1.5' fill='none'/>"
  },
  {
    id: "kp-m9-12",
    subject: "math",
    grade: "九年级上",
    chapter: "圆",
    name: "圆周角",
    definition: "顶点在圆上，两边都与圆相交的角叫圆周角。同弧或等弧所对的圆周角等于这条弧所对圆心角的一半；同弧所对的圆周角相等；直径（或半圆）所对的圆周角是直角；90° 的圆周角所对的弦是直径。",
    intuition: "圆周角是\"站在圆边上向弧张望\"的角，无论站在弧上哪个位置，看到的弧一样大，所以圆周角相等；它永远是对应圆心角的一半。",
    formulas: [
      "\\angle \\text{圆周角} = \\frac{1}{2} \\angle \\text{圆心角}",
      "\\text{直径所对圆周角} = 90^\\circ"
    ],
    examples: [
      {
        title: "圆周角与圆心角的换算",
        problem: "⊙O 中，弧 AB 所对的圆心角 ∠AOB = 100°，点 C 在优弧 AB 上，求圆周角 ∠ACB 的度数。",
        steps: [
          "∠ACB 是弧 AB 所对的圆周角，∠AOB 是同弧所对的圆心角",
          "由圆周角定理，∠ACB = 1/2 ∠AOB",
          "∠ACB = 1/2 × 100° = 50°"
        ],
        answer: "∠ACB = 50°",
        figure: "<circle cx='160' cy='115' r='60' stroke='#1A2332' stroke-width='1.5' fill='none'/><circle cx='160' cy='115' r='3' fill='#1A2332'/><line x1='160' y1='115' x2='114' y2='76' stroke='#1A2332' stroke-width='1.5'/><line x1='160' y1='115' x2='206' y2='76' stroke='#1A2332' stroke-width='1.5'/><line x1='160' y1='175' x2='114' y2='76' stroke='#1A2332' stroke-width='1.5'/><line x1='160' y1='175' x2='206' y2='76' stroke='#1A2332' stroke-width='1.5'/><path d='M146.3,103.4 A18,18 0 0 1 173.7,103.4' stroke='#1A2332' stroke-width='1.2' fill='none'/><path d='M152.4,158.7 A18,18 0 0 1 167.6,158.7' stroke='#1A2332' stroke-width='1.2' fill='none'/><text x='104' y='66' font-size='12' fill='#1A2332' text-anchor='middle'>A</text><text x='216' y='66' font-size='12' fill='#1A2332' text-anchor='middle'>B</text><text x='160' y='194' font-size='12' fill='#1A2332' text-anchor='middle'>C</text><text x='172' y='112' font-size='12' fill='#1A2332' text-anchor='middle'>O</text><text x='160' y='88' font-size='12' fill='#0F766E' text-anchor='middle'>100°</text>"
      }
    ],
    mistakes: [
      "同一条弦所对的圆周角：在弦同侧相等，在弦异侧互补，漏掉\"同侧/异侧\"的讨论",
      "把圆心角与圆周角的关系记反，写成\"圆周角是圆心角的 2 倍\""
    ],
    prerequisites: [
      "kp-m9-11"
    ],
    nexts: [
      "kp-m9-13"
    ],
    figure: "<circle cx='150' cy='110' r='70' stroke='#1A2332' stroke-width='1.5' fill='none'/>\n<circle cx='150' cy='110' r='2.2' fill='#1A2332' stroke='none'/>\n<line x1='150' y1='110' x2='89.4' y2='145' stroke='#1A2332' stroke-width='1.5' fill='none'/>\n<line x1='150' y1='110' x2='210.6' y2='145' stroke='#1A2332' stroke-width='1.5' fill='none'/>\n<line x1='150' y1='40' x2='89.4' y2='145' stroke='#1A2332' stroke-width='1.5' fill='none'/>\n<line x1='150' y1='40' x2='210.6' y2='145' stroke='#1A2332' stroke-width='1.5' fill='none'/>\n<line x1='89.4' y1='145' x2='210.6' y2='145' stroke='#1A2332' stroke-width='1.5' fill='none'/>\n<path d='M142.5,53 A15,15 0 0,0 157.5,53' stroke='#1A2332' stroke-width='1.2' fill='none'/>\n<path d='M137,117.5 A15,15 0 0,0 163,117.5' stroke='#1A2332' stroke-width='1.2' fill='none'/>\n<text x='162' y='104' font-size='12' fill='#1A2332' text-anchor='middle'>O</text>\n<text x='77.4' y='161' font-size='12' fill='#1A2332' text-anchor='middle'>A</text>\n<text x='222.6' y='161' font-size='12' fill='#1A2332' text-anchor='middle'>B</text>\n<text x='150' y='28' font-size='12' fill='#1A2332' text-anchor='middle'>C</text>\n<text x='150' y='68' font-size='12' fill='#0F766E' text-anchor='middle'>θ</text>\n<text x='150' y='137' font-size='12' fill='#0F766E' text-anchor='middle'>2θ</text>\n<text x='150' y='200' font-size='12' fill='#0F766E' text-anchor='middle'>∠AOB=2∠ACB</text>"
  },
  {
    id: "kp-m9-13",
    subject: "math",
    grade: "九年级上",
    chapter: "圆",
    name: "点与圆的位置关系",
    definition: "设圆的半径为 r，点到圆心的距离为 d：当 d < r 时，点在圆内；当 d = r 时，点在圆上；当 d > r 时，点在圆外。",
    intuition: "把圆想成一个\"势力范围\"，d 是点到圆心的距离。拿 d 和半径比一比：比半径小就在圆内，正好等于就在圆上，比半径大就在圆外。",
    formulas: [
      "d < r \\Leftrightarrow \\text{点在圆内}",
      "d = r \\Leftrightarrow \\text{点在圆上}",
      "d > r \\Leftrightarrow \\text{点在圆外}"
    ],
    examples: [
      {
        title: "判断点与圆的位置关系",
        problem: "⊙O 的半径为 4，OA = 3，OB = 4，OC = 5，判断 A、B、C 三点与⊙O 的位置关系。",
        steps: [
          "OA = 3 < 4 = r，所以点 A 在圆内",
          "OB = 4 = r，所以点 B 在圆上",
          "OC = 5 > 4 = r，所以点 C 在圆外"
        ],
        answer: "A 在圆内，B 在圆上，C 在圆外",
        figure: "<circle cx='160' cy='110' r='60' stroke='#1A2332' stroke-width='1.5' fill='none'/><circle cx='160' cy='110' r='3' fill='#1A2332'/><line x1='160' y1='110' x2='121' y2='133' stroke='#1A2332' stroke-width='1.5'/><line x1='160' y1='110' x2='160' y2='50' stroke='#1A2332' stroke-width='1.5'/><line x1='160' y1='110' x2='226' y2='72' stroke='#1A2332' stroke-width='1.5'/><circle cx='121' cy='133' r='2' fill='#1A2332'/><circle cx='160' cy='50' r='2' fill='#1A2332'/><circle cx='226' cy='72' r='2' fill='#1A2332'/><text x='150' y='128' font-size='12' fill='#1A2332' text-anchor='middle'>O</text><text x='110' y='148' font-size='12' fill='#1A2332' text-anchor='middle'>A</text><text x='148' y='42' font-size='12' fill='#1A2332' text-anchor='middle'>B</text><text x='238' y='66' font-size='12' fill='#1A2332' text-anchor='middle'>C</text><text x='128' y='112' font-size='12' fill='#0F766E' text-anchor='middle'>3</text><text x='172' y='88' font-size='12' fill='#0F766E' text-anchor='middle'>4</text><text x='210' y='100' font-size='12' fill='#0F766E' text-anchor='middle'>5</text>"
      }
    ],
    mistakes: [
      "把 d < r 与 d > r 的对应关系记反",
      "过三点作圆时忽略\"三点不共线\"的条件（共线的三点不能确定一个圆）"
    ],
    prerequisites: [
      "kp-m9-12"
    ],
    nexts: [
      "kp-m9-14"
    ]
  },
  {
    id: "kp-m9-14",
    subject: "math",
    grade: "九年级上",
    chapter: "圆",
    name: "直线与圆的位置关系",
    definition: "设圆心到直线的距离为 d，圆的半径为 r：d > r 时直线与圆相离；d = r 时直线与圆相切（此时直线是圆的切线）；d < r 时直线与圆相交。切线垂直于过切点的半径。",
    intuition: "直线像一把尺子从远处靠近圆：d 是圆心到直线的最近距离。最近距离比半径大就碰不到（相离），正好等于半径就擦边（相切），小于半径就穿过去（相交）。",
    formulas: [
      "d > r \\text{ 相离}",
      "d = r \\text{ 相切}",
      "d < r \\text{ 相交}"
    ],
    examples: [
      {
        title: "判断直线与圆的位置关系",
        problem: "⊙O 的半径为 3，圆心 O 到直线 l 的距离为 5，判断直线 l 与⊙O 的位置关系。",
        steps: [
          "圆心到直线的距离 d = 5，半径 r = 3",
          "因为 d = 5 > 3 = r",
          "所以直线 l 与⊙O 相离"
        ],
        answer: "直线 l 与⊙O 相离",
        figure: "<circle cx='130' cy='130' r='45' stroke='#1A2332' stroke-width='1.5' fill='none'/><circle cx='130' cy='130' r='3' fill='#1A2332'/><line x1='50' y1='55' x2='285' y2='55' stroke='#1A2332' stroke-width='1.5'/><text x='296' y='59' font-size='12' fill='#1A2332' text-anchor='middle'>l</text><line x1='130' y1='130' x2='130' y2='55' stroke='#1A2332' stroke-width='1.5' stroke-dasharray='4 3'/><path d='M130,63 L138,63 L138,55' stroke='#1A2332' stroke-width='1.2' fill='none'/><line x1='130' y1='130' x2='130' y2='85' stroke='#1A2332' stroke-width='1.5'/><text x='118' y='148' font-size='12' fill='#1A2332' text-anchor='middle'>O</text><text x='112' y='102' font-size='12' fill='#0F766E' text-anchor='middle'>3</text><text x='142' y='98' font-size='12' fill='#0F766E' text-anchor='middle'>5</text>"
      }
    ],
    mistakes: [
      "把\"圆心到直线的距离\"与\"直线上的点到圆心的距离\"混为一谈（前者是垂线段长）",
      "忘记切线的重要性质：切线垂直于过切点的半径（常用辅助线：连切点与圆心）"
    ],
    prerequisites: [
      "kp-m9-13"
    ],
    nexts: [
      "kp-m9-15"
    ]
  },
  {
    id: "kp-m9-15",
    subject: "math",
    grade: "九年级上",
    chapter: "圆",
    name: "圆与圆的位置关系",
    definition: "设两圆半径为 R、r（R ≥ r），圆心距为 d：d > R + r 时外离；d = R + r 时外切；R − r < d < R + r 时相交；d = R − r 时内切；d < R − r 时内含。",
    intuition: "两个圆像两个泡泡，看圆心距与半径的和、差：和 R + r 是\"外侧刚好碰到\"的临界，差 R − r 是\"小圆刚好被套住\"的临界，夹在中间就是相交。",
    formulas: [
      "d > R+r \\text{ 外离};\\ d = R+r \\text{ 外切};\\ R-r < d < R+r \\text{ 相交}",
      "d = R-r \\text{ 内切};\\ d < R-r \\text{ 内含}"
    ],
    examples: [
      {
        title: "由圆心距判断两圆位置关系",
        problem: "两圆半径分别为 5 和 3，圆心距 d = 8，判断两圆的位置关系。",
        steps: [
          "R + r = 5 + 3 = 8",
          "圆心距 d = 8 = R + r",
          "所以两圆外切"
        ],
        answer: "两圆外切",
        figure: "<circle cx='110' cy='110' r='50' stroke='#1A2332' stroke-width='1.5' fill='none'/><circle cx='190' cy='110' r='30' stroke='#1A2332' stroke-width='1.5' fill='none'/><circle cx='110' cy='110' r='3' fill='#1A2332'/><circle cx='190' cy='110' r='3' fill='#1A2332'/><line x1='110' y1='110' x2='190' y2='110' stroke='#1A2332' stroke-width='1.5' stroke-dasharray='4 3'/><line x1='110' y1='110' x2='110' y2='60' stroke='#1A2332' stroke-width='1.5'/><line x1='190' y1='110' x2='220' y2='110' stroke='#1A2332' stroke-width='1.5'/><text x='118' y='84' font-size='12' fill='#0F766E' text-anchor='middle'>5</text><text x='212' y='102' font-size='12' fill='#0F766E' text-anchor='middle'>3</text><text x='150' y='100' font-size='12' fill='#0F766E' text-anchor='middle'>d = 8</text>"
      }
    ],
    mistakes: [
      "判断内切、内含时错误地与 R + r 比较（应该与 R − r 比较）",
      "忘记约定 R ≥ r，小圆半径减大圆半径出现负数"
    ],
    prerequisites: [
      "kp-m9-14"
    ],
    nexts: [
      "kp-m9-16"
    ]
  },
  {
    id: "kp-m9-16",
    subject: "math",
    grade: "九年级上",
    chapter: "圆",
    name: "正多边形与圆",
    definition: "各边相等、各角也相等的多边形叫正多边形。任何正多边形都有一个外接圆和一个内切圆，它们是同心圆，圆心叫正多边形的中心。正 n 边形的中心角等于 360°/n，把圆 n 等分后顺次连接分点就得到正 n 边形。",
    intuition: "正多边形是\"把圆均匀刻度后连起来的形状\"：正六边形像蜂窝的一格，正三角形像三等分披萨。边数越多越像圆。",
    formulas: [
      "\\text{中心角} = \\frac{360^\\circ}{n}",
      "\\text{内角} = \\frac{(n-2) \\times 180^\\circ}{n}"
    ],
    examples: [
      {
        title: "正六边形的半径",
        problem: "已知正六边形的边长为 2，求它的外接圆半径。",
        steps: [
          "正六边形的中心角为 360°/6 = 60°",
          "正六边形被半径分成 6 个正三角形，边长等于外接圆半径",
          "所以外接圆半径 R = 2"
        ],
        answer: "外接圆半径为 2",
        figure: "<circle cx='160' cy='112' r='52' stroke='#1A2332' stroke-width='1.5' fill='none'/><circle cx='160' cy='112' r='3' fill='#1A2332'/><line x1='160' y1='60' x2='205' y2='86' stroke='#1A2332' stroke-width='1.5'/><line x1='205' y1='86' x2='205' y2='138' stroke='#1A2332' stroke-width='1.5'/><line x1='205' y1='138' x2='160' y2='164' stroke='#1A2332' stroke-width='1.5'/><line x1='160' y1='164' x2='115' y2='138' stroke='#1A2332' stroke-width='1.5'/><line x1='115' y1='138' x2='115' y2='86' stroke='#1A2332' stroke-width='1.5'/><line x1='115' y1='86' x2='160' y2='60' stroke='#1A2332' stroke-width='1.5'/><line x1='160' y1='112' x2='205' y2='86' stroke='#1A2332' stroke-width='1.5'/><text x='224' y='116' font-size='12' fill='#0F766E' text-anchor='middle'>2</text>"
      }
    ],
    mistakes: [
      "把中心角 360°/n 与内角 (n−2)×180°/n 混淆",
      "认为任意多边形都有外接圆（只有正多边形或特定多边形才有）"
    ],
    prerequisites: [
      "kp-m9-15"
    ],
    nexts: [
      "kp-m9-17"
    ]
  },
  {
    id: "kp-m9-17",
    subject: "math",
    grade: "九年级上",
    chapter: "圆",
    name: "弧长与扇形面积",
    definition: "半径为 r 的圆中，n° 的圆心角所对的弧长 l = nπr/180；该圆心角所在的扇形面积 S = nπr²/360，也可以写成 S = lr/2。",
    intuition: "弧长是\"圆周长的一段\"，扇形是\"圆面积的一块\"，它们都占整个圆的 n/360。记住：弧长按一次比例分圆周，面积按同样比例分圆面积。",
    formulas: [
      "l = \\frac{n\\pi r}{180}",
      "S = \\frac{n\\pi r^2}{360} = \\frac{1}{2}lr"
    ],
    examples: [
      {
        title: "求弧长与扇形面积",
        problem: "已知扇形的半径为 6，圆心角为 120°，求它的弧长和面积。",
        steps: [
          "弧长 l = 120 × π × 6 / 180 = 4π",
          "面积 S = 120 × π × 6² / 360 = 12π",
          "验证 S = lr/2 = 4π × 6 / 2 = 12π，一致"
        ],
        answer: "弧长 4π，扇形面积 12π",
        figure: "<path d='M102.4,104.5 A55,55 0 0 1 197.6,104.5' stroke='#1A2332' stroke-width='1.5' fill='none'/><line x1='150' y1='132' x2='102.4' y2='104.5' stroke='#1A2332' stroke-width='1.5'/><line x1='150' y1='132' x2='197.6' y2='104.5' stroke='#1A2332' stroke-width='1.5'/><circle cx='150' cy='132' r='3' fill='#1A2332'/><path d='M134.4,123 A18,18 0 0 1 165.6,123' stroke='#1A2332' stroke-width='1.2' fill='none'/><text x='138' y='150' font-size='12' fill='#1A2332' text-anchor='middle'>O</text><text x='150' y='102' font-size='12' fill='#0F766E' text-anchor='middle'>120°</text><text x='116' y='112' font-size='12' fill='#0F766E' text-anchor='middle'>6</text>"
      }
    ],
    mistakes: [
      "公式里代入直径而不是半径",
      "S = lr/2 中的 l 是弧长，误用成圆的周长 2πr"
    ],
    prerequisites: [
      "kp-m9-16"
    ],
    nexts: []
  },
  {
    id: "kp-m9-18",
    subject: "math",
    grade: "九年级上",
    chapter: "概率初步",
    name: "随机事件",
    definition: "在一定条件下，可能发生也可能不发生的事件叫随机事件；必然会发生的事件叫必然事件；不可能发生的事件叫不可能事件。必然事件与不可能事件统称确定事件。",
    intuition: "生活里\"明天下雨\"可能下也可能不下——随机；\"太阳从东方升起\"——必然；\"石头孵出小鸡\"——不可能。判断关键是\"一定条件下\"这件事到底能不能发生。",
    formulas: [],
    examples: [
      {
        title: "判断事件类型",
        problem: "判断下列事件是必然事件、不可能事件还是随机事件：(1) 掷一枚均匀骰子，点数大于 6；(2) 画一个三角形，内角和为 180°；(3) 抛一枚硬币，正面朝上。",
        steps: [
          "骰子点数最大是 6，不可能大于 6，是不可能事件",
          "三角形内角和恒为 180°，是必然事件",
          "硬币可能正面朝上也可能反面朝上，是随机事件"
        ],
        answer: "(1) 不可能事件；(2) 必然事件；(3) 随机事件"
      }
    ],
    mistakes: [
      "把\"可能性很小\"的随机事件当作不可能事件（如买彩票中奖仍是随机事件）",
      "忽略\"一定条件下\"这个前提，脱离条件判断事件类型"
    ],
    prerequisites: [],
    nexts: [
      "kp-m9-19"
    ]
  },
  {
    id: "kp-m9-19",
    subject: "math",
    grade: "九年级上",
    chapter: "概率初步",
    name: "概率",
    definition: "一般地，对于随机事件 A，把刻画其发生可能性大小的数值叫做事件 A 的概率，记作 P(A)。0 ≤ P(A) ≤ 1：必然事件 P(A) = 1，不可能事件 P(A) = 0。",
    intuition: "概率是\"可能性的刻度尺\"，从 0（绝无可能）到 1（必定发生）。概率越大，发生的可能性越大，但概率大不等于一定发生。",
    formulas: [
      "0 \\leq P(A) \\leq 1",
      "P(\\text{必然事件}) = 1",
      "P(\\text{不可能事件}) = 0"
    ],
    examples: [
      {
        title: "求简单事件的概率",
        problem: "掷一枚均匀的骰子，求点数为 3 的概率。",
        steps: [
          "所有等可能结果有 6 种：1、2、3、4、5、6",
          "点数为 3 的结果只有 1 种",
          "P(点数为 3) = 1/6"
        ],
        answer: "P(点数为 3) = 1/6"
      }
    ],
    mistakes: [
      "认为概率大的事件一定会发生（概率只是可能性大小）",
      "把 P = 0.5 理解成\"两次试验必有一次发生\""
    ],
    prerequisites: [
      "kp-m9-18"
    ],
    nexts: [
      "kp-m9-20"
    ]
  },
  {
    id: "kp-m9-20",
    subject: "math",
    grade: "九年级上",
    chapter: "概率初步",
    name: "列举法求概率",
    definition: "当一次试验涉及两步或结果有限且等可能时，用列表法或树状图列出所有等可能的结果，再按 P(A) = m/n 求概率，其中 n 是所有等可能结果数，m 是事件 A 包含的结果数。",
    intuition: "先把所有可能\"数清楚\"，概率就是\"目标结果数 ÷ 总结果数\"。列表适合两步试验，树状图适合两步及以上，别漏掉任何分支。",
    formulas: [
      "P(A) = \\frac{m}{n}"
    ],
    examples: [
      {
        title: "用列表法求概率",
        problem: "同时抛掷两枚均匀硬币，求恰好一枚正面朝上的概率。",
        steps: [
          "列出所有等可能结果：(正,正)、(正,反)、(反,正)、(反,反)，共 4 种",
          "恰好一枚正面朝上的结果有 2 种：(正,反)、(反,正)",
          "P = 2/4 = 1/2"
        ],
        answer: "P(恰好一枚正面朝上) = 1/2"
      }
    ],
    mistakes: [
      "结果不等可能却直接数个数（如两枚骰子\"点数和为 2\"只有一种排法，\"和为 7\"有六种，不能当作各占一份）",
      "树状图或列表漏掉分支，导致总结果数偏少"
    ],
    prerequisites: [
      "kp-m9-19"
    ],
    nexts: [
      "kp-m9-21"
    ]
  },
  {
    id: "kp-m9-21",
    subject: "math",
    grade: "九年级上",
    chapter: "概率初步",
    name: "用频率估计概率",
    definition: "在大量重复试验中，随机事件发生的频率会稳定在某个常数附近，这个常数就是该事件的概率。因此，当直接求概率困难时，可以用频率来估计概率。",
    intuition: "抛硬币 1000 次，正面朝上的频率会越来越接近 0.5。频率是\"试验版的概率\"：试验次数越多，频率越接近真实概率。",
    formulas: [
      "\\text{频率} = \\frac{\\text{频数}}{\\text{试验次数}}"
    ],
    examples: [
      {
        title: "用频率估计概率",
        problem: "某射手射击 200 次，命中 120 环（即命中目标 120 次），用频率估计他命中目标的概率。",
        steps: [
          "频率 = 命中次数 / 射击总次数 = 120 / 200",
          "计算得 0.6",
          "用频率估计概率约为 0.6"
        ],
        answer: "命中目标的概率约为 0.6"
      }
    ],
    mistakes: [
      "用很少次试验的频率直接当作精确概率（试验次数必须足够大）",
      "认为频率恒等于概率（频率在小范围波动，只稳定在概率附近）"
    ],
    prerequisites: [
      "kp-m9-20"
    ],
    nexts: []
  },
  {
    id: "kp-m9-22",
    subject: "math",
    grade: "九年级下",
    chapter: "二次函数",
    name: "二次函数的概念",
    definition: "一般地，形如 y = ax² + bx + c（a、b、c 是常数，a ≠ 0）的函数，叫做二次函数。其中 a ≠ 0 是关键条件，自变量 x 的最高次数是 2。",
    intuition: "二次函数描述\"抛物线运动\"：喷泉的水流、投篮的轨迹都是它的影子。a 决定开口的方向与胖瘦，b、c 影响位置。判断一个函数是不是二次函数，就看能不能化成标准形式且 x² 的系数不为 0。",
    formulas: [
      "y = ax^2 + bx + c \\ (a \\neq 0)"
    ],
    examples: [
      {
        title: "判断二次函数并确定系数",
        problem: "判断 y = 3x²、y = −2x² + x、y = x² + 1/x 是否为二次函数，并指出二次项系数。",
        steps: [
          "y = 3x²：符合定义，a = 3，是二次函数",
          "y = −2x² + x：符合定义，a = −2，是二次函数",
          "y = x² + 1/x：含 1/x 不是整式，不是二次函数"
        ],
        answer: "y = 3x² 和 y = −2x² + x 是二次函数；y = x² + 1/x 不是二次函数。"
      }
    ],
    mistakes: [
      "忘记 a ≠ 0 的条件，认为 y = bx + c 在 b = 0 时也是二次函数",
      "把 y = x² + 1/x、y = x² + √x 等非整式函数误认为二次函数"
    ],
    prerequisites: [],
    nexts: [
      "kp-m9-23"
    ]
  },
  {
    id: "kp-m9-23",
    subject: "math",
    grade: "九年级下",
    chapter: "二次函数",
    name: "二次函数的图像与性质",
    definition: "二次函数的图像是抛物线。y = a(x − h)² + k 的顶点是 (h, k)，对称轴是直线 x = h。a > 0 时开口向上，函数有最小值 k；a < 0 时开口向下，函数有最大值 k。|a| 越大开口越窄。",
    intuition: "顶点是抛物线的\"山峰或谷底\"，对称轴是它的\"中线\"，图像沿对称轴对折完全重合。|a| 控制胖瘦：a 大就陡峭，a 小就平缓。",
    formulas: [
      "y = a(x-h)^2 + k \\Rightarrow \\text{顶点}(h,k),\\ \\text{对称轴 } x = h",
      "y = ax^2+bx+c \\Rightarrow x = -\\frac{b}{2a},\\ y_{\\text{顶点}} = \\frac{4ac-b^2}{4a}"
    ],
    examples: [
      {
        title: "读出顶点式的关键信息",
        problem: "指出二次函数 y = −2(x − 1)² + 3 的开口方向、顶点坐标、对称轴和最值。",
        steps: [
          "a = −2 < 0，开口向下",
          "顶点式中 h = 1，k = 3，顶点为 (1, 3)",
          "对称轴为直线 x = 1；开口向下时顶点是最高点，最大值为 3"
        ],
        answer: "开口向下，顶点 (1, 3)，对称轴 x = 1，最大值 3"
      }
    ],
    mistakes: [
      "对称轴公式 x = −b/(2a) 漏掉负号",
      "顶点式中把 (x − h) 的 h 符号看反，例如 y = (x − 3)² 的顶点写成 (−3, 0)"
    ],
    prerequisites: [
      "kp-m9-22"
    ],
    nexts: [
      "kp-m9-24"
    ],
    figure: "<line x1='60' y1='180' x2='290' y2='180' stroke='#1A2332' stroke-width='1.5' fill='none'/>\n<line x1='60' y1='180' x2='60' y2='28' stroke='#1A2332' stroke-width='1.5' fill='none'/>\n<text x='296' y='185' font-size='12' fill='#1A2332' text-anchor='middle'>x</text>\n<text x='52' y='24' font-size='12' fill='#1A2332' text-anchor='middle'>y</text>\n<text x='48' y='192' font-size='12' fill='#1A2332' text-anchor='middle'>O</text>\n<path d='M55,32.5 L63.8,52.1 L72.5,69.9 L81.2,86.1 L90,100.6 L98.8,113.3 L107.5,124.4 L116.2,133.7 L125,141.4 L133.8,147.3 L142.5,151.6 L151.2,154.1 L160,155 L168.8,154.1 L177.5,151.6 L186.2,147.3 L195,141.4 L203.8,133.7 L212.5,124.4 L221.2,113.3 L230,100.6 L238.8,86.1 L247.5,69.9 L256.2,52.1 L265,32.5' stroke='#1A2332' stroke-width='1.5' fill='none'/>\n<line x1='160' y1='30' x2='160' y2='180' stroke='#1A2332' stroke-width='1.5' fill='none' stroke-dasharray='4 3'/>\n<line x1='60' y1='155' x2='160' y2='155' stroke='#1A2332' stroke-width='1.5' fill='none' stroke-dasharray='4 3'/>\n<circle cx='160' cy='155' r='2.2' fill='#1A2332' stroke='none'/>\n<text x='176' y='40' font-size='12' fill='#0F766E' text-anchor='middle'>x=h</text>\n<text x='48' y='158' font-size='12' fill='#0F766E' text-anchor='middle'>k</text>\n<text x='180' y='168' font-size='12' fill='#0F766E' text-anchor='middle'>(h,k)</text>\n<text x='160' y='200' font-size='13' fill='#0F766E' text-anchor='middle'>y=a(x-h)²+k</text>"
  },
  {
    id: "kp-m9-24",
    subject: "math",
    grade: "九年级下",
    chapter: "二次函数",
    name: "二次函数解析式",
    definition: "二次函数解析式有三种常用形式：一般式 y = ax² + bx + c；顶点式 y = a(x − h)² + k；交点式 y = a(x − x₁)(x − x₂)，其中 x₁、x₂ 是抛物线与 x 轴交点的横坐标。根据已知条件选设解析式，用待定系数法求出参数。",
    intuition: "知道什么就设什么形式：知道顶点用顶点式，知道与 x 轴的两个交点用交点式，知道任意三个点用一般式。选对形式，计算量减半。",
    formulas: [
      "y = ax^2 + bx + c",
      "y = a(x-h)^2 + k",
      "y = a(x-x_1)(x-x_2)"
    ],
    examples: [
      {
        title: "由顶点和一点求解析式",
        problem: "已知抛物线顶点为 (2, −1) 且经过点 (0, 3)，求其解析式。",
        steps: [
          "设顶点式 y = a(x − 2)² − 1",
          "代入点 (0, 3)：3 = a(0 − 2)² − 1，即 3 = 4a − 1，解得 a = 1",
          "所以 y = (x − 2)² − 1，展开得 y = x² − 4x + 3"
        ],
        answer: "y = (x − 2)² − 1 或 y = x² − 4x + 3"
      }
    ],
    mistakes: [
      "交点式中把与 x 轴交点 (x₁, 0) 写成 (x + x₁) 因式（应为 (x − x₁)）",
      "待定系数时代入点的坐标符号出错"
    ],
    prerequisites: [
      "kp-m9-23"
    ],
    nexts: [
      "kp-m9-25"
    ]
  },
  {
    id: "kp-m9-25",
    subject: "math",
    grade: "九年级下",
    chapter: "二次函数",
    name: "二次函数与一元二次方程",
    definition: "二次函数 y = ax² + bx + c 的图像与 x 轴交点的横坐标，就是一元二次方程 ax² + bx + c = 0 的实数根。Δ = b² − 4ac > 0 时抛物线与 x 轴有两个交点；Δ = 0 时有一个交点（相切）；Δ < 0 时没有交点。",
    intuition: "抛物线与 x 轴\"碰几次\"，方程就有几个实数根。判别式 Δ 就是\"交点个数的判官\"：Δ 的正负直接对应交点个数。",
    formulas: [
      "\\Delta > 0 \\Leftrightarrow \\text{两个交点}",
      "\\Delta = 0 \\Leftrightarrow \\text{一个交点}",
      "\\Delta < 0 \\Leftrightarrow \\text{没有交点}"
    ],
    examples: [
      {
        title: "求抛物线与 x 轴的交点",
        problem: "求抛物线 y = x² − 4x + 3 与 x 轴的交点坐标。",
        steps: [
          "令 y = 0，得 x² − 4x + 3 = 0",
          "因式分解 (x − 1)(x − 3) = 0，解得 x = 1 或 x = 3",
          "交点为 (1, 0) 和 (3, 0)"
        ],
        answer: "与 x 轴交于 (1, 0) 和 (3, 0)"
      }
    ],
    mistakes: [
      "把抛物线与 y 轴的交点 (0, c) 误认为与 x 轴的交点",
      "Δ = 0 时说成\"没有交点\"（其实是抛物线与 x 轴相切，有一个交点）"
    ],
    prerequisites: [
      "kp-m9-24"
    ],
    nexts: [
      "kp-m9-26"
    ]
  },
  {
    id: "kp-m9-26",
    subject: "math",
    grade: "九年级下",
    chapter: "二次函数",
    name: "二次函数的实际应用",
    definition: "二次函数常用于求最值问题：利润最大、用料最省、高度最大等。关键是建立函数关系式，写出自变量的取值范围，再结合顶点坐标和端点值确定最大（小）值。",
    intuition: "实际问题中的抛物线往往只取一段（x 有范围限制），最值可能在顶点，也可能在边界上。记住\"两头都看\"：顶点与端点一起比较才能定最值。",
    formulas: [
      "\\text{利润} = (\\text{售价} - \\text{成本}) \\times \\text{销量}"
    ],
    examples: [
      {
        title: "利润最大化问题",
        problem: "某商品进价 40 元，售价为 x 元时每天销量为 (300 − 10x) 件。问售价定为多少元时每天利润最大，最大利润是多少？",
        steps: [
          "设每天利润为 W 元，则 W = (x − 40)(300 − 10x)",
          "展开配方：W = −10x² + 700x − 12000 = −10(x − 35)² + 250",
          "a = −10 < 0，当 x = 35 时 W 取最大值 250"
        ],
        answer: "售价定为 35 元时利润最大，最大利润 250 元。"
      }
    ],
    mistakes: [
      "列关系式时把销量表达式写错或漏乘",
      "忽略 x 的实际取值范围（如售价必须高于进价、销量不能为负）"
    ],
    prerequisites: [
      "kp-m9-25"
    ],
    nexts: []
  },
  {
    id: "kp-m9-27",
    subject: "math",
    grade: "九年级下",
    chapter: "相似",
    name: "图形的相似",
    definition: "形状相同、大小不一定相等的两个图形叫做相似图形。对应角相等、对应边成比例的两个多边形叫做相似多边形，对应边的比叫相似比。",
    intuition: "相似就是\"放大或缩小的照片\"：形状完全没变，只是尺寸变了。判断两个多边形是否相似，既要对应角相等，也要对应边成比例，缺一不可。",
    formulas: [
      "\\frac{A_1B_1}{A_2B_2} = \\frac{B_1C_1}{B_2C_2} = \\frac{C_1A_1}{C_2A_2} = k"
    ],
    examples: [
      {
        title: "判断两个多边形是否相似",
        problem: "矩形 ABCD 的边长为 2 和 3，矩形 A′B′C′D′ 的边长为 4 和 6，它们相似吗？若相似，求相似比。",
        steps: [
          "对应角都是 90°，相等",
          "对应边的比 2/4 = 3/6 = 1/2，成比例",
          "所以两矩形相似，相似比为 1:2"
        ],
        answer: "相似，相似比为 1:2",
        figure: "<line x1='55' y1='85' x2='120' y2='85' stroke='#1A2332' stroke-width='1.5'/><line x1='120' y1='85' x2='120' y2='130' stroke='#1A2332' stroke-width='1.5'/><line x1='120' y1='130' x2='55' y2='130' stroke='#1A2332' stroke-width='1.5'/><line x1='55' y1='130' x2='55' y2='85' stroke='#1A2332' stroke-width='1.5'/><line x1='175' y1='75' x2='295' y2='75' stroke='#1A2332' stroke-width='1.5'/><line x1='295' y1='75' x2='295' y2='155' stroke='#1A2332' stroke-width='1.5'/><line x1='295' y1='155' x2='175' y2='155' stroke='#1A2332' stroke-width='1.5'/><line x1='175' y1='155' x2='175' y2='75' stroke='#1A2332' stroke-width='1.5'/><path d='M63,85 L63,93 L55,93' stroke='#1A2332' stroke-width='1.2' fill='none'/><path d='M183,75 L183,83 L175,83' stroke='#1A2332' stroke-width='1.2' fill='none'/><text x='45' y='78' font-size='12' fill='#1A2332' text-anchor='middle'>A</text><text x='130' y='78' font-size='12' fill='#1A2332' text-anchor='middle'>B</text><text x='130' y='148' font-size='12' fill='#1A2332' text-anchor='middle'>C</text><text x='45' y='148' font-size='12' fill='#1A2332' text-anchor='middle'>D</text><text x='167' y='66' font-size='12' fill='#1A2332' text-anchor='middle'>A′</text><text x='305' y='66' font-size='12' fill='#1A2332' text-anchor='middle'>B′</text><text x='305' y='172' font-size='12' fill='#1A2332' text-anchor='middle'>C′</text><text x='167' y='172' font-size='12' fill='#1A2332' text-anchor='middle'>D′</text><text x='90' y='76' font-size='12' fill='#0F766E' text-anchor='middle'>3</text><text x='38' y='118' font-size='12' fill='#0F766E' text-anchor='middle'>2</text><text x='235' y='66' font-size='12' fill='#0F766E' text-anchor='middle'>6</text><text x='156' y='118' font-size='12' fill='#0F766E' text-anchor='middle'>4</text>"
      }
    ],
    mistakes: [
      "只验证对应边成比例就下结论（还要对应角相等），或反之",
      "相似比的顺序颠倒（前图形比后图形，不能混）"
    ],
    prerequisites: [],
    nexts: [
      "kp-m9-28"
    ]
  },
  {
    id: "kp-m9-28",
    subject: "math",
    grade: "九年级下",
    chapter: "相似",
    name: "相似三角形的判定",
    definition: "判定三角形相似的方法：(1) 两角分别相等的两个三角形相似；(2) 两边成比例且夹角相等的两个三角形相似；(3) 三边成比例的两个三角形相似。平行于三角形一边的直线截得的三角形与原三角形相似。",
    intuition: "判定像\"全等的放宽版\"：全等要尺寸一样，相似只要形状一样。角是形状的骨架，所以\"两角相等\"最常用；两边成比例时必须是夹角，不能是任意角。",
    formulas: [
      "\\angle A = \\angle A',\\ \\angle B = \\angle B' \\Rightarrow \\triangle ABC \\sim \\triangle A'B'C'",
      "\\frac{AB}{A'B'} = \\frac{AC}{A'C'},\\ \\angle A = \\angle A' \\Rightarrow \\triangle ABC \\sim \\triangle A'B'C'"
    ],
    examples: [
      {
        title: "平行线截得相似三角形",
        problem: "△ABC 中，DE ∥ BC 交 AB 于 D、交 AC 于 E，且 AD/AB = 1/3，求 DE:BC。",
        steps: [
          "DE ∥ BC，所以 ∠ADE = ∠ABC，∠AED = ∠ACB",
          "两角分别相等，△ADE ∽ △ABC",
          "相似比 AD/AB = 1/3，所以 DE/BC = 1/3"
        ],
        answer: "DE:BC = 1:3",
        figure: "<line x1='160' y1='50' x2='70' y2='180' stroke='#1A2332' stroke-width='1.5'/><line x1='160' y1='50' x2='250' y2='180' stroke='#1A2332' stroke-width='1.5'/><line x1='70' y1='180' x2='250' y2='180' stroke='#1A2332' stroke-width='1.5'/><line x1='130' y1='93.3' x2='190' y2='93.3' stroke='#1A2332' stroke-width='1.5'/><line x1='156.8' y1='88.8' x2='156.8' y2='97.8' stroke='#1A2332' stroke-width='1.5'/><line x1='163.2' y1='88.8' x2='163.2' y2='97.8' stroke='#1A2332' stroke-width='1.5'/><line x1='156.8' y1='175.5' x2='156.8' y2='184.5' stroke='#1A2332' stroke-width='1.5'/><line x1='163.2' y1='175.5' x2='163.2' y2='184.5' stroke='#1A2332' stroke-width='1.5'/><text x='160' y='40' font-size='12' fill='#1A2332' text-anchor='middle'>A</text><text x='58' y='196' font-size='12' fill='#1A2332' text-anchor='middle'>B</text><text x='262' y='196' font-size='12' fill='#1A2332' text-anchor='middle'>C</text><text x='116' y='93.3' font-size='12' fill='#1A2332' text-anchor='middle'>D</text><text x='204' y='93.3' font-size='12' fill='#1A2332' text-anchor='middle'>E</text><text x='112' y='128' font-size='12' fill='#0F766E' text-anchor='middle'>AD/AB = 1/3</text>"
      }
    ],
    mistakes: [
      "用\"两边成比例且其中一边的对角相等\"判定相似（这是 SSA，不能判定）",
      "平行截线后对应边找错，AD/AB 与 AD/DB 混淆"
    ],
    prerequisites: [
      "kp-m9-27"
    ],
    nexts: [
      "kp-m9-29"
    ],
    figure: "<path d='M45,155 L125,155 L75,65 Z' stroke='#1A2332' stroke-width='1.5' fill='none'/>\n<path d='M190,155 L238,155 L214,101 Z' stroke='#1A2332' stroke-width='1.5' fill='none'/>\n<text x='38' y='168' font-size='12' fill='#1A2332' text-anchor='middle'>A</text>\n<text x='132' y='168' font-size='12' fill='#1A2332' text-anchor='middle'>B</text>\n<text x='75' y='55' font-size='12' fill='#1A2332' text-anchor='middle'>C</text>\n<text x='182' y='168' font-size='12' fill='#1A2332' text-anchor='middle'>A'</text>\n<text x='246' y='168' font-size='12' fill='#1A2332' text-anchor='middle'>B'</text>\n<text x='214' y='92' font-size='12' fill='#1A2332' text-anchor='middle'>C'</text>\n<text x='160' y='30' font-size='12' fill='#0F766E' text-anchor='middle'>∠A=∠A', ∠B=∠B'</text>\n<text x='160' y='192' font-size='12' fill='#0F766E' text-anchor='middle'>△ABC∼△A'B'C'</text>\n<path d='M58,155 A13,13 0 0,0 49.1,142.7' stroke='#1A2332' stroke-width='1.2' fill='none'/>\n<line x1='53.1' y1='149.2' x2='58' y2='145.6' stroke='#1A2332' stroke-width='1.2' fill='none'/>\n<path d='M203,155 A13,13 0 0,0 195.3,143.1' stroke='#1A2332' stroke-width='1.2' fill='none'/>\n<line x1='198.4' y1='149.6' x2='203.4' y2='146.3' stroke='#1A2332' stroke-width='1.2' fill='none'/>\n<path d='M112,155 A13,13 0 0,1 118.7,143.6' stroke='#1A2332' stroke-width='1.2' fill='none'/>\n<line x1='116.2' y1='150.3' x2='110.9' y2='147.4' stroke='#1A2332' stroke-width='1.2' fill='none'/>\n<line x1='116.6' y1='149.6' x2='111.5' y2='146.4' stroke='#1A2332' stroke-width='1.2' fill='none'/>\n<path d='M225,155 A13,13 0 0,1 232.7,143.1' stroke='#1A2332' stroke-width='1.2' fill='none'/>\n<line x1='229.4' y1='149.9' x2='224.3' y2='146.8' stroke='#1A2332' stroke-width='1.2' fill='none'/>\n<line x1='229.8' y1='149.2' x2='224.9' y2='145.8' stroke='#1A2332' stroke-width='1.2' fill='none'/>"
  },
  {
    id: "kp-m9-29",
    subject: "math",
    grade: "九年级下",
    chapter: "相似",
    name: "相似三角形的性质",
    definition: "相似三角形的对应角相等；对应边、对应中线、对应高、对应角平分线的比都等于相似比；周长比等于相似比；面积比等于相似比的平方。",
    intuition: "所有\"线性的长度\"都按相似比 k 放缩，而面积是二维的，所以按 k² 放缩。这就是为什么地图放大 2 倍，路线长 2 倍、区域面积 4 倍。",
    formulas: [
      "\\frac{C_1}{C_2} = k",
      "\\frac{S_1}{S_2} = k^2"
    ],
    examples: [
      {
        title: "由相似比求面积比",
        problem: "两个相似三角形的相似比为 2:3，求它们的周长比和面积比。",
        steps: [
          "周长比等于相似比，即 2:3",
          "面积比等于相似比的平方，即 2²:3² = 4:9",
          "与对应高的比一致（对应高的比也是 2:3）"
        ],
        answer: "周长比 2:3，面积比 4:9",
        figure: "<line x1='60' y1='180' x2='120' y2='180' stroke='#1A2332' stroke-width='1.5'/><line x1='60' y1='180' x2='85' y2='118' stroke='#1A2332' stroke-width='1.5'/><line x1='85' y1='118' x2='120' y2='180' stroke='#1A2332' stroke-width='1.5'/><line x1='175' y1='180' x2='265' y2='180' stroke='#1A2332' stroke-width='1.5'/><line x1='175' y1='180' x2='212' y2='87' stroke='#1A2332' stroke-width='1.5'/><line x1='212' y1='87' x2='265' y2='180' stroke='#1A2332' stroke-width='1.5'/><path d='M79.8,131 A14,14 0 0 0 91.9,130.2' stroke='#1A2332' stroke-width='1.2' fill='none'/><path d='M205.3,103.7 A18,18 0 0 0 220.9,102.6' stroke='#1A2332' stroke-width='1.2' fill='none'/><text x='160' y='210' font-size='12' fill='#0F766E' text-anchor='middle'>相似比 2 : 3</text>"
      }
    ],
    mistakes: [
      "把面积比当成相似比（应为相似比的平方）",
      "把周长比误算成面积比的平方"
    ],
    prerequisites: [
      "kp-m9-28"
    ],
    nexts: [
      "kp-m9-30"
    ]
  },
  {
    id: "kp-m9-30",
    subject: "math",
    grade: "九年级下",
    chapter: "相似",
    name: "位似",
    definition: "两个相似图形的对应顶点的连线相交于一点，且对应边互相平行（或在同一直线上），这两个图形叫做位似图形，交点叫位似中心。位似是特殊的相似，位似比等于相似比。",
    intuition: "位似像\"投影仪放缩\"：所有点沿从位似中心出发的射线，按同一个比例伸缩。放缩可以在中心的同侧，也可以在异侧（坐标乘负系数）。",
    formulas: [
      "\\text{位似比} = k"
    ],
    examples: [
      {
        title: "求位似变换后的坐标",
        problem: "在平面直角坐标系中，以原点为位似中心，把点 (2, 4) 按位似比 2 放大，求对应点的坐标。",
        steps: [
          "位似中心为原点时，对应点坐标 = 原坐标 × 位似比（或 × −位似比）",
          "同侧：(2 × 2, 4 × 2) = (4, 8)",
          "异侧：(2 × (−2), 4 × (−2)) = (−4, −8)"
        ],
        answer: "(4, 8) 或 (−4, −8)"
      }
    ],
    mistakes: [
      "只考虑同侧放大，漏掉异侧（坐标乘 −k）的情况",
      "把一般的相似图形当作位似图形（对应顶点连线不一定交于一点）"
    ],
    prerequisites: [
      "kp-m9-29"
    ],
    nexts: []
  },
  {
    id: "kp-m9-31",
    subject: "math",
    grade: "九年级下",
    chapter: "锐角三角函数",
    name: "锐角三角函数",
    definition: "在直角三角形中，锐角 A 的正弦 sin A = ∠A 的对边/斜边，余弦 cos A = ∠A 的邻边/斜边，正切 tan A = ∠A 的对边/邻边。它们只与角的大小有关，与三角形的大小无关。",
    intuition: "sin 是\"高度占斜边的比例\"，cos 是\"底边占斜边的比例\"，tan 是\"坡度\"（高比底）。对边、邻边永远相对所讨论的那个锐角来说。",
    formulas: [
      "\\sin A = \\frac{\\text{对边}}{\\text{斜边}},\\quad \\cos A = \\frac{\\text{邻边}}{\\text{斜边}},\\quad \\tan A = \\frac{\\text{对边}}{\\text{邻边}}",
      "\\sin 30^\\circ = \\frac{1}{2},\\ \\cos 30^\\circ = \\frac{\\sqrt{3}}{2},\\ \\tan 30^\\circ = \\frac{\\sqrt{3}}{3}"
    ],
    examples: [
      {
        title: "求锐角的正弦值",
        problem: "Rt△ABC 中，∠C = 90°，AC = 3，BC = 4，求 sin A。",
        steps: [
          "由勾股定理，AB = √(AC² + BC²) = √(9 + 16) = 5",
          "∠A 的对边是 BC = 4，斜边是 AB = 5",
          "sin A = BC/AB = 4/5"
        ],
        answer: "sin A = 4/5",
        figure: "<line x1='60' y1='180' x2='200' y2='180' stroke='#1A2332' stroke-width='1.5'/><line x1='60' y1='180' x2='60' y2='60' stroke='#1A2332' stroke-width='1.5'/><line x1='60' y1='60' x2='200' y2='180' stroke='#1A2332' stroke-width='1.5'/><path d='M60,170 L70,170 L70,180' stroke='#1A2332' stroke-width='1.2' fill='none'/><text x='210' y='196' font-size='12' fill='#1A2332' text-anchor='middle'>B</text><text x='48' y='52' font-size='12' fill='#1A2332' text-anchor='middle'>A</text><text x='46' y='198' font-size='12' fill='#1A2332' text-anchor='middle'>C</text><text x='130' y='198' font-size='12' fill='#0F766E' text-anchor='middle'>4</text><text x='42' y='124' font-size='12' fill='#0F766E' text-anchor='middle'>3</text>"
      }
    ],
    mistakes: [
      "对边、邻边找错：它们相对所讨论的锐角，∠A 的邻边是 AC（不是 BC）",
      "特殊角的值记混，如把 sin 30° 记成 √3/2（那是 cos 30°）"
    ],
    prerequisites: [],
    nexts: [
      "kp-m9-32"
    ],
    figure: "<path d='M80,70 L220,170 L80,170 Z' stroke='#1A2332' stroke-width='1.5' fill='none'/>\n<path d='M80,160 L90,160 L90,170' stroke='#1A2332' stroke-width='1.2' fill='none'/>\n<path d='M80,86 A16,16 0 0,0 93,79.3' stroke='#1A2332' stroke-width='1.2' fill='none'/>\n<text x='66' y='62' font-size='12' fill='#1A2332' text-anchor='middle'>A</text>\n<text x='232' y='182' font-size='12' fill='#1A2332' text-anchor='middle'>B</text>\n<text x='66' y='184' font-size='12' fill='#1A2332' text-anchor='middle'>C</text>\n<text x='152' y='186' font-size='12' fill='#0F766E' text-anchor='middle'>a</text>\n<text x='64' y='122' font-size='12' fill='#0F766E' text-anchor='middle'>b</text>\n<text x='162' y='112' font-size='12' fill='#0F766E' text-anchor='middle'>c</text>\n<text x='196' y='40' font-size='12' fill='#0F766E' text-anchor='middle'>sinA=a/c  cosA=b/c  tanA=a/b</text>\n<text x='252' y='124' font-size='12' fill='#0F766E' text-anchor='middle'>∠C=90°</text>"
  },
  {
    id: "kp-m9-32",
    subject: "math",
    grade: "九年级下",
    chapter: "锐角三角函数",
    name: "解直角三角形",
    definition: "由直角三角形中已知的元素（除直角外至少有一条边），求出其余所有未知元素的过程叫解直角三角形。依据：两个锐角互余、勾股定理、锐角三角函数关系。",
    intuition: "直角三角形只有 3 个独立自由度，知道\"一角一边\"或\"两边\"就能全部解出，像拿到一把钥匙就能开锁。先画图、标出已知，再选合适的三角函数。",
    formulas: [
      "a^2 + b^2 = c^2",
      "\\sin A = \\frac{a}{c},\\quad \\cos A = \\frac{b}{c},\\quad \\tan A = \\frac{a}{b}"
    ],
    examples: [
      {
        title: "解含 30° 角的直角三角形",
        problem: "Rt△ABC 中，∠C = 90°，∠A = 30°，BC = 2，求 AB 和 AC。",
        steps: [
          "sin A = BC/AB，即 sin 30° = 2/AB，AB = 2 ÷ (1/2) = 4",
          "tan A = BC/AC，即 tan 30° = 2/AC，AC = 2 ÷ (√3/3) = 2√3",
          "验证勾股定理：2² + (2√3)² = 4 + 12 = 16 = 4²，正确"
        ],
        answer: "AB = 4，AC = 2√3",
        figure: "<line x1='70' y1='180' x2='145' y2='180' stroke='#1A2332' stroke-width='1.5'/><line x1='70' y1='180' x2='70' y2='58' stroke='#1A2332' stroke-width='1.5'/><line x1='70' y1='58' x2='145' y2='180' stroke='#1A2332' stroke-width='1.5'/><path d='M70,170 L80,170 L80,180' stroke='#1A2332' stroke-width='1.2' fill='none'/><path d='M70,76 A18,18 0 0 0 79.4,73.3' stroke='#1A2332' stroke-width='1.2' fill='none'/><text x='58' y='50' font-size='12' fill='#1A2332' text-anchor='middle'>A</text><text x='158' y='196' font-size='12' fill='#1A2332' text-anchor='middle'>B</text><text x='56' y='198' font-size='12' fill='#1A2332' text-anchor='middle'>C</text><text x='108' y='198' font-size='12' fill='#0F766E' text-anchor='middle'>2</text><text x='95' y='78' font-size='12' fill='#0F766E' text-anchor='middle'>30°</text>"
      }
    ],
    mistakes: [
      "该用 tan 时用了 sin，比值关系（对/邻）与（对/斜）选错",
      "把 ∠B 的三角函数值用到 ∠A 的边上（参考角搞错）"
    ],
    prerequisites: [
      "kp-m9-31"
    ],
    nexts: [
      "kp-m9-33"
    ]
  },
  {
    id: "kp-m9-33",
    subject: "math",
    grade: "九年级下",
    chapter: "锐角三角函数",
    name: "应用举例",
    definition: "锐角三角函数广泛用于测量问题：仰角与俯角、坡度与坡角、方向角等。解题关键是画出几何图形，把实际问题转化为解直角三角形（或可分割为直角三角形的图形）。",
    intuition: "应用题先\"建模画图\"：把楼、山、船抽象成线段，把仰角、俯角画成水平线与视线的夹角。水平线永远与地面平行，这是列式的基准。",
    formulas: [
      "\\text{坡度} i = \\tan \\alpha = \\frac{\\text{竖直高度}}{\\text{水平宽度}}"
    ],
    examples: [
      {
        title: "仰角测量楼高",
        problem: "在水平地面 C 处测得楼顶仰角为 30°，向楼前进 20 米到 D 处，测得仰角为 45°，求楼高（结果保留根号）。",
        steps: [
          "设楼高 AB = h 米。在 Rt△ABD 中，∠ADB = 45°，所以 BD = AB = h",
          "在 Rt△ABC 中，∠ACB = 30°，BC = AB / tan 30° = h√3",
          "BC − BD = CD = 20，即 h√3 − h = 20，h(√3 − 1) = 20，h = 10(√3 + 1)"
        ],
        answer: "楼高为 10(√3 + 1) 米",
        figure: "<line x1='40' y1='182' x2='285' y2='182' stroke='#1A2332' stroke-width='1.5'/><line x1='220' y1='182' x2='220' y2='93' stroke='#1A2332' stroke-width='1.5'/><line x1='70' y1='182' x2='220' y2='93' stroke='#1A2332' stroke-width='1.5'/><line x1='133' y1='182' x2='220' y2='93' stroke='#1A2332' stroke-width='1.5'/><path d='M220,172 L210,172 L210,182' stroke='#1A2332' stroke-width='1.2' fill='none'/><path d='M92,182 A22,22 0 0 0 88.9,170.8' stroke='#1A2332' stroke-width='1.2' fill='none'/><path d='M155,182 A22,22 0 0 0 148.4,166.3' stroke='#1A2332' stroke-width='1.2' fill='none'/><text x='58' y='200' font-size='12' fill='#1A2332' text-anchor='middle'>C</text><text x='133' y='200' font-size='12' fill='#1A2332' text-anchor='middle'>D</text><text x='102' y='198' font-size='12' fill='#0F766E' text-anchor='middle'>20</text><text x='96' y='172' font-size='12' fill='#0F766E' text-anchor='middle'>30°</text><text x='160' y='172' font-size='12' fill='#0F766E' text-anchor='middle'>45°</text>"
      }
    ],
    mistakes: [
      "仰角画错：仰角是向上看时视线与水平线的夹角，不是与地面铅垂线的夹角",
      "前进方向搞反，线段差列成 BC + BD = 20"
    ],
    prerequisites: [
      "kp-m9-32"
    ],
    nexts: []
  },
  {
    id: "kp-m9-34",
    subject: "math",
    grade: "九年级下",
    chapter: "投影与视图",
    name: "投影",
    definition: "用光线照射物体，在某个平面（如地面、墙面）上得到的影子叫做投影。由平行光线（如阳光）形成的投影叫平行投影；由点光源（如灯光）发出的光线形成的投影叫中心投影。",
    intuition: "阳光下旗杆的影子是平行投影——光线彼此平行，影子随位置变长变短但光线不散开；手电筒或路灯下的影子是中心投影——光线从一点散开，影子会放大。",
    formulas: [],
    examples: [
      {
        title: "区分两种投影",
        problem: "判断下列现象属于平行投影还是中心投影：(1) 阳光下旗杆的影子；(2) 路灯下行人的影子；(3) 太阳下树木的影子。",
        steps: [
          "太阳光线可看作平行光线，所以 (1) 是平行投影",
          "路灯是点光源，光线从一点发出，所以 (2) 是中心投影",
          "太阳下树木的影子同样是平行光线形成，是平行投影"
        ],
        answer: "(1) 平行投影；(2) 中心投影；(3) 平行投影"
      }
    ],
    mistakes: [
      "混淆平行投影与中心投影，不看光源是平行光还是点光源",
      "误以为平行投影中影子长度始终不变（不同位置、不同时刻影长不同）"
    ],
    prerequisites: [],
    nexts: [
      "kp-m9-35"
    ]
  },
  {
    id: "kp-m9-35",
    subject: "math",
    grade: "九年级下",
    chapter: "投影与视图",
    name: "三视图",
    definition: "从物体的正面、上面、左面观察所得到的图形分别叫主视图、俯视图、左视图，统称三视图。三视图的画法规律：主视图与俯视图长对正，主视图与左视图高平齐，俯视图与左视图宽相等。",
    intuition: "三视图是物体的\"三张证件照\"：主视图看长与高，俯视图看长与宽，左视图看高与宽。三张合起来才能完整表达立体形状。",
    formulas: [
      "\\text{主视图与俯视图长对正}",
      "\\text{主视图与左视图高平齐}",
      "\\text{俯视图与左视图宽相等}"
    ],
    examples: [
      {
        title: "基本几何体的三视图",
        problem: "说出正方体的三视图分别是什么图形。",
        steps: [
          "从正面看正方体，看到一个正方形，即主视图是正方形",
          "从上面看也是正方形，俯视图是正方形",
          "从左面看还是正方形，左视图是正方形"
        ],
        answer: "正方体的主视图、俯视图、左视图都是正方形。"
      }
    ],
    mistakes: [
      "把左视图与右视图混淆（左视图是从物体左面看到的图形）",
      "画三视图时不遵守\"宽相等\"，俯视图与左视图宽度不一致"
    ],
    prerequisites: [
      "kp-m9-34"
    ],
    nexts: []
  }
]

export const questions: Question[] = [
  {
    id: "q-m9-1",
    knowledgePointId: "kp-m9-1",
    subject: "math",
    difficulty: "basic",
    stem: "下列方程中，是一元二次方程的是（　）",
    options: [
      "x² − 3x + 2 = 0",
      "2x + 1 = 0",
      "x³ − x = 0",
      "x² + 1/x = 2"
    ],
    answerIndex: 0,
    explanation: "一元二次方程要求是整式方程且未知数最高次数为 2。x² − 3x + 2 = 0 只含一个未知数、最高次为 2 且是整式方程；A 是分式方程，C 是三次方程，D 是一次方程。",
    errorTypeHint: "concept"
  },
  {
    id: "q-m9-2",
    knowledgePointId: "kp-m9-1",
    subject: "math",
    difficulty: "basic",
    stem: "一元二次方程 3x² − 5x + 1 = 0 的二次项系数、一次项系数、常数项分别是（　）",
    options: [
      "3，−5，−1",
      "3，−5，1",
      "3，5，1",
      "−3，5，1"
    ],
    answerIndex: 1,
    explanation: "对照一般式 ax² + bx + c = 0，a = 3，b = −5，c = 1。注意一次项系数带着符号，是 −5 而不是 5。",
    errorTypeHint: "concept"
  },
  {
    id: "q-m9-3",
    knowledgePointId: "kp-m9-1",
    subject: "math",
    difficulty: "basic",
    stem: "若方程 (m − 1)x² + 2x − 3 = 0 是关于 x 的一元二次方程，则 m 满足（　）",
    options: [
      "m ≠ 0",
      "m > 1",
      "m ≠ −1",
      "m ≠ 1"
    ],
    answerIndex: 3,
    explanation: "一元二次方程要求二次项系数不为 0，即 m − 1 ≠ 0，解得 m ≠ 1。",
    errorTypeHint: "concept"
  },
  {
    id: "q-m9-4",
    knowledgePointId: "kp-m9-1",
    subject: "math",
    difficulty: "basic",
    stem: "方程 2x² = 3x − 1 化为一般式为（　）",
    options: [
      "2x² + 3x + 1 = 0",
      "2x² − 3x + 1 = 0",
      "2x² + 3x − 1 = 0",
      "2x² − 3x − 1 = 0"
    ],
    answerIndex: 1,
    explanation: "把右边的项移到左边并注意变号：2x² − 3x + 1 = 0。",
    errorTypeHint: "calculation"
  },
  {
    id: "q-m9-5",
    knowledgePointId: "kp-m9-1",
    subject: "math",
    difficulty: "advanced",
    stem: "将方程 (x + 1)² = 2x(x − 1) 化为一般式 x² + bx + c = 0 后，一次项系数 b 是（　）",
    options: [
      "−4",
      "4",
      "−2",
      "2"
    ],
    answerIndex: 0,
    explanation: "展开得 x² + 2x + 1 = 2x² − 2x，移项整理得 x² − 4x − 1 = 0，一次项系数为 −4。",
    errorTypeHint: "calculation"
  },
  {
    id: "q-m9-6",
    knowledgePointId: "kp-m9-1",
    subject: "math",
    difficulty: "advanced",
    stem: "若关于 x 的方程 (a − 2)x^|a| + 3x − 1 = 0 是一元二次方程，则 a = （　）",
    options: [
      "2",
      "−2",
      "±2",
      "0"
    ],
    answerIndex: 1,
    explanation: "x 的最高次数必须是 2，故 |a| = 2，a = ±2；又二次项系数 a − 2 ≠ 0 即 a ≠ 2，所以 a = −2。",
    errorTypeHint: "concept"
  },
  {
    id: "q-m9-7",
    knowledgePointId: "kp-m9-1",
    subject: "math",
    difficulty: "challenge",
    stem: "若关于 x 的方程 (m² − 4)x² + mx − 5 = 0 是一元二次方程，则 m 的取值范围是（　）",
    options: [
      "m ≠ −2",
      "m ≠ ±2",
      "m > −2",
      "m ≠ 2"
    ],
    answerIndex: 1,
    explanation: "二次项系数 m² − 4 ≠ 0，即 m² ≠ 4，所以 m ≠ 2 且 m ≠ −2，两个值都要排除。",
    errorTypeHint: "concept"
  },
  {
    id: "q-m9-8",
    knowledgePointId: "kp-m9-1",
    subject: "math",
    difficulty: "challenge",
    stem: "若关于 x 的方程 (k − 1)x² + √k x − 2 = 0 是一元二次方程，则 k 的取值范围是（　）",
    options: [
      "k ≥ 0",
      "k > 1",
      "k ≥ 0 且 k ≠ 1",
      "k ≠ 1"
    ],
    answerIndex: 2,
    explanation: "一是根号要求 k ≥ 0；二是二次项系数不为 0：k − 1 ≠ 0 即 k ≠ 1。综合得 k ≥ 0 且 k ≠ 1。",
    errorTypeHint: "concept"
  },
  {
    id: "q-m9-9",
    knowledgePointId: "kp-m9-2",
    subject: "math",
    difficulty: "basic",
    stem: "方程 x² = 9 的解是（　）",
    options: [
      "x = −3",
      "x = ±3",
      "x = 9",
      "x = 3"
    ],
    answerIndex: 1,
    explanation: "两边开平方得 x = ±3。开平方必须取正负两个值，只写一个是不完整的。",
    errorTypeHint: "concept"
  },
  {
    id: "q-m9-10",
    knowledgePointId: "kp-m9-2",
    subject: "math",
    difficulty: "basic",
    stem: "方程 (x − 2)² = 16 的解是（　）",
    options: [
      "x = 4 或 x = −4",
      "x = 6 或 x = −2",
      "x = −2",
      "x = 6"
    ],
    answerIndex: 1,
    explanation: "开平方得 x − 2 = ±4，解得 x = 6 或 x = −2。不要把 ±4 直接当成 x 的值。",
    errorTypeHint: "method"
  },
  {
    id: "q-m9-11",
    knowledgePointId: "kp-m9-2",
    subject: "math",
    difficulty: "basic",
    stem: "用直接开平方法解方程 (x + 1)² = 5，所得的解是（　）",
    options: [
      "x = ±√5",
      "x = −1 + √5",
      "x = −1 ± √5",
      "x = 1 ± √5"
    ],
    answerIndex: 2,
    explanation: "开平方得 x + 1 = ±√5，所以 x = −1 ± √5，两个解都要保留。",
    errorTypeHint: "concept"
  },
  {
    id: "q-m9-12",
    knowledgePointId: "kp-m9-2",
    subject: "math",
    difficulty: "basic",
    stem: "方程 (x + m)² = n 能用直接开平方法在实数范围内求解，n 需要满足的条件是（　）",
    options: [
      "n 为任意实数",
      "n > 0",
      "n ≠ 0",
      "n ≥ 0"
    ],
    answerIndex: 3,
    explanation: "只有 n ≥ 0 时才能开平方得到实数解；n < 0 时实数范围内无解，n = 0 时有两个相等的实根。",
    errorTypeHint: "concept"
  },
  {
    id: "q-m9-13",
    knowledgePointId: "kp-m9-2",
    subject: "math",
    difficulty: "advanced",
    stem: "方程 (2x − 1)² = 9 的解是（　）",
    options: [
      "x = 2 或 x = −1",
      "x = 2",
      "x = 1 或 x = −2",
      "x = −1"
    ],
    answerIndex: 0,
    explanation: "开平方得 2x − 1 = ±3：2x − 1 = 3 时 x = 2；2x − 1 = −3 时 x = −1。",
    errorTypeHint: "method"
  },
  {
    id: "q-m9-14",
    knowledgePointId: "kp-m9-2",
    subject: "math",
    difficulty: "advanced",
    stem: "关于 x 的方程 (x − 3)² = −4，下列说法正确的是（　）",
    options: [
      "有两个不相等的实数根",
      "有一个实数根",
      "没有实数根",
      "有两个相等的实数根"
    ],
    answerIndex: 2,
    explanation: "任何实数的平方都不能为负数，(x − 3)² = −4 在实数范围内无解。",
    errorTypeHint: "concept"
  },
  {
    id: "q-m9-15",
    knowledgePointId: "kp-m9-2",
    subject: "math",
    difficulty: "challenge",
    stem: "若方程 (x − a)² = b（b > 0）的两个根为 1 和 5，则 a、b 的值分别为（　）",
    options: [
      "a = 6，b = 4",
      "a = 3，b = 2",
      "a = −3，b = 4",
      "a = 3，b = 4"
    ],
    answerIndex: 3,
    explanation: "方程的解为 x = a ± √b。两根 1 和 5 关于 a 对称，a = (1 + 5)/2 = 3；√b = (5 − 1)/2 = 2，故 b = 4。",
    errorTypeHint: "method"
  },
  {
    id: "q-m9-16",
    knowledgePointId: "kp-m9-2",
    subject: "math",
    difficulty: "challenge",
    stem: "方程 (3x + 2)² = 16 的解是（　）",
    options: [
      "x = −2/3 或 x = 2",
      "x = 2/3 或 x = −2",
      "x = 2/3 或 x = 2",
      "x = −2/3 或 x = −2"
    ],
    answerIndex: 1,
    explanation: "开平方得 3x + 2 = ±4：3x + 2 = 4 时 x = 2/3；3x + 2 = −4 时 x = −2。",
    errorTypeHint: "calculation"
  },
  {
    id: "q-m9-17",
    knowledgePointId: "kp-m9-3",
    subject: "math",
    difficulty: "basic",
    stem: "用配方法解方程 x² + 6x + 4 = 0，配方后得到（　）",
    options: [
      "(x + 3)² = 5",
      "(x + 3)² = 13",
      "(x + 3)² = 4",
      "(x + 6)² = 5"
    ],
    answerIndex: 0,
    explanation: "移项得 x² + 6x = −4，两边同时加 (6/2)² = 9，得 (x + 3)² = 5。",
    errorTypeHint: "method"
  },
  {
    id: "q-m9-18",
    knowledgePointId: "kp-m9-3",
    subject: "math",
    difficulty: "basic",
    stem: "若 x² − 8x + □ = (x − 4)²，则 □ = （　）",
    options: [
      "8",
      "16",
      "4",
      "32"
    ],
    answerIndex: 1,
    explanation: "由完全平方公式 (x − 4)² = x² − 8x + 16，配方时加的是一次项系数一半的平方 (8/2)² = 16。",
    errorTypeHint: "concept"
  },
  {
    id: "q-m9-19",
    knowledgePointId: "kp-m9-3",
    subject: "math",
    difficulty: "basic",
    stem: "用配方法解方程 x² − 4x + 1 = 0 时，方程两边应同时加上（　）",
    options: [
      "16",
      "2",
      "8",
      "4"
    ],
    answerIndex: 3,
    explanation: "一次项系数是 −4，它的一半是 −2，其平方为 4，所以两边同时加 4。",
    errorTypeHint: "method"
  },
  {
    id: "q-m9-20",
    knowledgePointId: "kp-m9-3",
    subject: "math",
    difficulty: "advanced",
    stem: "用配方法解方程 2x² − 4x − 6 = 0，配方后得到（　）",
    options: [
      "(x − 2)² = 4",
      "(x − 1)² = 4",
      "(x − 1)² = 3",
      "(x − 1)² = 8"
    ],
    answerIndex: 1,
    explanation: "先把二次项系数化为 1：x² − 2x − 3 = 0，移项 x² − 2x = 3，两边加 1 得 (x − 1)² = 4。",
    errorTypeHint: "method"
  },
  {
    id: "q-m9-21",
    knowledgePointId: "kp-m9-3",
    subject: "math",
    difficulty: "advanced",
    stem: "用配方法解方程 x² + 4x − 1 = 0，所得的解是（　）",
    options: [
      "x = −4 ± √5",
      "x = 2 ± √5",
      "x = −2 ± √3",
      "x = −2 ± √5"
    ],
    answerIndex: 3,
    explanation: "配方得 (x + 2)² = 5，开平方 x + 2 = ±√5，所以 x = −2 ± √5。",
    errorTypeHint: "calculation"
  },
  {
    id: "q-m9-22",
    knowledgePointId: "kp-m9-3",
    subject: "math",
    difficulty: "advanced",
    stem: "用配方法解方程 x² − 2x − 5 = 0，所得的解是（　）",
    options: [
      "x = 2 ± √6",
      "x = 1 ± √6",
      "x = 1 ± √5",
      "x = −1 ± √6"
    ],
    answerIndex: 1,
    explanation: "配方得 (x − 1)² = 6，开平方 x − 1 = ±√6，所以 x = 1 ± √6。",
    errorTypeHint: "calculation"
  },
  {
    id: "q-m9-23",
    knowledgePointId: "kp-m9-3",
    subject: "math",
    difficulty: "challenge",
    stem: "若 x² − 6x + m 是一个完全平方式，则 m = （　）",
    options: [
      "6",
      "3",
      "9",
      "12"
    ],
    answerIndex: 2,
    explanation: "完全平方式 x² − 6x + m = (x − 3)²，故 m = (6/2)² = 9。",
    errorTypeHint: "concept"
  },
  {
    id: "q-m9-24",
    knowledgePointId: "kp-m9-3",
    subject: "math",
    difficulty: "challenge",
    stem: "用配方法说明 x² + 2x + 5 的值恒为正数，其配方结果是（　）",
    options: [
      "(x + 2)² + 4",
      "(x + 1)² + 4",
      "(x + 1)² + 5",
      "(x + 1)² − 4"
    ],
    answerIndex: 1,
    explanation: "x² + 2x + 5 = (x + 1)² + 4。因为 (x + 1)² ≥ 0，所以原式 ≥ 4 > 0 恒为正。",
    errorTypeHint: "method"
  },
  {
    id: "q-m9-25",
    knowledgePointId: "kp-m9-4",
    subject: "math",
    difficulty: "basic",
    stem: "一元二次方程 ax² + bx + c = 0（a ≠ 0）的求根公式是（　）",
    options: [
      "x = (−b ± √(b² + 4ac)) / (2a)",
      "x = (−b ± √(b² − 4ac)) / (2a)",
      "x = (−b ± √(b² − 4ac)) / a",
      "x = (b ± √(b² − 4ac)) / (2a)"
    ],
    answerIndex: 1,
    explanation: "求根公式为 x = (−b ± √(b² − 4ac))/(2a)，注意分子是 −b，分母是 2a。",
    errorTypeHint: "concept"
  },
  {
    id: "q-m9-26",
    knowledgePointId: "kp-m9-4",
    subject: "math",
    difficulty: "basic",
    stem: "方程 x² − 2x − 3 = 0 的判别式 Δ 的值是（　）",
    options: [
      "8",
      "4",
      "16",
      "−8"
    ],
    answerIndex: 2,
    explanation: "Δ = b² − 4ac = (−2)² − 4 × 1 × (−3) = 4 + 12 = 16。c = −3 时 −4ac 是 +12，容易算错符号。",
    errorTypeHint: "calculation"
  },
  {
    id: "q-m9-27",
    knowledgePointId: "kp-m9-4",
    subject: "math",
    difficulty: "basic",
    stem: "用公式法解方程 x² + 4x + 3 = 0，所得的两根为（　）",
    options: [
      "x = −1 或 x = −3",
      "x = −1 或 x = 3",
      "x = 1 或 x = −3",
      "x = 1 或 x = 3"
    ],
    answerIndex: 0,
    explanation: "Δ = 16 − 12 = 4，x = (−4 ± 2)/2，得 x = −1 或 x = −3。",
    errorTypeHint: "calculation"
  },
  {
    id: "q-m9-28",
    knowledgePointId: "kp-m9-4",
    subject: "math",
    difficulty: "advanced",
    stem: "方程 2x² − 3x − 5 = 0 的根是（　）",
    options: [
      "x = 5 或 x = −1/2",
      "x = 5/2 或 x = −1",
      "x = 3/2 或 x = −5",
      "x = −5/2 或 x = 1"
    ],
    answerIndex: 1,
    explanation: "Δ = 9 + 40 = 49，x = (3 ± 7)/4，得 x = 5/2 或 x = −1。",
    errorTypeHint: "calculation"
  },
  {
    id: "q-m9-29",
    knowledgePointId: "kp-m9-4",
    subject: "math",
    difficulty: "advanced",
    stem: "若关于 x 的方程 x² − 4x + k = 0 有两个相等的实数根，则 k = （　）",
    options: [
      "16",
      "8",
      "2",
      "4"
    ],
    answerIndex: 3,
    explanation: "两个相等实根对应 Δ = 0：16 − 4k = 0，解得 k = 4。",
    errorTypeHint: "concept"
  },
  {
    id: "q-m9-30",
    knowledgePointId: "kp-m9-4",
    subject: "math",
    difficulty: "advanced",
    stem: "若方程 x² + 2x + m = 0 没有实数根，则 m 的取值范围是（　）",
    options: [
      "m ≥ 1",
      "m > 1",
      "m ≤ 1",
      "m < 1"
    ],
    answerIndex: 1,
    explanation: "没有实数根对应 Δ < 0：4 − 4m < 0，解得 m > 1。",
    errorTypeHint: "concept"
  },
  {
    id: "q-m9-31",
    knowledgePointId: "kp-m9-4",
    subject: "math",
    difficulty: "challenge",
    stem: "若关于 x 的方程 (m − 1)x² + 2x + 1 = 0 有实数根，则 m 的取值范围是（　）",
    options: [
      "m ≤ 2",
      "m < 2",
      "m ≥ 2",
      "m ≤ 2 且 m ≠ 1"
    ],
    answerIndex: 0,
    explanation: "当 m = 1 时方程为 2x + 1 = 0，有实数根；当 m ≠ 1 时需 Δ = 4 − 4(m − 1) = 8 − 4m ≥ 0，即 m ≤ 2。综合得 m ≤ 2，不能漏掉 m = 1 这一情形。",
    errorTypeHint: "concept"
  },
  {
    id: "q-m9-32",
    knowledgePointId: "kp-m9-4",
    subject: "math",
    difficulty: "challenge",
    stem: "方程 x² − 5x + 6 = 0 与 x² − 5x + 8 = 0 的所有实数根之和为（　）",
    options: [
      "5",
      "10",
      "8",
      "13"
    ],
    answerIndex: 0,
    explanation: "x² − 5x + 6 = 0 的 Δ = 1 > 0，两根为 2 和 3，和为 5；x² − 5x + 8 = 0 的 Δ = −7 < 0，没有实数根。所以所有实数根之和为 5。",
    errorTypeHint: "method"
  },
  {
    id: "q-m9-33",
    knowledgePointId: "kp-m9-5",
    subject: "math",
    difficulty: "basic",
    stem: "方程 (x − 1)(x + 2) = 0 的解是（　）",
    options: [
      "x = 1 或 x = −2",
      "x = 1",
      "x = −1 或 x = 2",
      "x = −2"
    ],
    answerIndex: 0,
    explanation: "两个因式之积为 0，则每个因式分别为 0：x − 1 = 0 或 x + 2 = 0，解得 x = 1 或 x = −2。",
    errorTypeHint: "concept"
  },
  {
    id: "q-m9-34",
    knowledgePointId: "kp-m9-5",
    subject: "math",
    difficulty: "basic",
    stem: "用因式分解法解方程 x² − 3x = 0，所得的解是（　）",
    options: [
      "x = 3",
      "x = 0 或 x = 3",
      "x = 0",
      "x = −3 或 x = 0"
    ],
    answerIndex: 1,
    explanation: "提公因式得 x(x − 3) = 0，所以 x = 0 或 x − 3 = 0，即 x = 0 或 x = 3，不能漏掉 x = 0。",
    errorTypeHint: "method"
  },
  {
    id: "q-m9-35",
    knowledgePointId: "kp-m9-5",
    subject: "math",
    difficulty: "basic",
    stem: "方程 x² − 9 = 0 的解是（　）",
    options: [
      "x = ±3",
      "x = 3",
      "x = −3",
      "x = 9"
    ],
    answerIndex: 0,
    explanation: "用平方差公式分解：(x − 3)(x + 3) = 0，解得 x = 3 或 x = −3，即 x = ±3。",
    errorTypeHint: "concept"
  },
  {
    id: "q-m9-36",
    knowledgePointId: "kp-m9-5",
    subject: "math",
    difficulty: "advanced",
    stem: "解方程 (x + 1)² = 3x + 3，最简便的方法是（　）",
    options: [
      "因式分解法",
      "直接开平方法",
      "配方法",
      "公式法"
    ],
    answerIndex: 0,
    explanation: "右边提公因式 3x + 3 = 3(x + 1)，原方程化为 (x + 1)² − 3(x + 1) = 0，再提 (x + 1) 得 (x + 1)(x − 2) = 0，用因式分解法最简便。",
    errorTypeHint: "method"
  },
  {
    id: "q-m9-37",
    knowledgePointId: "kp-m9-5",
    subject: "math",
    difficulty: "advanced",
    stem: "方程 (2x − 1)² = (x + 3)² 的解是（　）",
    options: [
      "x = 4",
      "x = −2/3",
      "x = 2/3 或 x = −4",
      "x = −2/3 或 x = 4"
    ],
    answerIndex: 3,
    explanation: "移项用平方差：(2x − 1)² − (x + 3)² = 0，即 (3x + 2)(x − 4) = 0，解得 x = −2/3 或 x = 4。",
    errorTypeHint: "method"
  },
  {
    id: "q-m9-38",
    knowledgePointId: "kp-m9-5",
    subject: "math",
    difficulty: "advanced",
    stem: "解方程 x(x − 2) = x − 2，下列做法正确的是（　）",
    options: [
      "方程无解",
      "两边同除以 (x − 2)，得 x = 1",
      "直接得 x = 2",
      "移项后因式分解，得 x = 1 或 x = 2"
    ],
    answerIndex: 3,
    explanation: "正确做法是移项：x(x − 2) − (x − 2) = 0，提公因式得 (x − 2)(x − 1) = 0，解得 x = 1 或 x = 2。两边同除以 (x − 2) 会丢掉 x = 2 这个根。",
    errorTypeHint: "method"
  },
  {
    id: "q-m9-39",
    knowledgePointId: "kp-m9-5",
    subject: "math",
    difficulty: "challenge",
    stem: "已知 x² − 5x + 6 = 0，则 2x² − 10x + 8 的值为（　）",
    options: [
      "4",
      "−4",
      "2",
      "−2"
    ],
    answerIndex: 1,
    explanation: "由已知得 x² − 5x = −6，则 2x² − 10x + 8 = 2(x² − 5x) + 8 = 2 × (−6) + 8 = −4。整体代入比解出根再代入更简便。",
    errorTypeHint: "method"
  },
  {
    id: "q-m9-40",
    knowledgePointId: "kp-m9-5",
    subject: "math",
    difficulty: "challenge",
    stem: "用因式分解法解方程 3x² − 6x = 0，所得的解是（　）",
    options: [
      "x = 2",
      "x = −2 或 x = 0",
      "x = 0",
      "x = 0 或 x = 2"
    ],
    answerIndex: 3,
    explanation: "提公因式 3x：3x(x − 2) = 0，得 3x = 0 或 x − 2 = 0，即 x = 0 或 x = 2。",
    errorTypeHint: "method"
  },
  {
    id: "q-m9-41",
    knowledgePointId: "kp-m9-6",
    subject: "math",
    difficulty: "basic",
    stem: "若 x₁、x₂ 是方程 x² − 3x + 2 = 0 的两个根，则 x₁ + x₂ = （　）",
    options: [
      "−2",
      "2",
      "3",
      "−3"
    ],
    answerIndex: 2,
    explanation: "由根与系数的关系，x₁ + x₂ = −b/a = 3/1 = 3。",
    errorTypeHint: "concept"
  },
  {
    id: "q-m9-42",
    knowledgePointId: "kp-m9-6",
    subject: "math",
    difficulty: "basic",
    stem: "若 x₁、x₂ 是方程 x² + 4x − 6 = 0 的两个根，则 x₁ x₂ = （　）",
    options: [
      "−6",
      "6",
      "4",
      "−4"
    ],
    answerIndex: 0,
    explanation: "由根与系数的关系，x₁ x₂ = c/a = −6/1 = −6，注意常数项是 −6。",
    errorTypeHint: "concept"
  },
  {
    id: "q-m9-43",
    knowledgePointId: "kp-m9-6",
    subject: "math",
    difficulty: "basic",
    stem: "方程 x² − 2x − 5 = 0 的两根之和与两根之积分别为（　）",
    options: [
      "2，5",
      "−2，5",
      "2，−5",
      "−2，−5"
    ],
    answerIndex: 2,
    explanation: "x₁ + x₂ = −(−2)/1 = 2，x₁ x₂ = −5/1 = −5。和取 −b/a（注意负号），积取 c/a。",
    errorTypeHint: "concept"
  },
  {
    id: "q-m9-44",
    knowledgePointId: "kp-m9-6",
    subject: "math",
    difficulty: "advanced",
    stem: "已知 x₁、x₂ 是方程 x² − 4x + 1 = 0 的两个根，则 (x₁ − 1)(x₂ − 1) = （　）",
    options: [
      "−4",
      "−2",
      "2",
      "4"
    ],
    answerIndex: 1,
    explanation: "x₁ + x₂ = 4，x₁x₂ = 1。(x₁ − 1)(x₂ − 1) = x₁x₂ − (x₁ + x₂) + 1 = 1 − 4 + 1 = −2。",
    errorTypeHint: "calculation"
  },
  {
    id: "q-m9-45",
    knowledgePointId: "kp-m9-6",
    subject: "math",
    difficulty: "advanced",
    stem: "已知 x₁、x₂ 是方程 x² − 6x + 2 = 0 的两个根，则 x₁² + x₂² = （　）",
    options: [
      "34",
      "28",
      "32",
      "36"
    ],
    answerIndex: 2,
    explanation: "x₁ + x₂ = 6，x₁x₂ = 2。x₁² + x₂² = (x₁ + x₂)² − 2x₁x₂ = 36 − 4 = 32。",
    errorTypeHint: "calculation"
  },
  {
    id: "q-m9-46",
    knowledgePointId: "kp-m9-6",
    subject: "math",
    difficulty: "advanced",
    stem: "已知 x₁、x₂ 是方程 x² + 3x − 1 = 0 的两个根，则 1/x₁ + 1/x₂ = （　）",
    options: [
      "−1/3",
      "1/3",
      "−3",
      "3"
    ],
    answerIndex: 3,
    explanation: "x₁ + x₂ = −3，x₁x₂ = −1。1/x₁ + 1/x₂ = (x₁ + x₂)/(x₁x₂) = (−3)/(−1) = 3。",
    errorTypeHint: "calculation"
  },
  {
    id: "q-m9-47",
    knowledgePointId: "kp-m9-6",
    subject: "math",
    difficulty: "challenge",
    stem: "若关于 x 的方程 x² − 2x + m = 0 的两个实数根的平方和为 10，则 m = （　）",
    options: [
      "3",
      "1",
      "−1",
      "−3"
    ],
    answerIndex: 3,
    explanation: "x₁ + x₂ = 2，x₁x₂ = m。x₁² + x₂² = 4 − 2m = 10，解得 m = −3；此时 Δ = 4 + 12 = 16 > 0，符合题意。",
    errorTypeHint: "calculation"
  },
  {
    id: "q-m9-48",
    knowledgePointId: "kp-m9-6",
    subject: "math",
    difficulty: "challenge",
    stem: "已知方程 x² − 5x + 3 = 0 的两个根为 x₁、x₂，则以 1/x₁、1/x₂ 为根的一元二次方程是（　）",
    options: [
      "x² − 5x + 3 = 0",
      "3x² − 5x − 1 = 0",
      "3x² + 5x + 1 = 0",
      "3x² − 5x + 1 = 0"
    ],
    answerIndex: 3,
    explanation: "1/x₁ + 1/x₂ = (x₁ + x₂)/(x₁x₂) = 5/3，1/(x₁x₂) = 1/3，所求方程为 x² − (5/3)x + 1/3 = 0，两边乘 3 得 3x² − 5x + 1 = 0。",
    errorTypeHint: "method"
  },
  {
    id: "q-m9-49",
    knowledgePointId: "kp-m9-7",
    subject: "math",
    difficulty: "basic",
    stem: "某商品原价 100 元，经过连续两次相同幅度的降价后售价为 81 元。设每次降价的百分率为 x，则可列方程（　）",
    options: [
      "81(1 + x)² = 100",
      "100(1 − x)² = 81",
      "100(1 − 2x) = 81",
      "100(1 − x²) = 81"
    ],
    answerIndex: 1,
    explanation: "每次降价后价格是前一次的 (1 − x) 倍，两次后为 100(1 − x)²，故方程为 100(1 − x)² = 81。",
    errorTypeHint: "concept"
  },
  {
    id: "q-m9-50",
    knowledgePointId: "kp-m9-7",
    subject: "math",
    difficulty: "basic",
    stem: "某厂一月份产值 100 万元，三月份产值 121 万元。设月平均增长率为 x，则可列方程（　）",
    options: [
      "100x² = 121",
      "100(1 + 2x) = 121",
      "100(1 + x) + 100(1 + x)² = 121",
      "100(1 + x)² = 121"
    ],
    answerIndex: 3,
    explanation: "一月到三月经过两个月增长，二月为 100(1 + x)，三月为 100(1 + x)²，故 100(1 + x)² = 121。",
    errorTypeHint: "concept"
  },
  {
    id: "q-m9-51",
    knowledgePointId: "kp-m9-7",
    subject: "math",
    difficulty: "basic",
    stem: "直角三角形两直角边长的和为 7，面积为 6。设一条直角边长为 x，则可列方程（　）",
    options: [
      "x(7 − x) = 6",
      "x(x + 7) = 12",
      "x(7 − x) = 12",
      "x² + (7 − x)² = 12"
    ],
    answerIndex: 2,
    explanation: "另一条直角边为 7 − x，面积 = x(7 − x)/2 = 6，两边乘 2 得 x(7 − x) = 12。",
    errorTypeHint: "method"
  },
  {
    id: "q-m9-52",
    knowledgePointId: "kp-m9-7",
    subject: "math",
    difficulty: "advanced",
    stem: "两个连续正整数的积为 156，则这两个数为（　）",
    options: [
      "12 和 13",
      "12 和 14",
      "13 和 14",
      "11 和 12"
    ],
    answerIndex: 0,
    explanation: "设较小数为 x，则 x(x + 1) = 156，x² + x − 156 = 0，(x + 13)(x − 12) = 0，正整数解 x = 12，两数为 12 和 13。",
    errorTypeHint: "method"
  },
  {
    id: "q-m9-53",
    knowledgePointId: "kp-m9-7",
    subject: "math",
    difficulty: "advanced",
    stem: "某市 2023 年投入教育经费 4 亿元，2025 年投入 4.84 亿元。设年平均增长率为 x，则可列方程（　）",
    options: [
      "4 + 4x + 4x² = 4.84",
      "(4 + x)² = 4.84",
      "4(1 + x)² = 4.84",
      "4(1 + 2x) = 4.84"
    ],
    answerIndex: 2,
    explanation: "2023 到 2025 经过两年，2025 年经费为 4(1 + x)²，故 4(1 + x)² = 4.84，解得 x = 10%。",
    errorTypeHint: "concept"
  },
  {
    id: "q-m9-54",
    knowledgePointId: "kp-m9-7",
    subject: "math",
    difficulty: "advanced",
    stem: "用总长 24 m 的篱笆围成一个矩形养鸡场，使其面积为 45 m²。设矩形的一边长为 x m，则可列方程（　）",
    options: [
      "x(12 − x) = 45",
      "x(12 − x) = 22.5",
      "x(24 − x) = 45",
      "x(24 − 2x) = 45"
    ],
    answerIndex: 0,
    explanation: "矩形周长 24 m，则邻边为 (24 − 2x)/2 = 12 − x，面积 x(12 − x) = 45。",
    errorTypeHint: "method"
  },
  {
    id: "q-m9-55",
    knowledgePointId: "kp-m9-7",
    subject: "math",
    difficulty: "challenge",
    stem: "某校九年级学生毕业时，每两名同学之间互赠一件礼物，全班共互赠礼物 132 件。设全班有 x 名学生，则可列方程（　）",
    options: [
      "x² = 132",
      "x(x + 1) = 132",
      "x(x − 1)/2 = 132",
      "x(x − 1) = 132"
    ],
    answerIndex: 3,
    explanation: "每名学生给其余 (x − 1) 名同学各赠一件，共 x(x − 1) 件（甲赠乙与乙赠甲是两件），故 x(x − 1) = 132，解得 x = 12。",
    errorTypeHint: "concept"
  },
  {
    id: "q-m9-56",
    knowledgePointId: "kp-m9-7",
    subject: "math",
    difficulty: "challenge",
    stem: "一块矩形铁皮长 40 cm、宽 30 cm，在四个角各剪去一个相同的正方形后折成无盖长方体，其容积为 3000 cm³。设剪去正方形边长为 x cm，则可列方程（　）",
    options: [
      "x(40 − x)(30 − x) = 3000",
      "(40 − 2x)(30 − 2x) = 3000",
      "x(40 − 2x)(30 − 2x) = 3000",
      "x(40 − 2x)(30 − 2x) = 1200"
    ],
    answerIndex: 2,
    explanation: "折成无盖盒后底面长 40 − 2x、宽 30 − 2x，高为 x，容积 = x(40 − 2x)(30 − 2x) = 3000。注意长和宽都要减去 2 个 x。",
    errorTypeHint: "method"
  },
  {
    id: "q-m9-57",
    knowledgePointId: "kp-m9-8",
    subject: "math",
    difficulty: "basic",
    stem: "下列选项中，不属于旋转三要素的是（　）",
    options: [
      "旋转方向",
      "旋转角",
      "旋转速度",
      "旋转中心"
    ],
    answerIndex: 2,
    explanation: "旋转由旋转中心、旋转方向、旋转角三要素决定，与\"旋转速度\"无关。",
    errorTypeHint: "concept"
  },
  {
    id: "q-m9-58",
    knowledgePointId: "kp-m9-8",
    subject: "math",
    difficulty: "basic",
    stem: "图形绕点 O 旋转后，下列结论正确的是（　）",
    options: [
      "对应点到点 O 的距离不等",
      "对应点到点 O 的距离相等",
      "图形的形状发生改变",
      "每个点的旋转角不相等"
    ],
    answerIndex: 1,
    explanation: "旋转的性质：对应点到旋转中心的距离相等，旋转角都相等，旋转前后的图形全等（形状、大小都不变）。",
    errorTypeHint: "concept"
  },
  {
    id: "q-m9-59",
    knowledgePointId: "kp-m9-8",
    subject: "math",
    difficulty: "basic",
    stem: "△ABC 绕点 O 旋转得到 △A′B′C′，若 OA = 3 cm，则 OA′ = （　）",
    options: [
      "3 cm",
      "6 cm",
      "1.5 cm",
      "不能确定"
    ],
    answerIndex: 0,
    explanation: "旋转不改变点到旋转中心的距离，A 的对应点是 A′，所以 OA′ = OA = 3 cm。",
    errorTypeHint: "concept",
    figure: "<line x1='175' y1='85' x2='210' y2='150' stroke='#1A2332' stroke-width='1.5'/><line x1='210' y1='150' x2='160' y2='175' stroke='#1A2332' stroke-width='1.5'/><line x1='160' y1='175' x2='175' y2='85' stroke='#1A2332' stroke-width='1.5'/><line x1='112' y1='39.8' x2='184.2' y2='54.8' stroke='#1A2332' stroke-width='1.5'/><line x1='184.2' y1='54.8' x2='171.3' y2='109.1' stroke='#1A2332' stroke-width='1.5'/><line x1='171.3' y1='109.1' x2='112' y2='39.8' stroke='#1A2332' stroke-width='1.5'/><line x1='95' y1='130' x2='175' y2='85' stroke='#1A2332' stroke-width='1.5'/><circle cx='95' cy='130' r='1.5' fill='#1A2332'/><text x='85' y='136' font-size='12' fill='#1A2332' text-anchor='middle'>O</text><text x='183' y='79' font-size='12' fill='#1A2332' text-anchor='middle'>A</text><text x='218' y='154' font-size='12' fill='#1A2332' text-anchor='middle'>B</text><text x='160' y='191' font-size='12' fill='#1A2332' text-anchor='middle'>C</text><text x='100' y='37.8' font-size='12' fill='#1A2332' text-anchor='middle'>A′</text><text x='192.2' y='56.8' font-size='12' fill='#1A2332' text-anchor='middle'>B′</text><text x='181.3' y='111.1' font-size='12' fill='#1A2332' text-anchor='middle'>C′</text><text x='143' y='101.5' font-size='12' fill='#0F766E' text-anchor='middle'>3</text>"
  },
  {
    id: "q-m9-60",
    knowledgePointId: "kp-m9-8",
    subject: "math",
    difficulty: "advanced",
    stem: "△ABC 绕点 O 顺时针旋转 60° 得到 △A′B′C′，则 ∠AOA′ 的度数是（　）",
    options: [
      "90°",
      "60°",
      "120°",
      "30°"
    ],
    answerIndex: 1,
    explanation: "对应点与旋转中心连线所成的角等于旋转角，所以 ∠AOA′ = 60°。",
    errorTypeHint: "concept",
    figure: "<line x1='85' y1='75' x2='135' y2='125' stroke='#1A2332' stroke-width='1.5'/><line x1='135' y1='125' x2='75' y2='128' stroke='#1A2332' stroke-width='1.5'/><line x1='75' y1='128' x2='85' y2='75' stroke='#1A2332' stroke-width='1.5'/><line x1='171.3' y1='55.5' x2='153' y2='123.8' stroke='#1A2332' stroke-width='1.5'/><line x1='153' y1='123.8' x2='120.4' y2='73.4' stroke='#1A2332' stroke-width='1.5'/><line x1='120.4' y1='73.4' x2='171.3' y2='55.5' stroke='#1A2332' stroke-width='1.5'/><line x1='145' y1='140' x2='85' y2='75' stroke='#1A2332' stroke-width='1.5' stroke-dasharray='4 3'/><line x1='145' y1='140' x2='171.3' y2='55.5' stroke='#1A2332' stroke-width='1.5' stroke-dasharray='4 3'/><circle cx='145' cy='140' r='1.5' fill='#1A2332'/><path d='M107.7,99.6 A55,55 0 0,1 161.3,87.5' stroke='#1A2332' stroke-width='1.2' fill='none'/><text x='153' y='152' font-size='12' fill='#1A2332' text-anchor='middle'>O</text><text x='77' y='69' font-size='12' fill='#1A2332' text-anchor='middle'>A</text><text x='143' y='127' font-size='12' fill='#1A2332' text-anchor='middle'>B</text><text x='67' y='138' font-size='12' fill='#1A2332' text-anchor='middle'>C</text><text x='179.3' y='49.5' font-size='12' fill='#1A2332' text-anchor='middle'>A′</text><text x='163' y='125.8' font-size='12' fill='#1A2332' text-anchor='middle'>B′</text><text x='108.4' y='75.4' font-size='12' fill='#1A2332' text-anchor='middle'>C′</text>"
  },
  {
    id: "q-m9-61",
    knowledgePointId: "kp-m9-8",
    subject: "math",
    difficulty: "challenge",
    stem: "在平面直角坐标系中，点 P(3, 0) 绕原点 O 逆时针旋转 90° 得到点 P′，则点 P′ 的坐标为（　）",
    options: [
      "(0, −3)",
      "(0, 3)",
      "(−3, 0)",
      "(3, 0)"
    ],
    answerIndex: 1,
    explanation: "逆时针旋转 90° 时，(x, y) 变为 (−y, x)。P(3, 0) 旋转后为 (0, 3)。也可画图：点在 x 正半轴上，逆时针转 90° 落到 y 正半轴。",
    errorTypeHint: "method"
  },
  {
    id: "q-m9-62",
    knowledgePointId: "kp-m9-9",
    subject: "math",
    difficulty: "basic",
    stem: "下列图形中，是中心对称图形的是（　）",
    options: [
      "等边三角形",
      "等腰梯形",
      "平行四边形",
      "正五边形"
    ],
    answerIndex: 2,
    explanation: "平行四边形绕对角线交点旋转 180° 后与自身重合，是中心对称图形；其余三个图形都不是中心对称图形。",
    errorTypeHint: "concept"
  },
  {
    id: "q-m9-63",
    knowledgePointId: "kp-m9-9",
    subject: "math",
    difficulty: "basic",
    stem: "下列图形中，既是轴对称图形又是中心对称图形的是（　）",
    options: [
      "矩形",
      "等腰梯形",
      "等边三角形",
      "角"
    ],
    answerIndex: 0,
    explanation: "矩形既是轴对称图形（有两条对称轴）又是中心对称图形（对称中心为对角线交点）；等边三角形与等腰梯形只是轴对称图形，角只是轴对称图形。",
    errorTypeHint: "concept"
  },
  {
    id: "q-m9-64",
    knowledgePointId: "kp-m9-9",
    subject: "math",
    difficulty: "basic",
    stem: "关于某点中心对称的两个图形，每一对对应点的连线被对称中心（　）",
    options: [
      "以上都不对",
      "垂直且平分",
      "垂直",
      "平分"
    ],
    answerIndex: 3,
    explanation: "中心对称中，对称中心是对应点连线的中点，即对应点连线被对称中心平分（不一定垂直，垂直平分是对称轴的性质）。",
    errorTypeHint: "concept"
  },
  {
    id: "q-m9-65",
    knowledgePointId: "kp-m9-9",
    subject: "math",
    difficulty: "advanced",
    stem: "平行四边形的对称中心是（　）",
    options: [
      "任意一个顶点",
      "两条对边中点连线的交点",
      "两条高的交点",
      "两条对角线的交点"
    ],
    answerIndex: 3,
    explanation: "平行四边形的对角线互相平分，绕对角线交点旋转 180° 后图形与自身重合，所以对称中心是对角线的交点。",
    errorTypeHint: "concept"
  },
  {
    id: "q-m9-66",
    knowledgePointId: "kp-m9-9",
    subject: "math",
    difficulty: "challenge",
    stem: "点 A(a, b) 关于原点对称的点的坐标是（　）",
    options: [
      "(b, a)",
      "(−a, b)",
      "(−a, −b)",
      "(a, −b)"
    ],
    answerIndex: 2,
    explanation: "关于原点对称就是绕原点旋转 180°，横、纵坐标都变成相反数，即 (−a, −b)。",
    errorTypeHint: "concept"
  },
  {
    id: "q-m9-67",
    knowledgePointId: "kp-m9-10",
    subject: "math",
    difficulty: "basic",
    stem: "下列说法正确的是（　）",
    options: [
      "弦是直径",
      "直径是弦",
      "半径相等的圆是同一个圆",
      "弦是圆中最长的线段"
    ],
    answerIndex: 1,
    explanation: "直径是经过圆心的弦，所以直径是弦；但弦不一定是直径（不过圆心的弦不是直径）。半径相等的圆是等圆但不一定是同一个圆。",
    errorTypeHint: "concept"
  },
  {
    id: "q-m9-68",
    knowledgePointId: "kp-m9-10",
    subject: "math",
    difficulty: "basic",
    stem: "一个圆中最长的弦是（　）",
    options: [
      "任意一条弦",
      "无法确定",
      "半径",
      "直径"
    ],
    answerIndex: 3,
    explanation: "直径是圆中最长的弦，长度等于半径的 2 倍。",
    errorTypeHint: "concept"
  },
  {
    id: "q-m9-69",
    knowledgePointId: "kp-m9-10",
    subject: "math",
    difficulty: "basic",
    stem: "矩形 ABCD 中，AB = 6，BC = 8。若 A、B、C、D 四点都在同一个圆上，则这个圆的半径为（　）",
    options: [
      "7",
      "4",
      "10",
      "5"
    ],
    answerIndex: 3,
    explanation: "矩形顶点共圆时，对角线就是直径。AC = √(6² + 8²) = 10，半径 = 10/2 = 5。",
    errorTypeHint: "method",
    figure: "<circle cx='160' cy='110' r='50' stroke='#1A2332' stroke-width='1.5' fill='none'/><circle cx='160' cy='110' r='1.5' fill='#1A2332'/><line x1='130' y1='70' x2='190' y2='70' stroke='#1A2332' stroke-width='1.5'/><line x1='190' y1='70' x2='190' y2='150' stroke='#1A2332' stroke-width='1.5'/><line x1='190' y1='150' x2='130' y2='150' stroke='#1A2332' stroke-width='1.5'/><line x1='130' y1='150' x2='130' y2='70' stroke='#1A2332' stroke-width='1.5'/><text x='122' y='62' font-size='12' fill='#1A2332' text-anchor='middle'>A</text><text x='198' y='62' font-size='12' fill='#1A2332' text-anchor='middle'>B</text><text x='198' y='162' font-size='12' fill='#1A2332' text-anchor='middle'>C</text><text x='122' y='162' font-size='12' fill='#1A2332' text-anchor='middle'>D</text><text x='160' y='88' font-size='12' fill='#0F766E' text-anchor='middle'>6</text><text x='172' y='110' font-size='12' fill='#0F766E' text-anchor='middle'>8</text>"
  },
  {
    id: "q-m9-70",
    knowledgePointId: "kp-m9-10",
    subject: "math",
    difficulty: "advanced",
    stem: "下列结论正确的是（　）",
    options: [
      "三点确定一个圆",
      "直径平分任意一条弦",
      "长度相等的弧是等弧",
      "半径相等的两个圆是等圆"
    ],
    answerIndex: 3,
    explanation: "半径相等的圆是等圆，正确。长度相等的弧只有在同圆或等圆中才是等弧；直径平分弦需要垂直（弦不是直径时）；三点共线时不能确定圆。",
    errorTypeHint: "concept"
  },
  {
    id: "q-m9-71",
    knowledgePointId: "kp-m9-10",
    subject: "math",
    difficulty: "advanced",
    stem: "已知⊙O 的半径为 3，点 P 到圆心 O 的距离为 3，则过点 P 的最长弦长为（　）",
    options: [
      "6",
      "9",
      "4.5",
      "3"
    ],
    answerIndex: 0,
    explanation: "OP = 3 = r，点 P 在圆上。过圆上一点的最长弦就是直径，长为 2 × 3 = 6。",
    errorTypeHint: "method",
    figure: "<circle cx='150' cy='110' r='60' stroke='#1A2332' stroke-width='1.5' fill='none'/><circle cx='150' cy='110' r='1.5' fill='#1A2332'/><circle cx='192' cy='68' r='1.5' fill='#1A2332'/><line x1='150' y1='110' x2='192' y2='68' stroke='#1A2332' stroke-width='1.5'/><text x='138' y='124' font-size='12' fill='#1A2332' text-anchor='middle'>O</text><text x='202' y='64' font-size='12' fill='#1A2332' text-anchor='middle'>P</text><text x='179' y='85' font-size='12' fill='#0F766E' text-anchor='middle'>3</text>"
  },
  {
    id: "q-m9-72",
    knowledgePointId: "kp-m9-10",
    subject: "math",
    difficulty: "advanced",
    stem: "一个圆中最长的弦长为 12，则这个圆的半径为（　）",
    options: [
      "12",
      "3",
      "24",
      "6"
    ],
    answerIndex: 3,
    explanation: "最长的弦是直径，所以直径为 12，半径为 6。",
    errorTypeHint: "concept"
  },
  {
    id: "q-m9-73",
    knowledgePointId: "kp-m9-10",
    subject: "math",
    difficulty: "challenge",
    stem: "直角三角形 ABC 的两直角边分别为 6 和 8，则它的外接圆半径为（　）",
    options: [
      "2.5",
      "10",
      "4",
      "5"
    ],
    answerIndex: 3,
    explanation: "直角三角形的外接圆直径是斜边。斜边 = √(36 + 64) = 10，半径 = 5。",
    errorTypeHint: "method",
    figure: "<line x1='70' y1='103' x2='166' y2='175' stroke='#1A2332' stroke-width='1.5'/><line x1='70' y1='103' x2='70' y2='175' stroke='#1A2332' stroke-width='1.5'/><line x1='70' y1='175' x2='166' y2='175' stroke='#1A2332' stroke-width='1.5'/><path d='M70,165 L80,165 L80,175' stroke='#1A2332' stroke-width='1.2' fill='none'/><text x='62' y='96' font-size='12' fill='#1A2332' text-anchor='middle'>A</text><text x='174' y='188' font-size='12' fill='#1A2332' text-anchor='middle'>B</text><text x='58' y='188' font-size='12' fill='#1A2332' text-anchor='middle'>C</text><text x='56' y='140' font-size='12' fill='#0F766E' text-anchor='middle'>6</text><text x='118' y='192' font-size='12' fill='#0F766E' text-anchor='middle'>8</text>"
  },
  {
    id: "q-m9-74",
    knowledgePointId: "kp-m9-10",
    subject: "math",
    difficulty: "challenge",
    stem: "若⊙O 的半径为 4，点 P 到圆心 O 的距离为 3，则过点 P 的最短弦长为（　）",
    options: [
      "8",
      "4",
      "6",
      "2√7"
    ],
    answerIndex: 3,
    explanation: "过圆内一点最短的弦是与 OP 垂直的弦。半弦长 = √(4² − 3²) = √7，所以最短弦长为 2√7。",
    errorTypeHint: "method",
    figure: "<circle cx='150' cy='110' r='64' stroke='#1A2332' stroke-width='1.5' fill='none'/><circle cx='150' cy='110' r='1.5' fill='#1A2332'/><circle cx='198' cy='110' r='1.5' fill='#1A2332'/><line x1='150' y1='110' x2='198' y2='110' stroke='#1A2332' stroke-width='1.5'/><line x1='150' y1='110' x2='150' y2='46' stroke='#1A2332' stroke-width='1.5'/><text x='138' y='102' font-size='12' fill='#1A2332' text-anchor='middle'>O</text><text x='206' y='102' font-size='12' fill='#1A2332' text-anchor='middle'>P</text><text x='174' y='102' font-size='12' fill='#0F766E' text-anchor='middle'>3</text><text x='158' y='74' font-size='12' fill='#0F766E' text-anchor='middle'>4</text>"
  },
  {
    id: "q-m9-75",
    knowledgePointId: "kp-m9-11",
    subject: "math",
    difficulty: "basic",
    stem: "垂直于弦的直径平分这条弦，并且（　）",
    options: [
      "平分一条半径",
      "平分整个圆",
      "平分弦所对的两条弧",
      "平分弦所对的一条弧"
    ],
    answerIndex: 2,
    explanation: "垂径定理：垂直于弦的直径平分这条弦，并且平分弦所对的两条弧（优弧和劣弧各一条）。",
    errorTypeHint: "concept"
  },
  {
    id: "q-m9-76",
    knowledgePointId: "kp-m9-11",
    subject: "math",
    difficulty: "basic",
    stem: "⊙O 的半径为 5，弦 AB = 8，则圆心 O 到弦 AB 的距离为（　）",
    options: [
      "4",
      "6",
      "3",
      "5"
    ],
    answerIndex: 2,
    explanation: "作 OM ⊥ AB，M 为 AB 中点，AM = 4。在 Rt△OAM 中，OM = √(5² − 4²) = 3。",
    errorTypeHint: "calculation",
    figure: "<circle cx='160' cy='110' r='60' stroke='#1A2332' stroke-width='1.5' fill='none'/><circle cx='160' cy='110' r='1.5' fill='#1A2332'/><line x1='112' y1='74' x2='208' y2='74' stroke='#1A2332' stroke-width='1.5'/><line x1='160' y1='110' x2='112' y2='74' stroke='#1A2332' stroke-width='1.5'/><text x='104' y='66' font-size='12' fill='#1A2332' text-anchor='middle'>A</text><text x='216' y='66' font-size='12' fill='#1A2332' text-anchor='middle'>B</text><text x='168' y='126' font-size='12' fill='#1A2332' text-anchor='middle'>O</text><text x='160' y='62' font-size='12' fill='#0F766E' text-anchor='middle'>8</text><text x='128' y='86' font-size='12' fill='#0F766E' text-anchor='middle'>5</text>"
  },
  {
    id: "q-m9-77",
    knowledgePointId: "kp-m9-11",
    subject: "math",
    difficulty: "basic",
    stem: "⊙O 的半径为 5，圆心 O 到弦 AB 的距离为 3，则 AB = （　）",
    options: [
      "4",
      "8",
      "10",
      "6"
    ],
    answerIndex: 1,
    explanation: "半弦长 = √(5² − 3²) = 4，所以 AB = 2 × 4 = 8。",
    errorTypeHint: "calculation",
    figure: "<circle cx='160' cy='110' r='60' stroke='#1A2332' stroke-width='1.5' fill='none'/><circle cx='160' cy='110' r='1.5' fill='#1A2332'/><line x1='112' y1='146' x2='208' y2='146' stroke='#1A2332' stroke-width='1.5'/><line x1='160' y1='110' x2='112' y2='146' stroke='#1A2332' stroke-width='1.5'/><line x1='160' y1='110' x2='160' y2='146' stroke='#1A2332' stroke-width='1.5' stroke-dasharray='4 3'/><text x='104' y='158' font-size='12' fill='#1A2332' text-anchor='middle'>A</text><text x='216' y='158' font-size='12' fill='#1A2332' text-anchor='middle'>B</text><text x='168' y='104' font-size='12' fill='#1A2332' text-anchor='middle'>O</text><text x='172' y='132' font-size='12' fill='#0F766E' text-anchor='middle'>3</text><text x='128' y='118' font-size='12' fill='#0F766E' text-anchor='middle'>5</text>"
  },
  {
    id: "q-m9-78",
    knowledgePointId: "kp-m9-11",
    subject: "math",
    difficulty: "advanced",
    stem: "⊙O 的半径为 13，弦 AB = 24，则圆心 O 到弦 AB 的距离为（　）",
    options: [
      "12",
      "13",
      "6",
      "5"
    ],
    answerIndex: 3,
    explanation: "半弦长为 12，弦心距 = √(13² − 12²) = √25 = 5。",
    errorTypeHint: "calculation",
    figure: "<circle cx='160' cy='110' r='65' stroke='#1A2332' stroke-width='1.5' fill='none'/><circle cx='160' cy='110' r='1.5' fill='#1A2332'/><line x1='100' y1='85' x2='220' y2='85' stroke='#1A2332' stroke-width='1.5'/><line x1='160' y1='110' x2='100' y2='85' stroke='#1A2332' stroke-width='1.5'/><line x1='160' y1='110' x2='160' y2='85' stroke='#1A2332' stroke-width='1.5' stroke-dasharray='4 3'/><text x='92' y='78' font-size='12' fill='#1A2332' text-anchor='middle'>A</text><text x='228' y='78' font-size='12' fill='#1A2332' text-anchor='middle'>B</text><text x='168' y='126' font-size='12' fill='#1A2332' text-anchor='middle'>O</text><text x='160' y='74' font-size='12' fill='#0F766E' text-anchor='middle'>24</text><text x='118' y='92' font-size='12' fill='#0F766E' text-anchor='middle'>13</text>"
  },
  {
    id: "q-m9-79",
    knowledgePointId: "kp-m9-11",
    subject: "math",
    difficulty: "advanced",
    stem: "⊙O 中弦 AB = 10，圆心 O 到 AB 的距离为 12，则⊙O 的半径为（　）",
    options: [
      "17",
      "12",
      "13",
      "10"
    ],
    answerIndex: 2,
    explanation: "半弦长为 5，半径 = √(5² + 12²) = √169 = 13。半径是直角三角形的斜边。",
    errorTypeHint: "calculation",
    figure: "<circle cx='160' cy='85' r='65' stroke='#1A2332' stroke-width='1.5' fill='none'/><circle cx='160' cy='85' r='1.5' fill='#1A2332'/><line x1='135' y1='145' x2='185' y2='145' stroke='#1A2332' stroke-width='1.5'/><line x1='160' y1='85' x2='160' y2='145' stroke='#1A2332' stroke-width='1.5' stroke-dasharray='4 3'/><text x='127' y='158' font-size='12' fill='#1A2332' text-anchor='middle'>A</text><text x='193' y='158' font-size='12' fill='#1A2332' text-anchor='middle'>B</text><text x='168' y='78' font-size='12' fill='#1A2332' text-anchor='middle'>O</text><text x='160' y='162' font-size='12' fill='#0F766E' text-anchor='middle'>10</text><text x='172' y='118' font-size='12' fill='#0F766E' text-anchor='middle'>12</text>"
  },
  {
    id: "q-m9-80",
    knowledgePointId: "kp-m9-11",
    subject: "math",
    difficulty: "advanced",
    stem: "下列说法正确的是（　）",
    options: [
      "垂直于弦的直线平分弦",
      "平分弦（不是直径）的直径垂直于弦",
      "平分弧的直径垂直于弦",
      "平分弦的直径垂直于弦"
    ],
    answerIndex: 1,
    explanation: "垂径定理的推论要求弦不是直径：平分弦（不是直径）的直径才垂直于弦。A 少了\"弦不是直径\"的条件，B 缺\"经过圆心\"。",
    errorTypeHint: "concept"
  },
  {
    id: "q-m9-81",
    knowledgePointId: "kp-m9-11",
    subject: "math",
    difficulty: "challenge",
    stem: "⊙O 中两条平行弦 AB = 8，CD = 6，它们位于圆心两侧。若圆心到 AB 的距离为 3，则两平行弦之间的距离为（　）",
    options: [
      "5",
      "1",
      "7",
      "2"
    ],
    answerIndex: 2,
    explanation: "半径 = √(3² + 4²) = 5；圆心到 CD 的距离 = √(5² − 3²) = 4。两弦在圆心两侧，距离 = 3 + 4 = 7。",
    errorTypeHint: "method",
    figure: "<circle cx='160' cy='110' r='50' stroke='#1A2332' stroke-width='1.5' fill='none'/><circle cx='160' cy='110' r='1.5' fill='#1A2332'/><line x1='120' y1='80' x2='200' y2='80' stroke='#1A2332' stroke-width='1.5'/><line x1='130' y1='150' x2='190' y2='150' stroke='#1A2332' stroke-width='1.5'/><line x1='160' y1='110' x2='160' y2='80' stroke='#1A2332' stroke-width='1.5' stroke-dasharray='4 3'/><line x1='160' y1='110' x2='160' y2='150' stroke='#1A2332' stroke-width='1.5' stroke-dasharray='4 3'/><line x1='155' y1='75' x2='155' y2='85' stroke='#1A2332' stroke-width='1.5'/><line x1='159' y1='75' x2='159' y2='85' stroke='#1A2332' stroke-width='1.5'/><line x1='155' y1='145' x2='155' y2='155' stroke='#1A2332' stroke-width='1.5'/><line x1='159' y1='145' x2='159' y2='155' stroke='#1A2332' stroke-width='1.5'/><text x='112' y='72' font-size='12' fill='#1A2332' text-anchor='middle'>A</text><text x='208' y='72' font-size='12' fill='#1A2332' text-anchor='middle'>B</text><text x='122' y='164' font-size='12' fill='#1A2332' text-anchor='middle'>C</text><text x='198' y='164' font-size='12' fill='#1A2332' text-anchor='middle'>D</text><text x='146' y='122' font-size='12' fill='#1A2332' text-anchor='middle'>O</text><text x='160' y='64' font-size='12' fill='#0F766E' text-anchor='middle'>8</text><text x='160' y='178' font-size='12' fill='#0F766E' text-anchor='middle'>6</text><text x='174' y='94' font-size='12' fill='#0F766E' text-anchor='middle'>3</text>"
  },
  {
    id: "q-m9-82",
    knowledgePointId: "kp-m9-11",
    subject: "math",
    difficulty: "challenge",
    stem: "⊙O 的半径为 5，弦 AB = 8，点 C 在⊙O 上，则△ABC 面积的最大值为（　）",
    options: [
      "16",
      "32",
      "24",
      "12"
    ],
    answerIndex: 1,
    explanation: "以 AB 为底，高最大为圆心到 AB 的距离加半径：3 + 5 = 8。最大面积 = 8 × 8 / 2 = 32。",
    errorTypeHint: "method",
    figure: "<circle cx='160' cy='110' r='60' stroke='#1A2332' stroke-width='1.5' fill='none'/><circle cx='160' cy='110' r='1.5' fill='#1A2332'/><line x1='112' y1='146' x2='208' y2='146' stroke='#1A2332' stroke-width='1.5'/><line x1='118' y1='68' x2='112' y2='146' stroke='#1A2332' stroke-width='1.5'/><line x1='118' y1='68' x2='208' y2='146' stroke='#1A2332' stroke-width='1.5'/><line x1='160' y1='110' x2='112' y2='146' stroke='#1A2332' stroke-width='1.5'/><text x='110' y='58' font-size='12' fill='#1A2332' text-anchor='middle'>C</text><text x='104' y='158' font-size='12' fill='#1A2332' text-anchor='middle'>A</text><text x='216' y='158' font-size='12' fill='#1A2332' text-anchor='middle'>B</text><text x='170' y='124' font-size='12' fill='#1A2332' text-anchor='middle'>O</text><text x='160' y='162' font-size='12' fill='#0F766E' text-anchor='middle'>8</text><text x='128' y='118' font-size='12' fill='#0F766E' text-anchor='middle'>5</text>"
  },
  {
    id: "q-m9-83",
    knowledgePointId: "kp-m9-12",
    subject: "math",
    difficulty: "basic",
    stem: "⊙O 中，圆心角∠AOB = 100°，点 C 在优弧 AB 上，则圆周角∠ACB = （　）",
    options: [
      "25°",
      "80°",
      "100°",
      "50°"
    ],
    answerIndex: 3,
    explanation: "同弧所对的圆周角等于圆心角的一半：∠ACB = 100°/2 = 50°。",
    errorTypeHint: "concept",
    figure: "<circle cx='160' cy='115' r='60' stroke='#1A2332' stroke-width='1.5' fill='none'/><circle cx='160' cy='115' r='1.5' fill='#1A2332'/><line x1='160' y1='115' x2='114' y2='76' stroke='#1A2332' stroke-width='1.5'/><line x1='160' y1='115' x2='206' y2='76' stroke='#1A2332' stroke-width='1.5'/><line x1='160' y1='175' x2='114' y2='76' stroke='#1A2332' stroke-width='1.5'/><line x1='160' y1='175' x2='206' y2='76' stroke='#1A2332' stroke-width='1.5'/><path d='M147.9,108 A14,14 0 0,1 172.1,108' stroke='#1A2332' stroke-width='1.2' fill='none'/><text x='104' y='66' font-size='12' fill='#1A2332' text-anchor='middle'>A</text><text x='216' y='66' font-size='12' fill='#1A2332' text-anchor='middle'>B</text><text x='160' y='194' font-size='12' fill='#1A2332' text-anchor='middle'>C</text><text x='172' y='112' font-size='12' fill='#1A2332' text-anchor='middle'>O</text><text x='160' y='88' font-size='12' fill='#0F766E' text-anchor='middle'>100°</text>"
  },
  {
    id: "q-m9-84",
    knowledgePointId: "kp-m9-12",
    subject: "math",
    difficulty: "basic",
    stem: "直径所对的圆周角等于（　）",
    options: [
      "60°",
      "45°",
      "180°",
      "90°"
    ],
    answerIndex: 3,
    explanation: "直径所对的圆心角是 180°，圆周角是它的一半，即 90°。",
    errorTypeHint: "concept"
  },
  {
    id: "q-m9-85",
    knowledgePointId: "kp-m9-12",
    subject: "math",
    difficulty: "basic",
    stem: "同弧所对的圆周角与圆心角的关系是（　）",
    options: [
      "两者相等",
      "两者互补",
      "圆周角是圆心角的 2 倍",
      "圆周角等于圆心角的一半"
    ],
    answerIndex: 3,
    explanation: "圆周角定理：同弧或等弧所对的圆周角等于这条弧所对圆心角的一半。",
    errorTypeHint: "concept"
  },
  {
    id: "q-m9-86",
    knowledgePointId: "kp-m9-12",
    subject: "math",
    difficulty: "advanced",
    stem: "⊙O 中，圆周角∠ACB = 40°，则同弧所对的圆心角∠AOB = （　）",
    options: [
      "60°",
      "40°",
      "80°",
      "20°"
    ],
    answerIndex: 2,
    explanation: "圆心角是同弧所对圆周角的 2 倍：∠AOB = 2 × 40° = 80°。",
    errorTypeHint: "concept",
    figure: "<circle cx='160' cy='115' r='60' stroke='#1A2332' stroke-width='1.5' fill='none'/><circle cx='160' cy='115' r='1.5' fill='#1A2332'/><line x1='160' y1='115' x2='121' y2='69' stroke='#1A2332' stroke-width='1.5'/><line x1='160' y1='115' x2='199' y2='69' stroke='#1A2332' stroke-width='1.5'/><line x1='160' y1='175' x2='121' y2='69' stroke='#1A2332' stroke-width='1.5'/><line x1='160' y1='175' x2='199' y2='69' stroke='#1A2332' stroke-width='1.5'/><path d='M153,162.9 A14,14 0 0,1 167,162.9' stroke='#1A2332' stroke-width='1.2' fill='none'/><text x='111' y='59' font-size='12' fill='#1A2332' text-anchor='middle'>A</text><text x='209' y='59' font-size='12' fill='#1A2332' text-anchor='middle'>B</text><text x='160' y='194' font-size='12' fill='#1A2332' text-anchor='middle'>C</text><text x='172' y='112' font-size='12' fill='#1A2332' text-anchor='middle'>O</text><text x='160' y='160' font-size='12' fill='#0F766E' text-anchor='middle'>40°</text>"
  },
  {
    id: "q-m9-87",
    knowledgePointId: "kp-m9-12",
    subject: "math",
    difficulty: "advanced",
    stem: "⊙O 中，AB 是直径，点 C 在圆上，∠BAC = 35°，则∠ABC = （　）",
    options: [
      "55°",
      "35°",
      "45°",
      "65°"
    ],
    answerIndex: 0,
    explanation: "AB 是直径，所以∠ACB = 90°。在 Rt△ABC 中，∠ABC = 90° − 35° = 55°。",
    errorTypeHint: "method",
    figure: "<circle cx='160' cy='115' r='65' stroke='#1A2332' stroke-width='1.5' fill='none'/><circle cx='160' cy='115' r='1.5' fill='#1A2332'/><line x1='95' y1='115' x2='225' y2='115' stroke='#1A2332' stroke-width='1.5'/><line x1='182' y1='54' x2='95' y2='115' stroke='#1A2332' stroke-width='1.5'/><line x1='182' y1='54' x2='225' y2='115' stroke='#1A2332' stroke-width='1.5'/><path d='M106.5,107 A14,14 0 0,1 109,115' stroke='#1A2332' stroke-width='1.2' fill='none'/><text x='87' y='110' font-size='12' fill='#1A2332' text-anchor='middle'>A</text><text x='233' y='110' font-size='12' fill='#1A2332' text-anchor='middle'>B</text><text x='182' y='42' font-size='12' fill='#1A2332' text-anchor='middle'>C</text><text x='160' y='132' font-size='12' fill='#1A2332' text-anchor='middle'>O</text><text x='124' y='102' font-size='12' fill='#0F766E' text-anchor='middle'>35°</text>"
  },
  {
    id: "q-m9-88",
    knowledgePointId: "kp-m9-12",
    subject: "math",
    difficulty: "advanced",
    stem: "圆内接四边形 ABCD 中，∠A = 70°，则∠C = （　）",
    options: [
      "90°",
      "70°",
      "20°",
      "110°"
    ],
    answerIndex: 3,
    explanation: "圆内接四边形的对角互补：∠A + ∠C = 180°，所以∠C = 110°。",
    errorTypeHint: "concept",
    figure: "<circle cx='160' cy='115' r='70' stroke='#1A2332' stroke-width='1.5' fill='none'/><line x1='160' y1='45' x2='226' y2='139' stroke='#1A2332' stroke-width='1.5'/><line x1='226' y1='139' x2='142' y2='183' stroke='#1A2332' stroke-width='1.5'/><line x1='142' y1='183' x2='94' y2='139' stroke='#1A2332' stroke-width='1.5'/><line x1='94' y1='139' x2='160' y2='45' stroke='#1A2332' stroke-width='1.5'/><path d='M171.9,52.4 A14,14 0 0,1 157.1,58.7' stroke='#1A2332' stroke-width='1.2' fill='none'/><text x='160' y='33' font-size='12' fill='#1A2332' text-anchor='middle'>A</text><text x='238' y='145' font-size='12' fill='#1A2332' text-anchor='middle'>B</text><text x='142' y='202' font-size='12' fill='#1A2332' text-anchor='middle'>C</text><text x='82' y='145' font-size='12' fill='#1A2332' text-anchor='middle'>D</text><text x='140' y='72' font-size='12' fill='#0F766E' text-anchor='middle'>70°</text>"
  },
  {
    id: "q-m9-89",
    knowledgePointId: "kp-m9-12",
    subject: "math",
    difficulty: "challenge",
    stem: "⊙O 中，点 A、B、C 在圆上，∠BAC = 40°，则圆心角∠BOC = （　）",
    options: [
      "140°",
      "100°",
      "80°",
      "40°"
    ],
    answerIndex: 2,
    explanation: "∠BAC 是弧 BC 所对的圆周角，∠BOC 是同弧所对的圆心角，所以∠BOC = 2 × 40° = 80°。",
    errorTypeHint: "concept",
    figure: "<circle cx='160' cy='115' r='65' stroke='#1A2332' stroke-width='1.5' fill='none'/><circle cx='160' cy='115' r='1.5' fill='#1A2332'/><line x1='138' y1='54' x2='216' y2='83' stroke='#1A2332' stroke-width='1.5'/><line x1='138' y1='54' x2='202' y2='165' stroke='#1A2332' stroke-width='1.5'/><line x1='160' y1='115' x2='216' y2='83' stroke='#1A2332' stroke-width='1.5'/><line x1='160' y1='115' x2='202' y2='165' stroke='#1A2332' stroke-width='1.5'/><path d='M151.7,56.9 A14,14 0 0,1 144.6,66.4' stroke='#1A2332' stroke-width='1.2' fill='none'/><text x='132' y='42' font-size='12' fill='#1A2332' text-anchor='middle'>A</text><text x='226' y='78' font-size='12' fill='#1A2332' text-anchor='middle'>B</text><text x='212' y='178' font-size='12' fill='#1A2332' text-anchor='middle'>C</text><text x='168' y='132' font-size='12' fill='#1A2332' text-anchor='middle'>O</text><text x='162' y='74' font-size='12' fill='#0F766E' text-anchor='middle'>40°</text>"
  },
  {
    id: "q-m9-90",
    knowledgePointId: "kp-m9-12",
    subject: "math",
    difficulty: "challenge",
    stem: "⊙O 中，直径 AB = 10，弦 AC = 6，则弦 BC = （　）",
    options: [
      "10",
      "8",
      "6",
      "4"
    ],
    answerIndex: 1,
    explanation: "AB 是直径，所以∠ACB = 90°。由勾股定理，BC = √(10² − 6²) = 8。",
    errorTypeHint: "method",
    figure: "<circle cx='160' cy='115' r='50' stroke='#1A2332' stroke-width='1.5' fill='none'/><circle cx='160' cy='115' r='1.5' fill='#1A2332'/><line x1='110' y1='115' x2='210' y2='115' stroke='#1A2332' stroke-width='1.5'/><line x1='146' y1='67' x2='110' y2='115' stroke='#1A2332' stroke-width='1.5'/><line x1='146' y1='67' x2='210' y2='115' stroke='#1A2332' stroke-width='1.5'/><text x='102' y='110' font-size='12' fill='#1A2332' text-anchor='middle'>A</text><text x='218' y='110' font-size='12' fill='#1A2332' text-anchor='middle'>B</text><text x='146' y='55' font-size='12' fill='#1A2332' text-anchor='middle'>C</text><text x='142' y='108' font-size='12' fill='#1A2332' text-anchor='middle'>O</text><text x='160' y='136' font-size='12' fill='#0F766E' text-anchor='middle'>10</text><text x='116' y='84' font-size='12' fill='#0F766E' text-anchor='middle'>6</text>"
  },
  {
    id: "q-m9-91",
    knowledgePointId: "kp-m9-13",
    subject: "math",
    difficulty: "basic",
    stem: "⊙O 的半径为 4，OA = 3，则点 A 与⊙O 的位置关系是（　）",
    options: [
      "点 A 在圆外",
      "点 A 在圆内",
      "无法确定",
      "点 A 在圆上"
    ],
    answerIndex: 1,
    explanation: "d = OA = 3 < r = 4，点到圆心的距离小于半径，点 A 在圆内。",
    errorTypeHint: "concept"
  },
  {
    id: "q-m9-92",
    knowledgePointId: "kp-m9-13",
    subject: "math",
    difficulty: "basic",
    stem: "⊙O 的半径为 4，OB = 5，则点 B 与⊙O 的位置关系是（　）",
    options: [
      "无法确定",
      "点 B 在圆外",
      "点 B 在圆上",
      "点 B 在圆内"
    ],
    answerIndex: 1,
    explanation: "d = OB = 5 > r = 4，点到圆心的距离大于半径，点 B 在圆外。",
    errorTypeHint: "concept"
  },
  {
    id: "q-m9-93",
    knowledgePointId: "kp-m9-13",
    subject: "math",
    difficulty: "basic",
    stem: "⊙O 的半径为 3，OC = 3，则点 C 与⊙O 的位置关系是（　）",
    options: [
      "无法确定",
      "点 C 在圆内",
      "点 C 在圆上",
      "点 C 在圆外"
    ],
    answerIndex: 2,
    explanation: "d = OC = 3 = r，点到圆心的距离等于半径，点 C 在圆上。",
    errorTypeHint: "concept"
  },
  {
    id: "q-m9-94",
    knowledgePointId: "kp-m9-13",
    subject: "math",
    difficulty: "advanced",
    stem: "点 P 到圆心 O 的距离为 d，⊙O 的半径为 r。若点 P 在圆外，则（　）",
    options: [
      "d = r",
      "d ≤ r",
      "d > r",
      "d < r"
    ],
    answerIndex: 2,
    explanation: "点在圆外的充要条件是 d > r；d = r 在圆上，d < r 在圆内。",
    errorTypeHint: "concept"
  },
  {
    id: "q-m9-95",
    knowledgePointId: "kp-m9-13",
    subject: "math",
    difficulty: "advanced",
    stem: "过不在同一直线上的三点可以作（　）",
    options: [
      "一个圆",
      "无数个圆",
      "不能作圆",
      "两个圆"
    ],
    answerIndex: 0,
    explanation: "不在同一直线上的三点确定一个圆，圆心是三边垂直平分线的交点。三点共线时不能作圆。",
    errorTypeHint: "concept"
  },
  {
    id: "q-m9-96",
    knowledgePointId: "kp-m9-13",
    subject: "math",
    difficulty: "advanced",
    stem: "三角形的外心是（　）",
    options: [
      "三条角平分线的交点",
      "三条中线的交点",
      "三条高的交点",
      "三边垂直平分线的交点"
    ],
    answerIndex: 3,
    explanation: "外心是三角形外接圆的圆心，到三个顶点距离相等，因此是三边垂直平分线的交点。",
    errorTypeHint: "concept"
  },
  {
    id: "q-m9-97",
    knowledgePointId: "kp-m9-13",
    subject: "math",
    difficulty: "challenge",
    stem: "直角三角形的外心位于（　）",
    options: [
      "三角形外部",
      "直角顶点",
      "三角形内部",
      "斜边的中点"
    ],
    answerIndex: 3,
    explanation: "直角三角形斜边就是外接圆的直径，圆心（外心）是斜边的中点。",
    errorTypeHint: "concept"
  },
  {
    id: "q-m9-98",
    knowledgePointId: "kp-m9-13",
    subject: "math",
    difficulty: "challenge",
    stem: "点 P 在圆内，点 P 到圆上各点的最大距离为 8，最小距离为 2，则⊙O 的半径为（　）",
    options: [
      "4",
      "5",
      "3",
      "6"
    ],
    answerIndex: 1,
    explanation: "最大距离 = r + d = 8，最小距离 = r − d = 2，两式相加得 2r = 10，r = 5。",
    errorTypeHint: "method",
    figure: "<circle cx='160' cy='110' r='50' stroke='#1A2332' stroke-width='1.5' fill='none'/><circle cx='160' cy='110' r='1.5' fill='#1A2332'/><circle cx='190' cy='110' r='1.5' fill='#1A2332'/><line x1='110' y1='110' x2='210' y2='110' stroke='#1A2332' stroke-width='1.5'/><text x='152' y='128' font-size='12' fill='#1A2332' text-anchor='middle'>O</text><text x='194' y='128' font-size='12' fill='#1A2332' text-anchor='middle'>P</text><text x='200' y='102' font-size='12' fill='#0F766E' text-anchor='middle'>2</text><text x='150' y='102' font-size='12' fill='#0F766E' text-anchor='middle'>8</text>"
  },
  {
    id: "q-m9-99",
    knowledgePointId: "kp-m9-14",
    subject: "math",
    difficulty: "basic",
    stem: "⊙O 的半径为 3，圆心 O 到直线 l 的距离为 5，则直线 l 与⊙O 的位置关系是（　）",
    options: [
      "无法确定",
      "相交",
      "相切",
      "相离"
    ],
    answerIndex: 3,
    explanation: "d = 5 > r = 3，圆心到直线的距离大于半径，直线与圆相离。",
    errorTypeHint: "concept"
  },
  {
    id: "q-m9-100",
    knowledgePointId: "kp-m9-14",
    subject: "math",
    difficulty: "basic",
    stem: "⊙O 的半径为 3，圆心 O 到直线 l 的距离为 3，则直线 l 与⊙O 的位置关系是（　）",
    options: [
      "相离",
      "无法确定",
      "相切",
      "相交"
    ],
    answerIndex: 2,
    explanation: "d = 3 = r，圆心到直线的距离等于半径，直线与圆相切。",
    errorTypeHint: "concept"
  },
  {
    id: "q-m9-101",
    knowledgePointId: "kp-m9-14",
    subject: "math",
    difficulty: "basic",
    stem: "⊙O 的半径为 3，圆心 O 到直线 l 的距离为 2，则直线 l 与⊙O 的位置关系是（　）",
    options: [
      "相交",
      "相切",
      "相离",
      "无法确定"
    ],
    answerIndex: 0,
    explanation: "d = 2 < r = 3，圆心到直线的距离小于半径，直线与圆相交（有两个公共点）。",
    errorTypeHint: "concept"
  },
  {
    id: "q-m9-102",
    knowledgePointId: "kp-m9-14",
    subject: "math",
    difficulty: "advanced",
    stem: "圆的切线与过切点的半径（　）",
    options: [
      "平行",
      "重合",
      "相交成 45°",
      "垂直"
    ],
    answerIndex: 3,
    explanation: "切线的性质：圆的切线垂直于过切点的半径。这是切线问题中最常用的辅助线依据。",
    errorTypeHint: "concept"
  },
  {
    id: "q-m9-103",
    knowledgePointId: "kp-m9-14",
    subject: "math",
    difficulty: "advanced",
    stem: "⊙O 的半径为 4，点 P 在⊙O 外，OP = 8。过点 P 作⊙O 的切线，切点为 A，则 PA = （　）",
    options: [
      "8",
      "4",
      "4√3",
      "2√3"
    ],
    answerIndex: 2,
    explanation: "连 OA，则 OA ⊥ PA。在 Rt△OAP 中，PA = √(OP² − OA²) = √(64 − 16) = 4√3。",
    errorTypeHint: "calculation",
    figure: "<circle cx='140' cy='120' r='40' stroke='#1A2332' stroke-width='1.5' fill='none'/><circle cx='140' cy='120' r='1.5' fill='#1A2332'/><line x1='140' y1='120' x2='220' y2='120' stroke='#1A2332' stroke-width='1.5'/><line x1='140' y1='120' x2='160' y2='85' stroke='#1A2332' stroke-width='1.5'/><line x1='160' y1='85' x2='220' y2='120' stroke='#1A2332' stroke-width='1.5'/><path d='M155,93.7 L163.7,98.7 L168.6,90' stroke='#1A2332' stroke-width='1.2' fill='none'/><text x='132' y='136' font-size='12' fill='#1A2332' text-anchor='middle'>O</text><text x='228' y='132' font-size='12' fill='#1A2332' text-anchor='middle'>P</text><text x='150' y='74' font-size='12' fill='#1A2332' text-anchor='middle'>A</text><text x='180' y='112' font-size='12' fill='#0F766E' text-anchor='middle'>8</text><text x='140' y='102' font-size='12' fill='#0F766E' text-anchor='middle'>4</text>"
  },
  {
    id: "q-m9-104",
    knowledgePointId: "kp-m9-14",
    subject: "math",
    difficulty: "advanced",
    stem: "一条直线与一个圆的公共点个数不可能是（　）",
    options: [
      "0 个",
      "3 个",
      "2 个",
      "1 个"
    ],
    answerIndex: 1,
    explanation: "直线与圆的位置关系只有三种：相离（0 个公共点）、相切（1 个）、相交（2 个），不可能有 3 个公共点。",
    errorTypeHint: "concept"
  },
  {
    id: "q-m9-105",
    knowledgePointId: "kp-m9-14",
    subject: "math",
    difficulty: "challenge",
    stem: "点 P 在⊙O 上，则过点 P 的直线与⊙O 的位置关系是（　）",
    options: [
      "相切或相交",
      "一定相离",
      "一定相切",
      "一定相交"
    ],
    answerIndex: 0,
    explanation: "过圆上一点的直线：与半径垂直时是切线（1 个公共点），不垂直时与圆还有一个公共点（相交）。",
    errorTypeHint: "method"
  },
  {
    id: "q-m9-106",
    knowledgePointId: "kp-m9-14",
    subject: "math",
    difficulty: "challenge",
    stem: "Rt△ABC 中，∠C = 90°，AC = 3，BC = 4。以点 C 为圆心、r 为半径作圆，当 r 为何值时⊙C 与 AB 相切？",
    options: [
      "r = 4",
      "r = 3",
      "r = 12/5",
      "r = 5"
    ],
    answerIndex: 2,
    explanation: "⊙C 与 AB 相切时 r 等于点 C 到 AB 的距离。AB = 5，由面积法，距离 = 3 × 4 / 5 = 12/5。",
    errorTypeHint: "method",
    figure: "<line x1='70' y1='117' x2='134' y2='165' stroke='#1A2332' stroke-width='1.5'/><line x1='70' y1='117' x2='70' y2='165' stroke='#1A2332' stroke-width='1.5'/><line x1='70' y1='165' x2='134' y2='165' stroke='#1A2332' stroke-width='1.5'/><path d='M70,155 L80,155 L80,165' stroke='#1A2332' stroke-width='1.2' fill='none'/><circle cx='70' cy='165' r='28' stroke='#1A2332' stroke-width='1.5' fill='none'/><text x='62' y='108' font-size='12' fill='#1A2332' text-anchor='middle'>A</text><text x='142' y='178' font-size='12' fill='#1A2332' text-anchor='middle'>B</text><text x='58' y='178' font-size='12' fill='#1A2332' text-anchor='middle'>C</text><text x='56' y='141' font-size='12' fill='#0F766E' text-anchor='middle'>3</text><text x='102' y='182' font-size='12' fill='#0F766E' text-anchor='middle'>4</text>"
  },
  {
    id: "q-m9-107",
    knowledgePointId: "kp-m9-15",
    subject: "math",
    difficulty: "basic",
    stem: "两圆半径分别为 5 和 3，圆心距 d = 8，则两圆的位置关系是（　）",
    options: [
      "相交",
      "外切",
      "外离",
      "内切"
    ],
    answerIndex: 1,
    explanation: "R + r = 8 = d，圆心距等于半径之和，两圆外切。",
    errorTypeHint: "concept"
  },
  {
    id: "q-m9-108",
    knowledgePointId: "kp-m9-15",
    subject: "math",
    difficulty: "basic",
    stem: "两圆半径分别为 5 和 3，圆心距 d = 4，则两圆的位置关系是（　）",
    options: [
      "相交",
      "外切",
      "外离",
      "内切"
    ],
    answerIndex: 0,
    explanation: "R − r = 2 < 4 < 8 = R + r，圆心距介于半径差与半径和之间，两圆相交。",
    errorTypeHint: "concept"
  },
  {
    id: "q-m9-109",
    knowledgePointId: "kp-m9-15",
    subject: "math",
    difficulty: "basic",
    stem: "两圆半径分别为 5 和 3，圆心距 d = 10，则两圆的位置关系是（　）",
    options: [
      "相交",
      "外切",
      "外离",
      "内含"
    ],
    answerIndex: 2,
    explanation: "d = 10 > 8 = R + r，圆心距大于半径之和，两圆外离（没有公共点）。",
    errorTypeHint: "concept"
  },
  {
    id: "q-m9-110",
    knowledgePointId: "kp-m9-15",
    subject: "math",
    difficulty: "advanced",
    stem: "两圆半径分别为 5 和 3，圆心距 d = 2，则两圆的位置关系是（　）",
    options: [
      "相交",
      "内切",
      "外离",
      "内含"
    ],
    answerIndex: 1,
    explanation: "d = 2 = 5 − 3 = R − r，圆心距等于半径之差，两圆内切。",
    errorTypeHint: "concept"
  },
  {
    id: "q-m9-111",
    knowledgePointId: "kp-m9-15",
    subject: "math",
    difficulty: "advanced",
    stem: "两圆半径分别为 5 和 3，圆心距 d = 1，则两圆的位置关系是（　）",
    options: [
      "相交",
      "外离",
      "内切",
      "内含"
    ],
    answerIndex: 3,
    explanation: "d = 1 < 2 = R − r，圆心距小于半径之差，小圆在大圆内部，两圆内含。",
    errorTypeHint: "concept"
  },
  {
    id: "q-m9-112",
    knowledgePointId: "kp-m9-15",
    subject: "math",
    difficulty: "advanced",
    stem: "两圆半径分别为 2 和 3，两圆外切，则圆心距为（　）",
    options: [
      "2.5",
      "5",
      "6",
      "1"
    ],
    answerIndex: 1,
    explanation: "外切时圆心距等于半径之和：d = 2 + 3 = 5。",
    errorTypeHint: "concept",
    figure: "<circle cx='110' cy='110' r='24' stroke='#1A2332' stroke-width='1.5' fill='none'/><circle cx='170' cy='110' r='36' stroke='#1A2332' stroke-width='1.5' fill='none'/><circle cx='110' cy='110' r='1.5' fill='#1A2332'/><circle cx='170' cy='110' r='1.5' fill='#1A2332'/><line x1='110' y1='110' x2='110' y2='86' stroke='#1A2332' stroke-width='1.5'/><line x1='170' y1='110' x2='170' y2='74' stroke='#1A2332' stroke-width='1.5'/><line x1='110' y1='110' x2='170' y2='110' stroke='#1A2332' stroke-width='1.5' stroke-dasharray='4 3'/><text x='116' y='98' font-size='12' fill='#0F766E' text-anchor='middle'>2</text><text x='176' y='90' font-size='12' fill='#0F766E' text-anchor='middle'>3</text>"
  },
  {
    id: "q-m9-113",
    knowledgePointId: "kp-m9-15",
    subject: "math",
    difficulty: "challenge",
    stem: "两圆半径分别为 R、r（R > r）。若两圆有公共点（相交或相切），则圆心距 d 满足（　）",
    options: [
      "R − r ≤ d ≤ R + r",
      "R − r < d < R + r",
      "d > R + r",
      "d < R − r"
    ],
    answerIndex: 0,
    explanation: "有公共点包括相交与相切：外切 d = R + r、内切 d = R − r、相交 R − r < d < R + r，合起来是 R − r ≤ d ≤ R + r。",
    errorTypeHint: "concept"
  },
  {
    id: "q-m9-114",
    knowledgePointId: "kp-m9-15",
    subject: "math",
    difficulty: "challenge",
    stem: "两圆内切时圆心距为 2，外切时圆心距为 6，则两圆的半径分别为（　）",
    options: [
      "4 和 2",
      "3 和 3",
      "5 和 1",
      "6 和 0"
    ],
    answerIndex: 0,
    explanation: "设半径为 R、r（R ≥ r）：R + r = 6，R − r = 2，解得 R = 4，r = 2。",
    errorTypeHint: "calculation",
    figure: "<circle cx='85' cy='110' r='32' stroke='#1A2332' stroke-width='1.5' fill='none'/><circle cx='101' cy='110' r='16' stroke='#1A2332' stroke-width='1.5' fill='none'/><circle cx='85' cy='110' r='1.5' fill='#1A2332'/><circle cx='101' cy='110' r='1.5' fill='#1A2332'/><line x1='85' y1='110' x2='101' y2='110' stroke='#1A2332' stroke-width='1.5' stroke-dasharray='4 3'/><text x='93' y='102' font-size='12' fill='#0F766E' text-anchor='middle'>2</text><circle cx='215' cy='110' r='32' stroke='#1A2332' stroke-width='1.5' fill='none'/><circle cx='263' cy='110' r='16' stroke='#1A2332' stroke-width='1.5' fill='none'/><circle cx='215' cy='110' r='1.5' fill='#1A2332'/><circle cx='263' cy='110' r='1.5' fill='#1A2332'/><line x1='215' y1='110' x2='263' y2='110' stroke='#1A2332' stroke-width='1.5' stroke-dasharray='4 3'/><text x='239' y='102' font-size='12' fill='#0F766E' text-anchor='middle'>6</text><text x='85' y='172' font-size='12' fill='#0F766E' text-anchor='middle'>内切</text><text x='239' y='172' font-size='12' fill='#0F766E' text-anchor='middle'>外切</text>"
  },
  {
    id: "q-m9-115",
    knowledgePointId: "kp-m9-16",
    subject: "math",
    difficulty: "basic",
    stem: "正 n 边形的中心角等于（　）",
    options: [
      "360°/n",
      "180°/n",
      "(n − 2) × 180°/n",
      "360°/(n − 2)"
    ],
    answerIndex: 0,
    explanation: "正 n 边形把周角 360° n 等分，每个中心角 = 360°/n。注意与内角公式 (n − 2) × 180°/n 区分。",
    errorTypeHint: "concept"
  },
  {
    id: "q-m9-116",
    knowledgePointId: "kp-m9-16",
    subject: "math",
    difficulty: "basic",
    stem: "正六边形的中心角为（　）",
    options: [
      "45°",
      "60°",
      "90°",
      "30°"
    ],
    answerIndex: 1,
    explanation: "中心角 = 360°/6 = 60°。",
    errorTypeHint: "concept"
  },
  {
    id: "q-m9-117",
    knowledgePointId: "kp-m9-16",
    subject: "math",
    difficulty: "basic",
    stem: "正三角形的中心角为（　）",
    options: [
      "60°",
      "120°",
      "180°",
      "90°"
    ],
    answerIndex: 1,
    explanation: "中心角 = 360°/3 = 120°，不要与正三角形的内角 60° 混淆。",
    errorTypeHint: "concept"
  },
  {
    id: "q-m9-118",
    knowledgePointId: "kp-m9-16",
    subject: "math",
    difficulty: "advanced",
    stem: "正六边形的边长为 2，则它的外接圆半径为（　）",
    options: [
      "2",
      "√3",
      "1",
      "4"
    ],
    answerIndex: 0,
    explanation: "正六边形被半径分成 6 个正三角形，边长等于外接圆半径，所以半径为 2。",
    errorTypeHint: "concept",
    figure: "<circle cx='160' cy='110' r='48' stroke='#1A2332' stroke-width='1.5' fill='none'/><line x1='208' y1='110' x2='184' y2='68.4' stroke='#1A2332' stroke-width='1.5'/><line x1='184' y1='68.4' x2='136' y2='68.4' stroke='#1A2332' stroke-width='1.5'/><line x1='136' y1='68.4' x2='112' y2='110' stroke='#1A2332' stroke-width='1.5'/><line x1='112' y1='110' x2='136' y2='151.6' stroke='#1A2332' stroke-width='1.5'/><line x1='136' y1='151.6' x2='184' y2='151.6' stroke='#1A2332' stroke-width='1.5'/><line x1='184' y1='151.6' x2='208' y2='110' stroke='#1A2332' stroke-width='1.5'/><circle cx='160' cy='110' r='1.5' fill='#1A2332'/><text x='160' y='58' font-size='12' fill='#0F766E' text-anchor='middle'>2</text>"
  },
  {
    id: "q-m9-119",
    knowledgePointId: "kp-m9-16",
    subject: "math",
    difficulty: "advanced",
    stem: "正方形的边长为 a，则它的外接圆半径为（　）",
    options: [
      "a/2",
      "a",
      "√2a/2",
      "√2a"
    ],
    answerIndex: 2,
    explanation: "外接圆直径是正方形的对角线 √2a，所以半径 = √2a/2。",
    errorTypeHint: "calculation",
    figure: "<circle cx='160' cy='110' r='48' stroke='#1A2332' stroke-width='1.5' fill='none'/><line x1='193.9' y1='76.1' x2='126.1' y2='76.1' stroke='#1A2332' stroke-width='1.5'/><line x1='126.1' y1='76.1' x2='126.1' y2='143.9' stroke='#1A2332' stroke-width='1.5'/><line x1='126.1' y1='143.9' x2='193.9' y2='143.9' stroke='#1A2332' stroke-width='1.5'/><line x1='193.9' y1='143.9' x2='193.9' y2='76.1' stroke='#1A2332' stroke-width='1.5'/><circle cx='160' cy='110' r='1.5' fill='#1A2332'/><text x='160' y='64' font-size='12' fill='#0F766E' text-anchor='middle'>a</text>"
  },
  {
    id: "q-m9-120",
    knowledgePointId: "kp-m9-16",
    subject: "math",
    difficulty: "advanced",
    stem: "一个正多边形的内角和为 720°，则它是正（　）边形。",
    options: [
      "五",
      "八",
      "六",
      "七"
    ],
    answerIndex: 2,
    explanation: "(n − 2) × 180° = 720°，n − 2 = 4，n = 6，是正六边形。",
    errorTypeHint: "calculation"
  },
  {
    id: "q-m9-121",
    knowledgePointId: "kp-m9-16",
    subject: "math",
    difficulty: "challenge",
    stem: "正五边形的每个内角为（　）",
    options: [
      "100°",
      "135°",
      "120°",
      "108°"
    ],
    answerIndex: 3,
    explanation: "内角和 = (5 − 2) × 180° = 540°，每个内角 = 540°/5 = 108°。",
    errorTypeHint: "calculation"
  },
  {
    id: "q-m9-122",
    knowledgePointId: "kp-m9-16",
    subject: "math",
    difficulty: "challenge",
    stem: "正三角形的外接圆半径为 2，则它的边长为（　）",
    options: [
      "4",
      "√3",
      "2√3",
      "2"
    ],
    answerIndex: 2,
    explanation: "边长 = 2R sin(180°/3) = 2 × 2 × sin 60° = 4 × (√3/2) = 2√3。",
    errorTypeHint: "calculation",
    figure: "<circle cx='160' cy='115' r='40' stroke='#1A2332' stroke-width='1.5' fill='none'/><line x1='160' y1='75' x2='125.4' y2='135' stroke='#1A2332' stroke-width='1.5'/><line x1='125.4' y1='135' x2='194.6' y2='135' stroke='#1A2332' stroke-width='1.5'/><line x1='194.6' y1='135' x2='160' y2='75' stroke='#1A2332' stroke-width='1.5'/><circle cx='160' cy='115' r='1.5' fill='#1A2332'/><line x1='160' y1='115' x2='160' y2='75' stroke='#1A2332' stroke-width='1.5'/><text x='168' y='92' font-size='12' fill='#0F766E' text-anchor='middle'>2</text>"
  },
  {
    id: "q-m9-123",
    knowledgePointId: "kp-m9-17",
    subject: "math",
    difficulty: "basic",
    stem: "半径为 r 的圆中，n° 圆心角所对的弧长为（　）",
    options: [
      "nπr²/180",
      "nπr/180",
      "nπr²/360",
      "nπr/360"
    ],
    answerIndex: 1,
    explanation: "弧长公式 l = nπr/180，注意分母是 180 且只含 r 的一次方。",
    errorTypeHint: "concept"
  },
  {
    id: "q-m9-124",
    knowledgePointId: "kp-m9-17",
    subject: "math",
    difficulty: "basic",
    stem: "半径为 6 的圆中，圆心角为 120° 的弧长为（　）",
    options: [
      "2π",
      "12π",
      "4π",
      "6π"
    ],
    answerIndex: 2,
    explanation: "l = 120 × π × 6 / 180 = 4π。",
    errorTypeHint: "calculation",
    figure: "<circle cx='150' cy='115' r='55' stroke='#1A2332' stroke-width='1.5' fill='none'/><circle cx='150' cy='115' r='1.5' fill='#1A2332'/><line x1='150' y1='115' x2='102.4' y2='87.5' stroke='#1A2332' stroke-width='1.5'/><line x1='150' y1='115' x2='197.6' y2='87.5' stroke='#1A2332' stroke-width='1.5'/><path d='M137.9,108 A14,14 0 0,1 162.1,108' stroke='#1A2332' stroke-width='1.2' fill='none'/><text x='150' y='134' font-size='12' fill='#1A2332' text-anchor='middle'>O</text><text x='150' y='88' font-size='12' fill='#0F766E' text-anchor='middle'>120°</text><text x='126' y='100' font-size='12' fill='#0F766E' text-anchor='middle'>6</text>"
  },
  {
    id: "q-m9-125",
    knowledgePointId: "kp-m9-17",
    subject: "math",
    difficulty: "basic",
    stem: "半径为 6 的圆中，圆心角为 120° 的扇形面积为（　）",
    options: [
      "4π",
      "6π",
      "24π",
      "12π"
    ],
    answerIndex: 3,
    explanation: "S = nπr²/360 = 120 × π × 36 / 360 = 12π。",
    errorTypeHint: "calculation",
    figure: "<circle cx='150' cy='115' r='55' stroke='#1A2332' stroke-width='1.5' fill='none'/><circle cx='150' cy='115' r='1.5' fill='#1A2332'/><line x1='150' y1='115' x2='102.4' y2='87.5' stroke='#1A2332' stroke-width='1.5'/><line x1='150' y1='115' x2='197.6' y2='87.5' stroke='#1A2332' stroke-width='1.5'/><path d='M137.9,108 A14,14 0 0,1 162.1,108' stroke='#1A2332' stroke-width='1.2' fill='none'/><text x='150' y='134' font-size='12' fill='#1A2332' text-anchor='middle'>O</text><text x='150' y='88' font-size='12' fill='#0F766E' text-anchor='middle'>120°</text><text x='126' y='100' font-size='12' fill='#0F766E' text-anchor='middle'>6</text>"
  },
  {
    id: "q-m9-126",
    knowledgePointId: "kp-m9-17",
    subject: "math",
    difficulty: "advanced",
    stem: "一个扇形的半径为 4，弧长为 2π，则它的面积为（　）",
    options: [
      "2π",
      "16π",
      "4π",
      "8π"
    ],
    answerIndex: 2,
    explanation: "用 S = lr/2：S = 2π × 4 / 2 = 4π。",
    errorTypeHint: "method",
    figure: "<path d='M97.9,89.6 A55,55 0 0,1 182.1,89.6' stroke='#1A2332' stroke-width='1.5' fill='none'/><line x1='140' y1='125' x2='97.9' y2='89.6' stroke='#1A2332' stroke-width='1.5'/><line x1='140' y1='125' x2='182.1' y2='89.6' stroke='#1A2332' stroke-width='1.5'/><circle cx='140' cy='125' r='1.5' fill='#1A2332'/><text x='116' y='102' font-size='12' fill='#0F766E' text-anchor='middle'>4</text><text x='162' y='102' font-size='12' fill='#0F766E' text-anchor='middle'>4</text><text x='140' y='68' font-size='12' fill='#0F766E' text-anchor='middle'>2π</text>"
  },
  {
    id: "q-m9-127",
    knowledgePointId: "kp-m9-17",
    subject: "math",
    difficulty: "advanced",
    stem: "一个扇形的面积为 12π，半径为 6，则它的圆心角为（　）",
    options: [
      "60°",
      "90°",
      "180°",
      "120°"
    ],
    answerIndex: 3,
    explanation: "由 S = nπr²/360：12π = nπ × 36 / 360，解得 n = 120。",
    errorTypeHint: "calculation",
    figure: "<path d='M107.9,94.6 A55,55 0 0,1 192.1,94.6' stroke='#1A2332' stroke-width='1.5' fill='none'/><line x1='150' y1='130' x2='107.9' y2='94.6' stroke='#1A2332' stroke-width='1.5'/><line x1='150' y1='130' x2='192.1' y2='94.6' stroke='#1A2332' stroke-width='1.5'/><circle cx='150' cy='130' r='1.5' fill='#1A2332'/><path d='M139.3,121 A14,14 0 0,1 160.7,121' stroke='#1A2332' stroke-width='1.2' fill='none'/><text x='150' y='104' font-size='12' fill='#0F766E' text-anchor='middle'>12π</text><text x='122' y='112' font-size='12' fill='#0F766E' text-anchor='middle'>6</text>"
  },
  {
    id: "q-m9-128",
    knowledgePointId: "kp-m9-17",
    subject: "math",
    difficulty: "advanced",
    stem: "一个圆的周长为 8π，则该圆的面积为（　）",
    options: [
      "64π",
      "8π",
      "16π",
      "32π"
    ],
    answerIndex: 2,
    explanation: "2πr = 8π，r = 4，面积 = πr² = 16π。",
    errorTypeHint: "calculation"
  },
  {
    id: "q-m9-129",
    knowledgePointId: "kp-m9-17",
    subject: "math",
    difficulty: "challenge",
    stem: "半径为 3 的圆中，圆心角为 60° 所对的弧长为（　）",
    options: [
      "π",
      "3π",
      "2π",
      "π/2"
    ],
    answerIndex: 0,
    explanation: "l = 60 × π × 3 / 180 = π。",
    errorTypeHint: "calculation",
    figure: "<circle cx='150' cy='120' r='55' stroke='#1A2332' stroke-width='1.5' fill='none'/><circle cx='150' cy='120' r='1.5' fill='#1A2332'/><line x1='150' y1='120' x2='122.5' y2='72.4' stroke='#1A2332' stroke-width='1.5'/><line x1='150' y1='120' x2='177.5' y2='72.4' stroke='#1A2332' stroke-width='1.5'/><path d='M143,107.9 A14,14 0 0,1 157,107.9' stroke='#1A2332' stroke-width='1.2' fill='none'/><text x='150' y='100' font-size='12' fill='#0F766E' text-anchor='middle'>60°</text><text x='128' y='96' font-size='12' fill='#0F766E' text-anchor='middle'>3</text>"
  },
  {
    id: "q-m9-130",
    knowledgePointId: "kp-m9-17",
    subject: "math",
    difficulty: "challenge",
    stem: "一个扇形的圆心角为 90°，半径为 2，则这个扇形的周长为（　）",
    options: [
      "π + 4",
      "2π + 2",
      "2π + 4",
      "π + 2"
    ],
    answerIndex: 0,
    explanation: "弧长 = 90 × π × 2 / 180 = π；扇形周长 = 弧长 + 两条半径 = π + 4。",
    errorTypeHint: "method",
    figure: "<path d='M110,110 A55,55 0 0,1 165,165' stroke='#1A2332' stroke-width='1.5' fill='none'/><line x1='110' y1='165' x2='110' y2='110' stroke='#1A2332' stroke-width='1.5'/><line x1='110' y1='165' x2='165' y2='165' stroke='#1A2332' stroke-width='1.5'/><circle cx='110' cy='165' r='1.5' fill='#1A2332'/><path d='M110,157 L118,157 L118,165' stroke='#1A2332' stroke-width='1.2' fill='none'/><text x='98' y='132' font-size='12' fill='#0F766E' text-anchor='middle'>2</text><text x='142' y='178' font-size='12' fill='#0F766E' text-anchor='middle'>2</text>"
  },
  {
    id: "q-m9-131",
    knowledgePointId: "kp-m9-18",
    subject: "math",
    difficulty: "basic",
    stem: "下列事件中，属于必然事件的是（　）",
    options: [
      "掷一枚骰子，点数为 6",
      "画一个三角形，内角和为 180°",
      "抛一枚硬币，正面朝上",
      "明天一定下雨"
    ],
    answerIndex: 1,
    explanation: "三角形内角和恒为 180°，是必然事件；掷骰子出 6、硬币正面朝上、明天下雨都是随机事件。",
    errorTypeHint: "concept"
  },
  {
    id: "q-m9-132",
    knowledgePointId: "kp-m9-18",
    subject: "math",
    difficulty: "basic",
    stem: "下列事件中，属于不可能事件的是（　）",
    options: [
      "抛一枚硬币，反面朝上",
      "明天会下雨",
      "掷一枚骰子，点数为 7",
      "太阳从东方升起"
    ],
    answerIndex: 2,
    explanation: "骰子的点数最大是 6，不可能掷出 7，是不可能事件；B、C 是随机事件，D 是必然事件。",
    errorTypeHint: "concept"
  },
  {
    id: "q-m9-133",
    knowledgePointId: "kp-m9-18",
    subject: "math",
    difficulty: "basic",
    stem: "下列事件中，属于随机事件的是（　）",
    options: [
      "掷两枚骰子，点数之和为 7",
      "在标准大气压下水加热到 100℃ 会沸腾",
      "一个负数大于正数",
      "人会死亡"
    ],
    answerIndex: 0,
    explanation: "掷两枚骰子点数之和可能为 7 也可能不是，是随机事件；A、C 是必然事件，D 是不可能事件。",
    errorTypeHint: "concept"
  },
  {
    id: "q-m9-134",
    knowledgePointId: "kp-m9-18",
    subject: "math",
    difficulty: "advanced",
    stem: "关于随机事件，下列说法正确的是（　）",
    options: [
      "小概率事件是不可能事件",
      "随机事件发生的概率都是 1/2",
      "不可能事件发生的概率为 0",
      "必然事件不一定发生"
    ],
    answerIndex: 2,
    explanation: "不可能事件概率为 0，正确。随机事件概率因题而异不都是 1/2；小概率事件仍可能发生；必然事件一定发生。",
    errorTypeHint: "concept"
  },
  {
    id: "q-m9-135",
    knowledgePointId: "kp-m9-18",
    subject: "math",
    difficulty: "challenge",
    stem: "下列成语描述的事件中，属于随机事件的是（　）",
    options: [
      "水中捞月",
      "守株待兔",
      "瓮中捉鳖",
      "水滴石穿"
    ],
    answerIndex: 1,
    explanation: "守株待兔可能发生也可能不发生，是随机事件；水中捞月是不可能事件；瓮中捉鳖、水滴石穿是必然事件。",
    errorTypeHint: "concept"
  },
  {
    id: "q-m9-136",
    knowledgePointId: "kp-m9-19",
    subject: "math",
    difficulty: "basic",
    stem: "掷一枚均匀的骰子，点数为 3 的概率是（　）",
    options: [
      "1/6",
      "1/5",
      "1/3",
      "1/2"
    ],
    answerIndex: 0,
    explanation: "等可能结果共 6 种，点数为 3 只有 1 种，概率 = 1/6。",
    errorTypeHint: "concept"
  },
  {
    id: "q-m9-137",
    knowledgePointId: "kp-m9-19",
    subject: "math",
    difficulty: "basic",
    stem: "必然事件发生的概率是（　）",
    options: [
      "0",
      "1",
      "1/2",
      "不能确定"
    ],
    answerIndex: 1,
    explanation: "必然事件一定发生，P = 1；不可能事件 P = 0；随机事件 0 < P < 1。",
    errorTypeHint: "concept"
  },
  {
    id: "q-m9-138",
    knowledgePointId: "kp-m9-19",
    subject: "math",
    difficulty: "basic",
    stem: "不可能事件发生的概率是（　）",
    options: [
      "0",
      "1/2",
      "不能确定",
      "1"
    ],
    answerIndex: 0,
    explanation: "不可能事件一定不发生，概率为 0。",
    errorTypeHint: "concept"
  },
  {
    id: "q-m9-139",
    knowledgePointId: "kp-m9-19",
    subject: "math",
    difficulty: "advanced",
    stem: "掷一枚均匀的骰子，点数小于 3 的概率是（　）",
    options: [
      "1/6",
      "2/3",
      "1/3",
      "1/2"
    ],
    answerIndex: 2,
    explanation: "点数小于 3 的结果是 1 和 2，共 2 种，概率 = 2/6 = 1/3。",
    errorTypeHint: "method"
  },
  {
    id: "q-m9-140",
    knowledgePointId: "kp-m9-19",
    subject: "math",
    difficulty: "challenge",
    stem: "一个不透明袋中有 2 个红球、3 个白球，除颜色外完全相同。从中任意摸出一个球，摸到红球的概率是（　）",
    options: [
      "2/5",
      "1/2",
      "1/5",
      "3/5"
    ],
    answerIndex: 0,
    explanation: "球的总数 5 个，红球 2 个，P(红球) = 2/5。",
    errorTypeHint: "method"
  },
  {
    id: "q-m9-141",
    knowledgePointId: "kp-m9-20",
    subject: "math",
    difficulty: "basic",
    stem: "同时抛掷两枚均匀硬币，两枚都正面朝上的概率是（　）",
    options: [
      "1/4",
      "1/8",
      "1/2",
      "1/3"
    ],
    answerIndex: 0,
    explanation: "所有等可能结果：（正,正）（正,反）（反,正）（反,反）共 4 种，两枚都正面只有 1 种，概率 = 1/4。",
    errorTypeHint: "method"
  },
  {
    id: "q-m9-142",
    knowledgePointId: "kp-m9-20",
    subject: "math",
    difficulty: "basic",
    stem: "同时抛掷两枚均匀硬币，恰好一枚正面朝上的概率是（　）",
    options: [
      "1/3",
      "1/2",
      "1/4",
      "3/4"
    ],
    answerIndex: 1,
    explanation: "一正一反的结果有 2 种：（正,反）（反,正），概率 = 2/4 = 1/2。",
    errorTypeHint: "method"
  },
  {
    id: "q-m9-143",
    knowledgePointId: "kp-m9-20",
    subject: "math",
    difficulty: "advanced",
    stem: "同时掷两枚均匀骰子，点数之和为 7 的概率是（　）",
    options: [
      "1/9",
      "5/36",
      "1/6",
      "1/12"
    ],
    answerIndex: 2,
    explanation: "所有结果 6 × 6 = 36 种；和为 7 的有 (1,6)(2,5)(3,4)(4,3)(5,2)(6,1) 共 6 种，概率 = 6/36 = 1/6。",
    errorTypeHint: "method"
  },
  {
    id: "q-m9-144",
    knowledgePointId: "kp-m9-20",
    subject: "math",
    difficulty: "advanced",
    stem: "从 1、2、3 三个数字中随机抽取两个（不放回）组成两位数，则组成的两位数是偶数的概率为（　）",
    options: [
      "1/3",
      "1/2",
      "2/3",
      "1/6"
    ],
    answerIndex: 0,
    explanation: "可组成的两位数：12、13、21、23、31、32 共 6 个；偶数有 12、32 共 2 个，概率 = 2/6 = 1/3。",
    errorTypeHint: "method"
  },
  {
    id: "q-m9-145",
    knowledgePointId: "kp-m9-20",
    subject: "math",
    difficulty: "challenge",
    stem: "袋中有 2 个红球、2 个白球，除颜色外完全相同。不放回地依次摸出两个球，两球颜色相同的概率是（　）",
    options: [
      "1/3",
      "1/6",
      "1/2",
      "2/3"
    ],
    answerIndex: 0,
    explanation: "所有取法 C(4,2) = 6 种；颜色相同即两个红或两个白，共 1 + 1 = 2 种，概率 = 2/6 = 1/3。",
    errorTypeHint: "method"
  },
  {
    id: "q-m9-146",
    knowledgePointId: "kp-m9-21",
    subject: "math",
    difficulty: "basic",
    stem: "在大量重复试验中，随机事件发生的频率会稳定在某个常数附近，这个常数就是该事件的（　）",
    options: [
      "频数",
      "总数",
      "次数",
      "概率"
    ],
    answerIndex: 3,
    explanation: "频率稳定的常数就是该随机事件的概率，这是用频率估计概率的依据。",
    errorTypeHint: "concept"
  },
  {
    id: "q-m9-147",
    knowledgePointId: "kp-m9-21",
    subject: "math",
    difficulty: "basic",
    stem: "某射手射击 200 次，命中 120 次，则他命中目标的频率是（　）",
    options: [
      "0.5",
      "0.4",
      "0.8",
      "0.6"
    ],
    answerIndex: 3,
    explanation: "频率 = 频数/试验次数 = 120/200 = 0.6。",
    errorTypeHint: "calculation"
  },
  {
    id: "q-m9-148",
    knowledgePointId: "kp-m9-21",
    subject: "math",
    difficulty: "basic",
    stem: "用频率估计概率时，需要的条件是（　）",
    options: [
      "大量重复试验",
      "只适用于抛硬币",
      "事件必须是等可能的",
      "试验次数较少"
    ],
    answerIndex: 0,
    explanation: "只有在大量重复试验中频率才会稳定在概率附近，试验次数少时频率波动大，不能用来估计。",
    errorTypeHint: "concept"
  },
  {
    id: "q-m9-149",
    knowledgePointId: "kp-m9-21",
    subject: "math",
    difficulty: "advanced",
    stem: "抛掷一枚图钉 1000 次，钉尖朝上共 350 次，则钉尖朝上的概率估计值为（　）",
    options: [
      "0.45",
      "0.65",
      "0.35",
      "0.5"
    ],
    answerIndex: 2,
    explanation: "用频率估计概率：350/1000 = 0.35。试验次数足够大时频率可作为概率的估计值。",
    errorTypeHint: "calculation"
  },
  {
    id: "q-m9-150",
    knowledgePointId: "kp-m9-21",
    subject: "math",
    difficulty: "challenge",
    stem: "关于频率与概率，下列说法正确的是（　）",
    options: [
      "试验次数越多，频率通常越接近概率",
      "频率始终等于概率",
      "概率会随试验次数变化",
      "频率就是概率"
    ],
    answerIndex: 0,
    explanation: "概率是事件本身的固有属性，不随试验变化；频率是试验结果，在大量重复试验中稳定在概率附近，但不一定相等。",
    errorTypeHint: "concept"
  },
  {
    id: "q-m9-151",
    knowledgePointId: "kp-m9-22",
    subject: "math",
    difficulty: "basic",
    stem: "下列函数中，是二次函数的是（　）",
    options: [
      "y = 1/x",
      "y = 2x + 1",
      "y = x²",
      "y = √x"
    ],
    answerIndex: 2,
    explanation: "y = x² 符合 y = ax² + bx + c（a = 1 ≠ 0），是二次函数；其余分别是一次、反比例、根式函数。",
    errorTypeHint: "concept"
  },
  {
    id: "q-m9-152",
    knowledgePointId: "kp-m9-22",
    subject: "math",
    difficulty: "basic",
    stem: "二次函数 y = ax² + bx + c 中，系数 a 需要满足（　）",
    options: [
      "a > 0",
      "a ≥ 0",
      "a < 0",
      "a ≠ 0"
    ],
    answerIndex: 3,
    explanation: "a ≠ 0 是二次函数定义的关键条件；a > 0 或 a < 0 只影响开口方向，不影响是否为二次函数。",
    errorTypeHint: "concept"
  },
  {
    id: "q-m9-153",
    knowledgePointId: "kp-m9-22",
    subject: "math",
    difficulty: "basic",
    stem: "下列函数中，不是二次函数的是（　）",
    options: [
      "y = −2x² + x",
      "y = x² + 1/x",
      "y = 3x²",
      "y = (x + 1)² − 1"
    ],
    answerIndex: 1,
    explanation: "y = x² + 1/x 中含 1/x，不是整式函数，因此不是二次函数。D 展开为 x² + 2x，是二次函数。",
    errorTypeHint: "concept"
  },
  {
    id: "q-m9-154",
    knowledgePointId: "kp-m9-22",
    subject: "math",
    difficulty: "advanced",
    stem: "若 y = (m − 1)x² + 2x − 3 是二次函数，则 m 满足（　）",
    options: [
      "m > 1",
      "m ≠ 0",
      "m ≠ −1",
      "m ≠ 1"
    ],
    answerIndex: 3,
    explanation: "二次项系数不为 0：m − 1 ≠ 0，即 m ≠ 1。此时不论 2、−3 取什么都成立。",
    errorTypeHint: "concept"
  },
  {
    id: "q-m9-155",
    knowledgePointId: "kp-m9-22",
    subject: "math",
    difficulty: "advanced",
    stem: "若 y = (m² − 4)x² + mx + 1 是二次函数，则 m 的取值范围是（　）",
    options: [
      "m ≠ −2",
      "m > 0",
      "m ≠ ±2",
      "m ≠ 2"
    ],
    answerIndex: 2,
    explanation: "二次项系数 m² − 4 ≠ 0，即 m ≠ 2 且 m ≠ −2。",
    errorTypeHint: "concept"
  },
  {
    id: "q-m9-156",
    knowledgePointId: "kp-m9-22",
    subject: "math",
    difficulty: "advanced",
    stem: "把 y = (x + 1)² − x² 展开化简后，得到的函数是（　）",
    options: [
      "y = 2x + 2，是二次函数",
      "y = x² + 2x + 1，是二次函数",
      "y = 2x + 1，是一次函数",
      "y = 1，是常数函数"
    ],
    answerIndex: 2,
    explanation: "(x + 1)² − x² = x² + 2x + 1 − x² = 2x + 1，x² 项抵消了，它是一次函数，不是二次函数。判断前应先化简。",
    errorTypeHint: "concept"
  },
  {
    id: "q-m9-157",
    knowledgePointId: "kp-m9-22",
    subject: "math",
    difficulty: "challenge",
    stem: "若 y = (m + 2)x^(m²−2) + 3x 是二次函数，则 m = （　）",
    options: [
      "2",
      "−2",
      "0",
      "±2"
    ],
    answerIndex: 0,
    explanation: "x 的最高次数必须是 2：m² − 2 = 2，m = ±2；又二次项系数 m + 2 ≠ 0，m ≠ −2，所以 m = 2。",
    errorTypeHint: "concept"
  },
  {
    id: "q-m9-158",
    knowledgePointId: "kp-m9-22",
    subject: "math",
    difficulty: "challenge",
    stem: "圆的面积 S 与半径 r 的关系为 S = πr²，则（　）",
    options: [
      "S 是 r 的二次函数",
      "π 是变量",
      "S 是 r 的一次函数",
      "S 不是 r 的函数"
    ],
    answerIndex: 0,
    explanation: "S = πr² 符合 y = ax² 形式（a = π ≠ 0），是二次函数；π 是常数不是变量。",
    errorTypeHint: "concept"
  },
  {
    id: "q-m9-159",
    knowledgePointId: "kp-m9-23",
    subject: "math",
    difficulty: "basic",
    stem: "二次函数 y = 2(x − 1)² + 3 的顶点坐标是（　）",
    options: [
      "(1, −3)",
      "(1, 3)",
      "(−1, −3)",
      "(−1, 3)"
    ],
    answerIndex: 1,
    explanation: "顶点式 y = a(x − h)² + k 的顶点为 (h, k)，这里 h = 1，k = 3。注意 (x − 1) 对应 h = 1，不是 −1。",
    errorTypeHint: "concept"
  },
  {
    id: "q-m9-160",
    knowledgePointId: "kp-m9-23",
    subject: "math",
    difficulty: "basic",
    stem: "二次函数 y = −3x² 的图像开口方向是（　）",
    options: [
      "向下",
      "向上",
      "向左",
      "向右"
    ],
    answerIndex: 0,
    explanation: "a = −3 < 0，抛物线开口向下。抛物线只有向上、向下两种开口方向。",
    errorTypeHint: "concept"
  },
  {
    id: "q-m9-161",
    knowledgePointId: "kp-m9-23",
    subject: "math",
    difficulty: "basic",
    stem: "抛物线 y = x² − 4x + 3 的对称轴是（　）",
    options: [
      "x = 4",
      "x = −4",
      "x = −2",
      "x = 2"
    ],
    answerIndex: 3,
    explanation: "对称轴 x = −b/(2a) = 4/2 = 2。不要漏掉公式中的负号。",
    errorTypeHint: "calculation"
  },
  {
    id: "q-m9-162",
    knowledgePointId: "kp-m9-23",
    subject: "math",
    difficulty: "advanced",
    stem: "二次函数 y = −2(x − 1)² + 3 的最大值是（　）",
    options: [
      "3",
      "1",
      "−3",
      "−2"
    ],
    answerIndex: 0,
    explanation: "a = −2 < 0，开口向下，顶点是最高点，最大值为 k = 3。",
    errorTypeHint: "concept"
  },
  {
    id: "q-m9-163",
    knowledgePointId: "kp-m9-23",
    subject: "math",
    difficulty: "advanced",
    stem: "抛物线 y = x² − 2x − 3 的顶点坐标是（　）",
    options: [
      "(−1, −4)",
      "(1, 4)",
      "(−1, 4)",
      "(1, −4)"
    ],
    answerIndex: 3,
    explanation: "x = −b/(2a) = 1，y = 1 − 2 − 3 = −4，顶点为 (1, −4)。也可配方：y = (x − 1)² − 4。",
    errorTypeHint: "calculation"
  },
  {
    id: "q-m9-164",
    knowledgePointId: "kp-m9-23",
    subject: "math",
    difficulty: "advanced",
    stem: "二次函数 y = 3(x + 2)² − 5 的对称轴是（　）",
    options: [
      "x = 2",
      "x = −2",
      "x = −5",
      "x = 5"
    ],
    answerIndex: 1,
    explanation: "顶点式中对称轴为 x = h，(x + 2) = (x − (−2))，故 h = −2，对称轴 x = −2。",
    errorTypeHint: "concept"
  },
  {
    id: "q-m9-165",
    knowledgePointId: "kp-m9-23",
    subject: "math",
    difficulty: "challenge",
    stem: "二次函数 y = ax² + bx + c 的图像开口向下，则（　）",
    options: [
      "c > 0",
      "a < 0",
      "b > 0",
      "a > 0"
    ],
    answerIndex: 1,
    explanation: "开口方向只由 a 的符号决定：a < 0 开口向下，a > 0 开口向上。b、c 不影响开口方向。",
    errorTypeHint: "concept"
  },
  {
    id: "q-m9-166",
    knowledgePointId: "kp-m9-23",
    subject: "math",
    difficulty: "challenge",
    stem: "二次函数 y = −(x − 3)² + 2 中，当 x < 3 时，y 随 x 的增大而（　）",
    options: [
      "减小",
      "不变",
      "增大",
      "无法确定"
    ],
    answerIndex: 2,
    explanation: "开口向下、对称轴 x = 3：对称轴左侧 y 随 x 增大而增大，右侧递减。x < 3 在左侧，故增大。",
    errorTypeHint: "method"
  },
  {
    id: "q-m9-167",
    knowledgePointId: "kp-m9-24",
    subject: "math",
    difficulty: "basic",
    stem: "二次函数的顶点式 y = a(x − h)² + k 的顶点坐标是（　）",
    options: [
      "(−h, k)",
      "(h, −k)",
      "(h, k)",
      "(−h, −k)"
    ],
    answerIndex: 2,
    explanation: "顶点式直接给出顶点 (h, k)，对称轴为直线 x = h。",
    errorTypeHint: "concept"
  },
  {
    id: "q-m9-168",
    knowledgePointId: "kp-m9-24",
    subject: "math",
    difficulty: "basic",
    stem: "抛物线与 x 轴交于 (1, 0) 和 (−3, 0)，可设它的交点式为（　）",
    options: [
      "y = a(x + 1)(x − 3)",
      "y = a(x − 1)(x − 3)",
      "y = a(x − 1)(x + 3)",
      "y = a(x + 1)(x + 3)"
    ],
    answerIndex: 2,
    explanation: "交点式 y = a(x − x₁)(x − x₂)，两交点横坐标为 1 和 −3，代入得 y = a(x − 1)(x + 3)。",
    errorTypeHint: "concept"
  },
  {
    id: "q-m9-169",
    knowledgePointId: "kp-m9-24",
    subject: "math",
    difficulty: "basic",
    stem: "已知抛物线顶点为原点且过点 (1, 2)，则它的解析式为（　）",
    options: [
      "y = x² + 2",
      "y = 2x",
      "y = x²",
      "y = 2x²"
    ],
    answerIndex: 3,
    explanation: "顶点在原点，设 y = ax²，代入 (1, 2)：2 = a，所以 y = 2x²。",
    errorTypeHint: "method"
  },
  {
    id: "q-m9-170",
    knowledgePointId: "kp-m9-24",
    subject: "math",
    difficulty: "advanced",
    stem: "已知抛物线顶点为 (2, −1) 且经过点 (0, 3)，则它的解析式为（　）",
    options: [
      "y = (x − 2)² − 1",
      "y = 2(x − 2)² − 1",
      "y = (x − 2)² + 1",
      "y = (x + 2)² − 1"
    ],
    answerIndex: 0,
    explanation: "设 y = a(x − 2)² − 1，代入 (0, 3)：3 = 4a − 1，a = 1，所以 y = (x − 2)² − 1。",
    errorTypeHint: "method"
  },
  {
    id: "q-m9-171",
    knowledgePointId: "kp-m9-24",
    subject: "math",
    difficulty: "advanced",
    stem: "抛物线 y = x² + 4x + 3 与 y 轴的交点坐标是（　）",
    options: [
      "(0, 1)",
      "(3, 0)",
      "(0, 4)",
      "(0, 3)"
    ],
    answerIndex: 3,
    explanation: "与 y 轴相交时 x = 0，y = 3，交点为 (0, 3)。抛物线与 y 轴交点的纵坐标就是常数项 c。",
    errorTypeHint: "concept"
  },
  {
    id: "q-m9-172",
    knowledgePointId: "kp-m9-24",
    subject: "math",
    difficulty: "advanced",
    stem: "把 y = x² − 2x + 3 化为顶点式，结果是（　）",
    options: [
      "y = (x − 1)² + 3",
      "y = (x + 1)² + 2",
      "y = (x − 1)² + 2",
      "y = (x − 2)² + 3"
    ],
    answerIndex: 2,
    explanation: "y = x² − 2x + 3 = (x − 1)² − 1 + 3 = (x − 1)² + 2。配方时加 1 再减 1，保持等式平衡。",
    errorTypeHint: "calculation"
  },
  {
    id: "q-m9-173",
    knowledgePointId: "kp-m9-24",
    subject: "math",
    difficulty: "advanced",
    stem: "已知抛物线过点 (−1, 0)、(3, 0)、(0, −3)，则它的解析式为（　）",
    options: [
      "y = x² − 2x − 3",
      "y = x² + 2x − 3",
      "y = −x² + 2x + 3",
      "y = x² − 2x + 3"
    ],
    answerIndex: 0,
    explanation: "设交点式 y = a(x + 1)(x − 3)，代入 (0, −3)：−3 = a × 1 × (−3)，a = 1，故 y = (x + 1)(x − 3) = x² − 2x − 3。",
    errorTypeHint: "method"
  },
  {
    id: "q-m9-174",
    knowledgePointId: "kp-m9-24",
    subject: "math",
    difficulty: "challenge",
    stem: "已知抛物线 y = ax² + bx + c 过点 (1, 0)、(2, 0)、(0, 2)，则 a、b、c 分别为（　）",
    options: [
      "a = 1，b = −3，c = 2",
      "a = 1，b = −3，c = −2",
      "a = 1，b = 3，c = 2",
      "a = −1，b = 3，c = 2"
    ],
    answerIndex: 0,
    explanation: "设 y = a(x − 1)(x − 2)，代入 (0, 2)：2 = a × (−1) × (−2) = 2a，a = 1。展开 y = x² − 3x + 2，故 a = 1，b = −3，c = 2。",
    errorTypeHint: "method"
  },
  {
    id: "q-m9-175",
    knowledgePointId: "kp-m9-25",
    subject: "math",
    difficulty: "basic",
    stem: "抛物线 y = x² − 4x + 3 与 x 轴的交点个数是（　）",
    options: [
      "1",
      "0",
      "2",
      "3"
    ],
    answerIndex: 2,
    explanation: "Δ = 16 − 12 = 4 > 0，抛物线与 x 轴有两个交点。也可令 y = 0 解出 x = 1 和 x = 3。",
    errorTypeHint: "concept"
  },
  {
    id: "q-m9-176",
    knowledgePointId: "kp-m9-25",
    subject: "math",
    difficulty: "basic",
    stem: "抛物线 y = x² − 4x + 3 与 x 轴的交点坐标是（　）",
    options: [
      "(0, 1) 和 (0, 3)",
      "(1, 0) 和 (3, 0)",
      "(1, 0) 和 (−3, 0)",
      "(−1, 0) 和 (−3, 0)"
    ],
    answerIndex: 1,
    explanation: "令 y = 0 得 x² − 4x + 3 = 0，解得 x = 1 或 x = 3，交点为 (1, 0) 和 (3, 0)。注意交点纵坐标是 0。",
    errorTypeHint: "method"
  },
  {
    id: "q-m9-177",
    knowledgePointId: "kp-m9-25",
    subject: "math",
    difficulty: "basic",
    stem: "抛物线 y = x² + 2x + 5 与 x 轴的公共点个数是（　）",
    options: [
      "2",
      "3",
      "0",
      "1"
    ],
    answerIndex: 2,
    explanation: "Δ = 4 − 20 = −16 < 0，方程无实数根，抛物线与 x 轴没有公共点。",
    errorTypeHint: "concept"
  },
  {
    id: "q-m9-178",
    knowledgePointId: "kp-m9-25",
    subject: "math",
    difficulty: "advanced",
    stem: "若抛物线 y = x² − 2x + m 与 x 轴只有一个公共点，则 m = （　）",
    options: [
      "1",
      "0",
      "2",
      "−1"
    ],
    answerIndex: 0,
    explanation: "只有一个公共点即相切，Δ = 0：4 − 4m = 0，m = 1。",
    errorTypeHint: "concept"
  },
  {
    id: "q-m9-179",
    knowledgePointId: "kp-m9-25",
    subject: "math",
    difficulty: "advanced",
    stem: "抛物线 y = −x² + 2x + 3 与 x 轴的交点坐标是（　）",
    options: [
      "(1, 0) 和 (−3, 0)",
      "(3, 0) 和 (−1, 0)",
      "(0, 3) 和 (0, −1)",
      "(3, 0) 和 (1, 0)"
    ],
    answerIndex: 1,
    explanation: "令 y = 0：−x² + 2x + 3 = 0，即 x² − 2x − 3 = 0，(x − 3)(x + 1) = 0，交点为 (3, 0) 和 (−1, 0)。",
    errorTypeHint: "calculation"
  },
  {
    id: "q-m9-180",
    knowledgePointId: "kp-m9-25",
    subject: "math",
    difficulty: "advanced",
    stem: "若方程 ax² + bx + c = 0 有两个不相等的实数根，则抛物线 y = ax² + bx + c 与 x 轴（　）",
    options: [
      "有一个公共点",
      "有三个公共点",
      "有两个公共点",
      "没有公共点"
    ],
    answerIndex: 2,
    explanation: "方程的根就是抛物线与 x 轴交点的横坐标。两个不相等实根对应两个交点（Δ > 0）。",
    errorTypeHint: "concept"
  },
  {
    id: "q-m9-181",
    knowledgePointId: "kp-m9-25",
    subject: "math",
    difficulty: "challenge",
    stem: "若抛物线 y = x² − 6x + k 与 x 轴相切，则 k = （　）",
    options: [
      "36",
      "9",
      "6",
      "3"
    ],
    answerIndex: 1,
    explanation: "相切即 Δ = 0：36 − 4k = 0，k = 9。此时顶点在 x 轴上。",
    errorTypeHint: "concept"
  },
  {
    id: "q-m9-182",
    knowledgePointId: "kp-m9-25",
    subject: "math",
    difficulty: "challenge",
    stem: "抛物线 y = (x − 1)² − 4 与 x 轴两个交点之间的距离是（　）",
    options: [
      "2",
      "4",
      "5",
      "3"
    ],
    answerIndex: 1,
    explanation: "令 y = 0：(x − 1)² = 4，x = 3 或 x = −1，两交点为 (3, 0) 和 (−1, 0)，距离为 4。",
    errorTypeHint: "calculation"
  },
  {
    id: "q-m9-183",
    knowledgePointId: "kp-m9-26",
    subject: "math",
    difficulty: "basic",
    stem: "某商品进价 40 元，售价为 x 元时每天销量为 (300 − 10x) 件。设每天利润为 W 元，则 W 与 x 的函数关系是（　）",
    options: [
      "W = x(300 − 10x)",
      "W = (40 − x)(300 − 10x)",
      "W = (x − 40)(300 − 10x)",
      "W = (x − 40)(10x − 300)"
    ],
    answerIndex: 2,
    explanation: "每件利润 = 售价 − 进价 = x − 40；日利润 = 每件利润 × 销量 = (x − 40)(300 − 10x)。",
    errorTypeHint: "method"
  },
  {
    id: "q-m9-184",
    knowledgePointId: "kp-m9-26",
    subject: "math",
    difficulty: "basic",
    stem: "用总长 24 m 的篱笆围成一个矩形，设一边长为 x m，则矩形面积 S 与 x 的函数关系是（　）",
    options: [
      "S = x(12 − 2x)",
      "S = x(12 − x)",
      "S = x(24 − x)",
      "S = x(24 − 2x)"
    ],
    answerIndex: 1,
    explanation: "周长 24 m，邻边为 (24 − 2x)/2 = 12 − x，面积 S = x(12 − x)。",
    errorTypeHint: "method"
  },
  {
    id: "q-m9-185",
    knowledgePointId: "kp-m9-26",
    subject: "math",
    difficulty: "advanced",
    stem: "某商品进价 40 元，售价为 x 元时每天销量为 (300 − 10x) 件。当售价定为多少元时，每天的利润最大？",
    options: [
      "40 元",
      "50 元",
      "35 元",
      "30 元"
    ],
    answerIndex: 2,
    explanation: "W = (x − 40)(300 − 10x) = −10(x − 35)² + 250，当 x = 35 时利润最大。",
    errorTypeHint: "method"
  },
  {
    id: "q-m9-186",
    knowledgePointId: "kp-m9-26",
    subject: "math",
    difficulty: "advanced",
    stem: "某商品进价 50 元，售价 80 元时每天销量 100 件。调查发现每降价 1 元可多卖 10 件。设降价 x 元，则日利润 W 与 x 的函数关系是（　）",
    options: [
      "W = (30 − x)(100 + 10x)",
      "W = x(100 + 10x)",
      "W = (80 − x)(100 + 10x)",
      "W = (30 − x)(100 − 10x)"
    ],
    answerIndex: 0,
    explanation: "降价 x 元后每件利润 = 80 − x − 50 = 30 − x，销量 = 100 + 10x，故 W = (30 − x)(100 + 10x)。",
    errorTypeHint: "method"
  },
  {
    id: "q-m9-187",
    knowledgePointId: "kp-m9-26",
    subject: "math",
    difficulty: "advanced",
    stem: "接上题条件，当降价多少元时，每天的利润最大？",
    options: [
      "10 元",
      "5 元",
      "15 元",
      "20 元"
    ],
    answerIndex: 0,
    explanation: "W = (30 − x)(100 + 10x) = 10(−x² + 20x + 300)，对称轴 x = 10，即降价 10 元时利润最大。",
    errorTypeHint: "calculation"
  },
  {
    id: "q-m9-188",
    knowledgePointId: "kp-m9-26",
    subject: "math",
    difficulty: "challenge",
    stem: "用总长 24 m 的篱笆围成一个矩形养鸡场，则围成的最大面积为（　）",
    options: [
      "36 m²",
      "24 m²",
      "45 m²",
      "32 m²"
    ],
    answerIndex: 0,
    explanation: "S = x(12 − x) = −(x − 6)² + 36，当 x = 6（即围成正方形）时最大面积为 36 m²。",
    errorTypeHint: "method"
  },
  {
    id: "q-m9-189",
    knowledgePointId: "kp-m9-26",
    subject: "math",
    difficulty: "challenge",
    stem: "某商品进价 40 元，售价为 x 元时每天销量为 (300 − 10x) 件，则每天的最大利润为（　）",
    options: [
      "240 元",
      "300 元",
      "250 元",
      "200 元"
    ],
    answerIndex: 2,
    explanation: "W = (x − 40)(300 − 10x) = −10(x − 35)² + 250，最大利润为 250 元（此时售价 35 元）。",
    errorTypeHint: "calculation"
  },
  {
    id: "q-m9-190",
    knowledgePointId: "kp-m9-26",
    subject: "math",
    difficulty: "challenge",
    stem: "从地面竖直向上抛出一个小球，高度 h（米）与时间 t（秒）的关系为 h = −5t² + 20t。小球能达到的最大高度是（　）",
    options: [
      "25 米",
      "40 米",
      "15 米",
      "20 米"
    ],
    answerIndex: 3,
    explanation: "h = −5(t − 2)² + 20，当 t = 2 秒时高度最大为 20 米。",
    errorTypeHint: "method"
  },
  {
    id: "q-m9-191",
    knowledgePointId: "kp-m9-27",
    subject: "math",
    difficulty: "basic",
    stem: "关于相似图形，下列说法正确的是（　）",
    options: [
      "全等图形不是相似图形",
      "相似图形的形状相同",
      "相似图形的对应角不相等",
      "相似图形的大小一定相等"
    ],
    answerIndex: 1,
    explanation: "相似图形的形状相同、大小不一定相等；全等图形是相似比为 1 的相似图形；相似图形对应角相等。",
    errorTypeHint: "concept"
  },
  {
    id: "q-m9-192",
    knowledgePointId: "kp-m9-27",
    subject: "math",
    difficulty: "basic",
    stem: "两个矩形的边长分别为 2 和 3、4 和 6，则这两个矩形的相似比为（　）",
    options: [
      "1:2",
      "3:1",
      "1:3",
      "2:1"
    ],
    answerIndex: 0,
    explanation: "对应边的比 2:4 = 3:6 = 1:2，对应角都是 90°，两矩形相似，相似比为 1:2。",
    errorTypeHint: "concept",
    figure: "<line x1='50' y1='74' x2='74' y2='74' stroke='#1A2332' stroke-width='1.5'/><line x1='74' y1='74' x2='74' y2='110' stroke='#1A2332' stroke-width='1.5'/><line x1='74' y1='110' x2='50' y2='110' stroke='#1A2332' stroke-width='1.5'/><line x1='50' y1='110' x2='50' y2='74' stroke='#1A2332' stroke-width='1.5'/><line x1='140' y1='50' x2='188' y2='50' stroke='#1A2332' stroke-width='1.5'/><line x1='188' y1='50' x2='188' y2='122' stroke='#1A2332' stroke-width='1.5'/><line x1='188' y1='122' x2='140' y2='122' stroke='#1A2332' stroke-width='1.5'/><line x1='140' y1='122' x2='140' y2='50' stroke='#1A2332' stroke-width='1.5'/><text x='62' y='66' font-size='12' fill='#0F766E' text-anchor='middle'>2</text><text x='42' y='94' font-size='12' fill='#0F766E' text-anchor='middle'>3</text><text x='164' y='42' font-size='12' fill='#0F766E' text-anchor='middle'>4</text><text x='132' y='88' font-size='12' fill='#0F766E' text-anchor='middle'>6</text>"
  },
  {
    id: "q-m9-193",
    knowledgePointId: "kp-m9-27",
    subject: "math",
    difficulty: "basic",
    stem: "两个相似多边形的对应角（　）",
    options: [
      "互余",
      "无法确定",
      "互补",
      "相等"
    ],
    answerIndex: 3,
    explanation: "相似多边形的定义要求对应角相等、对应边成比例，两者缺一不可。",
    errorTypeHint: "concept"
  },
  {
    id: "q-m9-194",
    knowledgePointId: "kp-m9-27",
    subject: "math",
    difficulty: "advanced",
    stem: "两个相似三角形的相似比为 1:2，则它们对应边的比为（　）",
    options: [
      "1:4",
      "1:8",
      "1:2",
      "2:1"
    ],
    answerIndex: 2,
    explanation: "相似比就是对应边的比，为 1:2；不要误算成面积比 1:4。",
    errorTypeHint: "concept"
  },
  {
    id: "q-m9-195",
    knowledgePointId: "kp-m9-27",
    subject: "math",
    difficulty: "challenge",
    stem: "两个相似多边形的面积比为 4:9，则它们的相似比为（　）",
    options: [
      "2:3",
      "4:9",
      "8:27",
      "16:81"
    ],
    answerIndex: 0,
    explanation: "面积比 = 相似比的平方。相似比 = √(4/9) = 2/3，即 2:3。",
    errorTypeHint: "method"
  },
  {
    id: "q-m9-196",
    knowledgePointId: "kp-m9-28",
    subject: "math",
    difficulty: "basic",
    stem: "下列条件中，不能判定两个三角形相似的是（　）",
    options: [
      "两边成比例且一组对角相等",
      "三边成比例",
      "两角分别相等",
      "两边成比例且夹角相等"
    ],
    answerIndex: 0,
    explanation: "两边成比例且其中一边的对角相等（SSA）不能判定相似，这与全等判定中 SSA 无效的道理相同。",
    errorTypeHint: "concept"
  },
  {
    id: "q-m9-197",
    knowledgePointId: "kp-m9-28",
    subject: "math",
    difficulty: "basic",
    stem: "△ABC 中，DE ∥ BC 交 AB 于 D、交 AC 于 E，且 AD/AB = 1/3，则 DE:BC = （　）",
    options: [
      "2:3",
      "1:3",
      "1:4",
      "1:2"
    ],
    answerIndex: 1,
    explanation: "DE ∥ BC 则△ADE ∽ △ABC，相似比 AD/AB = 1/3，所以 DE:BC = 1:3。",
    errorTypeHint: "method",
    figure: "<line x1='160' y1='50' x2='80' y2='180' stroke='#1A2332' stroke-width='1.5'/><line x1='80' y1='180' x2='240' y2='180' stroke='#1A2332' stroke-width='1.5'/><line x1='240' y1='180' x2='160' y2='50' stroke='#1A2332' stroke-width='1.5'/><line x1='133' y1='93' x2='187' y2='93' stroke='#1A2332' stroke-width='1.5'/><line x1='155' y1='88' x2='155' y2='98' stroke='#1A2332' stroke-width='1.5'/><line x1='159' y1='88' x2='159' y2='98' stroke='#1A2332' stroke-width='1.5'/><line x1='155' y1='175' x2='155' y2='185' stroke='#1A2332' stroke-width='1.5'/><line x1='159' y1='175' x2='159' y2='185' stroke='#1A2332' stroke-width='1.5'/><text x='152' y='42' font-size='12' fill='#1A2332' text-anchor='middle'>A</text><text x='72' y='196' font-size='12' fill='#1A2332' text-anchor='middle'>B</text><text x='248' y='196' font-size='12' fill='#1A2332' text-anchor='middle'>C</text><text x='122' y='88' font-size='12' fill='#1A2332' text-anchor='middle'>D</text><text x='198' y='88' font-size='12' fill='#1A2332' text-anchor='middle'>E</text><text x='100' y='132' font-size='12' fill='#0F766E' text-anchor='middle'>AD/AB = 1/3</text>"
  },
  {
    id: "q-m9-198",
    knowledgePointId: "kp-m9-28",
    subject: "math",
    difficulty: "basic",
    stem: "\"两角分别相等的两个三角形相似\"这一判定通常简记为（　）",
    options: [
      "SSS 相似判定",
      "HL 判定",
      "SAS 相似判定",
      "AA 相似判定"
    ],
    answerIndex: 3,
    explanation: "两角分别相等即 AA（两角）判定，是最常用的相似判定方法。",
    errorTypeHint: "concept"
  },
  {
    id: "q-m9-199",
    knowledgePointId: "kp-m9-28",
    subject: "math",
    difficulty: "advanced",
    stem: "△ABC 中，DE ∥ BC，AD = 2，DB = 4，则 S△ADE : S△ABC = （　）",
    options: [
      "1:9",
      "1:3",
      "1:6",
      "2:3"
    ],
    answerIndex: 0,
    explanation: "相似比 = AD/AB = 2/6 = 1/3，面积比 = 相似比的平方 = 1:9。",
    errorTypeHint: "method",
    figure: "<line x1='160' y1='50' x2='80' y2='180' stroke='#1A2332' stroke-width='1.5'/><line x1='80' y1='180' x2='240' y2='180' stroke='#1A2332' stroke-width='1.5'/><line x1='240' y1='180' x2='160' y2='50' stroke='#1A2332' stroke-width='1.5'/><line x1='133' y1='93' x2='187' y2='93' stroke='#1A2332' stroke-width='1.5'/><line x1='155' y1='88' x2='155' y2='98' stroke='#1A2332' stroke-width='1.5'/><line x1='159' y1='88' x2='159' y2='98' stroke='#1A2332' stroke-width='1.5'/><line x1='155' y1='175' x2='155' y2='185' stroke='#1A2332' stroke-width='1.5'/><line x1='159' y1='175' x2='159' y2='185' stroke='#1A2332' stroke-width='1.5'/><text x='152' y='42' font-size='12' fill='#1A2332' text-anchor='middle'>A</text><text x='72' y='196' font-size='12' fill='#1A2332' text-anchor='middle'>B</text><text x='248' y='196' font-size='12' fill='#1A2332' text-anchor='middle'>C</text><text x='122' y='88' font-size='12' fill='#1A2332' text-anchor='middle'>D</text><text x='198' y='88' font-size='12' fill='#1A2332' text-anchor='middle'>E</text><text x='132' y='66' font-size='12' fill='#0F766E' text-anchor='middle'>2</text><text x='100' y='134' font-size='12' fill='#0F766E' text-anchor='middle'>4</text>"
  },
  {
    id: "q-m9-200",
    knowledgePointId: "kp-m9-28",
    subject: "math",
    difficulty: "challenge",
    stem: "△ABC 与△DEF 中，∠A = ∠D = 50°，AB/DE = AC/DF = 2，则△ABC 与△DEF（　）",
    options: [
      "相似，相似比为 1",
      "不相似",
      "全等",
      "相似，相似比为 2"
    ],
    answerIndex: 3,
    explanation: "两边成比例（AB/DE = AC/DF）且夹角相等（∠A = ∠D），两三角形相似，相似比为 2。",
    errorTypeHint: "concept",
    figure: "<line x1='70' y1='120' x2='147.9' y2='156.3' stroke='#1A2332' stroke-width='1.5' fill='none'/><line x1='147.9' y1='156.3' x2='149.2' y2='83.1' stroke='#1A2332' stroke-width='1.5' fill='none'/><line x1='149.2' y1='83.1' x2='70' y2='120' stroke='#1A2332' stroke-width='1.5' fill='none'/><line x1='215' y1='120' x2='264.8' y2='143.2' stroke='#1A2332' stroke-width='1.5' fill='none'/><line x1='264.8' y1='143.2' x2='260.9' y2='98.6' stroke='#1A2332' stroke-width='1.5' fill='none'/><line x1='260.9' y1='98.6' x2='215' y2='120' stroke='#1A2332' stroke-width='1.5' fill='none'/><path d='M82.7,114.1 A14,14 0 0,1 82.7,125.9' stroke='#1A2332' stroke-width='1.2' fill='none'/><path d='M227.7,114.1 A14,14 0 0,1 227.7,125.9' stroke='#1A2332' stroke-width='1.2' fill='none'/><text x='58' y='112' font-size='12' fill='#1A2332' text-anchor='middle'>A</text><text x='152' y='172' font-size='12' fill='#1A2332' text-anchor='middle'>B</text><text x='152' y='72' font-size='12' fill='#1A2332' text-anchor='middle'>C</text><text x='203' y='112' font-size='12' fill='#1A2332' text-anchor='middle'>D</text><text x='272' y='152' font-size='12' fill='#1A2332' text-anchor='middle'>E</text><text x='270' y='90' font-size='12' fill='#1A2332' text-anchor='middle'>F</text><text x='92' y='120' font-size='12' fill='#0F766E' text-anchor='middle'>50°</text><text x='237' y='120' font-size='12' fill='#0F766E' text-anchor='middle'>50°</text><text x='160' y='198' font-size='12' fill='#0F766E' text-anchor='middle'>AB/DE = AC/DF = 2</text>"
  },
  {
    id: "q-m9-201",
    knowledgePointId: "kp-m9-29",
    subject: "math",
    difficulty: "basic",
    stem: "相似三角形的对应边、对应中线、对应高的比（　）",
    options: [
      "都等于 1",
      "都等于相似比的平方",
      "互不相同",
      "都等于相似比"
    ],
    answerIndex: 3,
    explanation: "相似三角形的一切对应线段（边、中线、高、角平分线）之比都等于相似比。",
    errorTypeHint: "concept"
  },
  {
    id: "q-m9-202",
    knowledgePointId: "kp-m9-29",
    subject: "math",
    difficulty: "basic",
    stem: "两个相似三角形的相似比为 2:3，则它们的面积比为（　）",
    options: [
      "2:3",
      "8:27",
      "16:81",
      "4:9"
    ],
    answerIndex: 3,
    explanation: "面积比 = 相似比的平方 = 2²:3² = 4:9。",
    errorTypeHint: "concept"
  },
  {
    id: "q-m9-203",
    knowledgePointId: "kp-m9-29",
    subject: "math",
    difficulty: "basic",
    stem: "两个相似三角形的相似比为 2:3，则它们的周长比为（　）",
    options: [
      "3:2",
      "2:3",
      "8:27",
      "4:9"
    ],
    answerIndex: 1,
    explanation: "周长是线性量，周长比等于相似比 2:3，不要误用面积比。",
    errorTypeHint: "concept"
  },
  {
    id: "q-m9-204",
    knowledgePointId: "kp-m9-29",
    subject: "math",
    difficulty: "advanced",
    stem: "两个相似三角形的面积比为 1:4，则它们的相似比为（　）",
    options: [
      "1:4",
      "1:8",
      "1:16",
      "1:2"
    ],
    answerIndex: 3,
    explanation: "面积比 = 相似比的平方，故相似比 = √(1/4) = 1:2。",
    errorTypeHint: "method"
  },
  {
    id: "q-m9-205",
    knowledgePointId: "kp-m9-29",
    subject: "math",
    difficulty: "challenge",
    stem: "两个相似三角形对应高的比为 3:5，则它们的面积比为（　）",
    options: [
      "9:25",
      "3:5",
      "25:9",
      "6:10"
    ],
    answerIndex: 0,
    explanation: "对应高的比就是相似比 3:5，面积比 = 3²:5² = 9:25。",
    errorTypeHint: "method"
  },
  {
    id: "q-m9-206",
    knowledgePointId: "kp-m9-30",
    subject: "math",
    difficulty: "basic",
    stem: "位似是（　）",
    options: [
      "相似的特殊情况",
      "与相似无关",
      "轴对称的特殊情况",
      "全等的特殊情况"
    ],
    answerIndex: 0,
    explanation: "位似图形一定是相似图形（对应顶点连线交于一点），所以位似是相似的特殊情况。",
    errorTypeHint: "concept"
  },
  {
    id: "q-m9-207",
    knowledgePointId: "kp-m9-30",
    subject: "math",
    difficulty: "basic",
    stem: "以原点为位似中心，位似比为 2，把点 (1, 3) 进行位似变换，得到的点的坐标为（　）",
    options: [
      "(−2, −6)",
      "(2, 6) 或 (−2, −6)",
      "(2, 6)",
      "(1, 3)"
    ],
    answerIndex: 1,
    explanation: "以原点为位似中心时坐标乘以 ±k：同侧 (2, 6)，异侧 (−2, −6)，两种情况都可能。",
    errorTypeHint: "concept"
  },
  {
    id: "q-m9-208",
    knowledgePointId: "kp-m9-30",
    subject: "math",
    difficulty: "basic",
    stem: "两个位似图形的对应顶点的连线（　）",
    options: [
      "互相平行",
      "长度相等",
      "互相垂直",
      "交于位似中心"
    ],
    answerIndex: 3,
    explanation: "位似图形中，每一对对应顶点的连线都经过位似中心，这是位似的定义特征。",
    errorTypeHint: "concept"
  },
  {
    id: "q-m9-209",
    knowledgePointId: "kp-m9-30",
    subject: "math",
    difficulty: "advanced",
    stem: "两个位似图形的位似比为 1:2，则它们的相似比为（　）",
    options: [
      "1:8",
      "1:4",
      "2:1",
      "1:2"
    ],
    answerIndex: 3,
    explanation: "位似比就是相似比，都为 1:2；面积比才是 1:4。",
    errorTypeHint: "concept"
  },
  {
    id: "q-m9-210",
    knowledgePointId: "kp-m9-30",
    subject: "math",
    difficulty: "challenge",
    stem: "以原点为位似中心，把点 (2, 4) 缩小为原来的 1/2，得到的点的坐标为（　）",
    options: [
      "(1, 2)",
      "(4, 8)",
      "(−1, −2)",
      "(1, 2) 或 (−1, −2)"
    ],
    answerIndex: 3,
    explanation: "缩小变换坐标乘 ±1/2：同侧得 (1, 2)，异侧得 (−1, −2)，两个都符合条件。",
    errorTypeHint: "concept"
  },
  {
    id: "q-m9-211",
    knowledgePointId: "kp-m9-31",
    subject: "math",
    difficulty: "basic",
    stem: "Rt△ABC 中，∠C = 90°，AC = 3，BC = 4，AB = 5，则 sin A = （　）",
    options: [
      "3/5",
      "3/4",
      "4/3",
      "4/5"
    ],
    answerIndex: 3,
    explanation: "∠A 的对边是 BC = 4，斜边是 AB = 5，sin A = 对边/斜边 = 4/5。",
    errorTypeHint: "concept",
    figure: "<line x1='70' y1='115' x2='150' y2='175' stroke='#1A2332' stroke-width='1.5'/><line x1='70' y1='115' x2='70' y2='175' stroke='#1A2332' stroke-width='1.5'/><line x1='70' y1='175' x2='150' y2='175' stroke='#1A2332' stroke-width='1.5'/><path d='M70,165 L80,165 L80,175' stroke='#1A2332' stroke-width='1.2' fill='none'/><text x='62' y='108' font-size='12' fill='#1A2332' text-anchor='middle'>A</text><text x='158' y='188' font-size='12' fill='#1A2332' text-anchor='middle'>B</text><text x='58' y='188' font-size='12' fill='#1A2332' text-anchor='middle'>C</text><text x='56' y='146' font-size='12' fill='#0F766E' text-anchor='middle'>3</text><text x='110' y='192' font-size='12' fill='#0F766E' text-anchor='middle'>4</text><text x='122' y='132' font-size='12' fill='#0F766E' text-anchor='middle'>5</text>"
  },
  {
    id: "q-m9-212",
    knowledgePointId: "kp-m9-31",
    subject: "math",
    difficulty: "basic",
    stem: "Rt△ABC 中，∠C = 90°，AC = 3，BC = 4，AB = 5，则 cos A = （　）",
    options: [
      "3/4",
      "4/3",
      "3/5",
      "4/5"
    ],
    answerIndex: 2,
    explanation: "∠A 的邻边是 AC = 3，斜边是 AB = 5，cos A = 邻边/斜边 = 3/5。",
    errorTypeHint: "concept",
    figure: "<line x1='70' y1='115' x2='150' y2='175' stroke='#1A2332' stroke-width='1.5'/><line x1='70' y1='115' x2='70' y2='175' stroke='#1A2332' stroke-width='1.5'/><line x1='70' y1='175' x2='150' y2='175' stroke='#1A2332' stroke-width='1.5'/><path d='M70,165 L80,165 L80,175' stroke='#1A2332' stroke-width='1.2' fill='none'/><text x='62' y='108' font-size='12' fill='#1A2332' text-anchor='middle'>A</text><text x='158' y='188' font-size='12' fill='#1A2332' text-anchor='middle'>B</text><text x='58' y='188' font-size='12' fill='#1A2332' text-anchor='middle'>C</text><text x='56' y='146' font-size='12' fill='#0F766E' text-anchor='middle'>3</text><text x='110' y='192' font-size='12' fill='#0F766E' text-anchor='middle'>4</text><text x='122' y='132' font-size='12' fill='#0F766E' text-anchor='middle'>5</text>"
  },
  {
    id: "q-m9-213",
    knowledgePointId: "kp-m9-31",
    subject: "math",
    difficulty: "basic",
    stem: "Rt△ABC 中，∠C = 90°，AC = 3，BC = 4，AB = 5，则 tan A = （　）",
    options: [
      "3/5",
      "4/5",
      "3/4",
      "4/3"
    ],
    answerIndex: 3,
    explanation: "tan A = 对边/邻边 = BC/AC = 4/3。注意 tan 的分母是邻边，不是斜边。",
    errorTypeHint: "concept",
    figure: "<line x1='70' y1='115' x2='150' y2='175' stroke='#1A2332' stroke-width='1.5'/><line x1='70' y1='115' x2='70' y2='175' stroke='#1A2332' stroke-width='1.5'/><line x1='70' y1='175' x2='150' y2='175' stroke='#1A2332' stroke-width='1.5'/><path d='M70,165 L80,165 L80,175' stroke='#1A2332' stroke-width='1.2' fill='none'/><text x='62' y='108' font-size='12' fill='#1A2332' text-anchor='middle'>A</text><text x='158' y='188' font-size='12' fill='#1A2332' text-anchor='middle'>B</text><text x='58' y='188' font-size='12' fill='#1A2332' text-anchor='middle'>C</text><text x='56' y='146' font-size='12' fill='#0F766E' text-anchor='middle'>3</text><text x='110' y='192' font-size='12' fill='#0F766E' text-anchor='middle'>4</text><text x='122' y='132' font-size='12' fill='#0F766E' text-anchor='middle'>5</text>"
  },
  {
    id: "q-m9-214",
    knowledgePointId: "kp-m9-31",
    subject: "math",
    difficulty: "basic",
    stem: "sin 30° 的值为（　）",
    options: [
      "√3/2",
      "√2/2",
      "1/2",
      "√3/3"
    ],
    answerIndex: 2,
    explanation: "特殊角三角函数值：sin 30° = 1/2。不要与 cos 30° = √3/2 混淆。",
    errorTypeHint: "concept"
  },
  {
    id: "q-m9-215",
    knowledgePointId: "kp-m9-31",
    subject: "math",
    difficulty: "advanced",
    stem: "cos 60° 的值为（　）",
    options: [
      "√2/2",
      "1/2",
      "√3/2",
      "1"
    ],
    answerIndex: 1,
    explanation: "cos 60° = 1/2；也可以用 sin 30° = cos 60° = 1/2 来记忆。",
    errorTypeHint: "concept"
  },
  {
    id: "q-m9-216",
    knowledgePointId: "kp-m9-31",
    subject: "math",
    difficulty: "advanced",
    stem: "tan 45° 的值为（　）",
    options: [
      "√3",
      "1/2",
      "√2/2",
      "1"
    ],
    answerIndex: 3,
    explanation: "等腰直角三角形中两直角边相等，tan 45° = 1。",
    errorTypeHint: "concept"
  },
  {
    id: "q-m9-217",
    knowledgePointId: "kp-m9-31",
    subject: "math",
    difficulty: "challenge",
    stem: "在 Rt△ABC 中，∠C = 90°，sin A = 4/5，BC = 8，则 AB = （　）",
    options: [
      "10",
      "6",
      "8",
      "12"
    ],
    answerIndex: 0,
    explanation: "sin A = BC/AB，即 4/5 = 8/AB，解得 AB = 10。",
    errorTypeHint: "calculation",
    figure: "<line x1='70' y1='109' x2='158' y2='175' stroke='#1A2332' stroke-width='1.5'/><line x1='70' y1='109' x2='70' y2='175' stroke='#1A2332' stroke-width='1.5'/><line x1='70' y1='175' x2='158' y2='175' stroke='#1A2332' stroke-width='1.5'/><path d='M70,165 L80,165 L80,175' stroke='#1A2332' stroke-width='1.2' fill='none'/><text x='62' y='102' font-size='12' fill='#1A2332' text-anchor='middle'>A</text><text x='166' y='188' font-size='12' fill='#1A2332' text-anchor='middle'>B</text><text x='58' y='188' font-size='12' fill='#1A2332' text-anchor='middle'>C</text><text x='114' y='192' font-size='12' fill='#0F766E' text-anchor='middle'>8</text><text x='112' y='102' font-size='12' fill='#0F766E' text-anchor='middle'>sin A = 4/5</text>"
  },
  {
    id: "q-m9-218",
    knowledgePointId: "kp-m9-31",
    subject: "math",
    difficulty: "challenge",
    stem: "计算 sin 30° + cos 30° 的值为（　）",
    options: [
      "(1 + √3)/2",
      "1",
      "√3/2",
      "(1 + √2)/2"
    ],
    answerIndex: 0,
    explanation: "sin 30° = 1/2，cos 30° = √3/2，相加得 (1 + √3)/2。",
    errorTypeHint: "calculation"
  },
  {
    id: "q-m9-219",
    knowledgePointId: "kp-m9-32",
    subject: "math",
    difficulty: "basic",
    stem: "解直角三角形时，除直角外至少还需要已知（　）",
    options: [
      "两个角",
      "任意两个元素",
      "一个角和一条边，或两条边",
      "两条边"
    ],
    answerIndex: 2,
    explanation: "只知道两个角只能确定形状不能确定大小，必须至少有一条边才能解出所有未知元素。",
    errorTypeHint: "concept"
  },
  {
    id: "q-m9-220",
    knowledgePointId: "kp-m9-32",
    subject: "math",
    difficulty: "basic",
    stem: "Rt△ABC 中，∠C = 90°，∠A = 30°，BC = 2，则 AB = （　）",
    options: [
      "3",
      "2√3",
      "2",
      "4"
    ],
    answerIndex: 3,
    explanation: "sin A = BC/AB，即 sin 30° = 2/AB，1/2 = 2/AB，AB = 4。30° 角所对直角边是斜边的一半。",
    errorTypeHint: "calculation",
    figure: "<line x1='70' y1='88' x2='120' y2='175' stroke='#1A2332' stroke-width='1.5'/><line x1='70' y1='88' x2='70' y2='175' stroke='#1A2332' stroke-width='1.5'/><line x1='70' y1='175' x2='120' y2='175' stroke='#1A2332' stroke-width='1.5'/><path d='M70,165 L80,165 L80,175' stroke='#1A2332' stroke-width='1.2' fill='none'/><path d='M84,88 A14,14 0 0,1 82.1,95' stroke='#1A2332' stroke-width='1.2' fill='none'/><text x='62' y='80' font-size='12' fill='#1A2332' text-anchor='middle'>A</text><text x='128' y='188' font-size='12' fill='#1A2332' text-anchor='middle'>B</text><text x='58' y='188' font-size='12' fill='#1A2332' text-anchor='middle'>C</text><text x='95' y='192' font-size='12' fill='#0F766E' text-anchor='middle'>2</text><text x='96' y='100' font-size='12' fill='#0F766E' text-anchor='middle'>30°</text>"
  },
  {
    id: "q-m9-221",
    knowledgePointId: "kp-m9-32",
    subject: "math",
    difficulty: "basic",
    stem: "Rt△ABC 中，∠C = 90°，∠A = 30°，BC = 2，则 AC = （　）",
    options: [
      "4",
      "√3",
      "2√3",
      "2"
    ],
    answerIndex: 2,
    explanation: "tan A = BC/AC，即 tan 30° = 2/AC，AC = 2 ÷ (√3/3) = 2√3。",
    errorTypeHint: "calculation",
    figure: "<line x1='70' y1='88' x2='120' y2='175' stroke='#1A2332' stroke-width='1.5'/><line x1='70' y1='88' x2='70' y2='175' stroke='#1A2332' stroke-width='1.5'/><line x1='70' y1='175' x2='120' y2='175' stroke='#1A2332' stroke-width='1.5'/><path d='M70,165 L80,165 L80,175' stroke='#1A2332' stroke-width='1.2' fill='none'/><path d='M84,88 A14,14 0 0,1 82.1,95' stroke='#1A2332' stroke-width='1.2' fill='none'/><text x='62' y='80' font-size='12' fill='#1A2332' text-anchor='middle'>A</text><text x='128' y='188' font-size='12' fill='#1A2332' text-anchor='middle'>B</text><text x='58' y='188' font-size='12' fill='#1A2332' text-anchor='middle'>C</text><text x='95' y='192' font-size='12' fill='#0F766E' text-anchor='middle'>2</text><text x='96' y='100' font-size='12' fill='#0F766E' text-anchor='middle'>30°</text>"
  },
  {
    id: "q-m9-222",
    knowledgePointId: "kp-m9-32",
    subject: "math",
    difficulty: "advanced",
    stem: "Rt△ABC 中，∠C = 90°，AB = 10，AC = 6，则 BC = （　）",
    options: [
      "10",
      "4",
      "6",
      "8"
    ],
    answerIndex: 3,
    explanation: "由勾股定理 BC = √(AB² − AC²) = √(100 − 36) = 8。",
    errorTypeHint: "calculation",
    figure: "<line x1='70' y1='103' x2='166' y2='175' stroke='#1A2332' stroke-width='1.5'/><line x1='70' y1='103' x2='70' y2='175' stroke='#1A2332' stroke-width='1.5'/><line x1='70' y1='175' x2='166' y2='175' stroke='#1A2332' stroke-width='1.5'/><path d='M70,165 L80,165 L80,175' stroke='#1A2332' stroke-width='1.2' fill='none'/><text x='62' y='96' font-size='12' fill='#1A2332' text-anchor='middle'>A</text><text x='174' y='188' font-size='12' fill='#1A2332' text-anchor='middle'>B</text><text x='58' y='188' font-size='12' fill='#1A2332' text-anchor='middle'>C</text><text x='56' y='140' font-size='12' fill='#0F766E' text-anchor='middle'>6</text><text x='128' y='130' font-size='12' fill='#0F766E' text-anchor='middle'>10</text>"
  },
  {
    id: "q-m9-223",
    knowledgePointId: "kp-m9-32",
    subject: "math",
    difficulty: "advanced",
    stem: "Rt△ABC 中，∠C = 90°，sin A = 1/2，则∠A = （　）",
    options: [
      "60°",
      "45°",
      "30°",
      "90°"
    ],
    answerIndex: 2,
    explanation: "sin 30° = 1/2，所以∠A = 30°。",
    errorTypeHint: "concept",
    figure: "<line x1='70' y1='88' x2='138' y2='175' stroke='#1A2332' stroke-width='1.5'/><line x1='70' y1='88' x2='70' y2='175' stroke='#1A2332' stroke-width='1.5'/><line x1='70' y1='175' x2='120' y2='175' stroke='#1A2332' stroke-width='1.5'/><path d='M70,165 L80,165 L80,175' stroke='#1A2332' stroke-width='1.2' fill='none'/><path d='M78.6,99.1 A14,14 0 0,1 70,102' stroke='#1A2332' stroke-width='1.2' fill='none'/><text x='62' y='80' font-size='12' fill='#1A2332' text-anchor='middle'>A</text><text x='146' y='188' font-size='12' fill='#1A2332' text-anchor='middle'>B</text><text x='58' y='188' font-size='12' fill='#1A2332' text-anchor='middle'>C</text><text x='134' y='112' font-size='12' fill='#0F766E' text-anchor='middle'>sin A = 1/2</text>"
  },
  {
    id: "q-m9-224",
    knowledgePointId: "kp-m9-32",
    subject: "math",
    difficulty: "advanced",
    stem: "Rt△ABC 中，∠C = 90°，tan A = 1，则∠A = （　）",
    options: [
      "45°",
      "30°",
      "90°",
      "60°"
    ],
    answerIndex: 0,
    explanation: "tan 45° = 1，所以∠A = 45°，此时两直角边相等。",
    errorTypeHint: "concept",
    figure: "<line x1='70' y1='105' x2='160' y2='175' stroke='#1A2332' stroke-width='1.5'/><line x1='70' y1='105' x2='70' y2='175' stroke='#1A2332' stroke-width='1.5'/><line x1='70' y1='175' x2='140' y2='175' stroke='#1A2332' stroke-width='1.5'/><path d='M70,165 L80,165 L80,175' stroke='#1A2332' stroke-width='1.2' fill='none'/><path d='M81.1,113.6 A14,14 0 0,1 70,119' stroke='#1A2332' stroke-width='1.2' fill='none'/><text x='62' y='98' font-size='12' fill='#1A2332' text-anchor='middle'>A</text><text x='168' y='188' font-size='12' fill='#1A2332' text-anchor='middle'>B</text><text x='58' y='188' font-size='12' fill='#1A2332' text-anchor='middle'>C</text><text x='128' y='112' font-size='12' fill='#0F766E' text-anchor='middle'>tan A = 1</text>"
  },
  {
    id: "q-m9-225",
    knowledgePointId: "kp-m9-32",
    subject: "math",
    difficulty: "challenge",
    stem: "Rt△ABC 中，∠C = 90°，∠A = 30°，AB = 4，则△ABC 的周长为（　）",
    options: [
      "8 + 2√3",
      "6 + 4√3",
      "6 + √3",
      "6 + 2√3"
    ],
    answerIndex: 3,
    explanation: "BC = AB sin 30° = 2，AC = AB cos 30° = 2√3，周长 = 4 + 2 + 2√3 = 6 + 2√3。",
    errorTypeHint: "calculation",
    figure: "<line x1='70' y1='88' x2='120' y2='175' stroke='#1A2332' stroke-width='1.5'/><line x1='70' y1='88' x2='70' y2='175' stroke='#1A2332' stroke-width='1.5'/><line x1='70' y1='175' x2='120' y2='175' stroke='#1A2332' stroke-width='1.5'/><path d='M70,165 L80,165 L80,175' stroke='#1A2332' stroke-width='1.2' fill='none'/><path d='M84,88 A14,14 0 0,1 82.1,95' stroke='#1A2332' stroke-width='1.2' fill='none'/><text x='62' y='80' font-size='12' fill='#1A2332' text-anchor='middle'>A</text><text x='128' y='188' font-size='12' fill='#1A2332' text-anchor='middle'>B</text><text x='58' y='188' font-size='12' fill='#1A2332' text-anchor='middle'>C</text><text x='96' y='100' font-size='12' fill='#0F766E' text-anchor='middle'>30°</text><text x='128' y='130' font-size='12' fill='#0F766E' text-anchor='middle'>4</text>"
  },
  {
    id: "q-m9-226",
    knowledgePointId: "kp-m9-32",
    subject: "math",
    difficulty: "challenge",
    stem: "Rt△ABC 中，∠C = 90°，AC = 2，BC = 2√3，则∠A = （　）",
    options: [
      "45°",
      "60°",
      "30°",
      "75°"
    ],
    answerIndex: 1,
    explanation: "tan A = BC/AC = 2√3/2 = √3，所以∠A = 60°。",
    errorTypeHint: "calculation",
    figure: "<line x1='70' y1='130' x2='128' y2='180' stroke='#1A2332' stroke-width='1.5'/><line x1='70' y1='130' x2='70' y2='180' stroke='#1A2332' stroke-width='1.5'/><line x1='70' y1='180' x2='128' y2='180' stroke='#1A2332' stroke-width='1.5'/><path d='M70,168 L82,168 L82,180' stroke='#1A2332' stroke-width='1.2' fill='none'/><path d='M80.6,139.2 A14,14 0 0,1 70,144' stroke='#1A2332' stroke-width='1.2' fill='none'/><text x='62' y='128' font-size='12' fill='#1A2332' text-anchor='middle'>A</text><text x='138' y='196' font-size='12' fill='#1A2332' text-anchor='middle'>B</text><text x='58' y='196' font-size='12' fill='#1A2332' text-anchor='middle'>C</text><text x='56' y='158' font-size='12' fill='#0F766E' text-anchor='middle'>2</text><text x='105' y='192' font-size='12' fill='#0F766E' text-anchor='middle'>2√3</text>"
  },
  {
    id: "q-m9-227",
    knowledgePointId: "kp-m9-33",
    subject: "math",
    difficulty: "basic",
    stem: "仰角是指（　）",
    options: [
      "两条视线的夹角",
      "向上看时视线与水平线的夹角",
      "视线与铅垂线的夹角",
      "向下看时视线与水平线的夹角"
    ],
    answerIndex: 1,
    explanation: "向上看时，视线与水平线所成的角叫仰角；向下看时对应的是俯角。",
    errorTypeHint: "concept"
  },
  {
    id: "q-m9-228",
    knowledgePointId: "kp-m9-33",
    subject: "math",
    difficulty: "basic",
    stem: "坡度 i = 1:2 表示（　）",
    options: [
      "竖直高度 1，水平宽度 2",
      "坡长为 2",
      "竖直高度 2，水平宽度 1",
      "坡角为 45°"
    ],
    answerIndex: 0,
    explanation: "坡度 i = 竖直高度:水平宽度 = tan 坡角，1:2 表示每水平前进 2，升高 1。",
    errorTypeHint: "concept"
  },
  {
    id: "q-m9-229",
    knowledgePointId: "kp-m9-33",
    subject: "math",
    difficulty: "basic",
    stem: "从点 A 看点 B 的俯角为 30°，则从点 B 看点 A 的仰角为（　）",
    options: [
      "15°",
      "60°",
      "45°",
      "30°"
    ],
    answerIndex: 3,
    explanation: "仰角与俯角是相等的：两条水平线平行，视线是同一条直线的相反方向，内错角相等。",
    errorTypeHint: "concept"
  },
  {
    id: "q-m9-230",
    knowledgePointId: "kp-m9-33",
    subject: "math",
    difficulty: "advanced",
    stem: "在 C 处测得楼顶的仰角为 30°，向楼前进 20 米到 D 处，测得仰角为 45°。则楼高为（　）",
    options: [
      "20 米",
      "20(√3 + 1) 米",
      "10(√3 − 1) 米",
      "10(√3 + 1) 米"
    ],
    answerIndex: 3,
    explanation: "设楼高 h。在 45° 直角三角形中 BD = h；在 30° 直角三角形中 BC = h√3。BC − BD = 20，h(√3 − 1) = 20，h = 10(√3 + 1)。",
    errorTypeHint: "method",
    figure: "<line x1='50' y1='180' x2='280' y2='180' stroke='#1A2332' stroke-width='1.5'/><line x1='220' y1='180' x2='220' y2='98' stroke='#1A2332' stroke-width='1.5'/><line x1='78' y1='180' x2='220' y2='98' stroke='#1A2332' stroke-width='1.5'/><line x1='138' y1='180' x2='220' y2='98' stroke='#1A2332' stroke-width='1.5'/><path d='M212,180 L212,172 L220,172' stroke='#1A2332' stroke-width='1.2' fill='none'/><path d='M90.1,173 A14,14 0 0,1 92,180' stroke='#1A2332' stroke-width='1.2' fill='none'/><path d='M147.9,170.1 A14,14 0 0,1 152,180' stroke='#1A2332' stroke-width='1.2' fill='none'/><text x='78' y='198' font-size='12' fill='#1A2332' text-anchor='middle'>C</text><text x='138' y='198' font-size='12' fill='#1A2332' text-anchor='middle'>D</text><text x='108' y='176' font-size='12' fill='#0F766E' text-anchor='middle'>20</text><text x='92' y='156' font-size='12' fill='#0F766E' text-anchor='middle'>30°</text><text x='158' y='162' font-size='12' fill='#0F766E' text-anchor='middle'>45°</text>"
  },
  {
    id: "q-m9-231",
    knowledgePointId: "kp-m9-33",
    subject: "math",
    difficulty: "advanced",
    stem: "坡度 i = 1:√3 的坡角为（　）",
    options: [
      "45°",
      "60°",
      "90°",
      "30°"
    ],
    answerIndex: 3,
    explanation: "坡度 i = tan 坡角 = 1/√3 = √3/3，所以坡角 = 30°。",
    errorTypeHint: "calculation"
  },
  {
    id: "q-m9-232",
    knowledgePointId: "kp-m9-33",
    subject: "math",
    difficulty: "advanced",
    stem: "坡角为 30° 的坡面，坡度 i = （　）",
    options: [
      "1:1",
      "1:2",
      "√3:1",
      "1:√3"
    ],
    answerIndex: 3,
    explanation: "i = tan 30° = √3/3 = 1:√3。坡度是竖直高度与水平宽度之比。",
    errorTypeHint: "calculation"
  },
  {
    id: "q-m9-233",
    knowledgePointId: "kp-m9-33",
    subject: "math",
    difficulty: "challenge",
    stem: "小明在 A 处测得楼顶仰角为 30°，向楼前进 20 米到 B 处，测得仰角为 60°，则楼高为（　）",
    options: [
      "15 米",
      "10√3 米",
      "10(√3 + 1) 米",
      "20 米"
    ],
    answerIndex: 1,
    explanation: "设楼高 h。B 处水平距离 h/√3，A 处水平距离 h√3。两者之差为 20：h√3 − h/√3 = 20，解得 h = 10√3。",
    errorTypeHint: "method",
    figure: "<line x1='80' y1='180' x2='290' y2='180' stroke='#1A2332' stroke-width='1.5'/><line x1='230' y1='180' x2='230' y2='111' stroke='#1A2332' stroke-width='1.5'/><line x1='110' y1='180' x2='230' y2='111' stroke='#1A2332' stroke-width='1.5'/><line x1='190' y1='180' x2='230' y2='111' stroke='#1A2332' stroke-width='1.5'/><path d='M222,180 L222,172 L230,172' stroke='#1A2332' stroke-width='1.2' fill='none'/><path d='M122.1,173 A14,14 0 0,1 124,180' stroke='#1A2332' stroke-width='1.2' fill='none'/><path d='M197,167.9 A14,14 0 0,1 204,180' stroke='#1A2332' stroke-width='1.2' fill='none'/><text x='110' y='198' font-size='12' fill='#1A2332' text-anchor='middle'>A</text><text x='190' y='198' font-size='12' fill='#1A2332' text-anchor='middle'>B</text><text x='150' y='177' font-size='12' fill='#0F766E' text-anchor='middle'>20</text><text x='126' y='158' font-size='12' fill='#0F766E' text-anchor='middle'>30°</text><text x='212' y='158' font-size='12' fill='#0F766E' text-anchor='middle'>60°</text>"
  },
  {
    id: "q-m9-234",
    knowledgePointId: "kp-m9-33",
    subject: "math",
    difficulty: "challenge",
    stem: "一段坡面的坡度 i = 3:4，坡长为 20 米，则坡高为（　）",
    options: [
      "10 米",
      "8 米",
      "12 米",
      "15 米"
    ],
    answerIndex: 2,
    explanation: "竖直:水平 = 3:4，则坡长对应 5 份：5 份 = 20 米，每份 4 米，坡高 3 份 = 12 米。",
    errorTypeHint: "method",
    figure: "<line x1='40' y1='180' x2='210' y2='180' stroke='#1A2332' stroke-width='1.5'/><line x1='60' y1='180' x2='140' y2='120' stroke='#1A2332' stroke-width='1.5'/><line x1='140' y1='120' x2='140' y2='180' stroke='#1A2332' stroke-width='1.5'/><path d='M132,180 L132,172 L140,172' stroke='#1A2332' stroke-width='1.2' fill='none'/><text x='88' y='142' font-size='12' fill='#0F766E' text-anchor='middle'>20</text><text x='178' y='150' font-size='12' fill='#0F766E' text-anchor='middle'>i = 3:4</text>"
  },
  {
    id: "q-m9-235",
    knowledgePointId: "kp-m9-34",
    subject: "math",
    difficulty: "basic",
    stem: "阳光下旗杆的影子属于（　）",
    options: [
      "正投影",
      "平行投影",
      "中心投影",
      "斜投影"
    ],
    answerIndex: 1,
    explanation: "太阳光线可看作平行光线，由平行光线形成的投影是平行投影。",
    errorTypeHint: "concept"
  },
  {
    id: "q-m9-236",
    knowledgePointId: "kp-m9-34",
    subject: "math",
    difficulty: "basic",
    stem: "路灯下行人的影子属于（　）",
    options: [
      "斜投影",
      "正投影",
      "中心投影",
      "平行投影"
    ],
    answerIndex: 2,
    explanation: "路灯是点光源，光线从一点发出，形成的投影是中心投影。",
    errorTypeHint: "concept"
  },
  {
    id: "q-m9-237",
    knowledgePointId: "kp-m9-34",
    subject: "math",
    difficulty: "basic",
    stem: "由平行光线形成的投影叫做（　）",
    options: [
      "俯投影",
      "正投影",
      "中心投影",
      "平行投影"
    ],
    answerIndex: 3,
    explanation: "平行光线（如阳光）照射物体得到的影子是平行投影；点光源得到的是中心投影。",
    errorTypeHint: "concept"
  },
  {
    id: "q-m9-238",
    knowledgePointId: "kp-m9-34",
    subject: "math",
    difficulty: "advanced",
    stem: "下列关于投影的说法正确的是（　）",
    options: [
      "平行投影中影子长度始终不变",
      "太阳光下物体的投影是平行投影",
      "任何投影都是圆形",
      "中心投影的光线互相平行"
    ],
    answerIndex: 1,
    explanation: "太阳光可视为平行光，所以是平行投影。平行投影中不同位置影长可以不同；中心投影的光线从一点散开，并不平行。",
    errorTypeHint: "concept"
  },
  {
    id: "q-m9-239",
    knowledgePointId: "kp-m9-34",
    subject: "math",
    difficulty: "challenge",
    stem: "同一时刻，两根垂直于地面的竹竿物高之比为 2:3，则它们的影长之比为（　）",
    options: [
      "2:3",
      "3:2",
      "4:9",
      "1:1"
    ],
    answerIndex: 0,
    explanation: "平行投影中，同一时刻物高与影长成正比，所以影长之比等于物高之比 2:3。",
    errorTypeHint: "method"
  },
  {
    id: "q-m9-240",
    knowledgePointId: "kp-m9-35",
    subject: "math",
    difficulty: "basic",
    stem: "正方体的三视图都是（　）",
    options: [
      "圆",
      "三角形",
      "正方形",
      "长方形"
    ],
    answerIndex: 2,
    explanation: "从正面、上面、左面看正方体，看到的都是正方形。",
    errorTypeHint: "concept"
  },
  {
    id: "q-m9-241",
    knowledgePointId: "kp-m9-35",
    subject: "math",
    difficulty: "basic",
    stem: "圆柱的主视图是（　）",
    options: [
      "椭圆",
      "长方形",
      "圆",
      "三角形"
    ],
    answerIndex: 1,
    explanation: "从正面看圆柱，看到的是一个长方形（立着的圆柱投影为长方形）。",
    errorTypeHint: "concept"
  },
  {
    id: "q-m9-242",
    knowledgePointId: "kp-m9-35",
    subject: "math",
    difficulty: "basic",
    stem: "三视图的画法规律中，主视图与俯视图之间要满足（　）",
    options: [
      "高平齐",
      "宽相等",
      "面积相等",
      "长对正"
    ],
    answerIndex: 3,
    explanation: "三视图规律：主视图与俯视图长对正，主视图与左视图高平齐，俯视图与左视图宽相等。",
    errorTypeHint: "concept"
  },
  {
    id: "q-m9-243",
    knowledgePointId: "kp-m9-35",
    subject: "math",
    difficulty: "advanced",
    stem: "圆锥的俯视图是（　）",
    options: [
      "长方形",
      "扇形",
      "三角形",
      "圆（带圆心点）"
    ],
    answerIndex: 3,
    explanation: "从上面看圆锥，看到一个圆，圆心处是锥顶的投影，所以俯视图是带圆心点的圆。",
    errorTypeHint: "concept"
  },
  {
    id: "q-m9-244",
    knowledgePointId: "kp-m9-35",
    subject: "math",
    difficulty: "challenge",
    stem: "一个几何体的主视图和左视图都是三角形，俯视图是圆，则这个几何体是（　）",
    options: [
      "圆锥",
      "三棱柱",
      "圆柱",
      "球"
    ],
    answerIndex: 0,
    explanation: "圆锥从正面、左面看都是三角形，从上面看是带圆心的圆；圆柱的主视图是长方形，球的三视图都是圆。",
    errorTypeHint: "concept"
  }
]
