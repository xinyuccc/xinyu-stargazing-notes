/**
 * xinyu的观测笔记 · 按观测日期归档的数据源
 *
 * 新增观星夜只需：
 * 1. 将处理好的图片放入 assets/YYYY-MM-DD/
 * 2. 在本数组最前方复制粘贴一个新的日期对象即可
 */
window.OBSERVATION_LOGS = [
  {
    id: "2026-12-13",
    date: "2026-12-13",
    dateDisplay: "2026 · 12 · 13",
    weekday: "周日 · 冬夜初晴",
    title: "初冬阳台首拍：土星光环与蛾眉月",
    location: "城市阳台 · 目镜后手机直焦",
    weather: "晴朗 · 轻微城市光害",
    equipment: [
      "BOSMA 博冠折反望远镜",
      "Plössl 10mm 目镜",
      "OPPO Find X8 Ultra"
    ],
    targets: ["土星", "月球"],
    summary:
      "傍晚六点刚过，一弯细窄的蛾眉月悬在暮色楼宇上方；架好赤道仪与 10mm 目镜后，先用手机拍下月面环形山的明暗交界线，入夜后再将镜头对准土星。经过多帧幸运成像叠加、RGB 大气色散对齐与小波反卷积，原本在目镜里被大气抖动糊成一团的土星光环与环隙暗区终于清晰浮现。",
    comparisons: [
      {
        id: "cmp-saturn-20261213",
        label: "土星光环",
        title: "土星：单帧直出 vs 257 帧幸运成像叠加锐化",
        beforeSrc: "assets/2026-12-13/saturn-before.png",
        afterSrc: "assets/2026-12-13/saturn-after.png",
        beforeLabel: "原视频最佳单帧",
        afterLabel: "257 帧叠加 · 锐化版",
        aspect: "420 / 231",
        caption: "左右拖动滑块：对比消除大气湍流噪点与色散后，光环环耳、环隙与斜穿球体的环影恢复效果。"
      },
      {
        id: "cmp-moon-20261213",
        label: "月球环形山",
        title: "蛾眉月：4K 视频单帧 vs 分区配准叠加锐化",
        beforeSrc: "assets/2026-12-13/moon-before.jpg",
        afterSrc: "assets/2026-12-13/moon-after.jpg",
        beforeLabel: "4K 原视频单帧",
        afterLabel: "多帧分区叠加 · 锐化版",
        aspect: "2 / 1",
        caption: "左右拖动滑块：对比高 ISO 单帧颗粒消退后，晨昏线边缘环形山坑壁与月海微结构的细节提升。"
      }
    ],
    photos: [
      {
        id: "20261213-saturn-rings",
        src: "assets/2026-12-13/saturn-rings.png",
        title: "土星光环与盘面结构",
        subtitle: "Saturn · 257 帧幸运成像叠加",
        category: "saturn",
        categoryLabel: "行星 · 土星",
        featured: true,
        layout: "square",
        fit: "contain",
        width: 440,
        height: 440,
        meta: {
          target: "土星 (Saturn)",
          time: "2026-12-13 19:18",
          method: "幸运成像选帧 · 257 帧叠加 · 色散校正 · 反卷积",
          gear: "BOSMA 望远镜 + Plössl 10mm + OPPO Find X8 Ultra"
        },
        note: "从 4K 视频中筛选大气最宁静的 257 帧进行亚像素配准叠加，剥离视宁度抖动与红蓝大气色散后，呈现出清晰的土星环耳、两侧环隙暗区以及跨过球体的环带投影。"
      },
      {
        id: "20261213-moon-crisp",
        src: "assets/2026-12-13/moon-crisp.jpg",
        title: "蛾眉月全景 · 晨昏线高对比",
        subtitle: "Waxing Crescent · 4K 分区叠加",
        category: "moon",
        categoryLabel: "月球 · 全景",
        featured: true,
        layout: "wide",
        fit: "contain",
        width: 1600,
        height: 800,
        meta: {
          target: "蛾眉月 (Crescent Moon)",
          time: "2026-12-13 19:47",
          method: "10-bit HLG 4K 视频多帧分区对齐叠加 · 小波锐化",
          gear: "BOSMA 望远镜 + Plössl 10mm + OPPO Find X8 Ultra"
        },
        note: "阳光以极低角度斜射月面，在月海平原与密布环形山的明暗交界线上投下深邃阴影，月表起伏质感毕现。"
      },
      {
        id: "20261213-moon-crater-chain",
        src: "assets/2026-12-13/moon-crater-chain.jpg",
        title: "月面晨昏线环形山链",
        subtitle: "Lunar Terminator · 高倍细节特写",
        category: "moon",
        categoryLabel: "月球 · 特写",
        featured: true,
        layout: "pano",
        fit: "contain",
        width: 1520,
        height: 552,
        meta: {
          target: "月球晨昏线环形山群",
          time: "2026-12-13 19:47",
          method: "局部视宁度补偿 · 分区多帧叠加",
          gear: "BOSMA 望远镜 + Plössl 10mm + OPPO Find X8 Ultra"
        },
        note: "拉近至月球明暗交界带，成串撞击坑边缘的陡峭坑壁、坑底中央峰与崎岖山脉的层次几乎没有噪点干扰。"
      },
      {
        id: "20261213-moon-crescent-tip",
        src: "assets/2026-12-13/moon-crescent-tip.jpg",
        title: "月牙尖角与高地陨石坑",
        subtitle: "Lunar Limb · 竖构图特写",
        category: "moon",
        categoryLabel: "月球 · 特写",
        featured: false,
        layout: "tall",
        fit: "contain",
        width: 1024,
        height: 1376,
        meta: {
          target: "月球南端月牙尖角",
          time: "2026-12-13 18:16",
          method: "高倍目镜局部抓拍 · 色散对齐 · 小波增强",
          gear: "BOSMA 望远镜 + Plössl 10mm + OPPO Find X8 Ultra"
        },
        note: "顺着弯月尖端向上延展，斜阳把高地边缘的锯齿状环形山群逐一点亮，仿佛悬浮在黑丝绒夜空中的银色浮雕。"
      },
      {
        id: "20261213-moon-mono",
        src: "assets/2026-12-13/moon-mono.jpg",
        title: "月海与高地的银灰质感",
        subtitle: "Monochrome Study · 纯净单色月面",
        category: "moon",
        categoryLabel: "月球 · 单色",
        featured: false,
        layout: "wide",
        fit: "contain",
        width: 1600,
        height: 800,
        meta: {
          target: "蛾眉月单色影调",
          time: "2026-12-13 19:47",
          method: "去色温干扰 · 高反差单色影调重构",
          gear: "BOSMA 望远镜 + Plössl 10mm + OPPO Find X8 Ultra"
        },
        note: "剥离大气散射造成的偏暖色温后，月面玄武岩月海与高地斜长岩的明暗反差更加纯粹冷静，呈现经典天文黑白底片质感。"
      },
      {
        id: "20261213-scene-twilight",
        src: "assets/2026-12-13/scene-twilight-moon.jpg",
        title: "暮色渐沉，月挂楼宇",
        subtitle: "18:08 · 观测开始前的黄昏天色",
        category: "scene",
        categoryLabel: "观测现场",
        featured: false,
        layout: "tall",
        fit: "cover",
        width: 1200,
        height: 1600,
        meta: {
          target: "城市暮光与蛾眉月",
          time: "2026-12-13 18:08",
          method: "OPPO Find X8 Ultra 手持直出 (ISO 1000 · 1/80s)",
          gear: "OPPO Find X8 Ultra (35mm)"
        },
        note: "天边还留着一丝橘红晚霞，蛾眉月已经清晰挂在深蓝天幕中——正是架镜对准目标、开启这一晚观星记录的时刻。"
      },
      {
        id: "20261213-scene-setup",
        src: "assets/2026-12-13/scene-telescope-setup.jpg",
        title: "阳台上的主力观测阵地",
        subtitle: "18:06 · 博冠望远镜与赤道仪实拍",
        category: "scene",
        categoryLabel: "观测现场",
        featured: false,
        layout: "tall",
        fit: "cover",
        width: 1200,
        height: 1600,
        meta: {
          target: "观测器材记录",
          time: "2026-12-13 18:06",
          method: "OPPO Find X8 Ultra 手持直出 (ISO 4000 · 1/14s)",
          gear: "BOSMA 博冠折反望远镜 + Plössl 10mm 目镜"
        },
        note: "城市阳台夜风微凉，白筒博冠望远镜搭配 Plössl 10mm 目镜与赤道仪，构成了今晚捕捉月球与土星的小小天文台。"
      }
    ]
  }
];
