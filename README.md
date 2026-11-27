# 格物实验室 · Gewu Lab

> 中学生数理化学习辅助工具——拖动参数、观察变化、验证猜想。每一次动手验证，都是一次「格物」。

**在线体验**：https://tian-liang.github.io/gewu-lab/

## 简介

面向初一至初三学生的纯客户端 Web 应用，覆盖人教版初中三年数理化全部章节。三个核心模块对位学习的三个断层：

| 模块 | 解决的问题 | 内容 |
|------|-----------|------|
| **动态实验室** | 抽象概念看不见 | 16 个可交互动画：函数参数、勾股定理、热机四冲程、电磁感应、微观粒子… |
| **知识精讲** | 知识点碎片化 | 342 个知识点卡片：定义、直觉解释、公式、例题、易错点、知识关联 |
| **练习 + 错题本** | 盲目刷题反复错 | 2068 道题、按章节组卷、四类错因归类、1/3/7/15 天间隔复习 |

另有：全局知识点搜索、离线使用（Service Worker）、数据本地保存 + 导出备份、移动端适配、彩蛋页（点品牌名）。

## 技术特点

- **纯客户端架构**：无后端、无数据库、零登录——构建产物扔到任意静态托管即可运行
- **数据本地化**：练习记录 / 错题本 / 掌握度存 IndexedDB，可导出 JSON 备份迁移
- **离线可用**：Service Worker 缓存，首次访问后断网可继续学习
- **性能**：路由级代码拆分（38 个 chunk），首屏约 54KB gzip，内容按学科懒加载
- **移动端防护**：canvas 渲染 DPR 钳制 + 像素预算、动画离屏/切后台自动暂停

## 技术栈

React 18 · TypeScript · Vite · Zustand · IndexedDB（idb）· KaTeX

## 本地开发

```bash
npm install
npm run dev        # 开发服务器 http://127.0.0.1:5173
```

```bash
npm test           # 单元测试（22 个）
npm run build      # 类型检查 + 生产构建
node scripts/qa-questions.mjs   # 题库质检（结构 + 答案一致性）
node scripts/coverage-check.mjs # 中考考点覆盖度对照
node scripts/e2e-check.mjs      # Playwright 端到端检查
```

## 部署

推送到 `main` 分支即自动构建部署到 GitHub Pages（见 `.github/workflows/deploy.yml`）。

```bash
git push
```

构建产物全相对路径，可部署到任意子路径或用户页根域名。

## Android APK（TWA）

网站已打包为 Android 安装包（Trusted Web Activity + WebView 回退），产物 `app-release-signed.apk` 约 1.1MB，安装后打开即全屏应用形态。

```bash
./scripts/build-apk.sh     # 一键打包（自动应答 Bubblewrap 交互问询）
adb install app-release-signed.apk
```

前置条件（首次）：
- `.tools/jdk-17*`：Adoptium Temurin JDK 17（免安装 tarball 解压即可）
- `~/.bubblewrap`：Android SDK，构建脚本首次运行时自动下载
- `android.keystore`：签名密钥（口令 `android`），**本地保留且勿入库**——丢失后无法对已安装用户做覆盖升级，建议自行备份

注意：
- APK 是轻壳，内容从线上站点加载（配合 Service Worker 之后可离线），站点更新后 App 内自动生效
- `app/src/main/java/.../Application.java` 含系统栏适配补丁（insets 让位 + 栏色对齐），重新生成工程后需保留
- 去掉 TWA 地址栏降级（获得 Chrome 内核全屏）需在域名根目录配置 `assetlinks.json`（签名指纹：`50:09:C1:A1:F2:A2:17:AD:63:EB:FC:CE:5C:C5:64:1E:1F:EA:C3:A8:6F:38:52:C4:9E:7E:67:C3:45:E4:75:EE`）；项目页子路径部署放不了根目录，需用户页仓库或自定义域名

## 项目结构

```
src/
  data/
    content/        # 内容数据：知识点 + 题库（按学科/年级分文件）
    knowledge.ts    # 内容聚合 + 章节分组 + 年级排序
    questions.ts    # 题库聚合与查询
  demos/            # 16 个 canvas 交互演示 + 画布环境工具
  pages/            # 首页 / 知识地图 / 实验室 / 练习 / 错题本 / 我的 / 彩蛋
  db/               # IndexedDB 存储层 + 掌握度/复习调度纯函数
  components/       # 搜索、公式渲染、错误边界
scripts/            # 题库质检、覆盖度对照、E2E 检查
```

## 内容规模

| 学科 | 章节 | 知识点 | 题目 |
|------|------|--------|------|
| 数学（七上～九下） | 28 章 | 133 | 861 |
| 物理（八上～九全） | 20 章 | 76 | 500 |
| 化学（九年级） | 12 单元 | 38 | 232 |
| **合计** | **60 章** | **342** | **2068** |

内容经四轮独立复核背书（每题独立重算后对照答案），并配有自动化质检脚本持续把关。

## 许可

本项目仅供学习使用。
