import type { KnowledgePoint, Question } from '../../db/types'

export const knowledgePoints: KnowledgePoint[] = [
  {
    id: "kp-p9-1",
    subject: "physics",
    grade: "九年级全一册",
    chapter: "第一章 内能",
    name: "分子热运动",
    definition: "物质由大量分子组成，分子在永不停息地做无规则运动，分子之间同时存在引力和斥力。扩散现象和布朗运动是分子热运动的宏观表现。",
    intuition: "把一滴墨水滴进清水，整杯水慢慢变色——没有任何人搅拌，是水分子和墨水分子自己\"走\"到一起的。温度越高，分子走得越欢，扩散越快。这就是\"热运动\"：热=动得快。",
    formulas: [],
    examples: [
      {
        title: "生活中的扩散现象",
        problem: "把一滴红墨水滴入一杯热水和一杯冷水中，哪杯水变色更快？为什么？",
        steps: [
          "红墨水变色属于扩散现象，本质是分子的无规则运动",
          "温度越高，分子热运动越剧烈，扩散越快",
          "热水温度高，所以变色更快"
        ],
        answer: "热水变色更快；因为温度越高，分子热运动越剧烈，扩散越快。"
      }
    ],
    mistakes: [
      "把\"灰尘飞舞\"\"雪花飘飘\"当成分子热运动——这些是宏观物体的机械运动，肉眼可见；分子运动肉眼不可见",
      "认为 0°C 以下分子就不运动了——分子运动永不停息，只是温度越低运动越慢"
    ],
    prerequisites: [],
    nexts: [
      "kp-p9-2"
    ],
    figure: "<text x='170' y='36' font-size='12' fill='#0F766E' text-anchor='middle'>分子在永不停息地做无规则运动</text>\n<rect x='45' y='60' width='110' height='105' stroke='#1A2332' stroke-width='1.5' fill='none'/>\n<rect x='195' y='60' width='110' height='105' stroke='#1A2332' stroke-width='1.5' fill='none'/>\n<circle cx='70' cy='85' r='3' fill='#1A2332'/>\n<circle cx='105' cy='80' r='3' fill='#1A2332'/>\n<circle cx='135' cy='95' r='3' fill='#1A2332'/>\n<circle cx='75' cy='125' r='3' fill='#1A2332'/>\n<circle cx='110' cy='120' r='3' fill='#1A2332'/>\n<circle cx='138' cy='140' r='3' fill='#1A2332'/>\n<path d='M73,85 L92,80' stroke='#1A2332' stroke-width='1.2' fill='none'/>\n<path d='M86,78 L93,80 L87,84' fill='#1A2332'/>\n<path d='M108,80 L126,90' stroke='#1A2332' stroke-width='1.2' fill='none'/>\n<path d='M120,86 L127,91 L120,93' fill='#1A2332'/>\n<path d='M138,95 L150,84' stroke='#1A2332' stroke-width='1.2' fill='none'/>\n<path d='M145,83 L151,83 L148,89' fill='#1A2332'/>\n<path d='M78,125 L94,132' stroke='#1A2332' stroke-width='1.2' fill='none'/>\n<path d='M88,128 L95,133 L88,135' fill='#1A2332'/>\n<path d='M113,120 L130,114' stroke='#1A2332' stroke-width='1.2' fill='none'/>\n<path d='M124,112 L131,114 L125,118' fill='#1A2332'/>\n<path d='M141,140 L152,152' stroke='#1A2332' stroke-width='1.2' fill='none'/>\n<path d='M146,147 L153,153 L146,155' fill='#1A2332'/>\n<circle cx='218' cy='85' r='3' fill='#1A2332'/>\n<circle cx='250' cy='82' r='3' fill='#1A2332'/>\n<circle cx='282' cy='92' r='3' fill='#1A2332'/>\n<circle cx='222' cy='125' r='3' fill='#1A2332'/>\n<circle cx='255' cy='120' r='3' fill='#1A2332'/>\n<circle cx='285' cy='142' r='3' fill='#1A2332'/>\n<path d='M221,85 L230,84' stroke='#1A2332' stroke-width='1.2' fill='none'/>\n<path d='M226,81 L231,84 L226,88' fill='#1A2332'/>\n<path d='M253,82 L261,85' stroke='#1A2332' stroke-width='1.2' fill='none'/>\n<path d='M257,81 L262,85 L256,87' fill='#1A2332'/>\n<path d='M285,92 L292,89' stroke='#1A2332' stroke-width='1.2' fill='none'/>\n<path d='M288,87 L293,89 L288,93' fill='#1A2332'/>\n<path d='M225,125 L233,128' stroke='#1A2332' stroke-width='1.2' fill='none'/>\n<path d='M229,124 L234,128 L228,130' fill='#1A2332'/>\n<path d='M258,120 L266,123' stroke='#1A2332' stroke-width='1.2' fill='none'/>\n<path d='M262,119 L267,123 L261,125' fill='#1A2332'/>\n<path d='M288,142 L295,150' stroke='#1A2332' stroke-width='1.2' fill='none'/>\n<path d='M291,146 L296,151 L289,152' fill='#1A2332'/>\n<text x='100' y='185' font-size='12' fill='#1A2332' text-anchor='middle'>热水</text>\n<text x='250' y='185' font-size='12' fill='#1A2332' text-anchor='middle'>冷水</text>\n<text x='170' y='204' font-size='11' fill='#0F766E' text-anchor='middle'>温度越高，分子运动越剧烈（扩散越快）</text>"
  },
  {
    id: "kp-p9-2",
    subject: "physics",
    grade: "九年级全一册",
    chapter: "第一章 内能",
    name: "内能",
    definition: "物体内所有分子热运动的动能与分子势能的总和，叫做物体的内能。内能与物体的温度、质量、状态有关。改变物体内能的方式有两种：做功和热传递。",
    intuition: "内能是\"物体内部所有微观粒子躁动能量的总账\"。搓搓手（做功）和烤烤火（热传递）都能让你暖和起来——两条路，同一个终点。注意：0°C 的冰也有内能，因为分子仍在运动。",
    formulas: [
      "\\Delta U = W + Q \\text{（做功与热传递都能改变内能）}",
      "\\text{热传递条件：存在温度差}"
    ],
    examples: [
      {
        title: "判断改变内能的方式",
        problem: "下列现象各属于哪种改变内能的方式：①搓手取暖 ②用热水袋暖手 ③钻木取火 ④晒太阳",
        steps: [
          "①搓手取暖、③钻木取火：克服摩擦做功，机械能转化为内能 → 做功",
          "②用热水袋暖手、④晒太阳：高温物体把热量传给低温物体 → 热传递",
          "做功和热传递在改变内能上是等效的，最终效果相同"
        ],
        answer: "①③是做功，②④是热传递。做功和热传递在改变内能上是等效的。"
      }
    ],
    mistakes: [
      "认为 0°C 的物体没有内能——任何物体在任何温度下都有内能，分子永远在运动",
      "把内能和机械能混为一谈——静止在地面上的物体机械能可以为零，但内能不为零"
    ],
    prerequisites: [
      "kp-p9-1"
    ],
    nexts: [
      "kp-p9-3"
    ]
  },
  {
    id: "kp-p9-3",
    subject: "physics",
    grade: "九年级全一册",
    chapter: "第一章 内能",
    name: "比热容",
    definition: "单位质量的某种物质，温度升高（或降低）1°C 所吸收（或放出）的热量，叫做这种物质的比热容，符号 c。水的比热容 c水 = 4.2×10³ J/(kg·°C)，是常见物质中最大的。",
    intuition: "比热容是物质\"吸热的饭量\"：水是大胃王，吸一大堆热才升温一点点；金属是小鸟胃，吸一点就烫手。所以海边昼夜温差小、汽车用水箱冷却、暖气片里灌的都是水。",
    formulas: [
      "Q = cm\\Delta t",
      "Q_{吸} = cm(t - t_0)",
      "Q_{放} = cm(t_0 - t)",
      "c = \\frac{Q}{m\\Delta t}"
    ],
    examples: [
      {
        title: "计算水吸收的热量",
        problem: "把 2 kg 的水从 20°C 加热到 70°C，水吸收了多少热量？[c水 = 4.2×10³ J/(kg·°C)]",
        steps: [
          "已知 m = 2 kg，t₀ = 20°C，t = 70°C，c = 4.2×10³ J/(kg·°C)",
          "温度变化 Δt = t − t₀ = 70°C − 20°C = 50°C",
          "Q吸 = cmΔt = 4.2×10³ J/(kg·°C) × 2 kg × 50°C = 4.2×10⁵ J"
        ],
        answer: "水吸收的热量为 4.2×10⁵ J。"
      }
    ],
    mistakes: [
      "把公式里的 Δt 当成末温 t——Δt 是温度的变化量（升高或降低了多少度），不是某一时刻的温度",
      "认为比热容与质量、吸热多少有关——比热容是物质本身的属性，只与物质种类和状态有关"
    ],
    prerequisites: [
      "kp-p9-2"
    ],
    nexts: [
      "kp-p9-4"
    ]
  },
  {
    id: "kp-p9-4",
    subject: "physics",
    grade: "九年级全一册",
    chapter: "第一章 内能",
    name: "热机",
    definition: "利用燃料燃烧释放的内能来做功的机械叫做热机。汽油机的一个工作循环由吸气、压缩、做功、排气四个冲程组成，一个循环飞轮转 2 圈，对外做功 1 次。",
    intuition: "热机就是\"把火变成力气\"的机器。四个冲程像人发力的过程：吸气=吸进燃料，压缩=憋劲蓄能，做功=爆发推一把，排气=呼出废气。真正\"干活\"的只有做功冲程。",
    formulas: [
      "q = \\frac{Q}{m} \\text{（热值）}",
      "Q_{放} = mq",
      "\\eta = \\frac{W_{有用}}{Q_{放}} \\times 100\\%"
    ],
    examples: [
      {
        title: "四冲程判断",
        problem: "汽油机某冲程中，进气门和排气门都关闭，活塞向上运动。这是什么冲程？能量如何转化？",
        steps: [
          "进气门、排气门都关闭 → 只可能是压缩冲程或做功冲程",
          "活塞向上运动 → 压缩汽缸内气体，是压缩冲程",
          "压缩冲程中机械能转化为内能"
        ],
        answer: "压缩冲程；机械能转化为内能。"
      }
    ],
    mistakes: [
      "把压缩冲程和做功冲程弄混——两者气门状态相同，区别是活塞方向：压缩向上（机械能→内能），做功向下（内能→机械能）",
      "认为一个工作循环做功 4 次——一个循环 4 个冲程、飞轮转 2 圈，但只做功 1 次（只有做功冲程对外做功）"
    ],
    prerequisites: [
      "kp-p9-3"
    ],
    nexts: [
      "kp-p9-5"
    ]
  },
  {
    id: "kp-p9-5",
    subject: "physics",
    grade: "九年级全一册",
    chapter: "第一章 内能",
    name: "能量的转化和守恒",
    definition: "能量既不会凭空消灭，也不会凭空产生，它只会从一种形式转化为其他形式，或者从一个物体转移到另一个物体，而在转化和转移的过程中，能量的总量保持不变。",
    intuition: "能量像钱：花出去并没有消失，只是换了形式（钱→饭）或转到别人手里。宇宙的\"总账本\"永远平衡——所以\"不烧油就能永远跑\"的永动机造不出来。",
    formulas: [
      "E_{总} = \\text{常量}",
      "\\Delta E_{一种形式} = -\\Delta E_{另一种形式}"
    ],
    examples: [
      {
        title: "能量转化分析",
        problem: "分析水电站发电过程中的能量转化：水的重力势能 → 水的动能 → 水轮机的机械能 → 电能。守恒定律在这里如何体现？",
        steps: [
          "高处的水落下：重力势能转化为动能",
          "水流推动水轮机：动能转化为机械能；发电机发电：机械能转化为电能",
          "各环节总能量不变（忽略损耗时），只是形式不断转化"
        ],
        answer: "能量从重力势能逐级转化为电能，总能量保持不变；实际中有一部分转化为内能耗散，但总能量仍守恒。"
      }
    ],
    mistakes: [
      "把\"能量守恒\"理解成\"能量形式不变\"——守恒的是总量，形式和所在物体都可以变",
      "认为永动机可以造出来——任何机器工作都会有能量耗散（如摩擦生热），效率不可能达到 100%"
    ],
    prerequisites: [
      "kp-p9-4"
    ],
    nexts: [
      "kp-p9-6"
    ]
  },
  {
    id: "kp-p9-6",
    subject: "physics",
    grade: "九年级全一册",
    chapter: "第二章 电流和电路",
    name: "两种电荷",
    definition: "自然界只存在两种电荷：正电荷和负电荷。同种电荷相互排斥，异种电荷相互吸引。摩擦起电的实质是电荷（电子）从一个物体转移到另一个物体。容易导电的物体叫导体，不容易导电的物体叫绝缘体。",
    intuition: "用丝绸摩擦玻璃棒，玻璃棒带正电；用毛皮摩擦橡胶棒，橡胶棒带负电。\"同性相斥、异性相吸\"。摩擦起电不是创造电荷，只是电子搬家——像把钱从左口袋挪到右口袋，总钱数没变。",
    formulas: [
      "e = 1.6 \\times 10^{-19} \\ \\text{C}"
    ],
    examples: [
      {
        title: "判断带电体的相互作用",
        problem: "用丝线悬挂的甲、乙两个轻质小球互相吸引。已知甲球带正电，则乙球带什么电？",
        steps: [
          "互相吸引有两种可能：带异种电荷，或一个带电、一个不带电",
          "甲带正电，所以乙可能带负电",
          "也可能乙球不带电（带电体有吸引轻小物体的性质）"
        ],
        answer: "乙球可能带负电，也可能不带电。"
      }
    ],
    mistakes: [
      "认为摩擦起电创造了电荷——电荷总量不变，只是电子从一个物体转移到另一个物体",
      "认为\"互相吸引\"就一定带异种电荷——带电体还能吸引不带的轻小物体，需分情况讨论"
    ],
    prerequisites: [
      "kp-p9-5"
    ],
    nexts: [
      "kp-p9-7"
    ]
  },
  {
    id: "kp-p9-7",
    subject: "physics",
    grade: "九年级全一册",
    chapter: "第二章 电流和电路",
    name: "电流和电路",
    definition: "电荷的定向移动形成电流，物理学把正电荷定向移动的方向规定为电流方向。电路由电源、用电器、开关和导线四部分组成。电路有通路、断路和短路三种状态。",
    intuition: "电流像水流：电源是水泵（提供\"水压\"），导线是水管，用电器是水车，开关是阀门。注意电流方向是\"正电荷移动方向\"，而金属导线里实际跑的是自由电子——方向正好相反。",
    formulas: [
      "I = \\frac{Q}{t}"
    ],
    examples: [
      {
        title: "电路状态判断",
        problem: "指出下列三种情况的电路状态：①开关闭合、灯泡发光 ②开关断开、灯不亮 ③导线直接把电源两极连起来",
        steps: [
          "①开关闭合形成通路，用电器正常工作 → 通路；②开关断开，电路中无电流 → 断路",
          "③导线直接把电源两极连起来，电流不经过用电器 → 短路",
          "短路时电流很大，会损坏电源，绝对不允许"
        ],
        answer: "①通路 ②断路 ③短路。短路时电流很大，会损坏电源，绝对不允许。"
      }
    ],
    mistakes: [
      "把电流方向当成电子移动方向——电流方向是正电荷移动方向，与自由电子（负电荷）移动方向相反",
      "认为开关断开就是\"没有电\"——断路只是电路中没有电流，电源两端仍有电压"
    ],
    prerequisites: [
      "kp-p9-6"
    ],
    nexts: [
      "kp-p9-8"
    ]
  },
  {
    id: "kp-p9-8",
    subject: "physics",
    grade: "九年级全一册",
    chapter: "第二章 电流和电路",
    name: "串联和并联",
    definition: "用电器依次相连、电流只有一条路径的电路叫做串联电路；用电器并列连接在电路两点之间、电流有多条路径的电路叫做并联电路。串联电路中电流处处相等；并联电路中干路电流等于各支路电流之和。",
    intuition: "串联像串珠子：一条线，一断全断；并联像多车道：一条道堵了，别的车还能走。家庭电路是并联的，所以一个灯坏了其他灯还亮。判断串并联的关键是看电流有几条路径。",
    formulas: [
      "I_{串} = I_1 = I_2",
      "I_{并} = I_1 + I_2"
    ],
    examples: [
      {
        title: "判断串并联",
        problem: "教室里一排日光灯，其中一个灯坏了，其余的灯还能亮。这些灯是怎样连接的？",
        steps: [
          "串联电路中一处断开，整个电路都没有电流",
          "并联电路中各支路互不影响，一条支路断开其他支路仍工作",
          "一个灯坏了其余还亮，说明互不影响"
        ],
        answer: "是并联连接。家庭和教室电路中各用电器都是并联。"
      }
    ],
    mistakes: [
      "只看元件\"排成一排\"就判断是串联——关键是电流路径的条数，不是元件的位置排列",
      "认为串联电路中电流会\"越用越小\"——串联电路各处电流相等，不因用电器多少而改变"
    ],
    prerequisites: [
      "kp-p9-7"
    ],
    nexts: [
      "kp-p9-9"
    ],
    figure: "<text x='85' y='28' font-size='12' fill='#1A2332' text-anchor='middle'>串联</text>\n<line x1='45' y1='55' x2='140' y2='55' stroke='#1A2332' stroke-width='1.5'/>\n<line x1='45' y1='55' x2='45' y2='145' stroke='#1A2332' stroke-width='1.5'/>\n<line x1='45' y1='145' x2='80' y2='145' stroke='#1A2332' stroke-width='1.5'/>\n<line x1='90' y1='145' x2='140' y2='145' stroke='#1A2332' stroke-width='1.5'/>\n<line x1='140' y1='55' x2='140' y2='145' stroke='#1A2332' stroke-width='1.5'/>\n<line x1='80' y1='137' x2='80' y2='153' stroke='#1A2332' stroke-width='1.5'/>\n<line x1='90' y1='141' x2='90' y2='149' stroke='#1A2332' stroke-width='1.5'/>\n<circle cx='92' cy='55' r='9' stroke='#1A2332' stroke-width='1.5' fill='none'/>\n<path d='M86,49 L98,61 M86,61 L98,49' stroke='#1A2332' stroke-width='1.2' fill='none'/>\n<text x='92' y='40' font-size='12' fill='#1A2332' text-anchor='middle'>L₁</text>\n<circle cx='140' cy='100' r='9' stroke='#1A2332' stroke-width='1.5' fill='none'/>\n<path d='M134,94 L146,106 M134,106 L146,94' stroke='#1A2332' stroke-width='1.2' fill='none'/>\n<text x='158' y='104' font-size='12' fill='#1A2332' text-anchor='middle'>L₂</text>\n<text x='85' y='178' font-size='12' fill='#0F766E' text-anchor='middle'>I = I₁ = I₂</text>\n<text x='240' y='28' font-size='12' fill='#1A2332' text-anchor='middle'>并联</text>\n<line x1='190' y1='55' x2='300' y2='55' stroke='#1A2332' stroke-width='1.5'/>\n<line x1='190' y1='55' x2='190' y2='145' stroke='#1A2332' stroke-width='1.5'/>\n<line x1='190' y1='145' x2='235' y2='145' stroke='#1A2332' stroke-width='1.5'/>\n<line x1='245' y1='145' x2='300' y2='145' stroke='#1A2332' stroke-width='1.5'/>\n<line x1='300' y1='55' x2='300' y2='145' stroke='#1A2332' stroke-width='1.5'/>\n<line x1='235' y1='137' x2='235' y2='153' stroke='#1A2332' stroke-width='1.5'/>\n<line x1='245' y1='141' x2='245' y2='149' stroke='#1A2332' stroke-width='1.5'/>\n<line x1='225' y1='55' x2='225' y2='145' stroke='#1A2332' stroke-width='1.5'/>\n<line x1='270' y1='55' x2='270' y2='145' stroke='#1A2332' stroke-width='1.5'/>\n<circle cx='225' cy='100' r='9' stroke='#1A2332' stroke-width='1.5' fill='none'/>\n<path d='M219,94 L231,106 M219,106 L231,94' stroke='#1A2332' stroke-width='1.2' fill='none'/>\n<circle cx='270' cy='100' r='9' stroke='#1A2332' stroke-width='1.5' fill='none'/>\n<path d='M264,94 L276,106 M264,106 L276,94' stroke='#1A2332' stroke-width='1.2' fill='none'/>\n<circle cx='225' cy='55' r='2.5' fill='#1A2332'/>\n<circle cx='270' cy='55' r='2.5' fill='#1A2332'/>\n<circle cx='225' cy='145' r='2.5' fill='#1A2332'/>\n<circle cx='270' cy='145' r='2.5' fill='#1A2332'/>\n<text x='210' y='88' font-size='12' fill='#1A2332' text-anchor='middle'>L₁</text>\n<text x='288' y='88' font-size='12' fill='#1A2332' text-anchor='middle'>L₂</text>\n<text x='240' y='178' font-size='12' fill='#0F766E' text-anchor='middle'>I = I₁ + I₂</text>"
  },
  {
    id: "kp-p9-9",
    subject: "physics",
    grade: "九年级全一册",
    chapter: "第三章 电压电阻",
    name: "电压",
    definition: "电压是使电路中形成电流的原因，电源是提供电压的装置。电压用 U 表示，单位是伏特（V）。测量电压用电压表，使用时要并联在被测电路两端，电流从正接线柱流入、负接线柱流出。",
    intuition: "电压像\"水压\"：水压让水流动，电压让电荷流动。电源就是\"水泵\"，维持两端的\"水压差\"。没有电压，电路里就没有电流——就像没有水压水管里就没有水流。",
    formulas: [
      "1 \\ \\text{kV} = 10^3 \\ \\text{V}",
      "1 \\ \\text{V} = 10^3 \\ \\text{mV}"
    ],
    examples: [
      {
        title: "电压表的使用",
        problem: "用电压表测量灯泡两端电压时，应该怎样连接？能否直接接在电源两极上？",
        steps: [
          "电压表内阻很大，要并联在被测灯泡两端",
          "电流从正接线柱流入、负接线柱流出，量程选合适",
          "电压表可以直接接电源两极测电源电压（不同于电流表）"
        ],
        answer: "电压表并联在灯泡两端，可直接接电源两极；电流表则绝对不能直接接电源两极。"
      }
    ],
    mistakes: [
      "把电压表串联进电路——电压表内阻很大，串联会导致电路几乎无电流、用电器不工作",
      "把电流表当电压表直接接电源两极——电流表内阻极小，会造成短路烧坏电表或电源"
    ],
    prerequisites: [
      "kp-p9-8"
    ],
    nexts: [
      "kp-p9-10"
    ]
  },
  {
    id: "kp-p9-10",
    subject: "physics",
    grade: "九年级全一册",
    chapter: "第三章 电压电阻",
    name: "电阻",
    definition: "导体对电流的阻碍作用叫做电阻，用 R 表示，单位是欧姆（Ω）。电阻是导体本身的一种性质，它的大小取决于导体的材料、长度、横截面积和温度，与导体两端的电压和通过的电流无关。",
    intuition: "电阻像\"路障\"：路障越多，车流越难通过。又长又细的导线电阻大（长而窄的路难走），又短又粗的电阻小。注意：路障多少由路本身决定，跟今天过了几辆车（电流）无关。",
    formulas: [
      "R = \\frac{U}{I} \\text{（定义式，非决定式）}",
      "1 \\ \\text{k}\\Omega = 10^3 \\ \\Omega",
      "1 \\ \\text{M}\\Omega = 10^6 \\ \\Omega"
    ],
    examples: [
      {
        title: "影响电阻大小的因素",
        problem: "两根材料相同的导线，A 长 1 m、横截面积 1 mm²；B 长 0.5 m、横截面积 2 mm²。哪根电阻大？",
        steps: [
          "导体越长，电阻越大——A 比 B 长，A 电阻偏大",
          "横截面积越大，电阻越小——B 更粗，B 电阻偏小",
          "两个因素都使 A 的电阻大于 B"
        ],
        answer: "A 导线的电阻大。因为 A 更长、更细，两因素都使电阻增大。"
      }
    ],
    mistakes: [
      "把 R = U/I 当成\"电阻与电压成正比、与电流成反比\"——电阻是导体属性，U、I 变化时 R 不变（该式只是量度式）",
      "忽略温度对电阻的影响——一般金属温度升高电阻变大，某些合金（如锰铜、镍铬）几乎不受温度影响"
    ],
    prerequisites: [
      "kp-p9-9"
    ],
    nexts: [
      "kp-p9-11"
    ]
  },
  {
    id: "kp-p9-11",
    subject: "physics",
    grade: "九年级全一册",
    chapter: "第三章 电压电阻",
    name: "变阻器",
    definition: "滑动变阻器通过改变接入电路中电阻线的长度来改变电阻，从而改变电路中的电流。原理是：导体越长，电阻越大。使用时要\"一上一下\"两个接线柱接入电路，并与被控元件串联。",
    intuition: "滑动变阻器像\"可调路障\"：滑片移动，接入电路的电阻线就变长或变短，路障可多可少，电流就可大可小。调光台灯、音量旋钮里都有它的身影。",
    formulas: [
      "R_{接入} \\propto L \\text{（接入电路的电阻线长度）}"
    ],
    examples: [
      {
        title: "滑动变阻器接法与调节",
        problem: "滑动变阻器标有\"50 Ω 1 A\"。闭合开关前滑片应放在哪里？若滑片向左移时电流变大，应接哪两个接线柱？",
        steps: [
          "闭合开关前，滑片应置于阻值最大处，起保护电路作用",
          "电流变大说明接入电阻变小，即接入的电阻线变短",
          "滑片向左移时接入变短 → 接左下接线柱和任意一个上方接线柱"
        ],
        answer: "滑片放在阻值最大处；应接左下接线柱与一个上方接线柱（\"一上一下\"）。"
      }
    ],
    mistakes: [
      "同时接下面两个接线柱——相当于接入一个定值最大电阻，滑片移动不起作用",
      "同时接上面两个接线柱——相当于接入一根导线，电阻几乎为零，可能造成短路"
    ],
    prerequisites: [
      "kp-p9-10"
    ],
    nexts: [
      "kp-p9-12"
    ],
    figure: "<text x='160' y='30' font-size='12' fill='#1A2332' text-anchor='middle'>滑动变阻器</text>\n<line x1='55' y1='70' x2='195' y2='70' stroke='#1A2332' stroke-width='2.5'/>\n<rect x='60' y='95' width='130' height='20' stroke='#1A2332' stroke-width='1.5' fill='none'/>\n<path d='M72,95 L72,115 M84,95 L84,115 M96,95 L96,115 M108,95 L108,115 M120,95 L120,115 M132,95 L132,115 M144,95 L144,115 M156,95 L156,115 M168,95 L168,115 M180,95 L180,115' stroke='#1A2332' stroke-width='1' fill='none'/>\n<rect x='115' y='62' width='22' height='33' stroke='#1A2332' stroke-width='1.5' fill='none'/>\n<path d='M118,70 L134,70' stroke='#1A2332' stroke-width='1.2' fill='none'/>\n<circle cx='55' cy='70' r='3.5' stroke='#1A2332' stroke-width='1.2' fill='none'/>\n<circle cx='195' cy='70' r='3.5' stroke='#1A2332' stroke-width='1.2' fill='none'/>\n<circle cx='60' cy='115' r='3.5' stroke='#1A2332' stroke-width='1.2' fill='none'/>\n<circle cx='190' cy='115' r='3.5' stroke='#1A2332' stroke-width='1.2' fill='none'/>\n<text x='55' y='56' font-size='11' fill='#1A2332' text-anchor='middle'>接线柱</text>\n<text x='195' y='56' font-size='11' fill='#1A2332' text-anchor='middle'>接线柱</text>\n<text x='126' y='52' font-size='11' fill='#1A2332' text-anchor='middle'>滑片</text>\n<text x='125' y='132' font-size='11' fill='#1A2332' text-anchor='middle'>电阻丝（接入长度 L）</text>\n<text x='160' y='158' font-size='11' fill='#0F766E' text-anchor='middle'>原理：接入电阻线越长，电阻越大</text>\n<text x='160' y='176' font-size='11' fill='#0F766E' text-anchor='middle'>接法：一上一下，与被控元件串联</text>\n<text x='160' y='194' font-size='11' fill='#0F766E' text-anchor='middle'>R接入 ∝ L，改变 L 从而改变电流</text>"
  },
  {
    id: "kp-p9-12",
    subject: "physics",
    grade: "九年级全一册",
    chapter: "第四章 欧姆定律",
    name: "欧姆定律",
    definition: "导体中的电流，跟导体两端的电压成正比，跟导体的电阻成反比，这就是欧姆定律。公式 I = U/R。使用时要注意\"同一性\"：U、I、R 必须对应同一段导体、同一时刻。",
    intuition: "电压是\"推力\"，电阻是\"阻力\"，电流是\"车速\"：推力越大车越快，阻力越大车越慢。欧姆定律就是这三者的关系式。注意——推力（电压）是因，车速（电流）是果，不能反过来说。",
    formulas: [
      "I = \\frac{U}{R}",
      "U = IR",
      "R = \\frac{U}{I}"
    ],
    examples: [
      {
        title: "用欧姆定律计算电流",
        problem: "一个电阻为 20 Ω 的导体，两端加 6 V 电压，通过它的电流是多少？",
        steps: [
          "已知 R = 20 Ω，U = 6 V",
          "由欧姆定律 I = U/R",
          "I = 6 V ÷ 20 Ω = 0.3 A"
        ],
        answer: "通过导体的电流为 0.3 A。"
      }
    ],
    mistakes: [
      "不注意\"同一性\"：把不同导体或不同时刻的 U、I、R 代入同一公式计算",
      "把 R = U/I 理解成\"电阻与电压成正比、与电流成反比\"——电阻是导体属性，不随 U、I 改变"
    ],
    prerequisites: [
      "kp-p9-11"
    ],
    nexts: [
      "kp-p9-13"
    ],
    figure: "<line x1='50' y1='60' x2='125' y2='60' stroke='#1A2332' stroke-width='1.5'/>\n<line x1='161' y1='60' x2='250' y2='60' stroke='#1A2332' stroke-width='1.5'/>\n<line x1='50' y1='60' x2='50' y2='100' stroke='#1A2332' stroke-width='1.5'/>\n<line x1='50' y1='110' x2='50' y2='150' stroke='#1A2332' stroke-width='1.5'/>\n<line x1='42' y1='100' x2='58' y2='100' stroke='#1A2332' stroke-width='1.5'/>\n<line x1='46' y1='110' x2='54' y2='110' stroke='#1A2332' stroke-width='1.5'/>\n<line x1='50' y1='150' x2='250' y2='150' stroke='#1A2332' stroke-width='1.5'/>\n<line x1='250' y1='60' x2='250' y2='93' stroke='#1A2332' stroke-width='1.5'/>\n<line x1='250' y1='117' x2='250' y2='150' stroke='#1A2332' stroke-width='1.5'/>\n<rect x='125' y='53' width='36' height='14' stroke='#1A2332' stroke-width='1.5' fill='none'/>\n<text x='143' y='44' font-size='12' fill='#1A2332' text-anchor='middle'>R</text>\n<circle cx='250' cy='105' r='12' stroke='#1A2332' stroke-width='1.5' fill='none'/>\n<text x='250' y='110' font-size='12' fill='#1A2332' text-anchor='middle'>A</text>\n<circle cx='143' cy='115' r='12' stroke='#1A2332' stroke-width='1.5' fill='none'/>\n<text x='143' y='120' font-size='12' fill='#1A2332' text-anchor='middle'>V</text>\n<line x1='125' y1='60' x2='125' y2='115' stroke='#1A2332' stroke-width='1.5'/>\n<line x1='131' y1='115' x2='131' y2='115' stroke='#1A2332' stroke-width='1.5'/>\n<line x1='155' y1='115' x2='161' y2='115' stroke='#1A2332' stroke-width='1.5'/>\n<line x1='161' y1='60' x2='161' y2='115' stroke='#1A2332' stroke-width='1.5'/>\n<line x1='125' y1='115' x2='131' y2='115' stroke='#1A2332' stroke-width='1.5'/>\n<line x1='155' y1='115' x2='155' y2='115' stroke='#1A2332' stroke-width='1.5'/>\n<text x='100' y='192' font-size='13' fill='#0F766E' text-anchor='middle'>U = IR</text>\n<text x='210' y='192' font-size='13' fill='#0F766E' text-anchor='middle'>I = U/R</text>\n<text x='155' y='192' font-size='12' fill='#0F766E' text-anchor='middle'>R = U/I</text>"
  },
  {
    id: "kp-p9-13",
    subject: "physics",
    grade: "九年级全一册",
    chapter: "第四章 欧姆定律",
    name: "电阻的测量",
    definition: "用电压表测出电阻两端的电压 U，用电流表测出通过电阻的电流 I，再根据 R = U/I 算出电阻，这种方法叫做伏安法测电阻。实验原理就是欧姆定律。",
    intuition: "想知道\"路障\"有多难走，就同时量一下\"推力\"（电压）和\"车速\"（电流），一除就得到\"阻力\"（电阻）。多次测量取平均，可以减小误差。",
    formulas: [
      "R = \\frac{U}{I}",
      "\\bar{R} = \\frac{R_1 + R_2 + R_3}{3}"
    ],
    examples: [
      {
        title: "伏安法数据处理",
        problem: "用伏安法测某电阻，三次测得 U/I 分别为 5.0 V/0.50 A、5.5 V/0.54 A、4.5 V/0.46 A，求电阻的平均值。",
        steps: [
          "R₁ = 5.0 V ÷ 0.50 A = 10.0 Ω",
          "R₂ = 5.5 V ÷ 0.54 A ≈ 10.2 Ω，R₃ = 4.5 V ÷ 0.46 A ≈ 9.8 Ω",
          "R̄ = (10.0 + 10.2 + 9.8) ÷ 3 ≈ 10.0 Ω"
        ],
        answer: "电阻平均值约为 10.0 Ω。测电阻时多次测量取平均可以减小误差。"
      }
    ],
    mistakes: [
      "连接电路时开关未断开、滑动变阻器滑片未置于阻值最大处——闭合开关瞬间电流过大，损坏元件",
      "把多次测量的目的是\"探究规律\"（如测小灯泡功率）与\"求平均减小误差\"（测电阻）混淆"
    ],
    prerequisites: [
      "kp-p9-12"
    ],
    nexts: [
      "kp-p9-14"
    ]
  },
  {
    id: "kp-p9-14",
    subject: "physics",
    grade: "九年级全一册",
    chapter: "第四章 欧姆定律",
    name: "串并联电路中电阻的规律",
    definition: "串联电路的总电阻等于各分电阻之和，即 R串 = R₁ + R₂；并联电路总电阻的倒数等于各分电阻倒数之和。串联电路有分压作用（电压与电阻成正比），并联电路有分流作用（电流与电阻成反比）。",
    intuition: "串联像\"路障叠加\"：一条路上多加几个路障，越走越难（总电阻变大）。并联像\"多开几条车道\"：路越多越好走（总电阻变小，甚至比最小那条还小）。",
    formulas: [
      "R_{串} = R_1 + R_2",
      "\\frac{1}{R_{并}} = \\frac{1}{R_1} + \\frac{1}{R_2}",
      "R_{并} = \\frac{R_1 R_2}{R_1 + R_2} \\text{（两个电阻）}",
      "\\frac{U_1}{U_2} = \\frac{R_1}{R_2} \\text{（串联分压）}",
      "\\frac{I_1}{I_2} = \\frac{R_2}{R_1} \\text{（并联分流）}"
    ],
    examples: [
      {
        title: "串并联电阻计算",
        problem: "R₁ = 6 Ω 与 R₂ = 3 Ω 串联后的总电阻是多少？若改为并联，总电阻又是多少？",
        steps: [
          "串联：R串 = R₁ + R₂ = 6 Ω + 3 Ω = 9 Ω",
          "并联：1/R并 = 1/R₁ + 1/R₂ = 1/6 + 1/3 = 1/2",
          "所以 R并 = 2 Ω"
        ],
        answer: "串联总电阻 9 Ω；并联总电阻 2 Ω（比最小的 3 Ω 还小）。"
      }
    ],
    mistakes: [
      "把并联总电阻算成\"各电阻之和\"或认为它大于最小的支路电阻——并联总电阻一定小于任一支路电阻",
      "n 个阻值相同的电阻：串联总电阻是 nR，并联总电阻是 R/n，记混就错"
    ],
    prerequisites: [
      "kp-p9-12"
    ],
    nexts: [
      "kp-p9-15"
    ],
    figure: "<text x='90' y='30' font-size='12' fill='#1A2332' text-anchor='middle'>串联</text>\n<line x1='40' y1='55' x2='55' y2='55' stroke='#1A2332' stroke-width='1.5'/>\n<line x1='85' y1='55' x2='95' y2='55' stroke='#1A2332' stroke-width='1.5'/>\n<line x1='125' y1='55' x2='140' y2='55' stroke='#1A2332' stroke-width='1.5'/>\n<rect x='55' y='48' width='30' height='14' stroke='#1A2332' stroke-width='1.5' fill='none'/>\n<rect x='95' y='48' width='30' height='14' stroke='#1A2332' stroke-width='1.5' fill='none'/>\n<text x='70' y='40' font-size='11' fill='#1A2332' text-anchor='middle'>R₁</text>\n<text x='110' y='40' font-size='11' fill='#1A2332' text-anchor='middle'>R₂</text>\n<line x1='40' y1='55' x2='40' y2='125' stroke='#1A2332' stroke-width='1.5'/>\n<line x1='140' y1='55' x2='140' y2='125' stroke='#1A2332' stroke-width='1.5'/>\n<line x1='40' y1='125' x2='80' y2='125' stroke='#1A2332' stroke-width='1.5'/>\n<line x1='90' y1='125' x2='140' y2='125' stroke='#1A2332' stroke-width='1.5'/>\n<line x1='80' y1='118' x2='80' y2='132' stroke='#1A2332' stroke-width='1.5'/>\n<line x1='90' y1='121' x2='90' y2='129' stroke='#1A2332' stroke-width='1.5'/>\n<text x='90' y='150' font-size='12' fill='#0F766E' text-anchor='middle'>R串 = R₁ + R₂</text>\n<text x='240' y='30' font-size='12' fill='#1A2332' text-anchor='middle'>并联</text>\n<line x1='185' y1='55' x2='295' y2='55' stroke='#1A2332' stroke-width='1.5'/>\n<line x1='185' y1='55' x2='185' y2='125' stroke='#1A2332' stroke-width='1.5'/>\n<line x1='295' y1='55' x2='295' y2='125' stroke='#1A2332' stroke-width='1.5'/>\n<line x1='185' y1='125' x2='235' y2='125' stroke='#1A2332' stroke-width='1.5'/>\n<line x1='245' y1='125' x2='295' y2='125' stroke='#1A2332' stroke-width='1.5'/>\n<line x1='235' y1='118' x2='235' y2='132' stroke='#1A2332' stroke-width='1.5'/>\n<line x1='245' y1='121' x2='245' y2='129' stroke='#1A2332' stroke-width='1.5'/>\n<line x1='215' y1='55' x2='215' y2='125' stroke='#1A2332' stroke-width='1.5'/>\n<line x1='270' y1='55' x2='270' y2='125' stroke='#1A2332' stroke-width='1.5'/>\n<rect x='208' y='78' width='14' height='28' stroke='#1A2332' stroke-width='1.5' fill='none'/>\n<rect x='263' y='78' width='14' height='28' stroke='#1A2332' stroke-width='1.5' fill='none'/>\n<text x='198' y='96' font-size='11' fill='#1A2332' text-anchor='middle'>R₁</text>\n<text x='288' y='96' font-size='11' fill='#1A2332' text-anchor='middle'>R₂</text>\n<circle cx='215' cy='55' r='2.5' fill='#1A2332'/>\n<circle cx='270' cy='55' r='2.5' fill='#1A2332'/>\n<circle cx='215' cy='125' r='2.5' fill='#1A2332'/>\n<circle cx='270' cy='125' r='2.5' fill='#1A2332'/>\n<text x='240' y='150' font-size='12' fill='#0F766E' text-anchor='middle'>1/R并 = 1/R₁ + 1/R₂</text>\n<text x='160' y='175' font-size='10' fill='#0F766E' text-anchor='middle'>串联分压 U₁/U₂ = R₁/R₂</text>\n<text x='160' y='192' font-size='10' fill='#0F766E' text-anchor='middle'>并联分流 I₁/I₂ = R₂/R₁</text>"
  },
  {
    id: "kp-p9-15",
    subject: "physics",
    grade: "九年级全一册",
    chapter: "第五章 电功率",
    name: "电能和电功",
    definition: "电流所做的功叫做电功，电流做功的过程就是电能转化为其他形式能的过程，电功的多少等于消耗电能的多少。W = UIt。电能的单位是焦耳（J）和千瓦时（kW·h），1 kW·h = 3.6×10⁶ J。家庭用电多少由电能表测量。",
    intuition: "电功就是\"电流干的活\"：电流把电能变成光、热、机械能，干了多少活就消耗多少电能。电表上走的\"度\"就是 kW·h——一度电 = 1000 W 的用电器工作 1 小时消耗的电能。",
    formulas: [
      "W = UIt",
      "W = Pt",
      "1 \\ \\text{kW} \\cdot \\text{h} = 3.6 \\times 10^6 \\ \\text{J}"
    ],
    examples: [
      {
        title: "电能的计算",
        problem: "一盏 40 W 的灯泡正常工作 25 h，消耗多少电能？合多少焦耳？",
        steps: [
          "P = 40 W = 0.04 kW，t = 25 h",
          "W = Pt = 0.04 kW × 25 h = 1 kW·h",
          "换算：1 kW·h = 3.6×10⁶ J"
        ],
        answer: "消耗 1 kW·h 电能，合 3.6×10⁶ J。"
      }
    ],
    mistakes: [
      "kW·h 与 J 的换算出错：1 kW·h = 3.6×10⁶ J（不是 3.6×10⁵），因为 1 kW·h = 1000 W × 3600 s",
      "读电能表时把最后一位小数当成整数——电能表最后一位通常是红色框的小数位"
    ],
    prerequisites: [
      "kp-p9-14"
    ],
    nexts: [
      "kp-p9-16"
    ]
  },
  {
    id: "kp-p9-16",
    subject: "physics",
    grade: "九年级全一册",
    chapter: "第五章 电功率",
    name: "电功率",
    definition: "电功率表示电流做功的快慢，等于电功与完成这些功所用时间之比，P = W/t = UI。单位是瓦特（W）和千瓦（kW）。用电器在额定电压下的功率叫做额定功率，实际电压下的功率叫做实际功率。",
    intuition: "电功是\"总共干了多少活\"，电功率是\"干活的快慢\"。100 W 灯泡比 40 W 的\"干活快\"、更亮。额定功率是铭牌上的\"标称能力\"，实际功率要看实际电压——电压不足，灯就发蔫。",
    formulas: [
      "P = \\frac{W}{t} = UI",
      "P = I^2 R = \\frac{U^2}{R} \\text{（纯电阻电路）}",
      "1 \\ \\text{kW} = 10^3 \\ \\text{W}"
    ],
    examples: [
      {
        title: "额定功率与实际功率",
        problem: "标有\"220 V 100 W\"的灯泡接在 110 V 电路中，实际功率是多少（设电阻不变）？",
        steps: [
          "由额定值求电阻：R = U额²/P额 = (220 V)² ÷ 100 W = 484 Ω",
          "实际电压 110 V：P实 = U实²/R = (110 V)² ÷ 484 Ω = 25 W",
          "电压减半，功率变为原来的 1/4"
        ],
        answer: "实际功率为 25 W。可见实际功率随实际电压显著变化。"
      }
    ],
    mistakes: [
      "混淆额定功率与实际功率：额定功率是额定电压下的功率，实际功率随实际电压改变；灯泡亮度由实际功率决定",
      "乱用公式：P = UI 普遍适用；P = I²R 和 P = U²/R 只适用于纯电阻电路（电动机不能用 P = U²/R）"
    ],
    prerequisites: [
      "kp-p9-15"
    ],
    nexts: [
      "kp-p9-17"
    ]
  },
  {
    id: "kp-p9-17",
    subject: "physics",
    grade: "九年级全一册",
    chapter: "第五章 电功率",
    name: "测量小灯泡的电功率",
    definition: "实验原理是 P = UI：用电压表测小灯泡两端的电压 U，用电流表测通过小灯泡的电流 I，相乘得实际功率。需在低于额定电压、等于额定电压、高于额定电压三种情况下分别测量。",
    intuition: "给灯泡做\"体检\"：量一量它的\"工作压力\"（电压）和\"工作流量\"（电流），一乘就知道它的\"工作能力\"（功率）。在不同\"压力\"下测，看它何时最亮、是否安全。",
    formulas: [
      "P = UI"
    ],
    examples: [
      {
        title: "实验数据处理",
        problem: "测额定电压 2.5 V 的小灯泡：当 U = 2.5 V 时 I = 0.3 A；U = 2.0 V 时 I = 0.26 A。求两种情况下的功率。",
        steps: [
          "额定电压下：P额 = U额I = 2.5 V × 0.3 A = 0.75 W",
          "U = 2.0 V 时：P实 = 2.0 V × 0.26 A = 0.52 W",
          "实际电压低于额定电压时，实际功率小于额定功率，灯较暗"
        ],
        answer: "额定功率为 0.75 W；实际电压 2.0 V 时实际功率为 0.52 W。"
      }
    ],
    mistakes: [
      "把不同电压下测出的功率求平均——不同电压下功率本来就不同，求平均没有意义（测电阻才需要求平均）",
      "闭合开关前忘记调节滑动变阻器到阻值最大处，导致电流过大烧坏灯泡或电表"
    ],
    prerequisites: [
      "kp-p9-16"
    ],
    nexts: [
      "kp-p9-18"
    ]
  },
  {
    id: "kp-p9-18",
    subject: "physics",
    grade: "九年级全一册",
    chapter: "第五章 电功率",
    name: "焦耳定律",
    definition: "电流通过导体产生的热量，跟电流的二次方成正比，跟导体的电阻成正比，跟通电时间成正比，这就是焦耳定律：Q = I²Rt。电热器就是利用电流的热效应工作的。",
    intuition: "电流挤过电阻就像人挤过窄巷子，挤得越猛（电流越大）越热，巷子越窄（电阻越大）越热，挤得越久（时间越长）越热。注意电流是\"平方\"贡献——电流加倍，热量变四倍！",
    formulas: [
      "Q = I^2 R t",
      "Q = W = UIt \\text{（纯电阻电路）}",
      "Q = \\frac{U^2}{R} t \\text{（纯电阻电路）}"
    ],
    examples: [
      {
        title: "电热计算",
        problem: "一个 44 Ω 的电热器接在 220 V 电路中工作 5 min，产生多少热量？",
        steps: [
          "I = U/R = 220 V ÷ 44 Ω = 5 A",
          "t = 5 min = 300 s",
          "Q = I²Rt = (5 A)² × 44 Ω × 300 s = 3.3×10⁵ J"
        ],
        answer: "产生 3.3×10⁵ J 热量。也可用 Q = U²t/R = (220)² × 300 ÷ 44 直接算。"
      }
    ],
    mistakes: [
      "把 Q = UIt、Q = U²t/R 用在电动机等非纯电阻电路——只有 Q = I²Rt 普遍适用，其余两个仅限纯电阻（此时电功全部转化为电热）",
      "混淆电功与电热：电动机工作时 W > Q（电能大部分转为机械能），电热器中 W = Q"
    ],
    prerequisites: [
      "kp-p9-16"
    ],
    nexts: [
      "kp-p9-19"
    ]
  },
  {
    id: "kp-p9-19",
    subject: "physics",
    grade: "九年级全一册",
    chapter: "第六章 生活用电",
    name: "家庭电路",
    definition: "家庭电路由进户线（火线和零线）、电能表、总开关、保险装置、用电器、插座等组成。火线与零线之间的电压为 220 V。各用电器和插座之间都是并联，开关要接在火线与用电器之间。",
    intuition: "家庭电路像\"供水系统\"：火线是进水管（带电），零线是回水管，地线是保险绳。电能表负责\"记账\"，总开关控制全屋，保险丝在出事时\"自我牺牲\"断电。开关要装在\"进水管\"一侧才安全。",
    formulas: [
      "U_{火零} = 220 \\ \\text{V}"
    ],
    examples: [
      {
        title: "家庭电路连接原则",
        problem: "螺口灯泡接入家庭电路时，开关和螺旋套应该怎么接？",
        steps: [
          "开关必须接在火线与灯泡之间——断开开关后灯座不带电，换灯泡安全",
          "火线先接开关，再接灯泡顶端的金属点",
          "零线直接接螺旋套（螺旋套容易被碰到，接零线才安全）"
        ],
        answer: "开关接火线与灯泡之间，螺旋套接零线。三孔插座接法：\"左零右火上接地\"。"
      }
    ],
    mistakes: [
      "把开关接在零线上——断开后灯座仍与火线相连，换灯泡有触电危险",
      "螺口灯泡的螺旋套接了火线——螺旋套外露易接触，必须接零线"
    ],
    prerequisites: [
      "kp-p9-18"
    ],
    nexts: [
      "kp-p9-20"
    ]
  },
  {
    id: "kp-p9-20",
    subject: "physics",
    grade: "九年级全一册",
    chapter: "第六章 生活用电",
    name: "家庭电路电流过大的原因",
    definition: "家庭电路中电流过大的原因有两个：一是短路（电流不经过用电器直接从火线流向零线），二是用电器总功率过大（过载）。保险丝由电阻率大、熔点低的铅锑合金制成，电流过大时发热熔断，切断电路起保护作用。",
    intuition: "电流过大像\"水管爆掉\"：要么有人开了条捷径（短路），水全涌过去；要么同时开太多水龙头（总功率过大），水管扛不住。保险丝是\"保险片\"——先熔断牺牲自己，保住整个电路。",
    formulas: [
      "I = \\frac{P_{总}}{U}"
    ],
    examples: [
      {
        title: "计算家庭电路总电流",
        problem: "家庭电路电压 220 V，现有\"220 V 2200 W\"的空调和\"220 V 1100 W\"的电热水器同时工作，干路电流是多少？",
        steps: [
          "总功率 P = 2200 W + 1100 W = 3300 W",
          "由 P = UI 得 I = P/U",
          "I = 3300 W ÷ 220 V = 15 A"
        ],
        answer: "干路电流为 15 A。若超过电能表或导线允许的最大电流，就会过载。"
      }
    ],
    mistakes: [
      "用铜丝、铁丝代替保险丝——它们熔点高，电流过大时不会熔断，失去保护作用",
      "把短路和\"断路\"弄混：短路是电流过大（火零直接连通），断路是电路断开无电流"
    ],
    prerequisites: [
      "kp-p9-19"
    ],
    nexts: [
      "kp-p9-21"
    ]
  },
  {
    id: "kp-p9-21",
    subject: "physics",
    grade: "九年级全一册",
    chapter: "第六章 生活用电",
    name: "安全用电",
    definition: "安全用电原则：不接触低压带电体，不靠近高压带电体。触电是人体直接或间接与火线连通并与零线（或大地）形成通路，有较大电流通过人体。有金属外壳的用电器必须接地，可使用漏电保护器、空气开关等保护装置。",
    intuition: "电像\"看不见的暗河\"：火线是带电的河岸。人不能同时碰到火线和零线（或地）——那等于下水形成回路，电流穿过人体。湿手电阻更小、更危险，所以湿手别碰开关插座。",
    formulas: [],
    examples: [
      {
        title: "安全用电判断",
        problem: "判断下列做法是否安全：①湿手插插头 ②在高压线旁放风筝 ③有金属外壳的电器接地 ④发现有人触电立即用手拉开",
        steps: [
          "①湿手插插头、②在高压线旁放风筝：都容易触电 → 不安全",
          "③金属外壳的电器接地，漏电时电流导入大地 → 安全",
          "④直接拉触电者，救助者也会触电 → 应先断电源或用绝缘体挑开电线"
        ],
        answer: "③是安全做法；①②④都危险。有人触电应先切断电源或用干燥绝缘物使其脱离电源。"
      }
    ],
    mistakes: [
      "把\"不接触低压带电体\"理解成\"低压电不危险\"——家庭电路 220 V 足以致命，安全电压不高于 36 V",
      "有人触电时直接用手去拉——救助者会一起触电，必须先断电或用绝缘物体使其脱离"
    ],
    prerequisites: [
      "kp-p9-20"
    ],
    nexts: [
      "kp-p9-22"
    ]
  },
  {
    id: "kp-p9-22",
    subject: "physics",
    grade: "九年级全一册",
    chapter: "第七章 电与磁",
    name: "磁现象磁场",
    definition: "磁体具有磁性，磁性最强的两端叫磁极（N 极和 S 极）。同名磁极相互排斥，异名磁极相互吸引。磁体周围存在磁场，磁场对放入其中的磁体有力的作用。磁感线是用来形象描述磁场的假想曲线，在磁体外部从 N 极出发回到 S 极。",
    intuition: "磁场像\"看不见的力场\"：磁体周围有一种特殊物质，别的磁体一进入就受力。磁感线是\"等高线图\"——线密的地方磁场强，线疏的地方弱。它并不真实存在，只是画出来帮忙理解的。",
    formulas: [],
    examples: [
      {
        title: "磁极与磁感线",
        problem: "在条形磁体外部，磁感线的方向是怎样的？小磁针静止时 N 极指向哪里？",
        steps: [
          "磁体外部磁感线从 N 极出发，回到 S 极",
          "磁感线上某点的切线方向就是该点磁场方向",
          "小磁针静止时 N 极所指方向与该点磁场方向一致"
        ],
        answer: "磁体外部磁感线由 N 极指向 S 极；小磁针 N 极指向该点磁场方向（即磁感线切线方向）。"
      }
    ],
    mistakes: [
      "把磁感线当成真实存在的线——磁感线是人为引入的假想曲线，实际并不存在",
      "认为磁感线相交——磁感线互不相交，任一点磁场方向唯一"
    ],
    prerequisites: [
      "kp-p9-21"
    ],
    nexts: [
      "kp-p9-23"
    ]
  },
  {
    id: "kp-p9-23",
    subject: "physics",
    grade: "九年级全一册",
    chapter: "第七章 电与磁",
    name: "电生磁",
    definition: "通电导体周围存在磁场（奥斯特实验），电流的磁场方向与电流方向有关。通电螺线管外部的磁场与条形磁体相似，用安培定则（右手螺旋定则）判断：右手握住螺线管，四指指向电流方向，大拇指所指那端就是 N 极。",
    intuition: "奥斯特把导线放在小磁针上方，一通电磁针就偏转——\"电能生磁\"！通电螺线管像一根条形磁铁：右手握住它，四指顺着电流方向弯，大拇指指的就是它的 N 极。",
    formulas: [],
    examples: [
      {
        title: "安培定则判断磁极",
        problem: "通电螺线管的电流从左端流入、右端流出（沿线圈正面看电流方向向上），用安培定则判断它的磁极。",
        steps: [
          "右手握住螺线管，四指弯曲方向与电流方向一致（正面电流向上，四指由左向右绕）",
          "大拇指指向左端",
          "所以左端是 N 极，右端是 S 极"
        ],
        answer: "左端为 N 极，右端为 S 极。若改变电流方向，磁极对调。"
      }
    ],
    mistakes: [
      "安培定则用成左手——必须用右手：四指跟电流方向一致，大拇指指 N 极",
      "认为通电螺线管的磁极与电流大小有关——磁极方向只由电流方向决定，电流大小影响磁性强弱"
    ],
    prerequisites: [
      "kp-p9-22"
    ],
    nexts: [
      "kp-p9-24"
    ]
  },
  {
    id: "kp-p9-24",
    subject: "physics",
    grade: "九年级全一册",
    chapter: "第七章 电与磁",
    name: "电磁铁电磁继电器",
    definition: "电磁铁是插入铁芯的通电螺线管，其磁性有无由电流通断控制，磁性强弱与电流大小、线圈匝数有关。电磁继电器利用电磁铁控制工作电路的通断，实现低压弱电控制高压强电，还可实现自动控制和远距离控制。",
    intuition: "电磁铁是\"通电才吸的磁铁\"：开关一合就吸，一断就松，磁性大小还能调。电磁继电器是\"电控开关\"——用小电流的控制电路指挥大电流的工作电路，像用手指按按钮操控起重机。",
    formulas: [],
    examples: [
      {
        title: "电磁继电器工作分析",
        problem: "电磁继电器的控制电路断开时，工作电路处于什么状态？为什么？",
        steps: [
          "控制电路断开 → 电磁铁无电流 → 磁性消失",
          "衔铁被弹簧拉起，与下方触点分离",
          "工作电路断开，用电器停止工作"
        ],
        answer: "工作电路断开。电磁铁失去磁性，衔铁弹回，工作电路触点分离。"
      }
    ],
    mistakes: [
      "认为电磁铁磁性不可调节——实际上电流越大、匝数越多，磁性越强；插铁芯也会大大增强磁性",
      "把电磁继电器的\"控制电路\"和\"工作电路\"混为一谈——控制电路是低压弱电，工作电路是高压强电，二者通过电磁铁联动"
    ],
    prerequisites: [
      "kp-p9-23"
    ],
    nexts: [
      "kp-p9-25"
    ]
  },
  {
    id: "kp-p9-25",
    subject: "physics",
    grade: "九年级全一册",
    chapter: "第七章 电与磁",
    name: "电动机",
    definition: "电动机利用通电线圈在磁场中受力转动的原理制成，工作时把电能转化为机械能。直流电动机的换向器能在线圈刚转过平衡位置时自动改变线圈中的电流方向，使线圈持续转动下去。",
    intuition: "电动机原理：\"通电的线圈在磁场里被推着转\"。但线圈转过平衡位置后会\"往回摆\"，换向器像自动打方向盘——刚转过头就把电流反向，让它一直朝同一个方向转。",
    formulas: [],
    examples: [
      {
        title: "电动机与换向器",
        problem: "直流电动机中换向器的作用是什么？没有它会怎样？",
        steps: [
          "线圈转过平衡位置时，受力方向会阻碍继续转动",
          "换向器自动改变线圈中的电流方向",
          "受力方向随之改变，线圈继续沿同一方向转动"
        ],
        answer: "换向器在线圈刚转过平衡位置时改变电流方向，使线圈持续转动。没有它，线圈会在平衡位置附近摆动几下就停下。"
      }
    ],
    mistakes: [
      "把电动机原理记成\"电磁感应\"——那是发电机；电动机原理是通电导体（线圈）在磁场中受力运动",
      "认为换向器改变的是磁场方向——它改变的是线圈中的电流方向"
    ],
    prerequisites: [
      "kp-p9-24"
    ],
    nexts: [
      "kp-p9-26"
    ]
  },
  {
    id: "kp-p9-26",
    subject: "physics",
    grade: "九年级全一册",
    chapter: "第七章 电与磁",
    name: "磁生电",
    definition: "闭合电路的一部分导体在磁场中做切割磁感线运动时，导体中会产生感应电流，这种现象叫做电磁感应，由法拉第发现。发电机就是利用电磁感应原理制成的，工作时把机械能转化为电能。",
    intuition: "磁也能生电，但必须\"动起来\"：闭合电路的一部分导体切割磁感线，才会有感应电流。发电机就是\"转圈发电\"的机器——线圈在磁场里转，切割磁感线，电就源源不断出来了。",
    formulas: [],
    examples: [
      {
        title: "产生感应电流的条件",
        problem: "判断下列情况能否产生感应电流：①闭合电路的一部分导体在磁场中静止 ②断开的导体切割磁感线 ③闭合电路的一部分导体沿着磁感线方向运动",
        steps: [
          "产生感应电流需同时满足：电路闭合 + 一部分导体做切割磁感线运动",
          "①静止：不切割 → 无电流",
          "②电路断开：不闭合 → 无电流；③沿磁感线运动：不切割 → 无电流"
        ],
        answer: "三种情况都不能产生感应电流。必须同时满足\"闭合电路\"和\"切割磁感线运动\"两个条件。"
      }
    ],
    mistakes: [
      "只记住\"切割磁感线\"而忘掉\"闭合电路\"——两个条件缺一不可，断路时不会产生感应电流",
      "认为导体沿磁感线方向运动也能产生感应电流——必须\"切割\"，平行于磁感线运动不切割"
    ],
    prerequisites: [
      "kp-p9-25"
    ],
    nexts: [
      "kp-p9-27"
    ]
  },
  {
    id: "kp-p9-27",
    subject: "physics",
    grade: "九年级全一册",
    chapter: "第八章 信息能源与可持续发展",
    name: "信息的传递",
    definition: "电磁波可以在真空中传播，其传播速度等于光速 c = 3×10⁸ m/s。波速、波长、频率的关系为 c = λf。电磁波的家族包括无线电波、微波、红外线、可见光、紫外线、X 射线、γ 射线等，现代通信利用电磁波传递信息。",
    intuition: "手机、WiFi、广播、电视都是\"骑着电磁波跑\"的信号。电磁波不需要空气帮忙，太空里也能传——光本身就是一种电磁波，所以它跑得跟光一样快（本来就是光）。",
    formulas: [
      "c = \\lambda f",
      "c = 3 \\times 10^8 \\ \\text{m/s}"
    ],
    examples: [
      {
        title: "电磁波的波长与频率",
        problem: "某电磁波的频率为 6×10⁷ Hz，求它的波长（真空中）。",
        steps: [
          "真空中波速 c = 3×10⁸ m/s",
          "由 c = λf 得 λ = c/f",
          "λ = 3×10⁸ m/s ÷ 6×10⁷ Hz = 5 m"
        ],
        answer: "该电磁波的波长为 5 m。"
      }
    ],
    mistakes: [
      "认为电磁波传播需要介质——电磁波可以在真空中传播（声音才需要介质），所以太空通信靠电磁波",
      "把 c = λf 中的单位搞混：波速用 m/s、波长用 m、频率用 Hz，换算 MHz 等单位时出错"
    ],
    prerequisites: [
      "kp-p9-26"
    ],
    nexts: [
      "kp-p9-28"
    ]
  },
  {
    id: "kp-p9-28",
    subject: "physics",
    grade: "九年级全一册",
    chapter: "第八章 信息能源与可持续发展",
    name: "能源家族",
    definition: "能源按获取方式可分为一次能源（直接来自自然界，如煤、石油、太阳能、风能）和二次能源（由一次能源加工转换而来，如电能）。按能否在短期内从自然界得到补充，又分为可再生能源和不可再生能源。",
    intuition: "一次能源是\"地里现长的\"（煤、石油、太阳能），二次能源是\"加工出来的\"（电能）。可再生像\"利息\"（太阳、风、水），年年有；不可再生像\"老本\"（煤、石油、天然气），用一点少一点。",
    formulas: [],
    examples: [
      {
        title: "能源分类",
        problem: "把下列能源分类：煤、电能、太阳能、石油、风能、天然气。哪些是一次能源？哪些是不可再生能源？",
        steps: [
          "一次能源：煤、太阳能、石油、风能、天然气（直接来自自然界）",
          "二次能源：电能（由其他能源转换而来）",
          "不可再生能源：煤、石油、天然气（化石能源，短期内无法再生）"
        ],
        answer: "一次能源：煤、太阳能、石油、风能、天然气；二次能源：电能。不可再生：煤、石油、天然气。"
      }
    ],
    mistakes: [
      "把电能当成一次能源——电能是由煤、水能、核能等转换来的，属于二次能源",
      "认为核能是可再生能源——核燃料（铀矿）在地球上的储量有限，属于不可再生能源"
    ],
    prerequisites: [
      "kp-p9-27"
    ],
    nexts: [
      "kp-p9-29"
    ]
  },
  {
    id: "kp-p9-29",
    subject: "physics",
    grade: "九年级全一册",
    chapter: "第八章 信息能源与可持续发展",
    name: "核能与太阳能",
    definition: "核能是原子核分裂（裂变）或聚合（聚变）时释放出的巨大能量。核电站利用可控链式裂变反应发电。太阳能来自太阳内部持续发生的核聚变，是清洁、可再生的新能源。",
    intuition: "核能是\"掰开或捏合原子核\"放出的巨能：裂变像把大积木掰碎（原子弹、核电站），聚变像把小球用力捏成大球（太阳发光、氢弹）。太阳就是个巨大的核聚变炉，我们晒到的阳光是它\"快递\"来的能量。",
    formulas: [],
    examples: [
      {
        title: "裂变与聚变的判断",
        problem: "核电站、原子弹、太阳、氢弹分别利用或发生的是哪种核反应？",
        steps: [
          "核电站：可控核裂变（链式反应被控制）；原子弹：不可控核裂变（瞬间释放）",
          "太阳：核聚变（氢核聚合成氦核）；氢弹：不可控核聚变",
          "目前人类能和平利用的是可控裂变（核电站），可控聚变仍在研究中"
        ],
        answer: "核电站和原子弹利用核裂变（前者可控、后者不可控）；太阳和氢弹利用核聚变。"
      }
    ],
    mistakes: [
      "认为核电站利用核聚变——目前核电站利用的是可控核裂变；核聚变（如太阳）目前还不可控（\"人造太阳\"仍在研究）",
      "把核能当成可再生能源——核燃料是矿产资源，储量有限，属于不可再生能源"
    ],
    prerequisites: [
      "kp-p9-28"
    ],
    nexts: [
      "kp-p9-30"
    ]
  },
  {
    id: "kp-p9-30",
    subject: "physics",
    grade: "九年级全一册",
    chapter: "第八章 信息能源与可持续发展",
    name: "可持续发展",
    definition: "可持续发展是指既满足当代人的需求，又不损害后代人满足其需求的能力的发展。核心是合理利用能源、保护环境、大力开发新能源，实现经济、社会与环境的协调发展。",
    intuition: "可持续发展像\"过日子的智慧\"：不能把老本（化石能源）全花光、把家里弄脏（环境污染）。要开源（开发太阳能、风能等新能源）节流（提高能源利用率），让子孙后代也有资源可用。",
    formulas: [],
    examples: [
      {
        title: "节能与新能源开发",
        problem: "列举两种提高能源利用率的做法和两种正在开发的新能源。",
        steps: [
          "提高利用率：使用节能电器、改进工业设备提高燃烧效率、余热回收",
          "开发新能源：太阳能、风能、地热能、潮汐能、核聚变能",
          "同时要减少污染：如用清洁能源替代燃煤"
        ],
        answer: "节能做法：使用节能灯具、提高锅炉效率等；新能源：太阳能、风能（也可答地热能、潮汐能）。"
      }
    ],
    mistakes: [
      "认为\"能源危机\"是因为能量不守恒——能量总量守恒，但可利用的优质能源在减少、利用后退化为难利用的内能",
      "把核能、太阳能当成\"绝对清洁无污染\"——核电站有核废料问题，太阳能板生产也有环境成本，只是相对更清洁"
    ],
    prerequisites: [
      "kp-p9-29"
    ],
    nexts: []
  }
]

export const questions: Question[] = [
  {
    id: "q-p9-1",
    knowledgePointId: "kp-p9-1",
    subject: "physics",
    difficulty: "basic",
    stem: "下列现象中，能说明分子在永不停息地做无规则运动的是（　）",
    options: [
      "黄沙漫天",
      "尘土飞扬",
      "花香四溢",
      "雪花飘飘"
    ],
    answerIndex: 2,
    explanation: "花香四溢是香气分子扩散到空气中，属于分子的无规则运动。尘土、雪花、黄沙都是肉眼可见的宏观物体，它们的运动是机械运动，不是分子运动。",
    errorTypeHint: "concept"
  },
  {
    id: "q-p9-2",
    knowledgePointId: "kp-p9-1",
    subject: "physics",
    difficulty: "basic",
    stem: "把一滴红墨水分别滴入等质量的热水和冷水中，热水变色更快。这个现象说明（　）",
    options: [
      "墨水在热水中溶解得更多",
      "热水的质量小",
      "温度越高，分子热运动越剧烈",
      "冷水中的分子不运动"
    ],
    answerIndex: 2,
    explanation: "扩散快慢反映分子运动的剧烈程度。温度越高，分子热运动越剧烈，扩散越快。任何温度下分子都在运动，冷水变色慢不是因为不运动。",
    errorTypeHint: "concept"
  },
  {
    id: "q-p9-3",
    knowledgePointId: "kp-p9-1",
    subject: "physics",
    difficulty: "advanced",
    stem: "关于布朗运动，下列说法正确的是（　）",
    options: [
      "布朗运动可以用肉眼直接观察到",
      "温度越高，布朗运动越不明显",
      "布朗运动就是液体分子的运动",
      "布朗运动是悬浮固体小颗粒的运动，反映了液体分子的无规则运动"
    ],
    answerIndex: 3,
    explanation: "布朗运动是悬浮在液体（或气体）中的固体小颗粒（如花粉颗粒）的无规则运动，它间接反映了液体分子的无规则运动。温度越高布朗运动越明显；颗粒很小，需显微镜观察。",
    errorTypeHint: "concept"
  },
  {
    id: "q-p9-4",
    knowledgePointId: "kp-p9-1",
    subject: "physics",
    difficulty: "basic",
    stem: "下列现象不能说明分子间存在引力的是（　）",
    options: [
      "两块铅柱压紧后能粘在一起",
      "固体很难被拉断",
      "磁体能够吸引铁钉",
      "滴在玻璃板上的水聚成小水珠"
    ],
    answerIndex: 2,
    explanation: "磁体吸引铁钉是磁场力（磁力），不是分子间的引力。铅柱压紧后粘合、固体很难被拉断，都直接体现分子间存在引力；水聚成小水珠是表面张力，其本质也是水分子之间的引力。",
    errorTypeHint: "concept"
  },
  {
    id: "q-p9-5",
    knowledgePointId: "kp-p9-1",
    subject: "physics",
    difficulty: "basic",
    stem: "固体和液体很难被压缩，说明分子间存在（　）",
    options: [
      "间隙",
      "引力和斥力同时存在",
      "斥力",
      "引力"
    ],
    answerIndex: 2,
    explanation: "压缩时分子间距离减小，斥力迅速增大并起主导作用，所以很难被压缩。分子间同时存在引力和斥力，但\"难压缩\"这一现象直接体现的是斥力。",
    errorTypeHint: "concept"
  },
  {
    id: "q-p9-6",
    knowledgePointId: "kp-p9-1",
    subject: "physics",
    difficulty: "advanced",
    stem: "下列关于分子动理论的说法中，正确的是（　）",
    options: [
      "扩散现象只能发生在气体之间",
      "物体的温度越高，分子运动越剧烈",
      "0°C 的物体分子不运动",
      "分子间只存在引力"
    ],
    answerIndex: 1,
    explanation: "温度是分子热运动剧烈程度的标志，温度越高分子运动越剧烈。0°C 时分子仍在运动；分子间引力和斥力同时存在；扩散在气体、液体、固体之间都能发生（如煤堆渗进墙角）。",
    errorTypeHint: "concept"
  },
  {
    id: "q-p9-7",
    knowledgePointId: "kp-p9-1",
    subject: "physics",
    difficulty: "challenge",
    stem: "长期堆放煤的墙角，墙壁内部会变黑。对这个现象的解释正确的是（　）",
    options: [
      "煤的颜色沾到了墙上",
      "煤的分子在做无规则运动，扩散进入了墙壁",
      "墙壁的分子运动到了煤里",
      "煤被风刮进了墙壁的缝隙"
    ],
    answerIndex: 1,
    explanation: "这是固体扩散现象：煤的分子做无规则运动，逐渐进入墙壁内部，使墙壁变黑。扩散是分子层面的运动，与风、缝隙无关，也不是简单的\"沾色\"。",
    errorTypeHint: "concept"
  },
  {
    id: "q-p9-8",
    knowledgePointId: "kp-p9-1",
    subject: "physics",
    difficulty: "advanced",
    stem: "把干净的铅块和金块紧压在一起，几年后发现它们互相渗入对方 1 mm 左右。这个现象说明（　）",
    options: [
      "温度升高导致金属熔化",
      "重力使两种金属互相渗透",
      "铅和金发生了化学反应",
      "分子之间有间隙，且分子在做无规则运动"
    ],
    answerIndex: 3,
    explanation: "这是固体扩散现象，说明分子之间存在间隙，且分子在永不停息地做无规则运动。常温下就能缓慢进行，与化学反应、重力、熔化无关。",
    errorTypeHint: "concept"
  },
  {
    id: "q-p9-9",
    knowledgePointId: "kp-p9-2",
    subject: "physics",
    difficulty: "basic",
    stem: "关于物体的内能，下列说法正确的是（　）",
    options: [
      "静止的物体没有内能",
      "温度高的物体内能一定大",
      "0°C 的冰没有内能",
      "一切物体都有内能"
    ],
    answerIndex: 3,
    explanation: "一切物体的分子都在永不停息地做无规则运动，因此一切物体都有内能，0°C 的冰也有内能。内能还与质量、状态有关，不能只看温度。",
    errorTypeHint: "concept"
  },
  {
    id: "q-p9-10",
    knowledgePointId: "kp-p9-2",
    subject: "physics",
    difficulty: "basic",
    stem: "下列事例中，通过做功改变物体内能的是（　）",
    options: [
      "用暖气片取暖",
      "晒太阳感到暖和",
      "用热水袋取暖",
      "搓手使手变暖"
    ],
    answerIndex: 3,
    explanation: "搓手时克服摩擦做功，机械能转化为内能，手的温度升高。热水袋、太阳、暖气片都是通过热传递（温度差）改变内能，属于热量转移。",
    errorTypeHint: "concept"
  },
  {
    id: "q-p9-11",
    knowledgePointId: "kp-p9-2",
    subject: "physics",
    difficulty: "basic",
    stem: "热传递的条件是（　）",
    options: [
      "两个物体比热容不同",
      "两个物体温度不同",
      "两个物体内能不同",
      "两个物体质量不同"
    ],
    answerIndex: 1,
    explanation: "热传递只能在存在温度差的物体之间（或同一物体的不同部分之间）进行，热量从高温物体传向低温物体，直到温度相同。内能大的物体温度不一定高。",
    errorTypeHint: "concept"
  },
  {
    id: "q-p9-12",
    knowledgePointId: "kp-p9-2",
    subject: "physics",
    difficulty: "advanced",
    stem: "一个物体的温度升高，则（　）",
    options: [
      "它的热量增加",
      "它的内能增加",
      "它一定吸收了热量",
      "它的机械能增加"
    ],
    answerIndex: 1,
    explanation: "温度升高，分子热运动加剧，分子动能增大，内能增加。热量是过程量，不能说\"含有热量\"；改变内能可以是做功或热传递，不一定是吸热；内能与机械能是两回事。",
    errorTypeHint: "concept"
  },
  {
    id: "q-p9-13",
    knowledgePointId: "kp-p9-2",
    subject: "physics",
    difficulty: "advanced",
    stem: "下列关于内能的说法中，正确的是（　）",
    options: [
      "内能只与温度有关",
      "内能大的物体温度一定高",
      "温度高的物体内能一定大",
      "内能是物体内所有分子动能和分子势能的总和"
    ],
    answerIndex: 3,
    explanation: "内能是所有分子热运动动能与分子势能的总和，与温度、质量、状态都有关。内能大的物体（如一大桶冷水）温度可能比一小杯热水低。",
    errorTypeHint: "concept"
  },
  {
    id: "q-p9-14",
    knowledgePointId: "kp-p9-2",
    subject: "physics",
    difficulty: "challenge",
    stem: "用打气筒给自行车打气，筒壁会发热。主要原因是（　）",
    options: [
      "空气的热传递使筒壁升温",
      "压缩空气做功，空气内能增大",
      "筒壁吸收了太阳的热量",
      "活塞与筒壁摩擦生热"
    ],
    answerIndex: 1,
    explanation: "打气时活塞压缩空气做功，空气内能增大、温度升高，热传递给筒壁使筒壁发热（这是主要原因）。虽然也有摩擦，但实验表明压缩做功是主因。",
    errorTypeHint: "concept"
  },
  {
    id: "q-p9-15",
    knowledgePointId: "kp-p9-2",
    subject: "physics",
    difficulty: "challenge",
    stem: "下列过程中，属于内能转化为机械能的是（　）",
    options: [
      "热水慢慢变凉",
      "水壶盖被蒸汽顶起",
      "用砂轮磨刀时刀发热",
      "压缩气体使气体内能增大"
    ],
    answerIndex: 1,
    explanation: "蒸汽顶起壶盖是气体膨胀对外做功，内能转化为机械能。压缩气体是机械能→内能；砂轮磨刀是机械能→内能；热水变凉是内能的转移（热传递）。",
    errorTypeHint: "concept"
  },
  {
    id: "q-p9-16",
    knowledgePointId: "kp-p9-2",
    subject: "physics",
    difficulty: "advanced",
    stem: "做功和热传递在改变物体的内能上是等效的。下列事例中属于热传递改变内能的是（　）",
    options: [
      "流星进入大气层燃烧发光",
      "钻木取火",
      "冬天对手哈气取暖",
      "锯木头时锯条发热"
    ],
    answerIndex: 2,
    explanation: "哈气取暖是口中高温水蒸气把热量传给手，属于热传递。锯木头、钻木取火、流星燃烧都是做功（摩擦或压缩）使内能增大。",
    errorTypeHint: "concept"
  },
  {
    id: "q-p9-17",
    knowledgePointId: "kp-p9-3",
    subject: "physics",
    difficulty: "basic",
    stem: "关于比热容，下列说法正确的是（　）",
    options: [
      "比热容与物体的质量有关",
      "比热容是物质的一种属性，与质量、吸热多少无关",
      "比热容的单位是 J/kg",
      "比热容大的物质吸收的热量一定多"
    ],
    answerIndex: 1,
    explanation: "比热容是物质本身的属性，只与物质种类和状态有关。单位是 J/(kg·°C)。吸收的热量还与质量、温度变化有关，不能只看比热容。",
    errorTypeHint: "concept"
  },
  {
    id: "q-p9-18",
    knowledgePointId: "kp-p9-3",
    subject: "physics",
    difficulty: "basic",
    stem: "水的比热容较大，下列事例中与此特性无关的是（　）",
    options: [
      "沿海地区昼夜温差比内陆小",
      "汽车发动机用水做冷却剂",
      "冬天暖气片里用水供暖",
      "水结冰后体积变大"
    ],
    answerIndex: 3,
    explanation: "水比热容大：吸热多而升温慢，故适合做冷却剂、供暖介质，也能调节气温。水结冰体积变大是水的反常膨胀特性，与比热容无关。",
    errorTypeHint: "concept"
  },
  {
    id: "q-p9-19",
    knowledgePointId: "kp-p9-3",
    subject: "physics",
    difficulty: "basic",
    stem: "质量为 1 kg 的水温度升高 20°C，吸收的热量是（　）[c水 = 4.2×10³ J/(kg·°C)]",
    options: [
      "4.2×10⁴ J",
      "8.4×10⁴ J",
      "8.4×10³ J",
      "2.1×10⁴ J"
    ],
    answerIndex: 1,
    explanation: "Q吸 = cmΔt = 4.2×10³ J/(kg·°C) × 1 kg × 20°C = 8.4×10⁴ J。",
    errorTypeHint: "calculation"
  },
  {
    id: "q-p9-20",
    knowledgePointId: "kp-p9-3",
    subject: "physics",
    difficulty: "advanced",
    stem: "质量相等的水和煤油，吸收相同的热量后（　）[c水 > c煤油]",
    options: [
      "两者温度升高一样多",
      "无法判断",
      "水的温度升高得多",
      "煤油的温度升高得多"
    ],
    answerIndex: 3,
    explanation: "由 Q = cmΔt 得 Δt = Q/(cm)。Q、m 相同，c 越大 Δt 越小。水的比热容大，升温少；煤油比热容小，升温多。",
    errorTypeHint: "calculation"
  },
  {
    id: "q-p9-21",
    knowledgePointId: "kp-p9-3",
    subject: "physics",
    difficulty: "advanced",
    stem: "质量为 2 kg 的某物质，温度从 30°C 降低到 10°C，放出 1.6×10⁴ J 的热量。该物质的比热容是（　）",
    options: [
      "4.0×10² J/(kg·°C)",
      "2.0×10² J/(kg·°C)",
      "1.6×10³ J/(kg·°C)",
      "8.0×10² J/(kg·°C)"
    ],
    answerIndex: 0,
    explanation: "Δt = 30°C − 10°C = 20°C，Q放 = cmΔt，故 c = Q放/(mΔt) = 1.6×10⁴ J ÷ (2 kg × 20°C) = 400 J/(kg·°C) = 4.0×10² J/(kg·°C)。",
    errorTypeHint: "calculation"
  },
  {
    id: "q-p9-22",
    knowledgePointId: "kp-p9-3",
    subject: "physics",
    difficulty: "challenge",
    stem: "质量相等的甲、乙两金属块，初温相同。甲的比热容是乙的 2 倍，让它们吸收相同的热量后相互接触，则（　）",
    options: [
      "热量从甲传向乙",
      "不发生热传递",
      "无法判断",
      "热量从乙传向甲"
    ],
    answerIndex: 3,
    explanation: "由 Δt = Q/(cm)，Q、m 相同，c甲 = 2c乙，则 Δt甲 = Δt乙/2，即乙升温多、末温高。接触时热量从高温（乙）传向低温（甲）。",
    errorTypeHint: "calculation"
  },
  {
    id: "q-p9-23",
    knowledgePointId: "kp-p9-3",
    subject: "physics",
    difficulty: "challenge",
    stem: "冷水质量为 m₁、温度 t₁，热水质量为 m₂、温度 t₂（t₂ > t₁），混合后不计热损失，共同温度为（　）",
    options: [
      "(m₂t₂ − m₁t₁)/(m₁ + m₂)",
      "(m₁t₂ + m₂t₁)/(m₁ + m₂)",
      "(m₁t₁ + m₂t₂)/(m₁ + m₂)",
      "(t₁ + t₂)/2"
    ],
    answerIndex: 2,
    explanation: "不计热损失时 Q吸 = Q放，同种液体 c 相同，c m₁(t − t₁) = c m₂(t₂ − t)，解得 t = (m₁t₁ + m₂t₂)/(m₁ + m₂)。只有 m₁ = m₂ 时才是 (t₁ + t₂)/2。",
    errorTypeHint: "calculation"
  },
  {
    id: "q-p9-24",
    knowledgePointId: "kp-p9-3",
    subject: "physics",
    difficulty: "advanced",
    stem: "关于公式 c = Q/(mΔt)，下列理解正确的是（　）",
    options: [
      "比热容与质量成反比",
      "比热容可以用 Q/(mΔt) 计算，但它不随 Q、m、Δt 改变",
      "比热容与温度变化成反比",
      "比热容与吸收的热量成正比"
    ],
    answerIndex: 1,
    explanation: "c = Q/(mΔt) 是量度式，可以用来计算比热容的大小，但比热容是物质的属性，由物质种类和状态决定，不随 Q、m、Δt 变化。类似密度 ρ = m/V 的理解方式。",
    errorTypeHint: "concept"
  },
  {
    id: "q-p9-25",
    knowledgePointId: "kp-p9-4",
    subject: "physics",
    difficulty: "basic",
    stem: "汽油机的一个工作循环中，对外做功的次数是（　）",
    options: [
      "1 次",
      "8 次",
      "2 次",
      "4 次"
    ],
    answerIndex: 0,
    explanation: "一个工作循环包括吸气、压缩、做功、排气四个冲程，飞轮转 2 圈，只有做功冲程对外做功 1 次。",
    errorTypeHint: "concept"
  },
  {
    id: "q-p9-26",
    knowledgePointId: "kp-p9-4",
    subject: "physics",
    difficulty: "basic",
    stem: "四冲程汽油机中，将内能转化为机械能的冲程是（　）",
    options: [
      "做功冲程",
      "吸气冲程",
      "排气冲程",
      "压缩冲程"
    ],
    answerIndex: 0,
    explanation: "做功冲程中火花塞点火，高温高压燃气推动活塞向下运动对外做功，内能转化为机械能。压缩冲程是机械能转化为内能。",
    errorTypeHint: "concept"
  },
  {
    id: "q-p9-27",
    knowledgePointId: "kp-p9-4",
    subject: "physics",
    difficulty: "basic",
    stem: "热值是燃料的一种属性，它表示（　）",
    options: [
      "燃料燃烧时温度的高低",
      "1 kg 燃料完全燃烧时放出的热量",
      "1 kg 燃料燃烧时放出的热量",
      "燃料含有热量的多少"
    ],
    answerIndex: 1,
    explanation: "热值 q 的定义：1 kg（气体是 1 m³）某种燃料完全燃烧放出的热量。必须是\"完全燃烧\"；热值与燃料的质量、是否燃烧无关。",
    errorTypeHint: "concept"
  },
  {
    id: "q-p9-28",
    knowledgePointId: "kp-p9-4",
    subject: "physics",
    difficulty: "advanced",
    stem: "某汽油机飞轮转速为 1800 r/min，则它每秒钟对外做功（　）",
    options: [
      "900 次",
      "60 次",
      "30 次",
      "15 次"
    ],
    answerIndex: 3,
    explanation: "1800 r/min = 30 r/s。一个工作循环飞轮转 2 圈、做功 1 次，所以每秒做功 30 ÷ 2 = 15 次。",
    errorTypeHint: "calculation"
  },
  {
    id: "q-p9-29",
    knowledgePointId: "kp-p9-4",
    subject: "physics",
    difficulty: "advanced",
    stem: "完全燃烧 0.5 kg 的汽油放出的热量是（　）[q汽油 = 4.6×10⁷ J/kg]",
    options: [
      "9.2×10⁷ J",
      "4.6×10⁷ J",
      "2.3×10⁷ J",
      "2.3×10⁸ J"
    ],
    answerIndex: 2,
    explanation: "Q放 = mq = 0.5 kg × 4.6×10⁷ J/kg = 2.3×10⁷ J。",
    errorTypeHint: "calculation"
  },
  {
    id: "q-p9-30",
    knowledgePointId: "kp-p9-4",
    subject: "physics",
    difficulty: "challenge",
    stem: "某热机效率为 30%，完全燃烧 2 kg 柴油做的有用功是（　）[q柴油 = 3.3×10⁷ J/kg]",
    options: [
      "1.32×10⁸ J",
      "6.6×10⁷ J",
      "1.98×10⁷ J",
      "3.3×10⁷ J"
    ],
    answerIndex: 2,
    explanation: "Q放 = mq = 2 kg × 3.3×10⁷ J/kg = 6.6×10⁷ J。有用功 W = ηQ放 = 30% × 6.6×10⁷ J = 1.98×10⁷ J。",
    errorTypeHint: "calculation"
  },
  {
    id: "q-p9-31",
    knowledgePointId: "kp-p9-4",
    subject: "physics",
    difficulty: "challenge",
    stem: "关于热机的效率，下列说法正确的是（　）",
    options: [
      "热机效率越高，做的有用功一定越多",
      "减少各种热损失可以提高热机效率",
      "热机效率与燃料是否完全燃烧无关",
      "热机效率可以达到 100%"
    ],
    answerIndex: 1,
    explanation: "由于存在散热、摩擦、废气带走热量等损失，热机效率必然小于 100%。效率 η = W有用/Q放，其中 Q放 按燃料完全燃烧计算，因此与燃料是否充分燃烧有关；减少热损失、使燃料充分燃烧可以提高效率。效率高不等于有用功多（还与 Q放 大小有关）。",
    errorTypeHint: "concept"
  },
  {
    id: "q-p9-32",
    knowledgePointId: "kp-p9-4",
    subject: "physics",
    difficulty: "advanced",
    stem: "柴油机与汽油机在构造上的主要区别是（　）",
    options: [
      "两者都有喷油嘴",
      "柴油机有火花塞，汽油机有喷油嘴",
      "两者都有火花塞",
      "柴油机有喷油嘴，汽油机有火花塞"
    ],
    answerIndex: 3,
    explanation: "汽油机顶部是火花塞（点燃式），柴油机顶部是喷油嘴（压燃式）。柴油机没有火花塞，靠压缩空气使温度达到柴油着火点。",
    errorTypeHint: "concept"
  },
  {
    id: "q-p9-33",
    knowledgePointId: "kp-p9-5",
    subject: "physics",
    difficulty: "basic",
    stem: "能量守恒定律的内容是（　）",
    options: [
      "能量在转化过程中会逐渐消失",
      "能量可以从一种形式转化为另一种形式，总量保持不变",
      "能量可以凭空产生",
      "只有机械能守恒"
    ],
    answerIndex: 1,
    explanation: "能量既不会凭空消灭，也不会凭空产生，只会从一种形式转化为其他形式，或从一个物体转移到另一个物体，总量保持不变。",
    errorTypeHint: "concept"
  },
  {
    id: "q-p9-34",
    knowledgePointId: "kp-p9-5",
    subject: "physics",
    difficulty: "basic",
    stem: "下列说法中正确的是（　）",
    options: [
      "能量转化时效率可以达到 100%",
      "永动机可以制造出来",
      "能量在转化和转移过程中总量保持不变",
      "能量的转化和转移没有方向性"
    ],
    answerIndex: 2,
    explanation: "能量守恒定律指出总量不变。但转化和转移有方向性（如热量自发从高温到低温），存在能量耗散，因此效率不可能 100%，永动机不可能制成。",
    errorTypeHint: "concept"
  },
  {
    id: "q-p9-35",
    knowledgePointId: "kp-p9-5",
    subject: "physics",
    difficulty: "basic",
    stem: "下列现象中，属于能量转移的是（　）",
    options: [
      "热水使冷水变热",
      "电灯发光",
      "燃料燃烧推动火箭",
      "电动机带动水泵"
    ],
    answerIndex: 0,
    explanation: "热水使冷水变热是内能从热水转移到冷水，能量形式没变（都是内能）。电灯发光是电能→光能和内能，电动机是电能→机械能，火箭是内能→机械能，都属于转化。",
    errorTypeHint: "concept"
  },
  {
    id: "q-p9-36",
    knowledgePointId: "kp-p9-5",
    subject: "physics",
    difficulty: "advanced",
    stem: "水电站里，能量的转化过程是（　）",
    options: [
      "电能 → 水的动能 → 重力势能",
      "电能 → 重力势能 → 动能",
      "动能 → 重力势能 → 电能",
      "重力势能 → 动能 → 电能"
    ],
    answerIndex: 3,
    explanation: "高处的水具有重力势能，落下时转化为动能，推动水轮机转动带动发电机，最终转化为电能。",
    errorTypeHint: "concept"
  },
  {
    id: "q-p9-37",
    knowledgePointId: "kp-p9-5",
    subject: "physics",
    difficulty: "advanced",
    stem: "在摩擦生热的现象中，机械能转化为内能。关于转化前后能量的说法正确的是（　）",
    options: [
      "内能增加的量大于机械能减少的量",
      "机械能减少的量等于内能增加的量",
      "机械能和内能的总量减少了",
      "机械能全部转化为内能后能量减少了"
    ],
    answerIndex: 1,
    explanation: "根据能量守恒，一种形式能量减少多少，另一种形式能量就增加多少（不考虑其他损耗时严格相等）。能量的总量不变，只是形式改变。",
    errorTypeHint: "concept"
  },
  {
    id: "q-p9-38",
    knowledgePointId: "kp-p9-5",
    subject: "physics",
    difficulty: "challenge",
    stem: "关于能量守恒定律与机械能守恒定律，下列说法正确的是（　）",
    options: [
      "能量守恒定律只适用于宏观物体",
      "机械能守恒是能量守恒的特殊情况，只有动能和势能转化时才成立",
      "能量守恒就是机械能守恒",
      "机械能守恒时内能一定不变"
    ],
    answerIndex: 1,
    explanation: "机械能守恒只在动能和重力势能（弹性势能）相互转化、没有其他形式能量参与时成立；能量守恒定律是普遍规律，任何过程都成立，范围更广。",
    errorTypeHint: "concept"
  },
  {
    id: "q-p9-39",
    knowledgePointId: "kp-p9-5",
    subject: "physics",
    difficulty: "challenge",
    stem: "一辆汽车在水平路面上匀速行驶，牵引力做功 5×10⁵ J，同时因摩擦产生内能 2×10⁵ J。下列说法正确的是（　）",
    options: [
      "能量守恒：一部分能量转化为内能耗散到环境中，总能量不变",
      "能量不守恒，因为有内能损失",
      "汽车的机械能增加了 5×10⁵ J",
      "牵引力做的功全部转化为内能"
    ],
    answerIndex: 0,
    explanation: "摩擦生热不是\"能量损失\"，而是能量转化为内能耗散到环境中，能量总量仍守恒。匀速行驶时动能不变，牵引力做功主要用来克服摩擦。",
    errorTypeHint: "concept"
  },
  {
    id: "q-p9-40",
    knowledgePointId: "kp-p9-5",
    subject: "physics",
    difficulty: "advanced",
    stem: "下列关于能量转化和守恒的说法中，错误的是（　）",
    options: [
      "太阳能电池工作时太阳能转化为电能",
      "燃料燃烧时化学能转化为内能",
      "能量守恒说明我们可以不节约能源",
      "电动机工作时电能转化为机械能和内能"
    ],
    answerIndex: 2,
    explanation: "能量守恒是总量守恒，但能量转化和转移有方向性，可利用的高品质能量会退化为难以利用的内能（能源危机），所以仍要节约能源。",
    errorTypeHint: "concept"
  },
  {
    id: "q-p9-41",
    knowledgePointId: "kp-p9-6",
    subject: "physics",
    difficulty: "basic",
    stem: "用丝绸摩擦过的玻璃棒带正电，是因为（　）",
    options: [
      "玻璃棒创造了正电荷",
      "丝绸上的电子转移到了玻璃棒上",
      "玻璃棒和丝绸都产生了电荷",
      "玻璃棒上的电子转移到了丝绸上"
    ],
    answerIndex: 3,
    explanation: "摩擦起电的实质是电子的转移。玻璃棒束缚电子能力弱，电子转移到丝绸上，玻璃棒因缺少电子而带正电。电荷总量不变，不是创造了电荷。",
    errorTypeHint: "concept"
  },
  {
    id: "q-p9-42",
    knowledgePointId: "kp-p9-6",
    subject: "physics",
    difficulty: "basic",
    stem: "用毛皮摩擦过的橡胶棒带负电，把它靠近用丝线悬挂的轻质小球，小球被吸引。则小球（　）",
    options: [
      "一定带负电",
      "一定带正电",
      "可能带正电，也可能不带电",
      "一定不带电"
    ],
    answerIndex: 2,
    explanation: "带电体有吸引轻小物体的性质，且异种电荷互相吸引。所以小球可能带正电（异种电荷吸引），也可能不带电（被带电体吸引）。",
    errorTypeHint: "concept"
  },
  {
    id: "q-p9-43",
    knowledgePointId: "kp-p9-6",
    subject: "physics",
    difficulty: "advanced",
    stem: "两个轻质小球相互排斥，已知其中一个带电，则另一个（　）",
    options: [
      "一定带异种电荷",
      "一定不带电",
      "可能带电也可能不带电",
      "一定带电，且带同种电荷"
    ],
    answerIndex: 3,
    explanation: "只有同种电荷才会相互排斥，不带电的物体不会与任何物体排斥。既然排斥，两个小球一定都带电，且带同种电荷。",
    errorTypeHint: "concept"
  },
  {
    id: "q-p9-44",
    knowledgePointId: "kp-p9-6",
    subject: "physics",
    difficulty: "basic",
    stem: "下列物体中属于导体的是（　）",
    options: [
      "塑料尺",
      "玻璃杯",
      "橡胶棒",
      "铅笔芯"
    ],
    answerIndex: 3,
    explanation: "铅笔芯的主要成分是石墨，容易导电，属于导体。橡胶、塑料、玻璃都是绝缘体。金属、人体、大地、石墨、酸碱盐溶液都是常见的导体。",
    errorTypeHint: "concept"
  },
  {
    id: "q-p9-45",
    knowledgePointId: "kp-p9-6",
    subject: "physics",
    difficulty: "advanced",
    stem: "验电器的金属箔张开，说明验电器（　）",
    options: [
      "带负电",
      "不带电",
      "带电，且两片金属箔带同种电荷互相排斥",
      "带正电"
    ],
    answerIndex: 2,
    explanation: "验电器利用同种电荷相互排斥的原理工作。金属箔张开说明验电器带了电，两箔带同种电荷而张开；但张角大小不能判断带的是正电还是负电。",
    errorTypeHint: "concept"
  },
  {
    id: "q-p9-46",
    knowledgePointId: "kp-p9-7",
    subject: "physics",
    difficulty: "basic",
    stem: "关于电流的方向，下列说法正确的是（　）",
    options: [
      "电流方向就是自由电子移动的方向",
      "电流方向是正电荷定向移动的方向",
      "电流方向由用电器决定",
      "电路中电流方向总是从负极到正极"
    ],
    answerIndex: 1,
    explanation: "物理学规定正电荷定向移动的方向为电流方向。金属导线中自由电子带负电，其移动方向与电流方向相反。在电源外部，电流从正极流向负极。",
    errorTypeHint: "concept"
  },
  {
    id: "q-p9-47",
    knowledgePointId: "kp-p9-7",
    subject: "physics",
    difficulty: "basic",
    stem: "一个完整的电路至少应包含（　）",
    options: [
      "电源、用电器、导线",
      "电源、用电器、开关、导线",
      "用电器、开关、导线",
      "电源、开关、导线"
    ],
    answerIndex: 1,
    explanation: "完整电路四要素：电源（提供电压）、用电器（消耗电能）、开关（控制通断）、导线（输送电能），缺一不可。",
    errorTypeHint: "concept"
  },
  {
    id: "q-p9-48",
    knowledgePointId: "kp-p9-7",
    subject: "physics",
    difficulty: "basic",
    stem: "关于电路的三种状态，下列说法错误的是（　）",
    options: [
      "断路是某处断开的电路",
      "短路是电流不经过用电器直接从电源正极流向负极",
      "短路时用电器能正常工作",
      "通路是处处连通的电路"
    ],
    answerIndex: 2,
    explanation: "短路时电流极大，用电器被短路无法工作，还会烧坏电源甚至引起火灾，是必须避免的故障状态。",
    errorTypeHint: "concept"
  },
  {
    id: "q-p9-49",
    knowledgePointId: "kp-p9-7",
    subject: "physics",
    difficulty: "advanced",
    stem: "某电路中，10 s 内通过导体横截面的电荷量为 20 C，则电流为（　）",
    options: [
      "20 A",
      "0.5 A",
      "2 A",
      "200 A"
    ],
    answerIndex: 2,
    explanation: "I = Q/t = 20 C ÷ 10 s = 2 A。注意电荷量单位是库仑（C），时间单位是秒（s），电流单位是安培（A）。",
    errorTypeHint: "calculation"
  },
  {
    id: "q-p9-50",
    knowledgePointId: "kp-p9-7",
    subject: "physics",
    difficulty: "challenge",
    stem: "关于电流表的使用，下列操作正确的是（　）",
    options: [
      "电流表并联在被测电路中",
      "不能直接把电流表接在电源两极上",
      "电流从负接线柱流入电流表",
      "选择量程时应选最大量程以保护电表"
    ],
    answerIndex: 1,
    explanation: "电流表内阻极小，直接接电源两极会造成短路烧坏电表或电源。电流表应串联接入，电流从正接线柱流入；量程应先用大量程试触，再选合适量程。",
    errorTypeHint: "method"
  },
  {
    id: "q-p9-51",
    knowledgePointId: "kp-p9-8",
    subject: "physics",
    difficulty: "basic",
    stem: "家庭电路中，各用电器之间的连接方式是（　）",
    options: [
      "并联",
      "既有串联又有并联",
      "串联",
      "无法判断"
    ],
    answerIndex: 0,
    explanation: "家庭电路中各用电器并联，互不影响，都能在额定电压 220 V 下工作。若串联，一个用电器断开其他都不能工作，且电压会被分压。",
    errorTypeHint: "concept"
  },
  {
    id: "q-p9-52",
    knowledgePointId: "kp-p9-8",
    subject: "physics",
    difficulty: "basic",
    stem: "串联电路中，通过 L₁ 的电流为 0.3 A，则通过 L₂ 的电流为（　）",
    options: [
      "0.3 A",
      "0.15 A",
      "无法确定",
      "0.6 A"
    ],
    answerIndex: 0,
    explanation: "串联电路中电流处处相等：I = I₁ = I₂。电流像水流过一条水管，各处流量相同，与用电器规格无关。",
    errorTypeHint: "concept",
    figure: "<g stroke='#1A2332' stroke-width='1.5' fill='none'><line x1='45' y1='60' x2='64' y2='60'/><line x1='64' y1='48' x2='64' y2='72'/><line x1='78' y1='54' x2='78' y2='66'/><line x1='78' y1='60' x2='275' y2='60'/><line x1='275' y1='60' x2='275' y2='170'/><line x1='275' y1='170' x2='234' y2='170'/><circle cx='222' cy='170' r='12'/><line x1='214' y1='162' x2='230' y2='178'/><line x1='230' y1='162' x2='214' y2='178'/><line x1='210' y1='170' x2='146' y2='170'/><circle cx='134' cy='170' r='12'/><line x1='126' y1='162' x2='142' y2='178'/><line x1='142' y1='162' x2='126' y2='178'/><line x1='122' y1='170' x2='45' y2='170'/><line x1='45' y1='170' x2='45' y2='60'/><text x='134' y='145' font-size='12' fill='#0F766E' text-anchor='middle'>0.3 A</text><text x='134' y='198' font-size='12' fill='#1A2332' text-anchor='middle'>L₁</text><text x='222' y='198' font-size='12' fill='#1A2332' text-anchor='middle'>L₂</text></g>"
  },
  {
    id: "q-p9-53",
    knowledgePointId: "kp-p9-8",
    subject: "physics",
    difficulty: "advanced",
    stem: "并联电路中，干路电流为 1.2 A，一条支路电流为 0.5 A，另一条支路电流为（　）",
    options: [
      "0.5 A",
      "0.7 A",
      "1.2 A",
      "1.7 A"
    ],
    answerIndex: 1,
    explanation: "并联电路干路电流等于各支路电流之和：I = I₁ + I₂，故 I₂ = I − I₁ = 1.2 A − 0.5 A = 0.7 A。",
    errorTypeHint: "calculation",
    figure: "<g stroke='#1A2332' stroke-width='1.5' fill='none'><line x1='105' y1='55' x2='125' y2='55'/><line x1='125' y1='43' x2='125' y2='67'/><line x1='139' y1='49' x2='139' y2='61'/><line x1='139' y1='55' x2='215' y2='55'/><line x1='105' y1='55' x2='105' y2='165'/><line x1='215' y1='55' x2='215' y2='165'/><line x1='105' y1='95' x2='137' y2='95'/><rect x='137' y='88' width='36' height='14'/><line x1='173' y1='95' x2='215' y2='95'/><line x1='105' y1='140' x2='137' y2='140'/><rect x='137' y='133' width='36' height='14'/><line x1='173' y1='140' x2='215' y2='140'/><text x='172' y='42' font-size='12' fill='#0F766E' text-anchor='middle'>1.2 A</text><text x='155' y='82' font-size='12' fill='#0F766E' text-anchor='middle'>0.5 A</text></g>"
  },
  {
    id: "q-p9-54",
    knowledgePointId: "kp-p9-8",
    subject: "physics",
    difficulty: "advanced",
    stem: "一个开关控制两盏灯，两灯同时亮、同时灭。据此可以判断两灯（　）",
    options: [
      "一定是并联",
      "既不是串联也不是并联",
      "一定是串联",
      "可能是串联，也可能是并联"
    ],
    answerIndex: 3,
    explanation: "串联时一个开关控制全部；并联时干路开关也能同时控制所有支路。所以\"同时亮灭\"不能区分串并联，关键是看电流有几条路径、各用电器是否互不影响。",
    errorTypeHint: "concept"
  },
  {
    id: "q-p9-55",
    knowledgePointId: "kp-p9-8",
    subject: "physics",
    difficulty: "challenge",
    stem: "某电路中两灯串联，闭合开关后发现 L₁ 亮、L₂ 不亮。可能的原因是（　）",
    options: [
      "L₂ 的电阻太大",
      "电源电压太低",
      "L₂ 被短路",
      "通过 L₂ 的电流太小"
    ],
    answerIndex: 2,
    explanation: "串联电路电流处处相等，电流同时通过两灯，不可能\"电流太小只够亮一盏\"。若 L₂ 断路则两灯都不亮；L₂ 亮不亮还取决于实际功率。L₂ 被短路时电流绕过 L₂，L₂ 不亮而 L₁ 可能更亮。故最可能的原因是 L₂ 被短路。",
    errorTypeHint: "concept",
    figure: "<g stroke='#1A2332' stroke-width='1.5' fill='none'><line x1='45' y1='55' x2='64' y2='55'/><line x1='64' y1='43' x2='64' y2='67'/><line x1='78' y1='49' x2='78' y2='61'/><line x1='78' y1='55' x2='180' y2='55'/><circle cx='180' cy='55' r='2.5' fill='#1A2332'/><line x1='180' y1='55' x2='202' y2='55'/><line x1='202' y1='55' x2='275' y2='55'/><line x1='275' y1='55' x2='275' y2='170'/><line x1='275' y1='170' x2='234' y2='170'/><circle cx='222' cy='170' r='12'/><line x1='214' y1='162' x2='230' y2='178'/><line x1='230' y1='162' x2='214' y2='178'/><line x1='210' y1='170' x2='146' y2='170'/><circle cx='134' cy='170' r='12'/><line x1='126' y1='162' x2='142' y2='178'/><line x1='142' y1='162' x2='126' y2='178'/><line x1='122' y1='170' x2='45' y2='170'/><line x1='45' y1='170' x2='45' y2='55'/><text x='134' y='198' font-size='12' fill='#1A2332' text-anchor='middle'>L₁</text><text x='222' y='198' font-size='12' fill='#1A2332' text-anchor='middle'>L₂</text></g>"
  },
  {
    id: "q-p9-56",
    knowledgePointId: "kp-p9-9",
    subject: "physics",
    difficulty: "basic",
    stem: "关于电压，下列说法正确的是（　）",
    options: [
      "电压就是电流",
      "电路中有电压就一定有电流",
      "电压是使电路中形成电流的原因",
      "干电池的电压是 2 V"
    ],
    answerIndex: 2,
    explanation: "电压是形成电流的原因，电源提供电压。但有电压不一定有电流（还要通路）。一节干电池电压是 1.5 V，不是 2 V。",
    errorTypeHint: "concept"
  },
  {
    id: "q-p9-57",
    knowledgePointId: "kp-p9-9",
    subject: "physics",
    difficulty: "basic",
    stem: "用电压表测量灯泡两端电压时，电压表应（　）",
    options: [
      "与灯泡串联",
      "与灯泡并联",
      "接在开关两端",
      "直接接在电源正极上"
    ],
    answerIndex: 1,
    explanation: "电压表内阻很大，必须并联在被测电路（灯泡）两端。串联会使电路电流几乎为零；也不能只接在电源一极上。",
    errorTypeHint: "method"
  },
  {
    id: "q-p9-58",
    knowledgePointId: "kp-p9-9",
    subject: "physics",
    difficulty: "basic",
    stem: "一节干电池的电压、我国家庭电路的电压分别是（　）",
    options: [
      "2 V，220 V",
      "2 V，110 V",
      "1.5 V，380 V",
      "1.5 V，220 V"
    ],
    answerIndex: 3,
    explanation: "常识：一节新干电池电压 1.5 V，我国家庭电路电压 220 V，对人体安全的电压不高于 36 V。工业动力电路电压 380 V。",
    errorTypeHint: "concept"
  },
  {
    id: "q-p9-59",
    knowledgePointId: "kp-p9-9",
    subject: "physics",
    difficulty: "advanced",
    stem: "360 mV = （　）V",
    options: [
      "36 V",
      "0.036 V",
      "0.36 V",
      "3600 V"
    ],
    answerIndex: 2,
    explanation: "1 V = 1000 mV，所以 360 mV = 360 ÷ 1000 V = 0.36 V。单位换算时注意是 1000 进制。",
    errorTypeHint: "calculation"
  },
  {
    id: "q-p9-60",
    knowledgePointId: "kp-p9-9",
    subject: "physics",
    difficulty: "challenge",
    stem: "某同学用电压表测灯泡电压时，指针反向偏转。原因是（　）",
    options: [
      "电压表量程选小了",
      "电流从负接线柱流入了电压表",
      "灯泡被短路了",
      "电压表量程选大了"
    ],
    answerIndex: 1,
    explanation: "指针反偏说明电流方向接反了，即电流从负接线柱流入、正接线柱流出。应断开开关，把正负接线柱的导线对调。量程偏小会使指针打满，偏大会读数不准，但不会反偏。",
    errorTypeHint: "method"
  },
  {
    id: "q-p9-61",
    knowledgePointId: "kp-p9-10",
    subject: "physics",
    difficulty: "basic",
    stem: "关于导体的电阻，下列说法正确的是（　）",
    options: [
      "导体的电阻与电压成正比",
      "导体的电阻与电流成反比",
      "导体中没有电流时电阻为零",
      "导体的电阻是导体本身的性质，与电压、电流无关"
    ],
    answerIndex: 3,
    explanation: "电阻是导体本身的属性，由材料、长度、横截面积和温度决定。R = U/I 只是量度式，不能说 R 与 U 成正比、与 I 成反比。无电流时电阻依然存在。",
    errorTypeHint: "concept"
  },
  {
    id: "q-p9-62",
    knowledgePointId: "kp-p9-10",
    subject: "physics",
    difficulty: "basic",
    stem: "下列做法中，能使导线电阻变小的是（　）",
    options: [
      "把导线换成电阻率更大的材料",
      "把导线换成更细的同种材料",
      "把导线拉长",
      "把导线对折"
    ],
    answerIndex: 3,
    explanation: "对折后长度减半、横截面积加倍，两个因素都使电阻减小。拉长使电阻变大；换细线或电阻率大的材料都使电阻变大。",
    errorTypeHint: "concept"
  },
  {
    id: "q-p9-63",
    knowledgePointId: "kp-p9-10",
    subject: "physics",
    difficulty: "advanced",
    stem: "两根粗细相同的镍铬合金丝，长度之比为 2:1，则它们的电阻之比为（　）",
    options: [
      "1:2",
      "1:1",
      "4:1",
      "2:1"
    ],
    answerIndex: 3,
    explanation: "同种材料、横截面积相同时，电阻与长度成正比：R₁/R₂ = L₁/L₂ = 2/1。所以电阻之比为 2:1。",
    errorTypeHint: "calculation"
  },
  {
    id: "q-p9-64",
    knowledgePointId: "kp-p9-10",
    subject: "physics",
    difficulty: "advanced",
    stem: "研究\"导体电阻大小与横截面积的关系\"时，应控制不变的量是（　）",
    options: [
      "材料、长度、温度",
      "长度、电流、电压",
      "材料、电流、电压",
      "材料、横截面积、长度"
    ],
    answerIndex: 0,
    explanation: "控制变量法：研究横截面积的影响时，要保证材料、长度、温度相同，只改变横截面积。电流和电压不是电阻的决定因素，无需控制。",
    errorTypeHint: "method"
  },
  {
    id: "q-p9-65",
    knowledgePointId: "kp-p9-10",
    subject: "physics",
    difficulty: "challenge",
    stem: "一段导体两端电压为 4 V 时通过的电流为 0.2 A，当电压为 0 V 时，该导体的电阻为（　）",
    options: [
      "0 Ω",
      "20 Ω",
      "10 Ω",
      "40 Ω"
    ],
    answerIndex: 1,
    explanation: "R = U/I = 4 V ÷ 0.2 A = 20 Ω。电阻是导体属性，电压变为 0 时电阻不变，仍是 20 Ω（此时电流为 0）。",
    errorTypeHint: "concept"
  },
  {
    id: "q-p9-66",
    knowledgePointId: "kp-p9-11",
    subject: "physics",
    difficulty: "basic",
    stem: "滑动变阻器的工作原理是（　）",
    options: [
      "改变电阻线的横截面积",
      "改变电阻线的温度",
      "改变接入电路中电阻线的长度",
      "改变电阻线的材料"
    ],
    answerIndex: 2,
    explanation: "滑动变阻器靠滑片移动改变接入电路的电阻线长度，长度改变电阻随之改变，从而改变电流。材料、横截面积在制造时已固定。",
    errorTypeHint: "concept"
  },
  {
    id: "q-p9-67",
    knowledgePointId: "kp-p9-11",
    subject: "physics",
    difficulty: "basic",
    stem: "滑动变阻器标有\"20 Ω 1.5 A\"，其含义是（　）",
    options: [
      "电压是 20 V，电流是 1.5 A",
      "电阻在 0~20 Ω 变化，电流在 0~1.5 A 变化",
      "电阻是 1.5 Ω，允许通过的最大电流是 20 A",
      "电阻是 20 Ω，允许通过的最大电流是 1.5 A"
    ],
    answerIndex: 3,
    explanation: "\"20 Ω\"指最大阻值为 20 Ω，\"1.5 A\"指允许通过的最大电流为 1.5 A（超过会烧坏变阻器）。",
    errorTypeHint: "concept"
  },
  {
    id: "q-p9-68",
    knowledgePointId: "kp-p9-11",
    subject: "physics",
    difficulty: "advanced",
    stem: "滑动变阻器的正确接法是（　）",
    options: [
      "一上一下各接一个接线柱",
      "同时接上面两个接线柱",
      "任意两个接线柱都可以",
      "同时接下面两个接线柱"
    ],
    answerIndex: 0,
    explanation: "只有\"一上一下\"接线，滑片移动才能改变接入电阻线的长度。接两下等于接最大定值电阻；接两上相当于导线，电阻几乎为零。",
    errorTypeHint: "method"
  },
  {
    id: "q-p9-69",
    knowledgePointId: "kp-p9-11",
    subject: "physics",
    difficulty: "advanced",
    stem: "闭合开关前，滑动变阻器的滑片应移到（　）",
    options: [
      "阻值最大处",
      "任意位置",
      "中间位置",
      "阻值最小处"
    ],
    answerIndex: 0,
    explanation: "闭合开关前滑片应置于阻值最大处，使电路中电流最小，保护电路元件不被过大电流损坏。接入哪一端为\"最大\"取决于接线柱的接法。",
    errorTypeHint: "method"
  },
  {
    id: "q-p9-70",
    knowledgePointId: "kp-p9-11",
    subject: "physics",
    difficulty: "challenge",
    stem: "某滑动变阻器有 A、B 两个下方接线柱和 C、D 两个上方接线柱。接入电路后，滑片向右移动时灯泡变暗，则变阻器接入电路的接线柱是（　）",
    options: [
      "A 和 B",
      "A 和 C",
      "B 和 C",
      "C 和 D"
    ],
    answerIndex: 1,
    explanation: "灯泡变暗说明电流变小、接入电阻变大，即接入电路的电阻线变长。滑片向右移动时接入的电阻线变长，说明滑片在远离所接的下方接线柱，因此应接左下接线柱 A 和任意一个上方接线柱（C 或 D）。同时接 C、D 两个上方接线柱相当于接入一根导线，电阻几乎为零；同时接 A、B 两个下方接线柱等于接入固定的最大电阻，滑片移动都不起作用。",
    errorTypeHint: "concept",
    figure: "<g stroke='#1A2332' stroke-width='1.5' fill='none'><line x1='45' y1='55' x2='64' y2='55'/><line x1='64' y1='43' x2='64' y2='67'/><line x1='78' y1='49' x2='78' y2='61'/><line x1='78' y1='55' x2='275' y2='55'/><line x1='275' y1='55' x2='275' y2='170'/><line x1='275' y1='170' x2='232' y2='170'/><rect x='196' y='163' width='36' height='14'/><line x1='200' y1='150' x2='228' y2='150'/><path d='M214,150 L214,162'/><path d='M210,158 L214,162 L218,158'/><line x1='196' y1='170' x2='152' y2='170'/><circle cx='140' cy='170' r='12'/><line x1='132' y1='162' x2='148' y2='178'/><line x1='148' y1='162' x2='132' y2='178'/><line x1='128' y1='170' x2='45' y2='170'/><line x1='45' y1='170' x2='45' y2='55'/><text x='188' y='146' font-size='12' fill='#1A2332' text-anchor='middle'>C</text><text x='240' y='146' font-size='12' fill='#1A2332' text-anchor='middle'>D</text><text x='190' y='194' font-size='12' fill='#1A2332' text-anchor='middle'>A</text><text x='238' y='194' font-size='12' fill='#1A2332' text-anchor='middle'>B</text><text x='140' y='145' font-size='12' fill='#1A2332' text-anchor='middle'>L</text><text x='214' y='132' font-size='12' fill='#0F766E' text-anchor='middle'>滑片右移</text></g>"
  },
  {
    id: "q-p9-71",
    knowledgePointId: "kp-p9-12",
    subject: "physics",
    difficulty: "basic",
    stem: "关于欧姆定律 I = U/R，下列说法正确的是（　）",
    options: [
      "电阻越大，电压越大",
      "导体的电阻与电压成正比，与电流成反比",
      "通过导体的电流与电压成正比，与电阻成反比",
      "电压与电流成正比"
    ],
    answerIndex: 2,
    explanation: "欧姆定律：电阻一定时，电流与电压成正比；电压一定时，电流与电阻成反比。电阻是导体属性，不由 U、I 决定；电压是产生电流的原因，不能说电压与电流成正比。",
    errorTypeHint: "concept"
  },
  {
    id: "q-p9-72",
    knowledgePointId: "kp-p9-12",
    subject: "physics",
    difficulty: "basic",
    stem: "某导体两端电压为 3 V 时，通过它的电流为 0.5 A，则该导体的电阻为（　）",
    options: [
      "1.5 Ω",
      "6 Ω",
      "3 Ω",
      "0.5 Ω"
    ],
    answerIndex: 1,
    explanation: "R = U/I = 3 V ÷ 0.5 A = 6 Ω。",
    errorTypeHint: "calculation"
  },
  {
    id: "q-p9-73",
    knowledgePointId: "kp-p9-12",
    subject: "physics",
    difficulty: "basic",
    stem: "一段导体两端电压为 6 V 时电流为 0.3 A；当电压增大到 12 V 时（电阻不变），电流为（　）",
    options: [
      "0.6 A",
      "0.15 A",
      "0.3 A",
      "1.2 A"
    ],
    answerIndex: 0,
    explanation: "先求电阻 R = 6 V ÷ 0.3 A = 20 Ω，电压变为 12 V 时 I = 12 V ÷ 20 Ω = 0.6 A。也可直接用\"电阻不变时电流与电压成正比\"：电压加倍，电流加倍。",
    errorTypeHint: "calculation"
  },
  {
    id: "q-p9-74",
    knowledgePointId: "kp-p9-12",
    subject: "physics",
    difficulty: "advanced",
    stem: "对欧姆定律的变形公式 R = U/I，下列理解正确的是（　）",
    options: [
      "电阻可以用 U/I 计算，但不随 U、I 变化",
      "电阻与电压成正比，与电流成反比",
      "电流越大电阻越小",
      "电压为零时电阻为零"
    ],
    answerIndex: 0,
    explanation: "R = U/I 是量度式：可以用来计算电阻大小，但电阻由材料、长度、横截面积、温度决定，与 U、I 无关。不能根据这个式子说 R 与 U 成正比、与 I 成反比。",
    errorTypeHint: "concept"
  },
  {
    id: "q-p9-75",
    knowledgePointId: "kp-p9-12",
    subject: "physics",
    difficulty: "advanced",
    stem: "甲、乙两个导体电阻之比为 2:3，串联在电路中，通过它们的电流之比为（　）",
    options: [
      "无法判断",
      "2:3",
      "1:1",
      "3:2"
    ],
    answerIndex: 2,
    explanation: "串联电路中电流处处相等，与各段电阻大小无关，所以电流之比为 1:1。电压之比才等于电阻之比（2:3）。",
    errorTypeHint: "concept",
    figure: "<g stroke='#1A2332' stroke-width='1.5' fill='none'><line x1='45' y1='60' x2='64' y2='60'/><line x1='64' y1='48' x2='64' y2='72'/><line x1='78' y1='54' x2='78' y2='66'/><line x1='78' y1='60' x2='275' y2='60'/><line x1='275' y1='60' x2='275' y2='170'/><line x1='275' y1='170' x2='236' y2='170'/><rect x='200' y='163' width='36' height='14'/><line x1='200' y1='170' x2='156' y2='170'/><rect x='120' y='163' width='36' height='14'/><line x1='120' y1='170' x2='45' y2='170'/><line x1='45' y1='170' x2='45' y2='60'/><text x='138' y='155' font-size='12' fill='#1A2332' text-anchor='middle'>甲</text><text x='218' y='155' font-size='12' fill='#1A2332' text-anchor='middle'>乙</text><text x='160' y='45' font-size='12' fill='#0F766E' text-anchor='middle'>R甲:R乙=2:3</text></g>"
  },
  {
    id: "q-p9-76",
    knowledgePointId: "kp-p9-12",
    subject: "physics",
    difficulty: "challenge",
    stem: "某导体两端电压为 U 时电流为 I；当电压变为 U/2 时，下列说法正确的是（　）",
    options: [
      "电流不变",
      "电流变为原来的一半",
      "电阻变为原来的二倍",
      "电阻变为原来的一半"
    ],
    answerIndex: 1,
    explanation: "导体电阻不变（属性），电压减半时由 I = U/R 知电流减半。电阻不变是关键，不要被\"电压变了\"迷惑。",
    errorTypeHint: "concept"
  },
  {
    id: "q-p9-77",
    knowledgePointId: "kp-p9-12",
    subject: "physics",
    difficulty: "challenge",
    stem: "一个 10 Ω 的电阻与一个 20 Ω 的电阻串联后接在 6 V 电源上，通过 10 Ω 电阻的电流是（　）",
    options: [
      "0.1 A",
      "0.2 A",
      "0.6 A",
      "0.3 A"
    ],
    answerIndex: 1,
    explanation: "串联总电阻 R = 10 Ω + 20 Ω = 30 Ω，电路电流 I = U/R = 6 V ÷ 30 Ω = 0.2 A。串联电流处处相等，通过 10 Ω 电阻的电流也是 0.2 A。",
    errorTypeHint: "calculation",
    figure: "<g stroke='#1A2332' stroke-width='1.5' fill='none'><line x1='45' y1='60' x2='64' y2='60'/><line x1='64' y1='48' x2='64' y2='72'/><line x1='78' y1='54' x2='78' y2='66'/><line x1='78' y1='60' x2='275' y2='60'/><line x1='275' y1='60' x2='275' y2='170'/><line x1='275' y1='170' x2='236' y2='170'/><rect x='200' y='163' width='36' height='14'/><text x='218' y='158' font-size='12' fill='#0F766E' text-anchor='middle'>R₂=20Ω</text><line x1='200' y1='170' x2='156' y2='170'/><rect x='120' y='163' width='36' height='14'/><text x='138' y='158' font-size='12' fill='#0F766E' text-anchor='middle'>R₁=10Ω</text><line x1='120' y1='170' x2='45' y2='170'/><line x1='45' y1='170' x2='45' y2='60'/><text x='71' y='42' font-size='12' fill='#0F766E' text-anchor='middle'>6 V</text></g>"
  },
  {
    id: "q-p9-78",
    knowledgePointId: "kp-p9-12",
    subject: "physics",
    difficulty: "advanced",
    stem: "关于欧姆定律的适用范围，下列说法正确的是（　）",
    options: [
      "适用于纯电阻电路，且 U、I、R 对应同一段导体、同一时刻",
      "适用于任何电路",
      "只适用于串联电路",
      "只适用于金属导体"
    ],
    answerIndex: 0,
    explanation: "欧姆定律适用于纯电阻电路（电能全部转化为内能的电路），且必须注意\"同一性\"：同一段导体、同一时刻的 U、I、R 才能代入公式。电动机等非纯电阻元件不能直接套用。",
    errorTypeHint: "concept"
  },
  {
    id: "q-p9-79",
    knowledgePointId: "kp-p9-13",
    subject: "physics",
    difficulty: "basic",
    stem: "伏安法测电阻的实验原理是（　）",
    options: [
      "Q = I²Rt",
      "P = UI",
      "W = UIt",
      "R = U/I"
    ],
    answerIndex: 3,
    explanation: "伏安法：用电压表测电阻两端电压 U，用电流表测电流 I，由 R = U/I 求出电阻。P = UI 是测电功率的原理。",
    errorTypeHint: "concept"
  },
  {
    id: "q-p9-80",
    knowledgePointId: "kp-p9-13",
    subject: "physics",
    difficulty: "basic",
    stem: "伏安法测电阻实验中，滑动变阻器的作用是（　）",
    options: [
      "既能保护电路又能改变电压电流进行多次测量",
      "改变电阻两端的电压和电流，多次测量",
      "保护电路",
      "改变被测电阻的阻值"
    ],
    answerIndex: 0,
    explanation: "滑动变阻器有两个作用：①闭合开关前置于最大阻值处，保护电路；②移动滑片改变电路中的电流和被测电阻两端的电压，实现多次测量取平均减小误差。它不能改变被测电阻本身的阻值。",
    errorTypeHint: "method"
  },
  {
    id: "q-p9-81",
    knowledgePointId: "kp-p9-13",
    subject: "physics",
    difficulty: "basic",
    stem: "测电阻实验中多次测量的目的是（　）",
    options: [
      "求额定功率",
      "取平均值减小误差",
      "探究电流与电压的关系",
      "寻找普遍规律"
    ],
    answerIndex: 1,
    explanation: "测定值电阻时，多次测量求平均可以减小误差。注意区分：探究\"电流与电压关系\"或测小灯泡功率时，多次测量是为了寻找普遍规律，不能求平均。",
    errorTypeHint: "method"
  },
  {
    id: "q-p9-82",
    knowledgePointId: "kp-p9-13",
    subject: "physics",
    difficulty: "advanced",
    stem: "实验中闭合开关后，电流表无示数，电压表有示数且接近电源电压。故障原因是（　）",
    options: [
      "滑动变阻器断路",
      "电阻断路",
      "电阻短路",
      "电流表短路"
    ],
    answerIndex: 1,
    explanation: "电流表无示数说明电路断路；电压表有示数且接近电源电压，说明电压表通过其他元件与电源两极连通，测的是电源电压，即与电压表并联的电阻断路了。",
    errorTypeHint: "concept",
    figure: "<g stroke='#1A2332' stroke-width='1.5' fill='none'><line x1='45' y1='48' x2='64' y2='48'/><line x1='64' y1='36' x2='64' y2='60'/><line x1='78' y1='42' x2='78' y2='54'/><line x1='78' y1='48' x2='180' y2='48'/><circle cx='180' cy='48' r='2.5' fill='#1A2332'/><line x1='180' y1='48' x2='202' y2='48'/><line x1='202' y1='48' x2='275' y2='48'/><line x1='275' y1='48' x2='275' y2='93'/><circle cx='275' cy='105' r='12'/><text x='275' y='109' font-size='12' fill='#1A2332' text-anchor='middle'>A</text><line x1='275' y1='117' x2='275' y2='165'/><line x1='275' y1='165' x2='251' y2='165'/><rect x='215' y='158' width='36' height='14'/><line x1='219' y1='145' x2='247' y2='145'/><path d='M233,145 L233,157'/><path d='M229,153 L233,157 L237,153'/><line x1='215' y1='165' x2='176' y2='165'/><rect x='140' y='158' width='36' height='14'/><line x1='140' y1='165' x2='45' y2='165'/><line x1='45' y1='165' x2='45' y2='48'/><line x1='140' y1='165' x2='140' y2='118'/><line x1='140' y1='118' x2='146' y2='118'/><circle cx='158' cy='118' r='12'/><text x='158' y='122' font-size='12' fill='#1A2332' text-anchor='middle'>V</text><line x1='170' y1='118' x2='176' y2='118'/><line x1='176' y1='118' x2='176' y2='165'/><text x='158' y='148' font-size='12' fill='#1A2332' text-anchor='middle'>R</text></g>"
  },
  {
    id: "q-p9-83",
    knowledgePointId: "kp-p9-13",
    subject: "physics",
    difficulty: "advanced",
    stem: "三次测得某电阻的阻值分别为 10.2 Ω、10.1 Ω、10.3 Ω，该电阻的测量结果应记为（　）",
    options: [
      "10 Ω",
      "10.3 Ω",
      "10.2 Ω",
      "10.1 Ω"
    ],
    answerIndex: 2,
    explanation: "取平均值：(10.2 + 10.1 + 10.3) ÷ 3 = 10.2 Ω。测量结果应保留与测量精度一致的小数位数，不能随意取整。",
    errorTypeHint: "calculation"
  },
  {
    id: "q-p9-84",
    knowledgePointId: "kp-p9-13",
    subject: "physics",
    difficulty: "challenge",
    stem: "某同学将电压表和电流表位置接反了（电压表串联、电流表并联在电阻两端），闭合开关后（　）",
    options: [
      "两表都烧坏",
      "电流表烧坏，电压表正常",
      "电流表示数几乎为零，电压表示数接近电源电压",
      "两表示数都正常"
    ],
    answerIndex: 2,
    explanation: "电压表内阻很大，串联在电路中使电流几乎为零，电流表几乎无示数；电压表测的是电源电压。因为电流极小，一般不会烧坏电表，但实验无法进行。",
    errorTypeHint: "method",
    figure: "<g stroke='#1A2332' stroke-width='1.5' fill='none'><line x1='45' y1='48' x2='64' y2='48'/><line x1='64' y1='36' x2='64' y2='60'/><line x1='78' y1='42' x2='78' y2='54'/><line x1='78' y1='48' x2='180' y2='48'/><circle cx='180' cy='48' r='2.5' fill='#1A2332'/><line x1='180' y1='48' x2='202' y2='48'/><line x1='202' y1='48' x2='275' y2='48'/><line x1='275' y1='48' x2='275' y2='73'/><circle cx='275' cy='85' r='12'/><text x='275' y='89' font-size='12' fill='#1A2332' text-anchor='middle'>V</text><line x1='275' y1='97' x2='275' y2='165'/><line x1='275' y1='165' x2='176' y2='165'/><rect x='140' y='158' width='36' height='14'/><line x1='140' y1='165' x2='45' y2='165'/><line x1='45' y1='165' x2='45' y2='48'/><line x1='140' y1='165' x2='140' y2='118'/><line x1='140' y1='118' x2='146' y2='118'/><circle cx='158' cy='118' r='12'/><text x='158' y='122' font-size='12' fill='#1A2332' text-anchor='middle'>A</text><line x1='170' y1='118' x2='176' y2='118'/><line x1='176' y1='118' x2='176' y2='165'/><text x='158' y='148' font-size='12' fill='#1A2332' text-anchor='middle'>R</text></g>"
  },
  {
    id: "q-p9-85",
    knowledgePointId: "kp-p9-13",
    subject: "physics",
    difficulty: "challenge",
    stem: "若实验中电流表量程选小了，指针打满偏，则测出的电阻值将（　）",
    options: [
      "偏大",
      "不变",
      "无法判断",
      "偏小"
    ],
    answerIndex: 0,
    explanation: "量程选小导致指针打满偏，实际电流超过量程上限，而读数只能读到满偏刻度，即读出的电流比真实值偏小。由 R = U/I，分母偏小，算出的电阻值偏大。应换用更大量程重新测量。",
    errorTypeHint: "calculation",
    figure: "<g stroke='#1A2332' stroke-width='1.5' fill='none'><line x1='45' y1='48' x2='64' y2='48'/><line x1='64' y1='36' x2='64' y2='60'/><line x1='78' y1='42' x2='78' y2='54'/><line x1='78' y1='48' x2='180' y2='48'/><circle cx='180' cy='48' r='2.5' fill='#1A2332'/><line x1='180' y1='48' x2='202' y2='48'/><line x1='202' y1='48' x2='275' y2='48'/><line x1='275' y1='48' x2='275' y2='93'/><circle cx='275' cy='105' r='12'/><text x='275' y='109' font-size='12' fill='#1A2332' text-anchor='middle'>A</text><line x1='275' y1='117' x2='275' y2='165'/><line x1='275' y1='165' x2='251' y2='165'/><rect x='215' y='158' width='36' height='14'/><line x1='219' y1='145' x2='247' y2='145'/><path d='M233,145 L233,157'/><path d='M229,153 L233,157 L237,153'/><line x1='215' y1='165' x2='176' y2='165'/><rect x='140' y='158' width='36' height='14'/><line x1='140' y1='165' x2='45' y2='165'/><line x1='45' y1='165' x2='45' y2='48'/><line x1='140' y1='165' x2='140' y2='118'/><line x1='140' y1='118' x2='146' y2='118'/><circle cx='158' cy='118' r='12'/><text x='158' y='122' font-size='12' fill='#1A2332' text-anchor='middle'>V</text><line x1='170' y1='118' x2='176' y2='118'/><line x1='176' y1='118' x2='176' y2='165'/><text x='158' y='148' font-size='12' fill='#1A2332' text-anchor='middle'>R</text></g>"
  },
  {
    id: "q-p9-86",
    knowledgePointId: "kp-p9-13",
    subject: "physics",
    difficulty: "advanced",
    stem: "用伏安法测电阻时，若电压表分流导致电流表示数比通过电阻的真实电流大，则测量值比真实值（　）",
    options: [
      "相等",
      "偏小",
      "无法判断",
      "偏大"
    ],
    answerIndex: 1,
    explanation: "电流表示数偏大（含电压表分流），由 R = U/I，分母偏大导致计算出的电阻偏小。这是由于电压表内阻不是无穷大带来的系统误差。",
    errorTypeHint: "concept",
    figure: "<g stroke='#1A2332' stroke-width='1.5' fill='none'><line x1='45' y1='48' x2='64' y2='48'/><line x1='64' y1='36' x2='64' y2='60'/><line x1='78' y1='42' x2='78' y2='54'/><line x1='78' y1='48' x2='180' y2='48'/><circle cx='180' cy='48' r='2.5' fill='#1A2332'/><line x1='180' y1='48' x2='202' y2='48'/><line x1='202' y1='48' x2='275' y2='48'/><line x1='275' y1='48' x2='275' y2='93'/><circle cx='275' cy='105' r='12'/><text x='275' y='109' font-size='12' fill='#1A2332' text-anchor='middle'>A</text><line x1='275' y1='117' x2='275' y2='165'/><line x1='275' y1='165' x2='251' y2='165'/><rect x='215' y='158' width='36' height='14'/><line x1='219' y1='145' x2='247' y2='145'/><path d='M233,145 L233,157'/><path d='M229,153 L233,157 L237,153'/><line x1='215' y1='165' x2='176' y2='165'/><rect x='140' y='158' width='36' height='14'/><line x1='140' y1='165' x2='45' y2='165'/><line x1='45' y1='165' x2='45' y2='48'/><line x1='140' y1='165' x2='140' y2='118'/><line x1='140' y1='118' x2='146' y2='118'/><circle cx='158' cy='118' r='12'/><text x='158' y='122' font-size='12' fill='#1A2332' text-anchor='middle'>V</text><line x1='170' y1='118' x2='176' y2='118'/><line x1='176' y1='118' x2='176' y2='165'/><text x='158' y='148' font-size='12' fill='#1A2332' text-anchor='middle'>R</text></g>"
  },
  {
    id: "q-p9-87",
    knowledgePointId: "kp-p9-14",
    subject: "physics",
    difficulty: "basic",
    stem: "两个电阻 R₁ = 4 Ω、R₂ = 6 Ω 串联，总电阻为（　）",
    options: [
      "5 Ω",
      "2.4 Ω",
      "24 Ω",
      "10 Ω"
    ],
    answerIndex: 3,
    explanation: "串联总电阻 R = R₁ + R₂ = 4 Ω + 6 Ω = 10 Ω。",
    errorTypeHint: "calculation",
    figure: "<g stroke='#1A2332' stroke-width='1.5' fill='none'><line x1='45' y1='60' x2='64' y2='60'/><line x1='64' y1='48' x2='64' y2='72'/><line x1='78' y1='54' x2='78' y2='66'/><line x1='78' y1='60' x2='275' y2='60'/><line x1='275' y1='60' x2='275' y2='170'/><line x1='275' y1='170' x2='236' y2='170'/><rect x='200' y='163' width='36' height='14'/><text x='218' y='158' font-size='12' fill='#0F766E' text-anchor='middle'>R₂=6Ω</text><line x1='200' y1='170' x2='156' y2='170'/><rect x='120' y='163' width='36' height='14'/><text x='138' y='158' font-size='12' fill='#0F766E' text-anchor='middle'>R₁=4Ω</text><line x1='120' y1='170' x2='45' y2='170'/><line x1='45' y1='170' x2='45' y2='60'/></g>"
  },
  {
    id: "q-p9-88",
    knowledgePointId: "kp-p9-14",
    subject: "physics",
    difficulty: "basic",
    stem: "两个阻值相同的电阻并联，总电阻为 R/2。这说明并联电路的总电阻（　）",
    options: [
      "与支路电阻无关",
      "等于各支路电阻之和",
      "大于任一支路电阻",
      "小于任一支路电阻"
    ],
    answerIndex: 3,
    explanation: "并联相当于增加了电流的通道，总电阻一定小于任一支路电阻（相当于\"多开路更好走\"）。串联总电阻才大于任一分电阻。",
    errorTypeHint: "concept"
  },
  {
    id: "q-p9-89",
    knowledgePointId: "kp-p9-14",
    subject: "physics",
    difficulty: "advanced",
    stem: "R₁ = 6 Ω 与 R₂ = 3 Ω 并联，总电阻为（　）",
    options: [
      "18 Ω",
      "9 Ω",
      "4.5 Ω",
      "2 Ω"
    ],
    answerIndex: 3,
    explanation: "1/R并 = 1/6 + 1/3 = 1/2，故 R并 = 2 Ω。也可用两个电阻的公式：R并 = R₁R₂/(R₁+R₂) = 6×3/(6+3) = 2 Ω。注意并联总电阻比最小的 3 Ω 还小。",
    errorTypeHint: "calculation",
    figure: "<g stroke='#1A2332' stroke-width='1.5' fill='none'><line x1='105' y1='55' x2='125' y2='55'/><line x1='125' y1='43' x2='125' y2='67'/><line x1='139' y1='49' x2='139' y2='61'/><line x1='139' y1='55' x2='215' y2='55'/><line x1='105' y1='55' x2='105' y2='165'/><line x1='215' y1='55' x2='215' y2='165'/><line x1='105' y1='95' x2='122' y2='95'/><rect x='122' y='88' width='36' height='14'/><text x='140' y='83' font-size='12' fill='#0F766E' text-anchor='middle'>R₁=6Ω</text><line x1='158' y1='95' x2='215' y2='95'/><line x1='105' y1='140' x2='122' y2='140'/><rect x='122' y='133' width='36' height='14'/><text x='140' y='128' font-size='12' fill='#0F766E' text-anchor='middle'>R₂=3Ω</text><line x1='158' y1='140' x2='215' y2='140'/></g>"
  },
  {
    id: "q-p9-90",
    knowledgePointId: "kp-p9-14",
    subject: "physics",
    difficulty: "advanced",
    stem: "串联电路中 R₁:R₂ = 2:3，则它们两端的电压之比 U₁:U₂ 为（　）",
    options: [
      "5:2",
      "1:1",
      "2:3",
      "3:2"
    ],
    answerIndex: 2,
    explanation: "串联电流相等，由 U = IR，电压与电阻成正比：U₁/U₂ = R₁/R₂ = 2/3。这是\"串联分压\"规律。",
    errorTypeHint: "calculation",
    figure: "<g stroke='#1A2332' stroke-width='1.5' fill='none'><line x1='45' y1='60' x2='64' y2='60'/><line x1='64' y1='48' x2='64' y2='72'/><line x1='78' y1='54' x2='78' y2='66'/><line x1='78' y1='60' x2='275' y2='60'/><line x1='275' y1='60' x2='275' y2='170'/><line x1='275' y1='170' x2='236' y2='170'/><rect x='200' y='163' width='36' height='14'/><line x1='200' y1='170' x2='156' y2='170'/><rect x='120' y='163' width='36' height='14'/><line x1='120' y1='170' x2='45' y2='170'/><line x1='45' y1='170' x2='45' y2='60'/><text x='138' y='155' font-size='12' fill='#1A2332' text-anchor='middle'>R₁</text><text x='218' y='155' font-size='12' fill='#1A2332' text-anchor='middle'>R₂</text><text x='172' y='45' font-size='12' fill='#0F766E' text-anchor='middle'>R₁:R₂=2:3</text></g>"
  },
  {
    id: "q-p9-91",
    knowledgePointId: "kp-p9-14",
    subject: "physics",
    difficulty: "advanced",
    stem: "并联电路中 R₁:R₂ = 2:3，则通过它们的电流之比 I₁:I₂ 为（　）",
    options: [
      "3:2",
      "1:1",
      "5:6",
      "2:3"
    ],
    answerIndex: 0,
    explanation: "并联各支路电压相等，由 I = U/R，电流与电阻成反比：I₁/I₂ = R₂/R₁ = 3/2。这是\"并联分流\"规律。",
    errorTypeHint: "calculation",
    figure: "<g stroke='#1A2332' stroke-width='1.5' fill='none'><line x1='105' y1='55' x2='125' y2='55'/><line x1='125' y1='43' x2='125' y2='67'/><line x1='139' y1='49' x2='139' y2='61'/><line x1='139' y1='55' x2='215' y2='55'/><line x1='105' y1='55' x2='105' y2='165'/><line x1='215' y1='55' x2='215' y2='165'/><line x1='105' y1='95' x2='137' y2='95'/><rect x='137' y='88' width='36' height='14'/><line x1='173' y1='95' x2='215' y2='95'/><line x1='105' y1='140' x2='137' y2='140'/><rect x='137' y='133' width='36' height='14'/><line x1='173' y1='140' x2='215' y2='140'/><text x='155' y='82' font-size='12' fill='#1A2332' text-anchor='middle'>R₁</text><text x='155' y='127' font-size='12' fill='#1A2332' text-anchor='middle'>R₂</text><text x='160' y='40' font-size='12' fill='#0F766E' text-anchor='middle'>R₁:R₂=2:3</text></g>"
  },
  {
    id: "q-p9-92",
    knowledgePointId: "kp-p9-14",
    subject: "physics",
    difficulty: "challenge",
    stem: "3 个 6 Ω 的电阻并联，总电阻为（　）",
    options: [
      "2 Ω",
      "12 Ω",
      "18 Ω",
      "6 Ω"
    ],
    answerIndex: 0,
    explanation: "n 个相同电阻 R 并联，总电阻为 R/n。所以 3 个 6 Ω 并联：6 ÷ 3 = 2 Ω。也可由 1/R并 = 3 × (1/6) = 1/2 得 R并 = 2 Ω。",
    errorTypeHint: "calculation",
    figure: "<g stroke='#1A2332' stroke-width='1.5' fill='none'><line x1='105' y1='50' x2='125' y2='50'/><line x1='125' y1='38' x2='125' y2='62'/><line x1='139' y1='44' x2='139' y2='56'/><line x1='139' y1='50' x2='215' y2='50'/><line x1='105' y1='50' x2='105' y2='190'/><line x1='215' y1='50' x2='215' y2='190'/><line x1='105' y1='85' x2='122' y2='85'/><rect x='122' y='78' width='36' height='14'/><text x='140' y='73' font-size='12' fill='#0F766E' text-anchor='middle'>R=6Ω</text><line x1='158' y1='85' x2='215' y2='85'/><line x1='105' y1='130' x2='122' y2='130'/><rect x='122' y='123' width='36' height='14'/><text x='140' y='118' font-size='12' fill='#0F766E' text-anchor='middle'>R=6Ω</text><line x1='158' y1='130' x2='215' y2='130'/><line x1='105' y1='175' x2='122' y2='175'/><rect x='122' y='168' width='36' height='14'/><text x='140' y='163' font-size='12' fill='#0F766E' text-anchor='middle'>R=6Ω</text><line x1='158' y1='175' x2='215' y2='175'/></g>"
  },
  {
    id: "q-p9-93",
    knowledgePointId: "kp-p9-14",
    subject: "physics",
    difficulty: "challenge",
    stem: "电阻 R₁ 与 R₂ 串联接在电源上，R₁ 两端电压为 4 V，电源电压为 10 V，R₂ 两端电压为（　）",
    options: [
      "4 V",
      "2.5 V",
      "6 V",
      "10 V"
    ],
    answerIndex: 2,
    explanation: "串联电路总电压等于各部分电压之和：U = U₁ + U₂，故 U₂ = U − U₁ = 10 V − 4 V = 6 V。",
    errorTypeHint: "calculation",
    figure: "<g stroke='#1A2332' stroke-width='1.5' fill='none'><line x1='45' y1='60' x2='64' y2='60'/><line x1='64' y1='48' x2='64' y2='72'/><line x1='78' y1='54' x2='78' y2='66'/><line x1='78' y1='60' x2='275' y2='60'/><line x1='275' y1='60' x2='275' y2='170'/><line x1='275' y1='170' x2='236' y2='170'/><rect x='200' y='163' width='36' height='14'/><line x1='200' y1='170' x2='156' y2='170'/><rect x='120' y='163' width='36' height='14'/><line x1='120' y1='170' x2='45' y2='170'/><line x1='45' y1='170' x2='45' y2='60'/><text x='138' y='155' font-size='12' fill='#1A2332' text-anchor='middle'>R₁</text><text x='218' y='155' font-size='12' fill='#1A2332' text-anchor='middle'>R₂</text><text x='71' y='42' font-size='12' fill='#0F766E' text-anchor='middle'>10 V</text><text x='138' y='197' font-size='12' fill='#0F766E' text-anchor='middle'>4 V</text></g>"
  },
  {
    id: "q-p9-94",
    knowledgePointId: "kp-p9-14",
    subject: "physics",
    difficulty: "challenge",
    stem: "一根粗细均匀的电阻丝，对折后接入电路，其电阻变为原来的（　）",
    options: [
      "1/4",
      "1/2",
      "2 倍",
      "4 倍"
    ],
    answerIndex: 0,
    explanation: "对折后长度减半（电阻减半），横截面积加倍（电阻再减半），总效果：R 变为原来的 1/2 × 1/2 = 1/4。",
    errorTypeHint: "calculation"
  },
  {
    id: "q-p9-95",
    knowledgePointId: "kp-p9-15",
    subject: "physics",
    difficulty: "basic",
    stem: "电能的国际单位是（　）",
    options: [
      "瓦特",
      "千瓦时",
      "焦耳",
      "伏特"
    ],
    answerIndex: 2,
    explanation: "电能（电功）的国际单位是焦耳（J）。千瓦时（kW·h，即\"度\"）是常用单位，1 kW·h = 3.6×10⁶ J。瓦特是电功率单位，伏特是电压单位。",
    errorTypeHint: "concept"
  },
  {
    id: "q-p9-96",
    knowledgePointId: "kp-p9-15",
    subject: "physics",
    difficulty: "basic",
    stem: "1 kW·h 等于（　）",
    options: [
      "3.6×10⁷ J",
      "1000 J",
      "3.6×10⁶ J",
      "3.6×10⁵ J"
    ],
    answerIndex: 2,
    explanation: "1 kW·h = 1000 W × 3600 s = 3.6×10⁶ J。",
    errorTypeHint: "calculation"
  },
  {
    id: "q-p9-97",
    knowledgePointId: "kp-p9-15",
    subject: "physics",
    difficulty: "basic",
    stem: "电流做功的过程，实际上是（　）",
    options: [
      "电能凭空产生的过程",
      "电能转化为其他形式能的过程",
      "其他形式能转化为电能的过程",
      "电荷消失的过程"
    ],
    answerIndex: 1,
    explanation: "电流做功的过程就是消耗电能、把电能转化为其他形式能（光能、内能、机械能等）的过程。电流做多少功，就消耗多少电能。",
    errorTypeHint: "concept"
  },
  {
    id: "q-p9-98",
    knowledgePointId: "kp-p9-15",
    subject: "physics",
    difficulty: "advanced",
    stem: "某用电器接在 220 V 电路中，通过的电流为 0.5 A，工作 2 min，电流做的功为（　）",
    options: [
      "6600 J",
      "132 J",
      "13200 J",
      "220 J"
    ],
    answerIndex: 2,
    explanation: "W = UIt = 220 V × 0.5 A × 120 s = 13200 J。注意时间要换算成秒：2 min = 120 s。",
    errorTypeHint: "calculation"
  },
  {
    id: "q-p9-99",
    knowledgePointId: "kp-p9-15",
    subject: "physics",
    difficulty: "advanced",
    stem: "电能表是测量（　）的仪表",
    options: [
      "电功率",
      "电压",
      "电功（用电器消耗的电能）",
      "电流"
    ],
    answerIndex: 2,
    explanation: "电能表（旧称电度表）测量的是用电器在一段时间内消耗的电能，即电流所做的功，单位是 kW·h。电功率要用功率表或通过计算得到。",
    errorTypeHint: "concept"
  },
  {
    id: "q-p9-100",
    knowledgePointId: "kp-p9-15",
    subject: "physics",
    difficulty: "advanced",
    stem: "电能表月初示数为 1234.5 kW·h，月底为 1284.5 kW·h，本月用电（　）",
    options: [
      "500 kW·h",
      "5 kW·h",
      "55 kW·h",
      "50 kW·h"
    ],
    answerIndex: 3,
    explanation: "用电量 = 月底示数 − 月初示数 = 1284.5 − 1234.5 = 50 kW·h。",
    errorTypeHint: "calculation"
  },
  {
    id: "q-p9-101",
    knowledgePointId: "kp-p9-15",
    subject: "physics",
    difficulty: "challenge",
    stem: "某 220 V 1000 W 的电热水器工作 0.5 h，消耗的电能是（　）",
    options: [
      "2 kW·h",
      "0.5 kW·h",
      "1800 kW·h",
      "1 kW·h"
    ],
    answerIndex: 1,
    explanation: "P = 1000 W = 1 kW，W = Pt = 1 kW × 0.5 h = 0.5 kW·h。",
    errorTypeHint: "calculation"
  },
  {
    id: "q-p9-102",
    knowledgePointId: "kp-p9-15",
    subject: "physics",
    difficulty: "challenge",
    stem: "关于电功和电能，下列说法正确的是（　）",
    options: [
      "用电器通电时间越长，电流做的功一定越多",
      "电功用 W 表示，单位是瓦特",
      "电能表上的数字单位是焦耳",
      "电流做了多少功，就消耗了多少电能"
    ],
    answerIndex: 3,
    explanation: "电功单位是焦耳（J）；电能表单位是 kW·h；W = UIt，通电时间长但电压电流小的话功不一定多。电流做功的过程就是消耗电能的过程，二者在数值上相等。",
    errorTypeHint: "concept"
  },
  {
    id: "q-p9-103",
    knowledgePointId: "kp-p9-16",
    subject: "physics",
    difficulty: "basic",
    stem: "电功率表示（　）",
    options: [
      "电压的大小",
      "电流做功的多少",
      "电流的大小",
      "电流做功的快慢"
    ],
    answerIndex: 3,
    explanation: "电功率是电流做功快慢的物理量，等于单位时间内电流做的功：P = W/t。做功多少还看时间，功率才是\"快慢\"。",
    errorTypeHint: "concept"
  },
  {
    id: "q-p9-104",
    knowledgePointId: "kp-p9-16",
    subject: "physics",
    difficulty: "basic",
    stem: "一台电风扇标有\"220 V 60 W\"，\"60 W\"指的是（　）",
    options: [
      "额定功率",
      "实际功率",
      "最大功率",
      "平均功率"
    ],
    answerIndex: 0,
    explanation: "\"220 V\"是额定电压，\"60 W\"是额定功率，即在额定电压 220 V 下正常工作时的功率。实际功率随实际电压变化。",
    errorTypeHint: "concept"
  },
  {
    id: "q-p9-105",
    knowledgePointId: "kp-p9-16",
    subject: "physics",
    difficulty: "basic",
    stem: "标有\"220 V 40 W\"和\"220 V 100 W\"的两盏灯都正常发光时，较亮的是（　）",
    options: [
      "无法判断",
      "两灯一样亮",
      "100 W 的灯",
      "40 W 的灯"
    ],
    answerIndex: 2,
    explanation: "灯泡亮度由实际功率决定。两灯都正常发光，实际功率分别等于额定功率 40 W 和 100 W，100 W 的实际功率大，更亮。",
    errorTypeHint: "concept"
  },
  {
    id: "q-p9-106",
    knowledgePointId: "kp-p9-16",
    subject: "physics",
    difficulty: "advanced",
    stem: "一个\"220 V 100 W\"的灯泡正常工作时的电流约为（　）",
    options: [
      "0.45 A",
      "2.2 A",
      "10 A",
      "4.84 A"
    ],
    answerIndex: 0,
    explanation: "I = P/U = 100 W ÷ 220 V ≈ 0.45 A。",
    errorTypeHint: "calculation"
  },
  {
    id: "q-p9-107",
    knowledgePointId: "kp-p9-16",
    subject: "physics",
    difficulty: "advanced",
    stem: "下列关于电功率的说法正确的是（　）",
    options: [
      "用电器的实际功率可能大于、等于或小于额定功率",
      "用电器的电功率越大，消耗的电能越多",
      "额定功率大的用电器做功一定快",
      "电功率与通电时间成反比"
    ],
    answerIndex: 0,
    explanation: "实际功率取决于实际电压，可大于、等于或小于额定功率。消耗电能还与时间有关；只有在额定电压下，额定功率大的做功才快；P = W/t 是比值定义，不能说 P 与 t 成反比。",
    errorTypeHint: "concept"
  },
  {
    id: "q-p9-108",
    knowledgePointId: "kp-p9-16",
    subject: "physics",
    difficulty: "advanced",
    stem: "\"220 V 100 W\"的灯泡接在 110 V 电路中（电阻不变），实际功率为（　）",
    options: [
      "100 W",
      "200 W",
      "50 W",
      "25 W"
    ],
    answerIndex: 3,
    explanation: "R = U额²/P额 = 220²/100 = 484 Ω，P实 = U实²/R = 110²/484 = 25 W。电压减半，功率变为 1/4（不是 1/2）。",
    errorTypeHint: "calculation"
  },
  {
    id: "q-p9-109",
    knowledgePointId: "kp-p9-16",
    subject: "physics",
    difficulty: "challenge",
    stem: "电动机正常工作时，下列计算电功率的公式中不适用的是（　）",
    options: [
      "P = U²/R",
      "P = W/t",
      "P = UI",
      "P = I²R"
    ],
    answerIndex: 0,
    explanation: "电动机是非纯电阻元件，电能大部分转化为机械能。P = UI 和 P = W/t 普遍适用；P = I²R 算的是发热功率；P = U²/R 只适用于纯电阻，用在电动机上会算错。",
    errorTypeHint: "concept"
  },
  {
    id: "q-p9-110",
    knowledgePointId: "kp-p9-16",
    subject: "physics",
    difficulty: "challenge",
    stem: "两灯 L₁\"6 V 3 W\"、L₂\"6 V 6 W\"串联在 6 V 电路中，实际功率较大的是（　）",
    options: [
      "无法判断",
      "L₁",
      "一样大",
      "L₂"
    ],
    answerIndex: 1,
    explanation: "串联电流相等，P = I²R，电阻大的实际功率大。R₁ = U²/P = 36/3 = 12 Ω，R₂ = 36/6 = 6 Ω，R₁ > R₂，故 L₁ 实际功率大、更亮。注意：正常发光时 L₂ 更亮，但串联时反而是 L₁ 亮。",
    errorTypeHint: "calculation",
    figure: "<g stroke='#1A2332' stroke-width='1.5' fill='none'><line x1='45' y1='55' x2='64' y2='55'/><line x1='64' y1='43' x2='64' y2='67'/><line x1='78' y1='49' x2='78' y2='61'/><line x1='78' y1='55' x2='275' y2='55'/><line x1='275' y1='55' x2='275' y2='155'/><line x1='275' y1='155' x2='242' y2='155'/><circle cx='230' cy='155' r='12'/><line x1='222' y1='147' x2='238' y2='163'/><line x1='238' y1='147' x2='222' y2='163'/><line x1='218' y1='155' x2='142' y2='155'/><circle cx='130' cy='155' r='12'/><line x1='122' y1='147' x2='138' y2='163'/><line x1='138' y1='147' x2='122' y2='163'/><line x1='118' y1='155' x2='45' y2='155'/><line x1='45' y1='155' x2='45' y2='55'/><text x='71' y='40' font-size='12' fill='#0F766E' text-anchor='middle'>6 V</text><text x='130' y='183' font-size='12' fill='#1A2332' text-anchor='middle'>L₁</text><text x='130' y='199' font-size='12' fill='#0F766E' text-anchor='middle'>6 V 3 W</text><text x='230' y='183' font-size='12' fill='#1A2332' text-anchor='middle'>L₂</text><text x='230' y='199' font-size='12' fill='#0F766E' text-anchor='middle'>6 V 6 W</text></g>"
  },
  {
    id: "q-p9-111",
    knowledgePointId: "kp-p9-17",
    subject: "physics",
    difficulty: "basic",
    stem: "测量小灯泡电功率的实验原理是（　）",
    options: [
      "W = UIt",
      "R = U/I",
      "Q = I²Rt",
      "P = UI"
    ],
    answerIndex: 3,
    explanation: "测小灯泡电功率的原理是 P = UI：用电压表测灯泡两端电压，用电流表测电流，相乘得功率。R = U/I 是测电阻的原理。",
    errorTypeHint: "concept"
  },
  {
    id: "q-p9-112",
    knowledgePointId: "kp-p9-17",
    subject: "physics",
    difficulty: "basic",
    stem: "测小灯泡功率实验中，需要测量的物理量是（　）",
    options: [
      "电流和时间",
      "电压和电阻",
      "电流和电阻",
      "电压和电流"
    ],
    answerIndex: 3,
    explanation: "由 P = UI 可知，只要测出灯泡两端的电压 U 和通过的电流 I，即可算出电功率。",
    errorTypeHint: "method"
  },
  {
    id: "q-p9-113",
    knowledgePointId: "kp-p9-17",
    subject: "physics",
    difficulty: "basic",
    stem: "测小灯泡功率实验中，闭合开关前滑动变阻器滑片应置于（　）",
    options: [
      "中间位置",
      "阻值最小处",
      "任意位置",
      "阻值最大处"
    ],
    answerIndex: 3,
    explanation: "闭合开关前把滑片移到阻值最大处，使电路电流最小，保护灯泡和电表不被过大电流损坏。",
    errorTypeHint: "method"
  },
  {
    id: "q-p9-114",
    knowledgePointId: "kp-p9-17",
    subject: "physics",
    difficulty: "advanced",
    stem: "额定电压 2.5 V 的小灯泡，当电压表示数为 2.5 V 时，测出的功率是（　）",
    options: [
      "实际功率",
      "平均功率",
      "最大功率",
      "额定功率"
    ],
    answerIndex: 3,
    explanation: "小灯泡在额定电压下正常发光，此时的功率就是额定功率。电压低于或高于额定电压时测出的是实际功率。",
    errorTypeHint: "concept"
  },
  {
    id: "q-p9-115",
    knowledgePointId: "kp-p9-17",
    subject: "physics",
    difficulty: "advanced",
    stem: "测小灯泡功率实验中多次测量的目的是（　）",
    options: [
      "求小灯泡的电阻",
      "探究电流与电压的关系",
      "取平均值减小误差",
      "测量不同电压下的实际功率，观察亮度变化"
    ],
    answerIndex: 3,
    explanation: "在不同电压（如低于、等于、高于额定电压）下测量，是为了观察实际功率和亮度的变化规律。不同电压下功率本来就不同，不能求平均值——这是与测电阻实验的重要区别。",
    errorTypeHint: "method"
  },
  {
    id: "q-p9-116",
    knowledgePointId: "kp-p9-17",
    subject: "physics",
    difficulty: "advanced",
    stem: "实验中发现小灯泡不亮，但电压表和电流表都有示数且较小。原因可能是（　）",
    options: [
      "电源没电",
      "灯泡短路",
      "灯泡断路",
      "滑动变阻器接入阻值太大，实际功率太小"
    ],
    answerIndex: 3,
    explanation: "两表都有示数说明电路是通路；示数较小说明电流小、灯泡实际功率远小于额定功率，不足以发光。应调节滑动变阻器减小接入阻值。灯泡断路时电流表无示数；短路时电压表无示数。",
    errorTypeHint: "concept",
    figure: "<g stroke='#1A2332' stroke-width='1.5' fill='none'><line x1='45' y1='48' x2='64' y2='48'/><line x1='64' y1='36' x2='64' y2='60'/><line x1='78' y1='42' x2='78' y2='54'/><line x1='78' y1='48' x2='180' y2='48'/><circle cx='180' cy='48' r='2.5' fill='#1A2332'/><line x1='180' y1='48' x2='202' y2='48'/><line x1='202' y1='48' x2='275' y2='48'/><line x1='275' y1='48' x2='275' y2='93'/><circle cx='275' cy='105' r='12'/><text x='275' y='109' font-size='12' fill='#1A2332' text-anchor='middle'>A</text><line x1='275' y1='117' x2='275' y2='165'/><line x1='275' y1='165' x2='251' y2='165'/><rect x='215' y='158' width='36' height='14'/><line x1='219' y1='145' x2='247' y2='145'/><path d='M233,145 L233,157'/><path d='M229,153 L233,157 L237,153'/><line x1='215' y1='165' x2='182' y2='165'/><circle cx='170' cy='165' r='12'/><line x1='162' y1='157' x2='178' y2='173'/><line x1='178' y1='157' x2='162' y2='173'/><line x1='158' y1='165' x2='45' y2='165'/><line x1='45' y1='165' x2='45' y2='48'/><line x1='158' y1='165' x2='158' y2='118'/><circle cx='170' cy='118' r='12'/><text x='170' y='122' font-size='12' fill='#1A2332' text-anchor='middle'>V</text><line x1='182' y1='118' x2='182' y2='165'/><text x='170' y='197' font-size='12' fill='#1A2332' text-anchor='middle'>L</text></g>"
  },
  {
    id: "q-p9-117",
    knowledgePointId: "kp-p9-17",
    subject: "physics",
    difficulty: "challenge",
    stem: "小灯泡标有\"3.8 V 0.3 A\"，在 3.8 V 电压下工作 10 s 消耗的电能是（　）",
    options: [
      "114 J",
      "38 J",
      "3.8 J",
      "11.4 J"
    ],
    answerIndex: 3,
    explanation: "W = UIt = 3.8 V × 0.3 A × 10 s = 11.4 J。",
    errorTypeHint: "calculation"
  },
  {
    id: "q-p9-118",
    knowledgePointId: "kp-p9-17",
    subject: "physics",
    difficulty: "challenge",
    stem: "测小灯泡功率实验中，若电流表量程选 0~0.6 A，电压表量程选 0~3 V，测量\"3.8 V 0.3 A\"的灯泡会（　）",
    options: [
      "两表量程都不够",
      "电流表量程不够",
      "正常测量",
      "电压表量程不够，无法测额定功率"
    ],
    answerIndex: 3,
    explanation: "灯泡额定电压 3.8 V 超过电压表 3 V 量程，测不到额定电压下的功率（指针会打满偏）。应换用 0~15 V 量程；电流 0.3 A 未超过 0.6 A 量程，电流表没问题。",
    errorTypeHint: "method"
  },
  {
    id: "q-p9-119",
    knowledgePointId: "kp-p9-18",
    subject: "physics",
    difficulty: "basic",
    stem: "焦耳定律的表达式是（　）",
    options: [
      "Q = I²Rt",
      "Q = W/t",
      "Q = UIt",
      "Q = U²t/R"
    ],
    answerIndex: 0,
    explanation: "焦耳定律：Q = I²Rt，普遍适用于任何电路。Q = UIt 和 Q = U²t/R 只适用于纯电阻电路。Q = W/t 不是焦耳定律（那是功率的定义）。",
    errorTypeHint: "concept"
  },
  {
    id: "q-p9-120",
    knowledgePointId: "kp-p9-18",
    subject: "physics",
    difficulty: "basic",
    stem: "电热器是利用电流的（　）工作的",
    options: [
      "热效应",
      "化学效应",
      "磁效应",
      "光效应"
    ],
    answerIndex: 0,
    explanation: "电热器（电熨斗、电热水壶、电热毯等）利用电流的热效应：电流通过电阻产生热量（焦耳定律）。电镀利用化学效应，电磁铁利用磁效应。",
    errorTypeHint: "concept"
  },
  {
    id: "q-p9-121",
    knowledgePointId: "kp-p9-18",
    subject: "physics",
    difficulty: "advanced",
    stem: "通过某电阻的电流增大为原来的 2 倍，在相同时间内产生的热量为原来的（　）",
    options: [
      "1/2",
      "4 倍",
      "1/4",
      "2 倍"
    ],
    answerIndex: 1,
    explanation: "由 Q = I²Rt，电阻、时间不变时，Q 与 I² 成正比。电流加倍，热量变为 2² = 4 倍。",
    errorTypeHint: "calculation"
  },
  {
    id: "q-p9-122",
    knowledgePointId: "kp-p9-18",
    subject: "physics",
    difficulty: "advanced",
    stem: "两个电阻 R₁ = 5 Ω、R₂ = 10 Ω 串联在电路中，相同时间内产生热量之比 Q₁:Q₂ 为（　）",
    options: [
      "2:1",
      "1:1",
      "1:2",
      "1:4"
    ],
    answerIndex: 2,
    explanation: "串联电流相等，由 Q = I²Rt，Q 与 R 成正比：Q₁/Q₂ = R₁/R₂ = 5/10 = 1/2。",
    errorTypeHint: "calculation",
    figure: "<g stroke='#1A2332' stroke-width='1.5' fill='none'><line x1='45' y1='60' x2='64' y2='60'/><line x1='64' y1='48' x2='64' y2='72'/><line x1='78' y1='54' x2='78' y2='66'/><line x1='78' y1='60' x2='275' y2='60'/><line x1='275' y1='60' x2='275' y2='170'/><line x1='275' y1='170' x2='236' y2='170'/><rect x='200' y='163' width='36' height='14'/><text x='218' y='158' font-size='12' fill='#0F766E' text-anchor='middle'>R₂=10Ω</text><line x1='200' y1='170' x2='156' y2='170'/><rect x='120' y='163' width='36' height='14'/><text x='138' y='158' font-size='12' fill='#0F766E' text-anchor='middle'>R₁=5Ω</text><line x1='120' y1='170' x2='45' y2='170'/><line x1='45' y1='170' x2='45' y2='60'/></g>"
  },
  {
    id: "q-p9-123",
    knowledgePointId: "kp-p9-18",
    subject: "physics",
    difficulty: "advanced",
    stem: "两个相同电阻并联在电路中，相同时间内产生的总热量与单个电阻产生热量之比为（　）",
    options: [
      "2:1",
      "1:1",
      "1:2",
      "4:1"
    ],
    answerIndex: 0,
    explanation: "并联电压相等、电阻相同，每个电阻产生相同热量 Q。总热量为 2Q，与单个的比为 2:1。",
    errorTypeHint: "calculation",
    figure: "<g stroke='#1A2332' stroke-width='1.5' fill='none'><line x1='105' y1='55' x2='125' y2='55'/><line x1='125' y1='43' x2='125' y2='67'/><line x1='139' y1='49' x2='139' y2='61'/><line x1='139' y1='55' x2='215' y2='55'/><line x1='105' y1='55' x2='105' y2='165'/><line x1='215' y1='55' x2='215' y2='165'/><line x1='105' y1='95' x2='122' y2='95'/><rect x='122' y='88' width='36' height='14'/><text x='140' y='83' font-size='12' fill='#0F766E' text-anchor='middle'>R</text><line x1='158' y1='95' x2='215' y2='95'/><line x1='105' y1='140' x2='122' y2='140'/><rect x='122' y='133' width='36' height='14'/><text x='140' y='128' font-size='12' fill='#0F766E' text-anchor='middle'>R</text><line x1='158' y1='140' x2='215' y2='140'/></g>"
  },
  {
    id: "q-p9-124",
    knowledgePointId: "kp-p9-18",
    subject: "physics",
    difficulty: "challenge",
    stem: "一台电动机正常工作时，电功 W 与电热 Q 的关系是（　）",
    options: [
      "W > Q",
      "W = Q",
      "无法比较",
      "W < Q"
    ],
    answerIndex: 0,
    explanation: "电动机是非纯电阻用电器，电能大部分转化为机械能，小部分转化为内能（电热），所以 W > Q。只有纯电阻（电热器）中 W = Q。",
    errorTypeHint: "concept"
  },
  {
    id: "q-p9-125",
    knowledgePointId: "kp-p9-18",
    subject: "physics",
    difficulty: "challenge",
    stem: "一根 100 Ω 的电阻丝接在 220 V 电源上，10 min 产生的热量是（　）",
    options: [
      "4.84×10⁶ J",
      "2.9×10⁵ J",
      "4.84×10⁵ J",
      "2.9×10⁶ J"
    ],
    answerIndex: 1,
    explanation: "纯电阻电路 Q = U²t/R = (220 V)² × 600 s ÷ 100 Ω = 48400 × 600 ÷ 100 = 2.904×10⁵ J ≈ 2.9×10⁵ J。注意时间要换算成秒：10 min = 600 s。",
    errorTypeHint: "calculation"
  },
  {
    id: "q-p9-126",
    knowledgePointId: "kp-p9-18",
    subject: "physics",
    difficulty: "challenge",
    stem: "在\"探究电流产生的热量与电阻的关系\"实验中，两电阻串联的目的是（　）",
    options: [
      "使两电阻阻值相等",
      "使两电阻电压相等",
      "使两电阻电流和通电时间相等",
      "使热量相等"
    ],
    answerIndex: 2,
    explanation: "串联电路电流处处相等，两电阻通电时间也相同，这样就控制了 I 和 t 不变，只改变 R，从而探究 Q 与 R 的关系（控制变量法）。",
    errorTypeHint: "method",
    figure: "<g stroke='#1A2332' stroke-width='1.5' fill='none'><line x1='45' y1='60' x2='64' y2='60'/><line x1='64' y1='48' x2='64' y2='72'/><line x1='78' y1='54' x2='78' y2='66'/><line x1='78' y1='60' x2='180' y2='60'/><circle cx='180' cy='60' r='2.5' fill='#1A2332'/><line x1='180' y1='60' x2='202' y2='60'/><line x1='202' y1='60' x2='275' y2='60'/><line x1='275' y1='60' x2='275' y2='170'/><line x1='275' y1='170' x2='236' y2='170'/><rect x='200' y='163' width='36' height='14'/><line x1='200' y1='170' x2='156' y2='170'/><rect x='120' y='163' width='36' height='14'/><line x1='120' y1='170' x2='45' y2='170'/><line x1='45' y1='170' x2='45' y2='60'/><text x='138' y='155' font-size='12' fill='#1A2332' text-anchor='middle'>R₁</text><text x='218' y='155' font-size='12' fill='#1A2332' text-anchor='middle'>R₂</text></g>"
  },
  {
    id: "q-p9-127",
    knowledgePointId: "kp-p9-19",
    subject: "physics",
    difficulty: "basic",
    stem: "我国家庭电路的电压是（　）",
    options: [
      "380 V",
      "220 V",
      "110 V",
      "36 V"
    ],
    answerIndex: 1,
    explanation: "我国家庭电路电压为 220 V。380 V 是工业动力电路电压，36 V 是对人体安全的电压上限，110 V 是部分国家的家庭电压。",
    errorTypeHint: "concept"
  },
  {
    id: "q-p9-128",
    knowledgePointId: "kp-p9-19",
    subject: "physics",
    difficulty: "basic",
    stem: "家庭电路中，各用电器之间的连接方式及开关的接法是（　）",
    options: [
      "用电器并联，开关接零线",
      "用电器串联，开关接零线",
      "用电器串联，开关接火线",
      "用电器并联，开关接火线"
    ],
    answerIndex: 3,
    explanation: "各用电器并联，互不影响且都在 220 V 下工作。开关必须接在火线与用电器之间，断开后用电器不带电，更换维修才安全。",
    errorTypeHint: "concept"
  },
  {
    id: "q-p9-129",
    knowledgePointId: "kp-p9-19",
    subject: "physics",
    difficulty: "advanced",
    stem: "用测电笔辨别火线和零线时，正确的使用方法是（　）",
    options: [
      "手接触笔尖金属体，笔尖接触导线",
      "手不接触测电笔任何部位",
      "用手握住笔尖金属体",
      "手接触笔尾金属体，笔尖接触导线"
    ],
    answerIndex: 3,
    explanation: "使用测电笔时手必须接触笔尾金属体（通过人体、大地形成回路使氖管发光），笔尖接触导线。不能接触笔尖金属体，否则会触电。",
    errorTypeHint: "method"
  },
  {
    id: "q-p9-130",
    knowledgePointId: "kp-p9-19",
    subject: "physics",
    difficulty: "advanced",
    stem: "三孔插座的正确接法是（　）",
    options: [
      "左零右火上接地",
      "左零右接地上接火",
      "左火右接地上接零",
      "左火右零上接地"
    ],
    answerIndex: 0,
    explanation: "三孔插座标准接法：\"左零右火上接地\"。上孔接地线，金属外壳的用电器接地后即使漏电，电流也会导入大地，防止触电。",
    errorTypeHint: "concept"
  },
  {
    id: "q-p9-131",
    knowledgePointId: "kp-p9-19",
    subject: "physics",
    difficulty: "challenge",
    stem: "螺口灯泡接入家庭电路时，螺旋套应接在（　）",
    options: [
      "开关上",
      "地线上",
      "零线上",
      "火线上"
    ],
    answerIndex: 2,
    explanation: "螺旋套外露，容易被人接触，因此必须接在零线上（零线对地电压为 0）。火线接灯泡顶端的金属点，开关接火线与灯泡之间。",
    errorTypeHint: "concept"
  },
  {
    id: "q-p9-132",
    knowledgePointId: "kp-p9-20",
    subject: "physics",
    difficulty: "basic",
    stem: "家庭电路中电流过大的原因可能是（　）",
    options: [
      "电压过高",
      "短路或用电器总功率过大",
      "开关接触不良",
      "用电器总功率过小"
    ],
    answerIndex: 1,
    explanation: "电流过大的两个原因：①短路——电流不经过用电器直接从火线到零线，电阻极小电流极大；②过载——同时使用的用电器总功率过大，由 I = P/U 知电流过大。",
    errorTypeHint: "concept"
  },
  {
    id: "q-p9-133",
    knowledgePointId: "kp-p9-20",
    subject: "physics",
    difficulty: "basic",
    stem: "家庭电路中的保险丝应选用（　）",
    options: [
      "铁丝",
      "钨丝",
      "铅锑合金丝",
      "铜丝"
    ],
    answerIndex: 2,
    explanation: "保险丝由电阻率大、熔点低的铅锑合金制成，电流过大时发热熔断切断电路。铜丝、铁丝熔点高不会熔断；钨丝用于灯泡灯丝。",
    errorTypeHint: "concept"
  },
  {
    id: "q-p9-134",
    knowledgePointId: "kp-p9-20",
    subject: "physics",
    difficulty: "advanced",
    stem: "家庭电路电压 220 V，一台\"220 V 1100 W\"的空调单独工作时，通过保险丝的电流约为（　）",
    options: [
      "10 A",
      "5 A",
      "20 A",
      "50 A"
    ],
    answerIndex: 1,
    explanation: "I = P/U = 1100 W ÷ 220 V = 5 A。",
    errorTypeHint: "calculation"
  },
  {
    id: "q-p9-135",
    knowledgePointId: "kp-p9-20",
    subject: "physics",
    difficulty: "advanced",
    stem: "把标有\"220 V 1000 W\"的电炉和\"220 V 2000 W\"的空调同时接入家庭电路，干路电流约为（　）",
    options: [
      "3 A",
      "13.6 A",
      "4.5 A",
      "9.1 A"
    ],
    answerIndex: 1,
    explanation: "总功率 P = 1000 + 2000 = 3000 W，I = P/U = 3000 ÷ 220 ≈ 13.6 A。总功率越大，干路电流越大，超过限度就可能过载。",
    errorTypeHint: "calculation",
    figure: "<g stroke='#1A2332' stroke-width='1.5' fill='none'><line x1='105' y1='50' x2='125' y2='50'/><line x1='125' y1='38' x2='125' y2='62'/><line x1='139' y1='44' x2='139' y2='56'/><line x1='139' y1='50' x2='215' y2='50'/><line x1='105' y1='50' x2='105' y2='175'/><line x1='215' y1='50' x2='215' y2='175'/><line x1='105' y1='95' x2='137' y2='95'/><rect x='137' y='88' width='36' height='14'/><line x1='173' y1='95' x2='215' y2='95'/><line x1='105' y1='145' x2='137' y2='145'/><rect x='137' y='138' width='36' height='14'/><line x1='173' y1='145' x2='215' y2='145'/><text x='160' y='38' font-size='12' fill='#0F766E' text-anchor='middle'>220 V</text><text x='155' y='80' font-size='12' fill='#1A2332' text-anchor='middle'>电炉</text><text x='155' y='115' font-size='12' fill='#0F766E' text-anchor='middle'>220 V 1000 W</text><text x='155' y='130' font-size='12' fill='#1A2332' text-anchor='middle'>空调</text><text x='155' y='165' font-size='12' fill='#0F766E' text-anchor='middle'>220 V 2000 W</text></g>"
  },
  {
    id: "q-p9-136",
    knowledgePointId: "kp-p9-20",
    subject: "physics",
    difficulty: "challenge",
    stem: "家庭电路中保险丝经常熔断，下列原因中不可能的是（　）",
    options: [
      "电路短路",
      "保险丝额定电流偏小",
      "同时使用的用电器过多",
      "某用电器断路"
    ],
    answerIndex: 3,
    explanation: "断路（开路）是电路断开、无电流通过，不会造成电流过大。短路、过载（总功率过大）、保险丝额定电流过小都会导致频繁熔断。",
    errorTypeHint: "concept"
  },
  {
    id: "q-p9-137",
    knowledgePointId: "kp-p9-21",
    subject: "physics",
    difficulty: "basic",
    stem: "安全用电的原则是（　）",
    options: [
      "不接触低压带电体，不靠近高压带电体",
      "低压带电体可以随意接触",
      "不接触任何带电体",
      "只要有绝缘体保护就可以接触火线"
    ],
    answerIndex: 0,
    explanation: "安全用电原则：不接触低压带电体（家庭电路 220 V 也足以致命），不靠近高压带电体（高压电弧可跨过空气放电）。安全电压不高于 36 V。",
    errorTypeHint: "concept"
  },
  {
    id: "q-p9-138",
    knowledgePointId: "kp-p9-21",
    subject: "physics",
    difficulty: "basic",
    stem: "发现有人触电时，首先应采取的措施是（　）",
    options: [
      "向触电者泼水降温",
      "立即拨打 120 等待救援",
      "立即用手将触电者拉开",
      "赶快切断电源或用绝缘物挑开电线"
    ],
    answerIndex: 3,
    explanation: "救助触电者必须先使其脱离电源：切断电源，或用干燥的木棒等绝缘物挑开电线。直接用手拉会使救助者一起触电。",
    errorTypeHint: "method"
  },
  {
    id: "q-p9-139",
    knowledgePointId: "kp-p9-21",
    subject: "physics",
    difficulty: "advanced",
    stem: "下列做法中符合安全用电原则的是（　）",
    options: [
      "电冰箱金属外壳接地",
      "在高压线旁放风筝",
      "多个大功率用电器共用一个插座",
      "湿手插拔插头"
    ],
    answerIndex: 0,
    explanation: "金属外壳接地后，漏电时电流导入大地，防止触电。湿手操作、高压线旁放风筝（风筝线可能导电）、多个大功率共用插座（易过载）都危险。",
    errorTypeHint: "concept"
  },
  {
    id: "q-p9-140",
    knowledgePointId: "kp-p9-21",
    subject: "physics",
    difficulty: "advanced",
    stem: "下列情况中，可能引起触电事故的是（　）",
    options: [
      "用绝缘手套接触火线",
      "鸟儿站在高压线上",
      "站在干燥木凳上单手接触火线",
      "站在地上单手接触火线"
    ],
    answerIndex: 3,
    explanation: "站在地上接触火线，电流经人体流入大地形成回路，会触电。站在干燥木凳上单手接触火线（不形成回路）、绝缘手套操作、鸟儿两脚站在同一根导线上（无电势差）一般不会触电。",
    errorTypeHint: "concept"
  },
  {
    id: "q-p9-141",
    knowledgePointId: "kp-p9-21",
    subject: "physics",
    difficulty: "challenge",
    stem: "家庭电路中安装漏电保护器的作用是（　）",
    options: [
      "防止短路",
      "稳定家庭电路电压",
      "当有漏电（火线电流与零线电流不等）时自动切断电路",
      "防止用电器总功率过大"
    ],
    answerIndex: 2,
    explanation: "漏电保护器检测火线与零线的电流差：正常时电流相等；发生漏电（如人触电）时部分电流经大地流走，两线电流不等，保护器立即跳闸断电。过载和短路由空气开关/保险丝保护。",
    errorTypeHint: "concept"
  },
  {
    id: "q-p9-142",
    knowledgePointId: "kp-p9-22",
    subject: "physics",
    difficulty: "basic",
    stem: "磁体上磁性最强的部位叫做（　）",
    options: [
      "磁感线",
      "磁极",
      "磁化",
      "磁场"
    ],
    answerIndex: 1,
    explanation: "磁体两端磁性最强，叫磁极。每个磁体都有 N 极和 S 极两个磁极。磁场是磁体周围的物质，磁感线是描述磁场的假想曲线。",
    errorTypeHint: "concept"
  },
  {
    id: "q-p9-143",
    knowledgePointId: "kp-p9-22",
    subject: "physics",
    difficulty: "basic",
    stem: "两个磁极相互靠近时相互排斥，说明这两个磁极（　）",
    options: [
      "是同名磁极",
      "都是 S 极",
      "是异名磁极",
      "都是 N 极"
    ],
    answerIndex: 0,
    explanation: "同名磁极相互排斥，异名磁极相互吸引。只说\"排斥\"不能确定都是 N 或都是 S，但一定是同名磁极。",
    errorTypeHint: "concept"
  },
  {
    id: "q-p9-144",
    knowledgePointId: "kp-p9-22",
    subject: "physics",
    difficulty: "basic",
    stem: "关于磁场和磁感线，下列说法正确的是（　）",
    options: [
      "磁感线是真实存在的",
      "磁感线在磁场中可以相交",
      "磁场是磁体周围存在的一种物质",
      "磁体外部磁感线从 S 极出发回到 N 极"
    ],
    answerIndex: 2,
    explanation: "磁场是磁体周围真实存在的一种特殊物质。磁感线是人为引入的假想曲线，实际不存在，互不相交；磁体外部磁感线从 N 极出发回到 S 极。",
    errorTypeHint: "concept"
  },
  {
    id: "q-p9-145",
    knowledgePointId: "kp-p9-22",
    subject: "physics",
    difficulty: "advanced",
    stem: "在磁体外部某点放一个小磁针，静止时 N 极所指方向就是该点的（　）",
    options: [
      "磁场方向",
      "磁感线的疏密程度",
      "小磁针 S 极的受力方向",
      "磁体运动的方向"
    ],
    answerIndex: 0,
    explanation: "物理学规定：小磁针静止时 N 极所指的方向为该点的磁场方向（与该点磁感线的切线方向一致）。小磁针 S 极的受力方向与磁场方向相反，磁感线疏密描述磁场强弱而非方向。",
    errorTypeHint: "concept"
  },
  {
    id: "q-p9-146",
    knowledgePointId: "kp-p9-22",
    subject: "physics",
    difficulty: "advanced",
    stem: "地球本身是一个大磁体，地磁场的 N 极在地理的（　）附近",
    options: [
      "东极",
      "北极",
      "赤道",
      "南极"
    ],
    answerIndex: 3,
    explanation: "地磁场的 N 极在地理南极附近，地磁 S 极在地理北极附近。所以指南针的 N 极指向地理北极（被地磁 S 极吸引）。地磁两极与地理两极并不重合，存在磁偏角。",
    errorTypeHint: "concept"
  },
  {
    id: "q-p9-147",
    knowledgePointId: "kp-p9-22",
    subject: "physics",
    difficulty: "advanced",
    stem: "把一根条形磁体从中间断开，得到的两段（　）",
    options: [
      "各有一个 N 极和一个 S 极",
      "只有 N 极",
      "只有 S 极",
      "都没有磁极"
    ],
    answerIndex: 0,
    explanation: "磁极总是成对出现，不能单独存在。断开后每一段仍是一个完整的磁体，各有 N、S 两个磁极。",
    errorTypeHint: "concept"
  },
  {
    id: "q-p9-148",
    knowledgePointId: "kp-p9-22",
    subject: "physics",
    difficulty: "challenge",
    stem: "两条磁感线上的 a、b 两点，a 处磁感线比 b 处密集。则（　）",
    options: [
      "无法判断",
      "a 点磁场比 b 点弱",
      "a 点磁场比 b 点强",
      "两点磁场一样强"
    ],
    answerIndex: 2,
    explanation: "磁感线的疏密表示磁场的强弱：磁感线越密，磁场越强。a 处更密集，所以 a 点磁场更强。",
    errorTypeHint: "concept"
  },
  {
    id: "q-p9-149",
    knowledgePointId: "kp-p9-22",
    subject: "physics",
    difficulty: "challenge",
    stem: "下列现象中能说明磁场对放入其中的磁体有力的作用的是（　）",
    options: [
      "磁体能吸引铁、钴、镍",
      "小磁针在磁体附近发生偏转",
      "通电导线发热",
      "摩擦起电"
    ],
    answerIndex: 1,
    explanation: "小磁针在磁体附近偏转，说明磁场对其中的磁体有力的作用。吸引铁钴镍是磁体的磁性；摩擦起电是电现象；通电发热是电流热效应。",
    errorTypeHint: "concept"
  },
  {
    id: "q-p9-150",
    knowledgePointId: "kp-p9-23",
    subject: "physics",
    difficulty: "basic",
    stem: "首先发现电流磁效应的科学家是（　）",
    options: [
      "焦耳",
      "安培",
      "法拉第",
      "奥斯特"
    ],
    answerIndex: 3,
    explanation: "1820 年奥斯特发现通电导线周围存在磁场（电流的磁效应）。法拉第发现电磁感应，安培总结了安培定则，焦耳发现焦耳定律。",
    errorTypeHint: "concept"
  },
  {
    id: "q-p9-151",
    knowledgePointId: "kp-p9-23",
    subject: "physics",
    difficulty: "basic",
    stem: "通电螺线管外部的磁场与下列哪种磁体的磁场相似（　）",
    options: [
      "地磁场",
      "条形磁体",
      "蹄形磁体",
      "环形磁体"
    ],
    answerIndex: 1,
    explanation: "通电螺线管外部的磁场分布与条形磁体相似：两端磁性最强（相当于两个磁极），内部也有磁场。",
    errorTypeHint: "concept"
  },
  {
    id: "q-p9-152",
    knowledgePointId: "kp-p9-23",
    subject: "physics",
    difficulty: "basic",
    stem: "判断通电螺线管极性用（　）",
    options: [
      "欧姆定律",
      "右手定则",
      "左手定则",
      "安培定则（右手螺旋定则）"
    ],
    answerIndex: 3,
    explanation: "安培定则：右手握住螺线管，四指指向电流方向，大拇指所指那端为 N 极。左手定则判断通电导体受力方向，右手定则判断感应电流方向。",
    errorTypeHint: "method"
  },
  {
    id: "q-p9-153",
    knowledgePointId: "kp-p9-23",
    subject: "physics",
    difficulty: "advanced",
    stem: "通电螺线管的电流方向改变时，其磁极方向（　）",
    options: [
      "改变",
      "磁性减弱",
      "不变",
      "磁性消失"
    ],
    answerIndex: 0,
    explanation: "磁场方向与电流方向有关。电流方向改变，通电螺线管的 N、S 极对调。磁性不会消失，强弱也不变（电流大小没变）。",
    errorTypeHint: "concept"
  },
  {
    id: "q-p9-154",
    knowledgePointId: "kp-p9-23",
    subject: "physics",
    difficulty: "advanced",
    stem: "下列措施中，不能增强通电螺线管磁性的是（　）",
    options: [
      "改变电流方向",
      "增大电流",
      "插入铁芯",
      "增加线圈匝数"
    ],
    answerIndex: 0,
    explanation: "增强磁性的方法：增大电流、增加匝数、插入铁芯。改变电流方向只改变磁极方向（N、S 对调），不改变磁性强弱。",
    errorTypeHint: "concept"
  },
  {
    id: "q-p9-155",
    knowledgePointId: "kp-p9-23",
    subject: "physics",
    difficulty: "advanced",
    stem: "奥斯特实验表明（　）",
    options: [
      "磁体能吸引铁",
      "通电导体周围存在磁场",
      "磁场对电流有力的作用",
      "导体切割磁感线产生电流"
    ],
    answerIndex: 1,
    explanation: "奥斯特把通电导线放在小磁针上方，磁针偏转，说明通电导体周围存在磁场（电流的磁效应）。C 是电磁感应（法拉第），D 是电动机原理。",
    errorTypeHint: "concept"
  },
  {
    id: "q-p9-156",
    knowledgePointId: "kp-p9-23",
    subject: "physics",
    difficulty: "challenge",
    stem: "用安培定则判断通电螺线管：四指沿电流方向握住螺线管后大拇指指向左端，则左端是（　）",
    options: [
      "S 极",
      "无磁性",
      "无法判断",
      "N 极"
    ],
    answerIndex: 3,
    explanation: "安培定则中大拇指所指那端就是 N 极。大拇指指向左端，左端即为 N 极，右端为 S 极。",
    errorTypeHint: "method"
  },
  {
    id: "q-p9-157",
    knowledgePointId: "kp-p9-23",
    subject: "physics",
    difficulty: "challenge",
    stem: "要使通电螺线管的 N 极在右端，下列做法可行的是（　）",
    options: [
      "增大通过螺线管的电流",
      "增加螺线管的匝数",
      "改变螺线管中的电流方向",
      "在螺线管中插入铁芯"
    ],
    answerIndex: 2,
    explanation: "磁极方向只由电流方向决定（安培定则）。要改变磁极位置必须改变电流方向。增大电流、加匝数、插铁芯只能改变磁性强弱。",
    errorTypeHint: "concept"
  },
  {
    id: "q-p9-158",
    knowledgePointId: "kp-p9-24",
    subject: "physics",
    difficulty: "basic",
    stem: "电磁铁的优点是（　）",
    options: [
      "磁极方向固定不变",
      "磁性有无可以由电流通断控制",
      "不需要电流也有磁性",
      "磁性永久不变"
    ],
    answerIndex: 1,
    explanation: "电磁铁通电有磁性、断电无磁性，便于控制。磁性强弱还可用电流大小、匝数调节；磁极方向由电流方向决定。这些都是永磁体不具备的优点。",
    errorTypeHint: "concept"
  },
  {
    id: "q-p9-159",
    knowledgePointId: "kp-p9-24",
    subject: "physics",
    difficulty: "basic",
    stem: "要增强电磁铁的磁性，可以（　）",
    options: [
      "抽出铁芯",
      "减少线圈匝数",
      "增大电流",
      "减小电流"
    ],
    answerIndex: 2,
    explanation: "增强磁性的方法：增大电流、增加匝数、插入铁芯。减小电流、减匝数、抽铁芯都会减弱磁性。",
    errorTypeHint: "concept"
  },
  {
    id: "q-p9-160",
    knowledgePointId: "kp-p9-24",
    subject: "physics",
    difficulty: "basic",
    stem: "电磁继电器的实质是（　）",
    options: [
      "一个发电机",
      "利用电磁铁控制工作电路通断的开关",
      "一个电磁铁",
      "一个电动机"
    ],
    answerIndex: 1,
    explanation: "电磁继电器实质是利用电磁铁控制工作电路的开关。它的控制电路是低压弱电，工作电路是高压强电，实现低压控制高压、远距离控制和自动控制。",
    errorTypeHint: "concept"
  },
  {
    id: "q-p9-161",
    knowledgePointId: "kp-p9-24",
    subject: "physics",
    difficulty: "advanced",
    stem: "电磁继电器的控制电路断开时，电磁铁（　）",
    options: [
      "磁性消失",
      "磁性增强",
      "磁性不变",
      "磁极改变"
    ],
    answerIndex: 0,
    explanation: "控制电路断开，电磁铁中无电流，磁性消失，衔铁被弹簧拉起，工作电路断开。这是\"低压控制高压\"的典型应用。",
    errorTypeHint: "concept"
  },
  {
    id: "q-p9-162",
    knowledgePointId: "kp-p9-24",
    subject: "physics",
    difficulty: "advanced",
    stem: "电磁铁中插入铁芯后磁性大大增强，原因是（　）",
    options: [
      "铁芯改变了电流方向",
      "铁芯增加了线圈匝数",
      "铁芯增大了电流",
      "铁芯被磁化后与电磁铁磁场叠加"
    ],
    answerIndex: 3,
    explanation: "铁芯被通电螺线管的磁场磁化，铁芯的磁场与螺线管磁场叠加，使磁性大大增强。铁芯不影响电流、匝数和电流方向。",
    errorTypeHint: "concept"
  },
  {
    id: "q-p9-163",
    knowledgePointId: "kp-p9-24",
    subject: "physics",
    difficulty: "advanced",
    stem: "电磁继电器在电路中的主要作用不包括（　）",
    options: [
      "自动控制",
      "低压控制高压",
      "增大电路中的电流",
      "远距离控制"
    ],
    answerIndex: 2,
    explanation: "电磁继电器的作用：低压弱电控制高压强电、远距离控制、自动控制（如温度、水位控制）。它不能增大工作电路的电流，电流由工作电路本身决定。",
    errorTypeHint: "concept"
  },
  {
    id: "q-p9-164",
    knowledgePointId: "kp-p9-24",
    subject: "physics",
    difficulty: "challenge",
    stem: "某电铃由电磁继电器控制，通电时铃响、断电时铃不响。若把控制电路中的电池正负极对调，则（　）",
    options: [
      "仍然通电响、断电不响，但电磁铁极性改变",
      "铃一直响",
      "铃响声变小",
      "铃不响"
    ],
    answerIndex: 0,
    explanation: "对调电池正负极只改变电流方向，电磁铁磁极对调，但磁性有无仍由电流通断控制。通电仍有磁性吸下衔铁，铃响；断电不响。工作状态不变。",
    errorTypeHint: "concept"
  },
  {
    id: "q-p9-165",
    knowledgePointId: "kp-p9-24",
    subject: "physics",
    difficulty: "challenge",
    stem: "水位自动报警器中，当水位达到金属块 A 时报警。其工作原理是（　）",
    options: [
      "水使电磁铁断电",
      "水是导体，接通控制电路使电磁铁通电吸下衔铁，报警电路接通",
      "水位升高使电磁铁磁性消失",
      "水位升高使电流减小"
    ],
    answerIndex: 1,
    explanation: "水是导体（含杂质的水），水位达到 A 时控制电路被接通，电磁铁通电产生磁性，吸下衔铁使报警电路接通、电铃响。这是电磁继电器的自动控制应用。",
    errorTypeHint: "concept"
  },
  {
    id: "q-p9-166",
    knowledgePointId: "kp-p9-25",
    subject: "physics",
    difficulty: "basic",
    stem: "电动机的工作原理是（　）",
    options: [
      "电流的热效应",
      "通电导体在磁场中受力运动",
      "电磁感应",
      "电流的磁效应"
    ],
    answerIndex: 1,
    explanation: "电动机利用通电线圈在磁场中受力转动的原理工作，把电能转化为机械能。电磁感应是发电机原理；电流磁效应是电磁铁原理。",
    errorTypeHint: "concept"
  },
  {
    id: "q-p9-167",
    knowledgePointId: "kp-p9-25",
    subject: "physics",
    difficulty: "basic",
    stem: "电动机工作时的能量转化是（　）",
    options: [
      "电能转化为内能",
      "机械能转化为内能",
      "机械能转化为电能",
      "电能转化为机械能"
    ],
    answerIndex: 3,
    explanation: "电动机消耗电能，带动机器转动，输出机械能：电能 → 机械能（同时有一小部分转化为内能）。发电机才是机械能 → 电能。",
    errorTypeHint: "concept"
  },
  {
    id: "q-p9-168",
    knowledgePointId: "kp-p9-25",
    subject: "physics",
    difficulty: "basic",
    stem: "直流电动机中换向器的作用是（　）",
    options: [
      "改变线圈中的电流方向",
      "改变磁场方向",
      "改变线圈转速",
      "改变电源电压"
    ],
    answerIndex: 0,
    explanation: "换向器在线圈刚转过平衡位置时，自动改变线圈中的电流方向，使线圈受到的力方向不变，从而持续转动。它不改变磁场，也不改变电压。",
    errorTypeHint: "concept"
  },
  {
    id: "q-p9-169",
    knowledgePointId: "kp-p9-25",
    subject: "physics",
    difficulty: "advanced",
    stem: "通电导体在磁场中受力的方向与（　）有关",
    options: [
      "通电时间",
      "电流大小和电压大小",
      "电流方向和磁场方向",
      "导体长度和横截面积"
    ],
    answerIndex: 2,
    explanation: "通电导体在磁场中受力方向只与电流方向和磁场方向有关：改变其中一个，受力方向改变；两个都改变，受力方向不变。受力大小与电流、磁场强弱有关。",
    errorTypeHint: "concept"
  },
  {
    id: "q-p9-170",
    knowledgePointId: "kp-p9-25",
    subject: "physics",
    difficulty: "advanced",
    stem: "要改变直流电动机的转动方向，可以（　）",
    options: [
      "只增大电流",
      "只改变电流方向",
      "只增大电压",
      "同时改变电流方向和磁场方向"
    ],
    answerIndex: 1,
    explanation: "改变电流方向或磁场方向其中之一，转动方向改变；两者同时改变，转动方向不变。增大电流、电压只改变转速（快慢），不改变方向。",
    errorTypeHint: "concept"
  },
  {
    id: "q-p9-171",
    knowledgePointId: "kp-p9-25",
    subject: "physics",
    difficulty: "advanced",
    stem: "线圈在磁场中转到平衡位置时，换向器（　）",
    options: [
      "改变磁场方向",
      "增大电流",
      "切断电路",
      "改变线圈中电流方向"
    ],
    answerIndex: 3,
    explanation: "平衡位置时线圈受力会阻碍继续转动，换向器恰好在此时改变电流方向，使受力方向改变，线圈继续沿原方向转过平衡位置。",
    errorTypeHint: "concept"
  },
  {
    id: "q-p9-172",
    knowledgePointId: "kp-p9-25",
    subject: "physics",
    difficulty: "challenge",
    stem: "关于电动机和发电机，下列说法正确的是（　）",
    options: [
      "电动机把机械能转化为电能",
      "电动机和发电机原理相同",
      "发电机把电能转化为机械能",
      "电动机利用通电导体在磁场中受力的原理"
    ],
    answerIndex: 3,
    explanation: "电动机：通电导体在磁场中受力，电能 → 机械能。发电机：电磁感应，机械能 → 电能。二者原理不同，能量转化相反。",
    errorTypeHint: "concept"
  },
  {
    id: "q-p9-173",
    knowledgePointId: "kp-p9-25",
    subject: "physics",
    difficulty: "challenge",
    stem: "一台直流电动机接通电源后线圈不转，但用手轻轻一推就转起来了。可能的原因是（　）",
    options: [
      "线圈恰好停在平衡位置",
      "线圈断路",
      "电源电压太低",
      "磁场太弱"
    ],
    answerIndex: 0,
    explanation: "通电后不转、推一下就转，说明线圈恰好停在平衡位置——此时线圈两边受力在同一直线上，力矩为零。轻推一下越过平衡位置后，换向器改变电流方向，线圈就能持续转动。若断路则推也不转。",
    errorTypeHint: "concept"
  },
  {
    id: "q-p9-174",
    knowledgePointId: "kp-p9-26",
    subject: "physics",
    difficulty: "basic",
    stem: "首先发现电磁感应现象的科学家是（　）",
    options: [
      "欧姆",
      "奥斯特",
      "安培",
      "法拉第"
    ],
    answerIndex: 3,
    explanation: "法拉第于 1831 年发现电磁感应现象（磁生电）。奥斯特发现电流磁效应，安培总结安培定则，欧姆发现欧姆定律。",
    errorTypeHint: "concept"
  },
  {
    id: "q-p9-175",
    knowledgePointId: "kp-p9-26",
    subject: "physics",
    difficulty: "basic",
    stem: "产生感应电流的条件是（　）",
    options: [
      "闭合电路的一部分导体在磁场中做切割磁感线运动",
      "导体在磁场中静止",
      "导体在磁场中运动",
      "磁场发生改变"
    ],
    answerIndex: 0,
    explanation: "两个条件缺一不可：①电路闭合；②闭合电路的一部分导体做切割磁感线运动。导体静止、沿磁感线运动或电路断开都不会产生感应电流。",
    errorTypeHint: "concept"
  },
  {
    id: "q-p9-176",
    knowledgePointId: "kp-p9-26",
    subject: "physics",
    difficulty: "basic",
    stem: "发电机的工作原理是（　）",
    options: [
      "通电导体在磁场中受力",
      "电磁感应",
      "电流的磁效应",
      "电流的热效应"
    ],
    answerIndex: 1,
    explanation: "发电机利用电磁感应原理：闭合线圈在磁场中转动切割磁感线，产生感应电流，把机械能转化为电能。",
    errorTypeHint: "concept"
  },
  {
    id: "q-p9-177",
    knowledgePointId: "kp-p9-26",
    subject: "physics",
    difficulty: "advanced",
    stem: "感应电流的方向与（　）有关",
    options: [
      "导体运动方向和磁场方向",
      "通电时间",
      "导体的长度",
      "导体的电阻"
    ],
    answerIndex: 0,
    explanation: "感应电流方向与导体切割磁感线的运动方向和磁场方向都有关：改变其中一个，感应电流方向改变；两个都改变，方向不变。",
    errorTypeHint: "concept"
  },
  {
    id: "q-p9-178",
    knowledgePointId: "kp-p9-26",
    subject: "physics",
    difficulty: "advanced",
    stem: "闭合电路的一部分导体在磁场中运动，下列情况一定能产生感应电流的是（　）",
    options: [
      "导体做切割磁感线运动",
      "导体沿任意方向运动",
      "导体静止",
      "导体平行于磁感线运动"
    ],
    answerIndex: 0,
    explanation: "必须\"切割磁感线\"运动才产生感应电流。平行于磁感线运动不切割，导体静止不运动，都不会产生感应电流。",
    errorTypeHint: "concept"
  },
  {
    id: "q-p9-179",
    knowledgePointId: "kp-p9-26",
    subject: "physics",
    difficulty: "advanced",
    stem: "发电机工作时的能量转化是（　）",
    options: [
      "内能转化为电能",
      "机械能转化为电能",
      "化学能转化为电能",
      "电能转化为机械能"
    ],
    answerIndex: 1,
    explanation: "发电机消耗机械能（如水轮机、汽轮机带动），产生电能：机械能 → 电能。与电动机的能量转化正好相反。",
    errorTypeHint: "concept"
  },
  {
    id: "q-p9-180",
    knowledgePointId: "kp-p9-26",
    subject: "physics",
    difficulty: "challenge",
    stem: "下列装置中，利用电磁感应工作的是（　）",
    options: [
      "发电机",
      "电磁铁",
      "电磁继电器",
      "电动机"
    ],
    answerIndex: 0,
    explanation: "发电机利用电磁感应（磁生电）。电磁铁和电磁继电器利用电流的磁效应；电动机利用通电导体在磁场中受力。",
    errorTypeHint: "concept"
  },
  {
    id: "q-p9-181",
    knowledgePointId: "kp-p9-26",
    subject: "physics",
    difficulty: "challenge",
    stem: "关于电磁感应，下列说法错误的是（　）",
    options: [
      "导体必须做切割磁感线运动",
      "感应电流方向只与运动方向有关",
      "电磁感应现象由法拉第发现",
      "必须是闭合电路的一部分导体"
    ],
    answerIndex: 1,
    explanation: "感应电流方向与导体运动方向和磁场方向都有关，不是只与运动方向有关。A、B 是产生感应电流的两个条件，D 是史实。",
    errorTypeHint: "concept"
  },
  {
    id: "q-p9-182",
    knowledgePointId: "kp-p9-27",
    subject: "physics",
    difficulty: "basic",
    stem: "电磁波在真空中的传播速度是（　）",
    options: [
      "340 m/s",
      "3×10⁸ m/s",
      "3×10⁶ m/s",
      "3×10⁵ m/s"
    ],
    answerIndex: 1,
    explanation: "电磁波在真空中的传播速度等于光速：3×10⁸ m/s。340 m/s 是声音在空气中的速度。",
    errorTypeHint: "concept"
  },
  {
    id: "q-p9-183",
    knowledgePointId: "kp-p9-27",
    subject: "physics",
    difficulty: "basic",
    stem: "关于电磁波和声波，下列说法正确的是（　）",
    options: [
      "都是由物体振动产生的",
      "都能传递信息和能量",
      "都能在真空中传播",
      "传播速度相同"
    ],
    answerIndex: 1,
    explanation: "电磁波和声波都能传递信息和能量。但声波需要介质（真空不能传声），电磁波可以在真空中传播；电磁波速度 3×10⁸ m/s，声速约 340 m/s。",
    errorTypeHint: "concept"
  },
  {
    id: "q-p9-184",
    knowledgePointId: "kp-p9-27",
    subject: "physics",
    difficulty: "advanced",
    stem: "某电磁波频率为 3×10⁸ Hz，它的波长为（　）",
    options: [
      "10 m",
      "3 m",
      "0.1 m",
      "1 m"
    ],
    answerIndex: 3,
    explanation: "λ = c/f = 3×10⁸ m/s ÷ 3×10⁸ Hz = 1 m。",
    errorTypeHint: "calculation"
  },
  {
    id: "q-p9-185",
    knowledgePointId: "kp-p9-27",
    subject: "physics",
    difficulty: "advanced",
    stem: "手机通信、卫星通信利用的是（　）",
    options: [
      "电磁波",
      "次声波",
      "可见光",
      "超声波"
    ],
    answerIndex: 0,
    explanation: "现代无线通信（手机、卫星、广播、电视、WiFi）都利用电磁波传递信息。声波（含次声波、超声波）传播距离有限，且不能在真空中传播。",
    errorTypeHint: "concept"
  },
  {
    id: "q-p9-186",
    knowledgePointId: "kp-p9-27",
    subject: "physics",
    difficulty: "challenge",
    stem: "由 c = λf 可知，当波速一定时（　）",
    options: [
      "波长与频率无关",
      "频率越高，波长越长",
      "频率越高，波长越短",
      "波长与频率成正比"
    ],
    answerIndex: 2,
    explanation: "c 一定时，λ = c/f，波长与频率成反比：频率越高，波长越短。像跑步速度固定时，步频越快步幅越小。",
    errorTypeHint: "concept"
  },
  {
    id: "q-p9-187",
    knowledgePointId: "kp-p9-28",
    subject: "physics",
    difficulty: "basic",
    stem: "下列能源中属于二次能源的是（　）",
    options: [
      "石油",
      "电能",
      "煤",
      "太阳能"
    ],
    answerIndex: 1,
    explanation: "二次能源是由一次能源加工转换而来的能源。电能由煤、水能、核能等转换而来，是二次能源。煤、石油、太阳能都是直接来自自然界的一次能源。",
    errorTypeHint: "concept"
  },
  {
    id: "q-p9-188",
    knowledgePointId: "kp-p9-28",
    subject: "physics",
    difficulty: "basic",
    stem: "下列能源中属于可再生能源的是（　）",
    options: [
      "风能",
      "石油",
      "煤",
      "天然气"
    ],
    answerIndex: 0,
    explanation: "风能可以在短期内从自然界不断得到补充，属于可再生能源。煤、石油、天然气是化石能源，储量有限、短期内无法再生，属于不可再生能源。",
    errorTypeHint: "concept"
  },
  {
    id: "q-p9-189",
    knowledgePointId: "kp-p9-28",
    subject: "physics",
    difficulty: "advanced",
    stem: "下列说法正确的是（　）",
    options: [
      "电能是一次能源",
      "化石能源是可再生能源",
      "核能是可再生能源",
      "太阳能是可再生能源"
    ],
    answerIndex: 3,
    explanation: "太阳能可以持续从太阳获得，是可再生能源。化石能源和核燃料都是不可再生能源；电能是二次能源。",
    errorTypeHint: "concept"
  },
  {
    id: "q-p9-190",
    knowledgePointId: "kp-p9-28",
    subject: "physics",
    difficulty: "advanced",
    stem: "下列能源中，既是一次能源又是不可再生能源的是（　）",
    options: [
      "风能",
      "电能",
      "煤",
      "太阳能"
    ],
    answerIndex: 2,
    explanation: "煤直接来自自然界（一次能源），储量有限不能短期再生（不可再生）。电能是二次能源；太阳能、风能是可再生能源。",
    errorTypeHint: "concept"
  },
  {
    id: "q-p9-191",
    knowledgePointId: "kp-p9-28",
    subject: "physics",
    difficulty: "challenge",
    stem: "关于能源分类，下列说法错误的是（　）",
    options: [
      "地热能是可再生能源",
      "潮汐能是不可再生能源",
      "水能是可再生能源",
      "生物质能是可再生能源"
    ],
    answerIndex: 1,
    explanation: "潮汐能来自月球和太阳的引力作用，可以持续获得，属于可再生能源。水能、地热能、生物质能也都是可再生能源。",
    errorTypeHint: "concept"
  },
  {
    id: "q-p9-192",
    knowledgePointId: "kp-p9-29",
    subject: "physics",
    difficulty: "basic",
    stem: "核电站利用的是（　）",
    options: [
      "电磁感应",
      "核裂变",
      "化学燃烧",
      "核聚变"
    ],
    answerIndex: 1,
    explanation: "目前核电站利用可控核裂变（链式反应）释放的核能发电。核聚变（如太阳）目前还不可控，是研究方向（\"人造太阳\"）。",
    errorTypeHint: "concept"
  },
  {
    id: "q-p9-193",
    knowledgePointId: "kp-p9-29",
    subject: "physics",
    difficulty: "basic",
    stem: "太阳内部持续发生的是（　）",
    options: [
      "核聚变",
      "核裂变",
      "燃烧反应",
      "化学反应"
    ],
    answerIndex: 0,
    explanation: "太阳内部发生核聚变：氢核聚变成氦核，释放巨大能量。氢弹也是核聚变；原子弹和核电站是核裂变。",
    errorTypeHint: "concept"
  },
  {
    id: "q-p9-194",
    knowledgePointId: "kp-p9-29",
    subject: "physics",
    difficulty: "advanced",
    stem: "原子弹和核电站都利用核裂变，它们的主要区别是（　）",
    options: [
      "原子弹不可控，核电站可控",
      "都可控",
      "都不可控",
      "原子弹可控，核电站不可控"
    ],
    answerIndex: 0,
    explanation: "原子弹的链式反应不加控制，瞬间释放巨大能量（爆炸）；核电站通过控制棒等手段控制链式反应速率，使能量缓慢稳定释放。",
    errorTypeHint: "concept"
  },
  {
    id: "q-p9-195",
    knowledgePointId: "kp-p9-29",
    subject: "physics",
    difficulty: "advanced",
    stem: "关于太阳能，下列说法正确的是（　）",
    options: [
      "太阳能来自太阳的燃烧",
      "太阳能是不可再生能源",
      "太阳能只能发电不能供热",
      "太阳能来自太阳内部的核聚变"
    ],
    answerIndex: 3,
    explanation: "太阳能来自太阳内部的核聚变（不是化学燃烧），是清洁的可再生能源。太阳能既可发电（光伏），也可供热（太阳能热水器）。",
    errorTypeHint: "concept"
  },
  {
    id: "q-p9-196",
    knowledgePointId: "kp-p9-29",
    subject: "physics",
    difficulty: "challenge",
    stem: "关于核能的利用，下列说法错误的是（　）",
    options: [
      "核电站将核能转化为电能",
      "核聚变比核裂变释放的能量更多",
      "核能是原子核变化时释放的能量",
      "核废料不会造成环境污染"
    ],
    answerIndex: 3,
    explanation: "核废料具有放射性，处理不当会造成严重且长期的环境污染，必须妥善处置。核能来自原子核变化；核电站核能→电能；聚变（如太阳）单位质量释放能量比裂变多。",
    errorTypeHint: "concept"
  },
  {
    id: "q-p9-197",
    knowledgePointId: "kp-p9-30",
    subject: "physics",
    difficulty: "basic",
    stem: "可持续发展的核心是（　）",
    options: [
      "只使用可再生能源",
      "只使用化石能源",
      "停止使用一切能源",
      "合理利用能源、保护环境、开发新能源"
    ],
    answerIndex: 3,
    explanation: "可持续发展不是不用能源，而是合理利用现有能源、提高利用率、减少污染，同时积极开发新能源，满足当代需求又不损害后代利益。",
    errorTypeHint: "concept"
  },
  {
    id: "q-p9-198",
    knowledgePointId: "kp-p9-30",
    subject: "physics",
    difficulty: "basic",
    stem: "下列做法中有利于环境保护和可持续发展的是（　）",
    options: [
      "开发利用太阳能和风能",
      "焚烧秸秆",
      "随意丢弃废旧电池",
      "大量使用一次性筷子"
    ],
    answerIndex: 0,
    explanation: "开发太阳能、风能等清洁可再生能源，可减少化石能源消耗和污染。一次性筷子浪费木材、焚烧秸秆污染空气、废旧电池污染土壤水源，都不利于可持续发展。",
    errorTypeHint: "concept"
  },
  {
    id: "q-p9-199",
    knowledgePointId: "kp-p9-30",
    subject: "physics",
    difficulty: "advanced",
    stem: "关于能源与环境，下列说法正确的是（　）",
    options: [
      "可再生能源可以无节制开发",
      "提高能源利用率可以缓解能源危机",
      "核能使用绝对无污染",
      "化石能源的大量使用不会造成环境问题"
    ],
    answerIndex: 1,
    explanation: "提高能源利用率（节能）可以在满足需求的同时减少消耗和污染，是缓解能源危机的重要途径。化石能源燃烧造成温室效应和酸雨；核能有核废料问题；可再生也要合理开发。",
    errorTypeHint: "concept"
  },
  {
    id: "q-p9-200",
    knowledgePointId: "kp-p9-30",
    subject: "physics",
    difficulty: "advanced",
    stem: "下列能源中，属于正在大力开发的新能源的一组是（　）",
    options: [
      "太阳能、风能、地热能",
      "汽油、柴油、煤油",
      "煤、石油、天然气",
      "木柴、秸秆、沼气"
    ],
    answerIndex: 0,
    explanation: "新能源一般指太阳能、风能、地热能、潮汐能、核能、生物质能等。煤、石油、天然气是传统化石能源；汽油柴油是石油制品。",
    errorTypeHint: "concept"
  },
  {
    id: "q-p9-201",
    knowledgePointId: "kp-p9-30",
    subject: "physics",
    difficulty: "challenge",
    stem: "关于\"能源危机\"与能量守恒定律，下列理解正确的是（　）",
    options: [
      "能源危机是能量消失了",
      "能量守恒定律对能源问题没有指导意义",
      "能源危机是因为能量在转化和转移后可利用的优质能源减少",
      "能量守恒说明不存在能源危机"
    ],
    answerIndex: 2,
    explanation: "能量总量守恒，但转化和转移有方向性：高品质能源利用后退化为难以利用的内能（耗散），可利用的优质能源在减少，这才是能源危机的本质。所以既要节能又要开发新能源。",
    errorTypeHint: "concept"
  }
]
