// Structured color datasets for 白艾莉 · Alice × 洛小山 RGB / HEX 色彩工作台
// Sources:
//   - https://alice.fans/fanart/ (#branding & character palette)
//   - Sampled verified colors from luoxiaoshan-fullbody.webp & luoxiaoshan-avatar.webp
//   - https://www.rapidtables.org/zh-CN/web/color/RGB_Color.html (9x13 matrix & CSS table)

window.COLOR_DATA = {
  aliceBrand: [
    {
      name: "暮色玫瑰",
      hex: "#C25566",
      group: "rose",
      role: "品牌对外主色 · 导航字标、首屏标题、心声金句",
      detail: "在暖白纸底上对比度约 4.2:1，适合大号标题与重点金句。"
    },
    {
      name: "珊粉玫瑰",
      hex: "#E4586D",
      group: "rose",
      role: "主行动按钮 · 配 #F5908F → #E4586D 渐变",
      detail: "专用于大号胶囊按钮，搭配 16px 以上粗体白字短句。"
    },
    {
      name: "鼠尾草绿",
      hex: "#A8B598",
      group: "sage",
      role: "人物穿搭标志色 · 麻花开衫、水彩插画色块、浅底徽章",
      detail: "温柔清透的植物绿调，适合色块铺面，不宜作白底小号正文。"
    },
    {
      name: "深墨绿",
      hex: "#4F684E",
      group: "sage",
      role: "草绿系按钮与强调字 · WCAG AA 达标",
      detail: "在奶油白 #FAFAF7 上对比度约 5.9:1，满足 AA 正文与白字实心按钮要求。"
    },
    {
      name: "淡金",
      hex: "#C9A96E",
      group: "base",
      role: "身份首饰与栏目小标 · 细发带、星星吊坠项链",
      detail: "白艾莉不可缺失的身份首饰色，也用于英文 Section Label。"
    },
    {
      name: "琥珀棕",
      hex: "#B0794F",
      group: "extended",
      role: "导语链接与暖调强调 · 首页定位导语、内文链接",
      detail: "温暖的木质琥珀调，与暖沙金 #D9B48F 配合序号与引文。"
    },
    {
      name: "柔和赭石",
      hex: "#C08A5E",
      group: "extended",
      role: "秋日穿搭与温暖点缀 · 秋季外套、暖调高光",
      detail: "低饱和水彩风常用暖调，衬托奶油白与鼠尾草绿。"
    },
    {
      name: "晴空蓝",
      hex: "#4A7FA5",
      group: "extended",
      role: "知性链接与蓝池主题 · 工具外链、方法论引用",
      detail: "理性克制的蓝调，适合文档外链与逻辑说明。"
    },
    {
      name: "丁香紫",
      hex: "#8E79B0",
      group: "extended",
      role: "梦境主题强调色 · 客户端「梦境」主题点缀",
      detail: "轻盈温柔的紫调点缀，避免高饱和荧光紫。"
    },
    {
      name: "奶油白",
      hex: "#FAFAF7",
      group: "base",
      role: "全站纸面主底色 · 占画面 60% 以上",
      detail: "恒定暖白纸底，与画布暖白 #F6F1E7 共同维持通透呼吸感。"
    },
    {
      name: "卡其",
      hex: "#C9B896",
      group: "base",
      role: "暖中性过渡与边框 · 高腰西裤、卡片过渡",
      detail: "日常大地色穿搭基准色，与分割线 #E8E4DC 形成柔和边界。"
    },
    {
      name: "深棕",
      hex: "#5C4632",
      group: "base",
      role: "深色重心锚点 · 平底乐福鞋、稳重正文重心",
      detail: "配合暖黑 #1A1714 承担全站高可读性文字重心。"
    }
  ],

  aliceSupporting: [
    { name: "珊粉起点", hex: "#F5908F", role: "玫瑰按钮渐变起始色" },
    { name: "淡玫瑰浅染", hex: "#FCF1F2", role: "玫瑰标签与柔粉底块" },
    { name: "鼠尾草浅染", hex: "#EEF2EB", role: "草绿标签与提示底块" },
    { name: "画布暖白", hex: "#F6F1E7", role: "水彩插画画布铺面底色" },
    { name: "暖沙金", hex: "#D9B48F", role: "首页大号序号与轻柔点缀" },
    { name: "暖灰分割线", hex: "#E8E4DC", role: "卡片边框与细线分隔" },
    { name: "暖黑正文", hex: "#1A1714", role: "主标题与主要正文文字" },
    { name: "深棕夜色", hex: "#231E1A", role: "深色模式图标舞台底色" }
  ],

  luoxiaoshan: [
    {
      name: "狐狸暖橙",
      hex: "#FB6F26",
      part: "毛色主调",
      note: "扁平贴纸风小狐狸的高辨识暖橙毛色（采样自官方全身立绘）。"
    },
    {
      name: "奶白吻部",
      hex: "#FBE8CF",
      part: "吻部 · 胸前 · 尾尖",
      note: "比纯白更柔和的暖奶白，覆盖小狐狸的吻部、胸前毛与蓬松尾尖。"
    },
    {
      name: "芥末暖黄",
      hex: "#F2B42A",
      part: "针织连帽毛衣",
      note: "标志性的芥末黄针织帽衫，与狐狸暖橙形成明快邻近暖色。"
    },
    {
      name: "围巾焦糖棕",
      hex: "#874020",
      part: "条纹围巾与暖调阴影",
      note: "棕黄条纹围巾的主深色条纹，带来秋日毛织质感。"
    },
    {
      name: "丹宁深蓝",
      hex: "#3B4B57",
      part: "深蓝色休闲长裤",
      note: "压住全身暖调视觉重心的低饱和藏青蓝，保持整体和谐。"
    },
    {
      name: "栗棕短靴",
      hex: "#4F1F0B",
      part: "棕色短靴与亮圆眼",
      note: "暖深栗棕色，用于短靴与有光泽的大圆眼底色。"
    },
    {
      name: "颊边腮红",
      hex: "#EC9080",
      part: "大圆脸腮红",
      note: "柔和的珊瑚粉腮红，突出扁平可爱吉祥物的亲切感。"
    },
    {
      name: "贴纸暖墨描边",
      hex: "#431B0A",
      part: "粗描边轮廓线",
      note: "不用生硬纯黑 #000000，而是用深暖棕做贴纸风粗描边。"
    }
  ],

  rapidTablesMatrix: [
    ["#330000", "#331900", "#333300", "#193300", "#003300", "#003319", "#003333", "#001933", "#000033", "#190033", "#330033", "#330019", "#000000"],
    ["#660000", "#663300", "#666600", "#336600", "#006600", "#006633", "#006666", "#003366", "#000066", "#330066", "#660066", "#660033", "#202020"],
    ["#990000", "#994C00", "#999900", "#4C9900", "#009900", "#00994C", "#009999", "#004C99", "#000099", "#4C0099", "#990099", "#99004C", "#404040"],
    ["#CC0000", "#CC6600", "#CCCC00", "#66CC00", "#00CC00", "#00CC66", "#00CCCC", "#0066CC", "#0000CC", "#6600CC", "#CC00CC", "#CC0066", "#606060"],
    ["#FF0000", "#FF8000", "#FFFF00", "#80FF00", "#00FF00", "#00FF80", "#00FFFF", "#0080FF", "#0000FF", "#7F00FF", "#FF00FF", "#FF007F", "#808080"],
    ["#FF3333", "#FF9933", "#FFFF33", "#99FF33", "#33FF33", "#33FF99", "#33FFFF", "#3399FF", "#3333FF", "#9933FF", "#FF33FF", "#FF3399", "#A0A0A0"],
    ["#FF6666", "#FFB266", "#FFFF66", "#B2FF66", "#66FF66", "#66FFB2", "#66FFFF", "#66B2FF", "#6666FF", "#B266FF", "#FF66FF", "#FF66B2", "#C0C0C0"],
    ["#FF9999", "#FFCC99", "#FFFF99", "#CCFF99", "#99FF99", "#99FFCC", "#99FFFF", "#99CCFF", "#9999FF", "#CC99FF", "#FF99FF", "#FF99CC", "#E0E0E0"],
    ["#FFCCCC", "#FFE5CC", "#FFFFCC", "#E5FFCC", "#CCFFCC", "#CCFFE5", "#CCFFFF", "#CCE5FF", "#CCCCFF", "#E5CCFF", "#FFCCFF", "#FFCCE5", "#FFFFFF"]
  ],

  basicColors: [
    { name: "Black", zh: "黑色", hex: "#000000" },
    { name: "White", zh: "白色", hex: "#FFFFFF" },
    { name: "Red", zh: "红色", hex: "#FF0000" },
    { name: "Lime", zh: "酸橙绿 / 亮绿", hex: "#00FF00" },
    { name: "Blue", zh: "蓝色", hex: "#0000FF" },
    { name: "Yellow", zh: "黄色", hex: "#FFFF00" },
    { name: "Cyan / Aqua", zh: "青色 / 水色", hex: "#00FFFF" },
    { name: "Magenta / Fuchsia", zh: "洋红色 / 紫红色", hex: "#FF00FF" },
    { name: "Silver", zh: "银色", hex: "#C0C0C0" },
    { name: "Gray", zh: "灰色", hex: "#808080" },
    { name: "Maroon", zh: "栗色", hex: "#800000" },
    { name: "Olive", zh: "橄榄色", hex: "#808000" },
    { name: "Green", zh: "深绿 / 纯绿", hex: "#008000" },
    { name: "Purple", zh: "紫色", hex: "#800080" },
    { name: "Teal", zh: "蓝绿色 / 水鸭色", hex: "#008080" },
    { name: "Navy", zh: "海军蓝 / 藏青", hex: "#000080" }
  ],

  cssNamedColors: [
    // Red & Pink (15)
    { name: "IndianRed", zh: "印度红", hex: "#CD5C5C", category: "red-pink" },
    { name: "LightCoral", zh: "浅珊瑚红", hex: "#F08080", category: "red-pink" },
    { name: "Salmon", zh: "鲑鱼粉 / 三文鱼红", hex: "#FA8072", category: "red-pink" },
    { name: "DarkSalmon", zh: "深鲑鱼色", hex: "#E9967A", category: "red-pink" },
    { name: "LightSalmon", zh: "浅鲑鱼色", hex: "#FFA07A", category: "red-pink" },
    { name: "Crimson", zh: "绯红 / 猩红", hex: "#DC143C", category: "red-pink" },
    { name: "Red", zh: "纯红", hex: "#FF0000", category: "red-pink" },
    { name: "FireBrick", zh: "耐火砖红", hex: "#B22222", category: "red-pink" },
    { name: "DarkRed", zh: "暗红 / 深红", hex: "#8B0000", category: "red-pink" },
    { name: "Pink", zh: "粉红", hex: "#FFC0CB", category: "red-pink" },
    { name: "LightPink", zh: "浅粉红", hex: "#FFB6C1", category: "red-pink" },
    { name: "HotPink", zh: "亮粉 / 暖粉", hex: "#FF69B4", category: "red-pink" },
    { name: "DeepPink", zh: "深粉红", hex: "#FF1493", category: "red-pink" },
    { name: "MediumVioletRed", zh: "适中紫罗兰红", hex: "#C71585", category: "red-pink" },
    { name: "PaleVioletRed", zh: "苍紫罗兰红", hex: "#DB7093", category: "red-pink" },

    // Orange & Yellow (16)
    { name: "Coral", zh: "珊瑚橙", hex: "#FF7F50", category: "orange-yellow" },
    { name: "Tomato", zh: "番茄红", hex: "#FF6347", category: "orange-yellow" },
    { name: "OrangeRed", zh: "橙红色", hex: "#FF4500", category: "orange-yellow" },
    { name: "DarkOrange", zh: "深橙色", hex: "#FF8C00", category: "orange-yellow" },
    { name: "Orange", zh: "橙色", hex: "#FFA500", category: "orange-yellow" },
    { name: "Gold", zh: "金色", hex: "#FFD700", category: "orange-yellow" },
    { name: "Yellow", zh: "纯黄", hex: "#FFFF00", category: "orange-yellow" },
    { name: "LightYellow", zh: "浅黄色", hex: "#FFFFE0", category: "orange-yellow" },
    { name: "LemonChiffon", zh: "柠檬雪纺黄", hex: "#FFFACD", category: "orange-yellow" },
    { name: "LightGoldenrodYellow", zh: "浅秋麒麟黄", hex: "#FAFAD2", category: "orange-yellow" },
    { name: "PapayaWhip", zh: "木瓜暖橙", hex: "#FFEFD5", category: "orange-yellow" },
    { name: "Moccasin", zh: "鹿皮鞋米黄", hex: "#FFE4B5", category: "orange-yellow" },
    { name: "PeachPuff", zh: "蜜桃粉橙", hex: "#FFDAB9", category: "orange-yellow" },
    { name: "PaleGoldenrod", zh: "苍麒麟黄", hex: "#EEE8AA", category: "orange-yellow" },
    { name: "Khaki", zh: "卡其黄", hex: "#F0E68C", category: "orange-yellow" },
    { name: "DarkKhaki", zh: "深卡其色", hex: "#BDB76B", category: "orange-yellow" },

    // Purple (19)
    { name: "Lavender", zh: "薰衣草淡紫", hex: "#E6E6FA", category: "purple" },
    { name: "Thistle", zh: "蓟紫色", hex: "#D8BFD8", category: "purple" },
    { name: "Plum", zh: "李子紫", hex: "#DDA0DD", category: "purple" },
    { name: "Violet", zh: "紫罗兰", hex: "#EE82EE", category: "purple" },
    { name: "Orchid", zh: "兰花紫", hex: "#DA70D6", category: "purple" },
    { name: "Fuchsia", zh: "灯笼海棠紫红", hex: "#FF00FF", category: "purple" },
    { name: "Magenta", zh: "洋红 / 品红", hex: "#FF00FF", category: "purple" },
    { name: "MediumOrchid", zh: "中兰花紫", hex: "#BA55D3", category: "purple" },
    { name: "MediumPurple", zh: "中紫色", hex: "#9370DB", category: "purple" },
    { name: "RebeccaPurple", zh: "丽贝卡紫", hex: "#663399", category: "purple" },
    { name: "BlueViolet", zh: "蓝紫罗兰", hex: "#8A2BE2", category: "purple" },
    { name: "DarkViolet", zh: "深紫罗兰", hex: "#9400D3", category: "purple" },
    { name: "DarkOrchid", zh: "暗兰花紫", hex: "#9932CC", category: "purple" },
    { name: "DarkMagenta", zh: "深洋红", hex: "#8B008B", category: "purple" },
    { name: "Purple", zh: "紫色", hex: "#800080", category: "purple" },
    { name: "Indigo", zh: "靛青 / 靛蓝", hex: "#4B0082", category: "purple" },
    { name: "SlateBlue", zh: "板岩蓝紫", hex: "#6A5ACD", category: "purple" },
    { name: "DarkSlateBlue", zh: "深板岩蓝", hex: "#483D8B", category: "purple" },
    { name: "MediumSlateBlue", zh: "中板岩蓝", hex: "#7B68EE", category: "purple" },

    // Green (23)
    { name: "GreenYellow", zh: "黄绿色", hex: "#ADFF2F", category: "green" },
    { name: "Chartreuse", zh: "查特酒绿", hex: "#7FFF00", category: "green" },
    { name: "LawnGreen", zh: "草坪绿", hex: "#7CFC00", category: "green" },
    { name: "Lime", zh: "酸橙绿", hex: "#00FF00", category: "green" },
    { name: "LimeGreen", zh: "青柠绿", hex: "#32CD32", category: "green" },
    { name: "PaleGreen", zh: "淡绿色", hex: "#98FB98", category: "green" },
    { name: "LightGreen", zh: "浅绿色", hex: "#90EE90", category: "green" },
    { name: "MediumSpringGreen", zh: "中春绿色", hex: "#00FA9A", category: "green" },
    { name: "SpringGreen", zh: "春绿色", hex: "#00FF7F", category: "green" },
    { name: "MediumSeaGreen", zh: "中海洋绿", hex: "#3CB371", category: "green" },
    { name: "SeaGreen", zh: "海洋绿", hex: "#2E8B57", category: "green" },
    { name: "ForestGreen", zh: "森林绿", hex: "#228B22", category: "green" },
    { name: "Green", zh: "绿色", hex: "#008000", category: "green" },
    { name: "DarkGreen", zh: "深绿色", hex: "#006400", category: "green" },
    { name: "YellowGreen", zh: "黄绿橄榄", hex: "#9ACD32", category: "green" },
    { name: "OliveDrab", zh: "橄榄军绿", hex: "#6B8E23", category: "green" },
    { name: "Olive", zh: "橄榄色", hex: "#808000", category: "green" },
    { name: "DarkOliveGreen", zh: "深橄榄绿", hex: "#556B2F", category: "green" },
    { name: "MediumAquamarine", zh: "中碧绿", hex: "#66CDAA", category: "green" },
    { name: "DarkSeaGreen", zh: "暗海绿 / 鼠尾草调", hex: "#8FBC8F", category: "green" },
    { name: "LightSeaGreen", zh: "浅海洋绿", hex: "#20B2AA", category: "green" },
    { name: "DarkCyan", zh: "深青色", hex: "#008B8B", category: "green" },
    { name: "Teal", zh: "水鸭青 / 蓝绿", hex: "#008080", category: "green" },

    // Cyan & Blue (24)
    { name: "Aqua", zh: "水色", hex: "#00FFFF", category: "cyan-blue" },
    { name: "Cyan", zh: "青色", hex: "#00FFFF", category: "cyan-blue" },
    { name: "LightCyan", zh: "浅青色", hex: "#E0FFFF", category: "cyan-blue" },
    { name: "PaleTurquoise", zh: "苍绿松石", hex: "#AFEEEE", category: "cyan-blue" },
    { name: "Aquamarine", zh: "海蓝宝石色", hex: "#7FFFD4", category: "cyan-blue" },
    { name: "Turquoise", zh: "绿松石青", hex: "#40E0D0", category: "cyan-blue" },
    { name: "MediumTurquoise", zh: "中绿松石", hex: "#48D1CC", category: "cyan-blue" },
    { name: "DarkTurquoise", zh: "深绿松石", hex: "#00CED1", category: "cyan-blue" },
    { name: "CadetBlue", zh: "军校蓝", hex: "#5F9EA0", category: "cyan-blue" },
    { name: "SteelBlue", zh: "钢蓝色", hex: "#4682B4", category: "cyan-blue" },
    { name: "LightSteelBlue", zh: "浅钢蓝", hex: "#B0C4DE", category: "cyan-blue" },
    { name: "PowderBlue", zh: "粉蓝", hex: "#B0E0E6", category: "cyan-blue" },
    { name: "LightBlue", zh: "浅蓝", hex: "#ADD8E6", category: "cyan-blue" },
    { name: "SkyBlue", zh: "天蓝", hex: "#87CEEB", category: "cyan-blue" },
    { name: "LightSkyBlue", zh: "浅天蓝", hex: "#87CEFA", category: "cyan-blue" },
    { name: "DeepSkyBlue", zh: "深天蓝", hex: "#00BFFF", category: "cyan-blue" },
    { name: "DodgerBlue", zh: "道奇蓝", hex: "#1E90FF", category: "cyan-blue" },
    { name: "CornflowerBlue", zh: "矢车菊蓝", hex: "#6495ED", category: "cyan-blue" },
    { name: "RoyalBlue", zh: "宝蓝 / 皇家蓝", hex: "#4169E1", category: "cyan-blue" },
    { name: "Blue", zh: "纯蓝", hex: "#0000FF", category: "cyan-blue" },
    { name: "MediumBlue", zh: "中蓝", hex: "#0000CD", category: "cyan-blue" },
    { name: "DarkBlue", zh: "深蓝", hex: "#00008B", category: "cyan-blue" },
    { name: "Navy", zh: "海军蓝", hex: "#000080", category: "cyan-blue" },
    { name: "MidnightBlue", zh: "午夜蓝", hex: "#191970", category: "cyan-blue" },

    // Brown (17)
    { name: "Cornsilk", zh: "玉米丝暖白", hex: "#FFF8DC", category: "brown" },
    { name: "BlanchedAlmond", zh: "杏仁白", hex: "#FFEBCD", category: "brown" },
    { name: "Bisque", zh: "陶坯奶黄", hex: "#FFE4C4", category: "brown" },
    { name: "NavajoWhite", zh: "纳瓦霍暖白", hex: "#FFDEAD", category: "brown" },
    { name: "Wheat", zh: "小麦色", hex: "#F5DEB3", category: "brown" },
    { name: "BurlyWood", zh: "实木色", hex: "#DEB887", category: "brown" },
    { name: "Tan", zh: "棕褐 / 晒褐色", hex: "#D2B48C", category: "brown" },
    { name: "RosyBrown", zh: "玫瑰棕", hex: "#BC8F8F", category: "brown" },
    { name: "SandyBrown", zh: "沙棕色", hex: "#F4A460", category: "brown" },
    { name: "Goldenrod", zh: "金菊黄", hex: "#DAA520", category: "brown" },
    { name: "DarkGoldenrod", zh: "暗金菊色", hex: "#B8860B", category: "brown" },
    { name: "Peru", zh: "秘鲁棕", hex: "#CD853F", category: "brown" },
    { name: "Chocolate", zh: "巧克力棕", hex: "#D2691E", category: "brown" },
    { name: "SaddleBrown", zh: "鞍棕色", hex: "#8B4513", category: "brown" },
    { name: "Sienna", zh: "赭石棕", hex: "#A0522D", category: "brown" },
    { name: "Brown", zh: "棕色", hex: "#A52A2A", category: "brown" },
    { name: "Maroon", zh: "栗色", hex: "#800000", category: "brown" },

    // White, Light & Gray/Black (27)
    { name: "White", zh: "纯白", hex: "#FFFFFF", category: "neutral" },
    { name: "Snow", zh: "雪白", hex: "#FFFAFA", category: "neutral" },
    { name: "HoneyDew", zh: "蜜瓜浅白", hex: "#F0FFF0", category: "neutral" },
    { name: "MintCream", zh: "薄荷奶油白", hex: "#F5FFFA", category: "neutral" },
    { name: "Azure", zh: "蔚蓝浅白", hex: "#F0FFFF", category: "neutral" },
    { name: "AliceBlue", zh: "爱丽丝蓝 (W3C标准色)", hex: "#F0F8FF", category: "neutral" },
    { name: "GhostWhite", zh: "幽灵白", hex: "#F8F8FF", category: "neutral" },
    { name: "WhiteSmoke", zh: "烟白色", hex: "#F5F5F5", category: "neutral" },
    { name: "SeaShell", zh: "贝壳白", hex: "#FFF5EE", category: "neutral" },
    { name: "Beige", zh: "米色", hex: "#F5F5DC", category: "neutral" },
    { name: "OldLace", zh: "旧蕾丝暖白", hex: "#FDF5E6", category: "neutral" },
    { name: "FloralWhite", zh: "花卉白", hex: "#FFFAF0", category: "neutral" },
    { name: "Ivory", zh: "象牙白", hex: "#FFFFF0", category: "neutral" },
    { name: "AntiqueWhite", zh: "古董暖白", hex: "#FAEBD7", category: "neutral" },
    { name: "Linen", zh: "亚麻白", hex: "#FAF0E6", category: "neutral" },
    { name: "LavenderBlush", zh: "淡紫腮红白", hex: "#FFF0F5", category: "neutral" },
    { name: "MistyRose", zh: "雾玫瑰白", hex: "#FFE4E1", category: "neutral" },
    { name: "Gainsboro", zh: "淡灰 / 庚斯博罗灰", hex: "#DCDCDC", category: "neutral" },
    { name: "LightGray", zh: "浅灰色", hex: "#D3D3D3", category: "neutral" },
    { name: "Silver", zh: "银色", hex: "#C0C0C0", category: "neutral" },
    { name: "DarkGray", zh: "暗灰色", hex: "#A9A9A9", category: "neutral" },
    { name: "Gray", zh: "灰色", hex: "#808080", category: "neutral" },
    { name: "DimGray", zh: "昏灰色", hex: "#696969", category: "neutral" },
    { name: "LightSlateGray", zh: "浅板岩灰", hex: "#778899", category: "neutral" },
    { name: "SlateGray", zh: "板岩灰", hex: "#708090", category: "neutral" },
    { name: "DarkSlateGray", zh: "深板岩灰", hex: "#2F4F4F", category: "neutral" },
    { name: "Black", zh: "纯黑", hex: "#000000", category: "neutral" }
  ],

  artworks: [
    {
      key: "aliceMorning",
      title: "晨间阅读",
      tag: "白艾莉",
      subtitle: "水彩日常立绘 · 奶油暖白与鼠尾草绿",
      thumb: "assets/alice-morning.webp"
    },
    {
      key: "alicePainter",
      title: "画室里的白艾莉",
      tag: "白艾莉",
      subtitle: "工作围裙与调色盘 · 柔和赭石与暖白",
      thumb: "assets/alice-painter.webp"
    },
    {
      key: "aliceChibi",
      title: "Q 版三视图与表情",
      tag: "白艾莉",
      subtitle: "2.5～3 头身 Q 版设定 · 淡金发带与星星项链",
      thumb: "assets/alice-chibi.webp"
    },
    {
      key: "luoxiaoshanFullbody",
      title: "洛小山全身设定",
      tag: "洛小山",
      subtitle: "扁平可爱贴纸风 · 橙色小狐狸与芥末黄毛衣",
      thumb: "assets/luoxiaoshan-fullbody.webp"
    },
    {
      key: "together",
      title: "白艾莉与洛小山同框",
      tag: "同框",
      subtitle: "暖调水彩共处日常 · 默契搭档",
      thumb: "assets/alice-luoxiaoshan-together.webp"
    }
  ]
};
