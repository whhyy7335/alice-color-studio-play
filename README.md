# 白艾莉 · Alice × 洛小山 — RGB / HEX 色彩工作台

## 核心功能

### 1. 交互式 RGB / HEX 颜色选择器与 WCAG 2.1 对比度仪
- **直观画板与滑条**：Canvas 饱和度 / 明度（SV）二维画板，配合色相（H）与透明度（A）滑条，支持实时拖动取色。
- **多色彩空间双向同步**：支持 `HEX`（含大小写切换）、`RGB`、`Alpha (%)`、`HSL`、`HSV / HSB` 双向编辑，并实时计算 `CMYK` 与 24 位十进制整数。
- **实用快捷工具**：
  - **最接近 Web 安全色** 一键吸附切换；
  - **随机灵感**（点击进入独立「随机灵感工坊」页面）、**反色**、浏览器原生 **EyeDropper 屏幕吸管**（在支持的 Chromium 内核浏览器中自动显示）；
  - **分享链接**：生成带 `#hex=XXXXXX` 锚点的 URL 并复制，打开即可直达对应颜色；
  - **一键复制多种代码格式** 与 **最近查看历史** 记录。
- **WCAG 2.1 无障碍对比度仪**：右侧实时检测当前颜色「作文字色」或「作底色」时的对比度数值及 AA / AAA 达标状态。

### 2. 白艾莉 & 洛小山专属色板与插画实时取色工作台
- **白艾莉 · Alice 品牌色体系（12 + 8 色）**：内置 12 个核心品牌色（暮色玫瑰 `#C25566`、珊粉玫瑰 `#E4586D`、鼠尾草绿 `#A8B598`、深墨绿 `#4F684E`、淡金 `#C9A96E`、琥珀棕 `#B0794F`、柔和赭石 `#C08A5E`、晴空蓝 `#4A7FA5`、丁香紫 `#8E79B0`、奶油白 `#FAFAF7`、卡其 `#C9B896`、深棕 `#5C4632`）与 8 个辅助过渡底色令牌，并附官方推荐的 `60 / 20 / 10 / 5 / 5` 用色比例参考。
- **洛小山 · 暖狐吉祥物专属色板（8 色）**：涵盖狐狸暖橙 `#FB6F26`、奶白吻部 `#FBE8CF`、芥末暖黄 `#F2B42A`、围巾焦糖棕 `#874020`、丹宁深蓝 `#3B4B57`、栗棕短靴 `#4F1F0B`、颊边腮红 `#EC9080` 与贴纸暖墨描边 `#431B0A`。
- **官方插画实时吸管取色器**：
  - 内置 5 幅作品（《晨间阅读》《画室里的白艾莉》《Q 版三视图与表情》《洛小山全身设定》《白艾莉与洛小山同框》），支持放大镜十字准星逐像素吸色；
  - 自动聚类提取画作 **Top 8 主色调**，支持一键全部加入色卡盒；
  - 支持 **上传本地图片**，全程仅在本地浏览器 Canvas 中解析像素，不上传任何图片。

### 3. RGB 颜色代码表（悬停速查矩阵）
- **经典 117 色矩阵**：完整复刻 RapidTables 经典的 `9 × 13` 彩色矩阵；
- **216 Web 安全色**：一键切换至 216 种 Web 安全色矩阵视图；
- 鼠标悬停色块即刻显示 `HEX`、`R`、`G`、`B` 与 `HSL` 数值，点击色块立即载入选择器并复制。

### 4. 智能配色方案、11 阶明度色阶与「白艾莉水彩滤镜」
- **6 种色轮调和方案**：自动生成互补色（Complementary）、类似色（Analogous）、三等分色（Triadic）、分裂互补（Split-Complementary）、四等分矩形（Tetradic）与同色系深浅层次（Monochrome）。
- **11 阶 Tints & Shades 色阶**：支持「艾莉暖白 / 暖墨混合」与「纯白 / 纯黑混合」两种端点模式切换。
- **「白艾莉水彩滤镜」一键适配**：自动将高饱和数字色转化为 **水彩通透叠色版**、**暖纸高可读深色档** 与 **纸面浅染底色**。

### 5. HTML / CSS 完整颜色对照表
- 收录 **16 种基本 HTML / CSS 颜色** 与 **141 种标准 W3C CSS 命名颜色**（附中文译名）；
- 支持按中文名、CSS 英文名、`#HEX` 或 `RGB` 搜索，支持 7 大色系筛选（红粉、橙黄、绿色、青蓝、紫色、棕褐、白灰黑）及 4 种排序方式（默认、色相、明度降序、英文名 A–Z）。

### 6. 随机灵感工坊（`inspiration.html`）
- **7 大艺术色系摇色**：支持默认自由、孟菲斯（Memphis）、马卡龙（Macaron）、洛可可（Rococo）、蒙德里安（Mondrian）、莫兰迪（Morandi）与马蒂斯（Matisse），支持单张色卡锁定后重新摇色或空格键 `Space` 快捷键触发；
- **灵活数量调节**：支持 2–16 色自由调节；
- **统一实时图像调色**：支持非破坏性调节对比度、色温、色调、亮度、饱和度与色相偏移，并可按住对比原色或一键重置；
- **清晰数值展示**：每张色卡实时展示并支持一键复制 `HEX` 与 `RGB`，也可全部存入主工作台色卡盒或跳转回主工作台查看。


---

## 快速开始

本项目为纯静态前端应用，无需安装依赖或构建打包：

### 方式一：本地直接打开
1. 克隆或下载本仓库：
   ```bash
   git clone https://github.com/whhyy7335/alice-color-studio-play.git
   cd alice-color-studio-play
   ```
2. 直接使用浏览器打开 `index.html` 即可使用。
   > 内置插画通过 `artworks-data.js` 以 Base64 WebP Data URI 形式提供，即使通过 `file://` 协议离线打开，也不会触发 Canvas 跨域污染（taint），可正常使用吸管取色与主色调提取功能。

### 方式二：本地静态服务器预览
如果你希望使用浏览器原生 `EyeDropper` 或 URL 调试，可以启动任意本地静态服务器，例如：
```bash
python -m http.server 8000
```
然后在浏览器中访问 `http://localhost:8000`。

### 方式三：https://whhyy7335.github.io/alice-color-studio-play/#top

---

## 项目结构

```text
.
├── index.html             # 页面主体结构（选择器、角色色板、代码表、配色方案、CSS 颜色表与色卡盒抽屉）
├── styles.css             # 响应式样式与三套主题变量（暮色玫瑰 / 鼠尾草绿 / 暖狐琥珀）
├── app.js                 # 核心色彩计算引擎、Canvas 交互、WCAG 检测、吸管取色、配色生成与导出逻辑
├── inspiration.html       # 随机灵感工坊独立页面（色系摇色、2–16 色调节与统一画面调色）
├── inspiration.css        # 随机灵感工坊样式与平滑过渡动效
├── inspiration.js         # 色系生成器、非破坏性图像调色管线与交互逻辑
├── colors-data.js         # 结构化色彩数据集（白艾莉 12+8 色、洛小山 8 色、9×13 矩阵、16 基础色、141 CSS 命名色、插画元数据）
├── artworks-data.js       # 内置 5 幅插画的 Base64 WebP Data URI，保障离线本地 Canvas 无污染取色
└── assets/                # 页面展示用 WebP 图像资源
    ├── alice-logo.webp
    ├── alice-morning.webp
    ├── alice-painter.webp
    ├── alice-chibi.webp
    ├── alice-luoxiaoshan-together.webp
    ├── luoxiaoshan-avatar.webp
    └── luoxiaoshan-fullbody.webp
```

---

## 技术栈

- **HTML5 / CSS3 / Vanilla JavaScript（ES5+ 兼容写法）**：零构建工具、零第三方运行时依赖。
- **HTML5 Canvas 2D**：用于 SV 取色画板、像素级放大镜吸管、主色调聚类分析及 PNG 色卡图导出。
- **Web APIs**：`localStorage`（本地收藏与历史持久化）、`Clipboard API`（一键复制）、`EyeDropper API`（屏幕吸管）。
- **字体**：通过 `fonts.loli.net` 镜像加载 `Playfair Display` 与 `Inter`（无网络时自动回退至系统字体）。

---

## 致谢与版权声明

> 白艾莉 / 洛小山为米羊科技（上海）有限公司的角色形象，本作品为非官方二创。

- [Alice 官方二创素材库](https://alice.fans/fanart/)
- [miyang-ai/alice_fanart（GitHub 开源仓库）](https://github.com/miyang-ai/alice_fanart)
- [RapidTables RGB 颜色代码表（参考原页）](https://www.rapidtables.org/zh-CN/web/color/RGB_Color.html)
