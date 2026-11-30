import type { KnowledgePoint, Question } from '../../db/types'

export const knowledgePoints: KnowledgePoint[] = [
  {
    id: "kp-linear-def",
    subject: "math",
    grade: "八年级上",
    chapter: "一次函数",
    name: "一次函数的定义",
    definition: "形如 y = kx + b（k、b 是常数，k ≠ 0）的函数，叫做一次函数。当 b = 0 时，y = kx 又叫做正比例函数。",
    intuition: "把一次函数想成\"匀速变化\"：每增加 1 个 x，y 就固定增加 k。b 是起点——x = 0 时 y 站在哪里。",
    formulas: [
      "y = kx + b \\ (k \\neq 0)",
      "b = 0 \\Rightarrow y = kx \\text{（正比例函数）}"
    ],
    examples: [
      {
        title: "判断是否为一次函数",
        problem: "判断 y = 3x − 2、y = x²、y = 5/x、y = 7x 是不是一次函数。",
        steps: [
          "y = 3x − 2：符合 kx + b，k = 3 ≠ 0 → 是",
          "y = x²：x 的次数是 2 → 不是（是二次函数）",
          "y = 5/x：x 在分母 → 不是（是反比例函数）",
          "y = 7x：可写成 7x + 0，b = 0 → 是（也是正比例函数）"
        ],
        answer: "y = 3x − 2 和 y = 7x 是一次函数；y = 7x 同时是正比例函数。"
      },
      {
        title: "由定义求参数",
        problem: "已知 y = (m−2)x + m² − 4 是一次函数，求 m 的取值范围。",
        steps: [
          "一次函数要求 x 的系数不为 0：m − 2 ≠ 0",
          "解得 m ≠ 2",
          "b = m² − 4 可以是任意实数，不额外限制"
        ],
        answer: "m ≠ 2"
      }
    ],
    mistakes: [
      "忘记 k ≠ 0 这个条件，直接把 k = 0 的情况也算进去",
      "把 y = x² 误认为一次函数（次数看 x 的最高次）",
      "误以为 b ≠ 0 才叫一次函数——b = 0 时只是\"特殊的\"一次函数（正比例函数）"
    ],
    prerequisites: [],
    nexts: [
      "kp-linear-image"
    ],
    demoId: "demo-linear"
  },
  {
    id: "kp-linear-image",
    subject: "math",
    grade: "八年级上",
    chapter: "一次函数",
    name: "一次函数的图像与性质",
    definition: "一次函数 y = kx + b 的图像是一条直线。k 决定倾斜方向和陡峭程度（斜率），b 决定直线与 y 轴的交点（截距）。",
    intuition: "k 是\"坡度\"：k > 0 上坡，k < 0 下坡，|k| 越大越陡。b 是\"起点高度\"：x = 0 时 y 的值。拖动 k、b，看直线怎么动。",
    formulas: [
      "k > 0 \\Rightarrow y \\text{ 随 } x \\text{ 增大而增大}",
      "k < 0 \\Rightarrow y \\text{ 随 } x \\text{ 增大而减小}",
      "b = y\\text{轴截距}，\\text{过点 } (0, b)"
    ],
    examples: [
      {
        title: "看 k、b 判断图像走向",
        problem: "判断直线 y = −2x + 5 经过哪些象限。",
        steps: [
          "k = −2 < 0 → 从左上到右下（y 随 x 增大而减小）",
          "b = 5 > 0 → 与 y 轴交于正半轴 (0, 5)",
          "画草图：过一、二、四象限"
        ],
        answer: "经过第一、二、四象限"
      },
      {
        title: "比较斜率大小",
        problem: "直线 y = 3x + 1 与 y = 0.5x + 1，哪条更陡？",
        steps: [
          "b 相同，都过 (0, 1)",
          "|3| > |0.5|，斜率绝对值越大越陡"
        ],
        answer: "y = 3x + 1 更陡"
      }
    ],
    mistakes: [
      "k < 0 时误以为直线从左下到右上",
      "把 b 当成\"斜率\"看，混淆截距和倾斜程度",
      "忘记 b 影响的是上下平移，k 影响的是倾斜与方向"
    ],
    prerequisites: [
      "kp-linear-def"
    ],
    nexts: [
      "kp-linear-coeff",
      "kp-linear-equation"
    ],
    demoId: "demo-linear",
    figure: "<line x1='60' y1='170' x2='290' y2='170' stroke='#1A2332' stroke-width='1.5' fill='none'/>\n<line x1='60' y1='170' x2='60' y2='28' stroke='#1A2332' stroke-width='1.5' fill='none'/>\n<text x='294' y='164' font-size='12' fill='#1A2332' text-anchor='middle'>x</text>\n<text x='52' y='24' font-size='12' fill='#1A2332' text-anchor='middle'>y</text>\n<text x='48' y='182' font-size='12' fill='#1A2332' text-anchor='middle'>O</text>\n<line x1='40' y1='118' x2='280' y2='22' stroke='#1A2332' stroke-width='1.5' fill='none'/>\n<line x1='60' y1='110' x2='160' y2='110' stroke='#1A2332' stroke-width='1.5' fill='none' stroke-dasharray='4 3'/>\n<line x1='160' y1='110' x2='160' y2='70' stroke='#1A2332' stroke-width='1.5' fill='none' stroke-dasharray='4 3'/>\n<circle cx='60' cy='110' r='2.2' fill='#1A2332' stroke='none'/>\n<text x='88' y='104' font-size='12' fill='#0F766E' text-anchor='middle'>(0,b)</text>\n<text x='48' y='114' font-size='12' fill='#0F766E' text-anchor='middle'>b</text>\n<text x='188' y='44' font-size='12' fill='#0F766E' text-anchor='middle'>k</text>\n<text x='160' y='200' font-size='13' fill='#0F766E' text-anchor='middle'>y=kx+b</text>"
  },
  {
    id: "kp-linear-coeff",
    subject: "math",
    grade: "八年级上",
    chapter: "一次函数",
    name: "待定系数法",
    definition: "已知一次函数图像经过的点，把点坐标代入 y = kx + b，列方程组解出 k 和 b，从而确定函数解析式。",
    intuition: "两个点确定一条直线。就像两点定一条直线的几何事实——代数上就是解二元一次方程组。",
    formulas: [
      "\\begin{cases} y_1 = kx_1 + b \\\\ y_2 = kx_2 + b \\end{cases}"
    ],
    examples: [
      {
        title: "两点求解析式",
        problem: "一次函数图像经过点 (1, 3) 和 (−1, −1)，求解析式。",
        steps: [
          "代入 (1, 3)：3 = k + b",
          "代入 (−1, −1)：−1 = −k + b",
          "两式相加：2 = 2b → b = 1",
          "代回：k = 2"
        ],
        answer: "y = 2x + 1"
      },
      {
        title: "结合图像信息",
        problem: "一次函数 y = kx + b 与 y 轴交于 (0, −2)，且随 x 增大而增大，经过点 (2, 2)，求解析式。",
        steps: [
          "b = −2（y 轴截距）",
          "代入 (2, 2)：2 = 2k − 2",
          "2k = 4 → k = 2",
          "k = 2 > 0，符合\"随 x 增大而增大\""
        ],
        answer: "y = 2x − 2"
      }
    ],
    mistakes: [
      "代入点坐标时把 x、y 写反",
      "解方程组时两式相减符号出错",
      "忘记检查 k ≠ 0 以及题目的附加条件（如增减性）"
    ],
    prerequisites: [
      "kp-linear-def"
    ],
    nexts: [
      "kp-linear-app"
    ]
  },
  {
    id: "kp-linear-equation",
    subject: "math",
    grade: "八年级上",
    chapter: "一次函数",
    name: "一次函数与方程、不等式",
    definition: "一次函数 y = kx + b 与一元一次方程 kx + b = 0、一元一次不等式 kx + b > 0 密切相关：方程的解就是图像与 x 轴交点的横坐标，不等式的解就是图像在 x 轴上方/下方时 x 的范围。",
    intuition: "把函数图像当作\"解方程的望远镜\"：看直线与 x 轴在哪里相交、在哪里跑到轴的上方。",
    formulas: [
      "kx + b = 0 \\Leftrightarrow y = 0，\\text{解为 } x = -\\frac{b}{k}",
      "kx + b > 0 \\Leftrightarrow y > 0，\\text{图像在 } x \\text{ 轴上方}"
    ],
    examples: [
      {
        title: "图像解不等式",
        problem: "利用函数 y = 2x − 4 的图像，解不等式 2x − 4 > 0。",
        steps: [
          "画出 y = 2x − 4，与 x 轴交于 (2, 0)",
          "k = 2 > 0，图像从左下到右上",
          "y > 0 的部分在交点右侧"
        ],
        answer: "x > 2"
      }
    ],
    mistakes: [
      "解不等式时忘记变号（除以负数）",
      "把交点横坐标算成纵坐标",
      "k < 0 时\"上方对应 x 大于交点\"的结论搞反"
    ],
    prerequisites: [
      "kp-linear-image"
    ],
    nexts: [
      "kp-linear-app"
    ]
  },
  {
    id: "kp-linear-app",
    subject: "math",
    grade: "八年级上",
    chapter: "一次函数",
    name: "一次函数的实际应用",
    definition: "用一次函数刻画\"匀速变化\"的实际问题：行程、计费、浓度、利润等。关键是设变量、列解析式、求定义域、解释结果。",
    intuition: "先找\"什么是按固定量在变\"，把变化速率写成 k，起点写成 b，再看题目要什么。",
    formulas: [
      "\\text{行程：} s = vt + s_0",
      "\\text{计费：} y = kx + b \\ (\\text{单价} \\times \\text{用量} + \\text{固定费})"
    ],
    examples: [
      {
        title: "出租车计费",
        problem: "某市出租车：3 公里内 10 元，超出部分每公里 2 元。写出车费 y（元）与里程 x（公里）的函数关系（x ≥ 3）。",
        steps: [
          "超出部分为 (x − 3) 公里",
          "y = 10 + 2(x − 3)",
          "化简：y = 2x + 4",
          "注意定义域 x ≥ 3"
        ],
        answer: "y = 2x + 4（x ≥ 3）"
      }
    ],
    mistakes: [
      "忘记写定义域（里程不能为负、分段条件）",
      "分段问题只列一段，漏掉另一段",
      "单位不统一（小时/分钟、公里/米）"
    ],
    prerequisites: [
      "kp-linear-coeff",
      "kp-linear-equation"
    ],
    nexts: []
  }
]

export const questions: Question[] = [
  {
    id: "q-001",
    knowledgePointId: "kp-linear-def",
    subject: "math",
    difficulty: "basic",
    stem: "下列函数中，是一次函数的是（　）",
    options: [
      "y = √x + 1",
      "y = 2x² + 1",
      "y = 3x − 5",
      "y = 6/x"
    ],
    answerIndex: 2,
    explanation: "一次函数形如 y = kx + b（k ≠ 0）。y = 3x − 5 中 k = 3，b = −5，符合定义。其余分别是二次、反比例、非整式函数。",
    errorTypeHint: "concept"
  },
  {
    id: "q-002",
    knowledgePointId: "kp-linear-def",
    subject: "math",
    difficulty: "basic",
    stem: "正比例函数是一次函数的特殊情况，它是（　）",
    options: [
      "k = 1 时的一次函数",
      "b = 0 时的一次函数",
      "b = 1 时的一次函数",
      "k = 0 时的一次函数"
    ],
    answerIndex: 1,
    explanation: "正比例函数 y = kx 对应 b = 0，仍满足一次函数定义（k ≠ 0），所以正比例函数是特殊的一次函数。",
    errorTypeHint: "concept"
  },
  {
    id: "q-003",
    knowledgePointId: "kp-linear-def",
    subject: "math",
    difficulty: "advanced",
    stem: "若 y = (m − 3)x + m² − 9 是一次函数，则 m 的取值范围是（　）",
    options: [
      "m ≠ ±3",
      "m > 3",
      "m ≠ −3",
      "m ≠ 3"
    ],
    answerIndex: 3,
    explanation: "一次函数要求 x 的系数不为 0：m − 3 ≠ 0，即 m ≠ 3。b = m² − 9 不限制取值。",
    errorTypeHint: "concept"
  },
  {
    id: "q-004",
    knowledgePointId: "kp-linear-def",
    subject: "math",
    difficulty: "challenge",
    stem: "若 y = (m + 2)x^(m²−3) + 1 是一次函数，则 m = （　）",
    options: [
      "−2",
      "±2",
      "2",
      "3"
    ],
    answerIndex: 2,
    explanation: "x 的指数必须是 1：m² − 3 = 1 → m = ±2。同时系数不为 0：m + 2 ≠ 0 → m ≠ −2。故 m = 2。",
    errorTypeHint: "concept"
  },
  {
    id: "q-005",
    knowledgePointId: "kp-linear-image",
    subject: "math",
    difficulty: "basic",
    stem: "一次函数 y = −3x + 2 的图像经过（　）",
    options: [
      "二、三、四象限",
      "一、二、四象限",
      "一、二、三象限",
      "一、三、四象限"
    ],
    answerIndex: 1,
    explanation: "k = −3 < 0，图像从左上到右下；b = 2 > 0，与 y 轴交于正半轴。画草图可知过一、二、四象限。",
    errorTypeHint: "concept"
  },
  {
    id: "q-006",
    knowledgePointId: "kp-linear-image",
    subject: "math",
    difficulty: "basic",
    stem: "直线 y = 2x − 5 与 y 轴的交点坐标是（　）",
    options: [
      "(2, 0)",
      "(0, 2)",
      "(−5, 0)",
      "(0, −5)"
    ],
    answerIndex: 3,
    explanation: "与 y 轴交点即 x = 0 时的点，代入得 y = −5，所以交点为 (0, −5)。",
    errorTypeHint: "calculation",
    figure: "<line x1='30' y1='140' x2='296' y2='140' stroke='#1A2332' stroke-width='1.5'/><path d='M290,136 L296,140 L290,144' stroke='#1A2332' stroke-width='1.2' fill='none'/><line x1='60' y1='204' x2='60' y2='24' stroke='#1A2332' stroke-width='1.5'/><path d='M56,30 L60,24 L64,30' stroke='#1A2332' stroke-width='1.2' fill='none'/><text x='48' y='156' font-size='12' fill='#1A2332' text-anchor='middle'>O</text><text x='294' y='130' font-size='12' fill='#1A2332' text-anchor='middle'>x</text><text x='48' y='32' font-size='12' fill='#1A2332' text-anchor='middle'>y</text><line x1='54' y1='202' x2='141' y2='28' stroke='#1A2332' stroke-width='1.5'/><text x='172' y='52' font-size='12' fill='#1A2332' text-anchor='middle'>y = 2x − 5</text>"
  },
  {
    id: "q-007",
    knowledgePointId: "kp-linear-image",
    subject: "math",
    difficulty: "advanced",
    stem: "一次函数 y = kx + b 的图像从左下到右上，且与 y 轴交于负半轴，则（　）",
    options: [
      "k > 0, b > 0",
      "k > 0, b < 0",
      "k < 0, b < 0",
      "k < 0, b > 0"
    ],
    answerIndex: 1,
    explanation: "从左下到右上说明 y 随 x 增大而增大，k > 0；与 y 轴交于负半轴说明 b < 0。",
    errorTypeHint: "concept"
  },
  {
    id: "q-008",
    knowledgePointId: "kp-linear-image",
    subject: "math",
    difficulty: "advanced",
    stem: "两条直线 y = 3x + 1 与 y = 3x − 4 的位置关系是（　）",
    options: [
      "垂直",
      "重合",
      "相交",
      "平行"
    ],
    answerIndex: 3,
    explanation: "k 相同（都是 3）说明倾斜程度相同；b 不同（1 ≠ −4）说明不重合。故两直线平行。",
    errorTypeHint: "concept"
  },
  {
    id: "q-009",
    knowledgePointId: "kp-linear-image",
    subject: "math",
    difficulty: "basic",
    stem: "已知点 A(x₁, y₁)、B(x₂, y₂) 在直线 y = −x + 4 上，若 x₁ < x₂，则（　）",
    options: [
      "y₁ > y₂",
      "y₁ < y₂",
      "无法确定",
      "y₁ = y₂"
    ],
    answerIndex: 0,
    explanation: "k = −1 < 0，y 随 x 增大而减小。x₁ < x₂，所以 y₁ > y₂。",
    errorTypeHint: "concept"
  },
  {
    id: "q-010",
    knowledgePointId: "kp-linear-coeff",
    subject: "math",
    difficulty: "basic",
    stem: "一次函数图像经过点 (0, 1) 和 (1, 3)，则解析式为（　）",
    options: [
      "y = 2x − 1",
      "y = 2x + 1",
      "y = x + 1",
      "y = 3x + 1"
    ],
    answerIndex: 1,
    explanation: "过 (0, 1) 得 b = 1。代入 (1, 3)：3 = k + 1 → k = 2。故 y = 2x + 1。",
    errorTypeHint: "calculation",
    figure: "<line x1='30' y1='140' x2='296' y2='140' stroke='#1A2332' stroke-width='1.5'/><path d='M290,136 L296,140 L290,144' stroke='#1A2332' stroke-width='1.2' fill='none'/><line x1='60' y1='204' x2='60' y2='24' stroke='#1A2332' stroke-width='1.5'/><path d='M56,30 L60,24 L64,30' stroke='#1A2332' stroke-width='1.2' fill='none'/><text x='48' y='156' font-size='12' fill='#1A2332' text-anchor='middle'>O</text><text x='294' y='130' font-size='12' fill='#1A2332' text-anchor='middle'>x</text><text x='48' y='32' font-size='12' fill='#1A2332' text-anchor='middle'>y</text><line x1='24' y1='202' x2='111' y2='28' stroke='#1A2332' stroke-width='1.5'/><circle cx='60' cy='130' r='2.5' fill='#1A2332'/><circle cx='70' cy='110' r='2.5' fill='#1A2332'/><text x='52' y='124' font-size='12' fill='#0F766E' text-anchor='end'>(0, 1)</text><text x='88' y='106' font-size='12' fill='#0F766E' text-anchor='start'>(1, 3)</text>"
  },
  {
    id: "q-011",
    knowledgePointId: "kp-linear-coeff",
    subject: "math",
    difficulty: "advanced",
    stem: "直线 y = kx + b 经过点 (2, 0) 与 (0, −3)，则 k、b 的值分别为（　）",
    options: [
      "k = 1.5, b = −3",
      "k = 1.5, b = 3",
      "k = −1.5, b = 3",
      "k = −1.5, b = −3"
    ],
    answerIndex: 0,
    explanation: "过 (0, −3) 得 b = −3。代入 (2, 0)：0 = 2k − 3 → k = 1.5。故 k = 1.5，b = −3。",
    errorTypeHint: "calculation",
    figure: "<line x1='30' y1='140' x2='296' y2='140' stroke='#1A2332' stroke-width='1.5'/><path d='M290,136 L296,140 L290,144' stroke='#1A2332' stroke-width='1.2' fill='none'/><line x1='60' y1='204' x2='60' y2='24' stroke='#1A2332' stroke-width='1.5'/><path d='M56,30 L60,24 L64,30' stroke='#1A2332' stroke-width='1.2' fill='none'/><text x='48' y='156' font-size='12' fill='#1A2332' text-anchor='middle'>O</text><text x='294' y='130' font-size='12' fill='#1A2332' text-anchor='middle'>x</text><text x='48' y='32' font-size='12' fill='#1A2332' text-anchor='middle'>y</text><line x1='39' y1='202' x2='155' y2='28' stroke='#1A2332' stroke-width='1.5'/><circle cx='80' cy='140' r='2.5' fill='#1A2332'/><circle cx='60' cy='170' r='2.5' fill='#1A2332'/><text x='94' y='156' font-size='12' fill='#0F766E' text-anchor='start'>(2, 0)</text><text x='80' y='190' font-size='12' fill='#0F766E' text-anchor='start'>(0, −3)</text>"
  },
  {
    id: "q-012",
    knowledgePointId: "kp-linear-coeff",
    subject: "math",
    difficulty: "challenge",
    stem: "一次函数图像平行于 y = 2x，且经过点 (1, 5)，则解析式为（　）",
    options: [
      "y = 2x + 5",
      "y = 2x − 3",
      "y = 5x + 2",
      "y = 2x + 3"
    ],
    answerIndex: 3,
    explanation: "平行则 k 相同，k = 2。代入 (1, 5)：5 = 2 × 1 + b → b = 3。故 y = 2x + 3。",
    errorTypeHint: "concept",
    figure: "<line x1='30' y1='140' x2='296' y2='140' stroke='#1A2332' stroke-width='1.5'/><path d='M290,136 L296,140 L290,144' stroke='#1A2332' stroke-width='1.2' fill='none'/><line x1='60' y1='204' x2='60' y2='24' stroke='#1A2332' stroke-width='1.5'/><path d='M56,30 L60,24 L64,30' stroke='#1A2332' stroke-width='1.2' fill='none'/><text x='48' y='156' font-size='12' fill='#1A2332' text-anchor='middle'>O</text><text x='294' y='130' font-size='12' fill='#1A2332' text-anchor='middle'>x</text><text x='48' y='32' font-size='12' fill='#1A2332' text-anchor='middle'>y</text><line x1='29' y1='202' x2='116' y2='28' stroke='#1A2332' stroke-width='1.5'/><line x1='20' y1='190' x2='101' y2='28' stroke='#1A2332' stroke-width='1.5'/><circle cx='70' cy='90' r='2.5' fill='#1A2332'/><text x='84' y='84' font-size='12' fill='#0F766E' text-anchor='start'>(1, 5)</text><text x='72' y='60' font-size='12' fill='#1A2332' text-anchor='end'>y = 2x</text><line x1='40.5' y1='167.8' x2='49.5' y2='172.2' stroke='#1A2332' stroke-width='1.5'/><line x1='43.2' y1='162.4' x2='52.2' y2='166.8' stroke='#1A2332' stroke-width='1.5'/><line x1='25.5' y1='167.8' x2='34.5' y2='172.2' stroke='#1A2332' stroke-width='1.5'/><line x1='28.2' y1='162.4' x2='37.2' y2='166.8' stroke='#1A2332' stroke-width='1.5'/>"
  },
  {
    id: "q-013",
    knowledgePointId: "kp-linear-equation",
    subject: "math",
    difficulty: "basic",
    stem: "一次函数 y = 3x − 6 的图像与 x 轴交点的横坐标是（　）",
    options: [
      "−6",
      "2",
      "3",
      "−2"
    ],
    answerIndex: 1,
    explanation: "与 x 轴交点即 y = 0：3x − 6 = 0 → x = 2。也可令 kx + b = 0 求 x = −b/k = 6/3 = 2。",
    errorTypeHint: "calculation",
    figure: "<line x1='30' y1='140' x2='296' y2='140' stroke='#1A2332' stroke-width='1.5'/><path d='M290,136 L296,140 L290,144' stroke='#1A2332' stroke-width='1.2' fill='none'/><line x1='60' y1='204' x2='60' y2='24' stroke='#1A2332' stroke-width='1.5'/><path d='M56,30 L60,24 L64,30' stroke='#1A2332' stroke-width='1.2' fill='none'/><text x='48' y='156' font-size='12' fill='#1A2332' text-anchor='middle'>O</text><text x='294' y='130' font-size='12' fill='#1A2332' text-anchor='middle'>x</text><text x='48' y='32' font-size='12' fill='#1A2332' text-anchor='middle'>y</text><line x1='59' y1='202' x2='117' y2='28' stroke='#1A2332' stroke-width='1.5'/><text x='146' y='52' font-size='12' fill='#1A2332' text-anchor='middle'>y = 3x − 6</text>"
  },
  {
    id: "q-014",
    knowledgePointId: "kp-linear-equation",
    subject: "math",
    difficulty: "advanced",
    stem: "利用函数 y = −2x + 6 的图像，不等式 −2x + 6 < 0 的解集是（　）",
    options: [
      "x > −3",
      "x > 3",
      "x < −3",
      "x < 3"
    ],
    answerIndex: 1,
    explanation: "y = 0 时 x = 3。k = −2 < 0，图像从左上到右下，y < 0 的部分在交点右侧。故 x > 3。",
    errorTypeHint: "concept",
    figure: "<line x1='30' y1='140' x2='296' y2='140' stroke='#1A2332' stroke-width='1.5'/><path d='M290,136 L296,140 L290,144' stroke='#1A2332' stroke-width='1.2' fill='none'/><line x1='60' y1='204' x2='60' y2='24' stroke='#1A2332' stroke-width='1.5'/><path d='M56,30 L60,24 L64,30' stroke='#1A2332' stroke-width='1.2' fill='none'/><text x='48' y='156' font-size='12' fill='#1A2332' text-anchor='middle'>O</text><text x='294' y='130' font-size='12' fill='#1A2332' text-anchor='middle'>x</text><text x='48' y='32' font-size='12' fill='#1A2332' text-anchor='middle'>y</text><line x1='34' y1='28' x2='121' y2='202' stroke='#1A2332' stroke-width='1.5'/><text x='150' y='76' font-size='12' fill='#1A2332' text-anchor='middle'>y = −2x + 6</text>"
  },
  {
    id: "q-015",
    knowledgePointId: "kp-linear-equation",
    subject: "math",
    difficulty: "advanced",
    stem: "方程 kx + b = 0 的解就是一次函数 y = kx + b 的图像（　）",
    options: [
      "与 x 轴交点的横坐标",
      "与 y 轴交点的横坐标",
      "任意一点的横坐标",
      "与 x 轴交点的纵坐标"
    ],
    answerIndex: 0,
    explanation: "kx + b = 0 即 y = 0，对应图像上纵坐标为 0 的点，也就是与 x 轴交点，其横坐标为方程的解。",
    errorTypeHint: "concept"
  },
  {
    id: "q-016",
    knowledgePointId: "kp-linear-app",
    subject: "math",
    difficulty: "basic",
    stem: "某出租车计费：3 公里内 10 元，超出部分每公里 2 元。车费 y 与里程 x（x ≥ 3）的关系式为（　）",
    options: [
      "y = 2x + 10",
      "y = 2x − 6",
      "y = 2x + 4",
      "y = 10x + 2"
    ],
    answerIndex: 2,
    explanation: "y = 10 + 2(x − 3) = 10 + 2x − 6 = 2x + 4。注意定义域 x ≥ 3。",
    errorTypeHint: "calculation"
  },
  {
    id: "q-017",
    knowledgePointId: "kp-linear-app",
    subject: "math",
    difficulty: "advanced",
    stem: "一根弹簧原长 10 cm，挂 1 kg 物体伸长 2 cm。挂重 x kg 时弹簧长度 y cm 的函数关系为（　）",
    options: [
      "y = 2x",
      "y = 10x + 2",
      "y = x + 12",
      "y = 2x + 10"
    ],
    answerIndex: 3,
    explanation: "挂重 0 kg 时长 10 cm（原长）即 b = 10；每 kg 伸长 2 cm 即 k = 2。故 y = 2x + 10。",
    errorTypeHint: "concept"
  },
  {
    id: "q-018",
    knowledgePointId: "kp-linear-app",
    subject: "math",
    difficulty: "challenge",
    stem: "某通讯公司月租费 28 元，主叫每分钟 0.2 元。月话费 y（元）与主叫时长 t（分钟）的关系式（需注明自变量取值范围）为（　）",
    options: [
      "y = 0.2t + 28",
      "y = 28t + 0.2",
      "y = 0.2t − 28",
      "y = 0.2t + 28（t ≥ 0）"
    ],
    answerIndex: 3,
    explanation: "关系式为 y = 0.2t + 28，但实际问题必须写定义域 t ≥ 0。选项 A 少了定义域，不完整。",
    errorTypeHint: "reading"
  },
  {
    id: "q-019",
    knowledgePointId: "kp-linear-image",
    subject: "math",
    difficulty: "challenge",
    stem: "一次函数 y = (m − 1)x + m 的图像经过第一、二、四象限，则 m 的取值范围是（　）",
    options: [
      "m > 0",
      "0 < m < 1",
      "m < 0",
      "m > 1"
    ],
    answerIndex: 1,
    explanation: "过一、二、四象限：k < 0 且 b > 0。故 m − 1 < 0 → m < 1；m > 0。综合 0 < m < 1。",
    errorTypeHint: "method"
  },
  {
    id: "q-020",
    knowledgePointId: "kp-linear-coeff",
    subject: "math",
    difficulty: "challenge",
    stem: "直线 y = 2x + b 把 x 轴上的点 (3, 0) 代入得 y = 6 + b，若图像过 (3, 0)，则 b = （　）",
    options: [
      "−3",
      "−6",
      "3",
      "6"
    ],
    answerIndex: 1,
    explanation: "代入 (3, 0)：0 = 2 × 3 + b → b = −6。故 y = 2x − 6。",
    errorTypeHint: "calculation"
  },
  {
    id: "q-021",
    knowledgePointId: "kp-linear-image",
    subject: "math",
    difficulty: "basic",
    stem: "将直线 y = 2x 向上平移 3 个单位后，得到的直线解析式为（　）",
    options: [
      "y = 2x − 3",
      "y = 3x + 2",
      "y = 5x",
      "y = 2x + 3"
    ],
    answerIndex: 3,
    explanation: "上下平移改变 b：向上平移 3 个单位，b 加 3。k 不变。故 y = 2x + 3。",
    errorTypeHint: "concept"
  },
  {
    id: "q-022",
    knowledgePointId: "kp-linear-equation",
    subject: "math",
    difficulty: "challenge",
    stem: "若一次函数 y = kx + b 的图像与 y = 3x − 2 平行，且与 x 轴交于 (4, 0)，则解析式为（　）",
    options: [
      "y = 3x + 12",
      "y = −3x + 12",
      "y = 3x − 2",
      "y = 3x − 12"
    ],
    answerIndex: 3,
    explanation: "平行则 k = 3。代入 (4, 0)：0 = 3 × 4 + b → b = −12。故 y = 3x − 12。",
    errorTypeHint: "method",
    figure: "<line x1='30' y1='140' x2='296' y2='140' stroke='#1A2332' stroke-width='1.5'/><path d='M290,136 L296,140 L290,144' stroke='#1A2332' stroke-width='1.2' fill='none'/><line x1='60' y1='204' x2='60' y2='24' stroke='#1A2332' stroke-width='1.5'/><path d='M56,30 L60,24 L64,30' stroke='#1A2332' stroke-width='1.2' fill='none'/><text x='48' y='156' font-size='12' fill='#1A2332' text-anchor='middle'>O</text><text x='294' y='130' font-size='12' fill='#1A2332' text-anchor='middle'>x</text><text x='48' y='32' font-size='12' fill='#1A2332' text-anchor='middle'>y</text><line x1='46' y1='202' x2='104' y2='28' stroke='#1A2332' stroke-width='1.5'/><line x1='79' y1='202' x2='137' y2='28' stroke='#1A2332' stroke-width='1.5'/><circle cx='100' cy='140' r='2.5' fill='#1A2332'/><text x='112' y='156' font-size='12' fill='#0F766E' text-anchor='start'>(4, 0)</text><text x='90' y='48' font-size='12' fill='#1A2332' text-anchor='end'>y = 3x − 2</text><line x1='52' y1='168.4' x2='61.4' y2='171.6' stroke='#1A2332' stroke-width='1.5'/><line x1='53.9' y1='162.7' x2='63.3' y2='165.9' stroke='#1A2332' stroke-width='1.5'/><line x1='82' y1='178.4' x2='91.4' y2='181.6' stroke='#1A2332' stroke-width='1.5'/><line x1='83.9' y1='172.7' x2='93.3' y2='175.9' stroke='#1A2332' stroke-width='1.5'/>"
  }
]
