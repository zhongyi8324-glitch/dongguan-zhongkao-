const QUOTA_DATA = [
  // 表头说明: 学校名, 莞中本部, 松山湖莞中, 未来学校, 一中, 实验, 高级, 外语, 六高, 水乡未来, 备注
  // ========== 第一批：初中名校 ==========
  { id:1, school:"东莞市东莞中学", gz:0, sslh:0, wl:0, yz:0, sy:0, gj:0, wy:0, lg:0, sxwl:0, note:"" },
  { id:2, school:"东莞中学松山湖学校(初中部)", gz:11, sslh:8, wl:6, yz:9, sy:10, gj:9, wy:7, lg:10, sxwl:5, note:"" },
  { id:3, school:"松山湖未来学校", gz:4, sslh:3, wl:2, yz:3, sy:3, gj:3, wy:2, lg:3, sxwl:2, note:"6094" },
  { id:4, school:"市第一中学", gz:0, sslh:0, wl:0, yz:0, sy:0, gj:0, wy:0, lg:0, sxwl:0, note:"" },
  { id:5, school:"东莞实验中学", gz:0, sslh:0, wl:0, yz:0, sy:0, gj:0, wy:0, lg:0, sxwl:0, note:"" },
  { id:6, school:"东莞高级中学", gz:1077, sslh:94, wl:53, yz:1, sy:8, gj:6, wy:8, lg:14, sxwl:5, note:"" },
  { id:7, school:"东莞外国语学校", gz:354, sslh:31, wl:17, yz:1, sy:3, gj:2, wy:3, lg:5, sxwl:2, note:"1277" },
  { id:8, school:"市第六高级中学(初中部)", gz:19, sslh:12, wl:13, yz:11, sy:13, gj:13, wy:12, lg:16, sxwl:8, note:"" },
  { id:9, school:"东莞中学(初中部)(正德校区)", gz:2204, sslh:193, wl:107, yz:20, sy:23, gj:21, wy:19, lg:26, sxwl:15, note:"2598" },
  { id:10, school:"东莞实验中学(初中部)", gz:512, sslh:45, wl:25, yz:5, sy:6, gj:5, wy:5, lg:6, sxwl:4, note:"" },
  // ========== 东城街道 ==========
  { id:11, school:"东城初级中学", gz:163, sslh:14, wl:8, yz:2, sy:2, gj:2, wy:2, lg:3, sxwl:1, note:"" },
  { id:12, school:"东城实验中学", gz:0, sslh:0, wl:0, yz:0, sy:0, gj:0, wy:0, lg:0, sxwl:0, note:"" },
  { id:13, school:"东城第一中学", gz:243, sslh:21, wl:12, yz:3, sy:3, gj:3, wy:3, lg:4, sxwl:2, note:"" },
  { id:14, school:"光明中学", gz:1333, sslh:117, wl:65, yz:12, sy:14, gj:13, wy:12, lg:17, sxwl:10, note:"" },
  { id:15, school:"粤华学校", gz:308, sslh:27, wl:15, yz:3, sy:3, gj:3, wy:3, lg:4, sxwl:2, note:"" },
  { id:16, school:"东华初级中学(东城)", gz:3898, sslh:342, wl:190, yz:36, sy:41, gj:37, wy:34, lg:50, sxwl:29, note:"4637" },
  { id:17, school:"翰林实验学校(初中部)", gz:0, sslh:0, wl:0, yz:0, sy:0, gj:0, wy:0, lg:0, sxwl:0, note:"" },
  { id:18, school:"南开实验学校", gz:0, sslh:0, wl:0, yz:0, sy:0, gj:0, wy:0, lg:0, sxwl:0, note:"" },
  { id:19, school:"东城中坚实验学校", gz:0, sslh:0, wl:0, yz:0, sy:0, gj:0, wy:0, lg:0, sxwl:0, note:"" },
  // ========== 南城街道 ==========
  { id:20, school:"南城阳光实验中学", gz:43, sslh:4, wl:2, yz:0, sy:1, gj:0, wy:0, lg:1, sxwl:1, note:"" },
  { id:21, school:"南城实验中学", gz:0, sslh:0, wl:0, yz:0, sy:0, gj:0, wy:0, lg:0, sxwl:0, note:"" },
  { id:22, school:"南城开心实验学校", gz:0, sslh:0, wl:0, yz:0, sy:0, gj:0, wy:0, lg:0, sxwl:0, note:"" },
  { id:23, school:"南城东晖实验学校", gz:0, sslh:0, wl:0, yz:0, sy:0, gj:0, wy:0, lg:0, sxwl:0, note:"" },
  { id:24, school:"南城御花苑外国语学校", gz:0, sslh:0, wl:0, yz:0, sy:0, gj:0, wy:0, lg:0, sxwl:0, note:"" },
  { id:25, school:"弘林高级中学(初中部)", gz:0, sslh:0, wl:0, yz:0, sy:0, gj:0, wy:0, lg:0, sxwl:0, note:"" },
  // ========== 万江街道 ==========
  { id:26, school:"万江第二中学", gz:39, sslh:3, wl:2, yz:0, sy:1, gj:0, wy:0, lg:1, sxwl:0, note:"" },
  { id:27, school:"万江第三中学", gz:42, sslh:4, wl:2, yz:0, sy:1, gj:1, wy:0, lg:1, sxwl:1, note:"" },
  { id:28, school:"翰林高级(洪梅)初中部", gz:0, sslh:0, wl:0, yz:0, sy:0, gj:0, wy:0, lg:0, sxwl:0, note:"" },
  // ========== 莞城街道 ==========
  { id:29, school:"东莞中学(南城学校)", gz:30, sslh:3, wl:1, yz:0, sy:0, gj:0, wy:0, lg:1, sxwl:0, note:"" },
  { id:30, school:"可园中学", gz:177, sslh:16, wl:9, yz:2, sy:2, gj:2, wy:2, lg:2, sxwl:1, note:"" },
  { id:31, school:"莞中南城学校", gz:277, sslh:24, wl:14, yz:3, sy:3, gj:3, wy:3, lg:4, sxwl:2, note:"" },
  { id:32, school:"莞城英文实验学校", gz:0, sslh:0, wl:0, yz:0, sy:0, gj:0, wy:0, lg:0, sxwl:0, note:"" },
  { id:33, school:"步步高实验小学(初中)", gz:0, sslh:0, wl:0, yz:0, sy:0, gj:0, wy:0, lg:0, sxwl:0, note:"" },
  // ========== 虎门镇 ==========
  { id:34, school:"虎门第三中学", gz:115, sslh:10, wl:6, yz:1, sy:1, gj:1, wy:1, lg:2, sxwl:1, note:"" },
  { id:35, school:"虎门第五中学", gz:119, sslh:10, wl:6, yz:1, sy:1, gj:1, wy:1, lg:2, sxwl:1, note:"" },
  { id:36, school:"虎门外语学校(初中部)", gz:199, sslh:18, wl:10, yz:2, sy:2, gj:2, wy:2, lg:3, sxwl:1, note:"" },
  { id:37, school:"虎门智升学校", gz:0, sslh:0, wl:0, yz:0, sy:0, gj:0, wy:0, lg:0, sxwl:0, note:"" },
  { id:38, school:"丰泰外国语学校(初中部)", gz:0, sslh:0, wl:0, yz:0, sy:0, gj:0, wy:0, lg:0, sxwl:0, note:"" },
  { id:39, school:"丰泰外语实验高级中学(初中)", gz:0, sslh:0, wl:0, yz:0, sy:0, gj:0, wy:0, lg:0, sxwl:0, note:"" },
  // ========== 长安镇 ==========
  { id:40, school:"长安实验中学", gz:112, sslh:10, wl:5, yz:1, sy:1, gj:1, wy:1, lg:1, sxwl:1, note:"" },
  { id:41, school:"长安中学", gz:141, sslh:12, wl:7, yz:1, sy:1, gj:1, wy:1, lg:2, sxwl:1, note:"" },
  { id:42, school:"长安福海学校", gz:47, sslh:4, wl:2, yz:0, sy:0, gj:0, wy:0, lg:1, sxwl:0, note:"" },
  { id:43, school:"长安雅正学校", gz:0, sslh:0, wl:0, yz:0, sy:0, gj:0, wy:0, lg:0, sxwl:0, note:"" },
  // ========== 厚街镇 ==========
  { id:44, school:"厚街湖景中学", gz:123, sslh:11, wl:6, yz:1, sy:1, gj:1, wy:1, lg:2, sxwl:1, note:"" },
  { id:45, school:"海逸外国语学校(初中部)", gz:0, sslh:0, wl:0, yz:0, sy:0, gj:0, wy:0, lg:0, sxwl:0, note:"" },
  // ========== 塘厦镇 ==========
  { id:46, school:"塘厦初级中学", gz:175, sslh:15, wl:9, yz:2, sy:2, gj:2, wy:2, lg:2, sxwl:1, note:"" },
  { id:47, school:"塘厦水霖学校(初中部)", gz:113, sslh:10, wl:6, yz:1, sy:1, gj:1, wy:1, lg:1, sxwl:1, note:"" },
  { id:48, school:"塘厦金桂园学校", gz:0, sslh:0, wl:0, yz:0, sy:0, gj:0, wy:0, lg:0, sxwl:0, note:"" },
  // ========== 凤岗镇 ==========
  { id:49, school:"凤岗镇初级中学", gz:111, sslh:10, wl:5, yz:1, sy:1, gj:1, wy:1, lg:1, sxwl:1, note:"" },
  { id:50, school:"新世纪英才学校(初中部)", gz:0, sslh:0, wl:0, yz:0, sy:0, gj:0, wy:0, lg:0, sxwl:0, note:"" },
  { id:51, school:"华侨中学", gz:87, sslh:8, wl:4, yz:1, sy:1, gj:0, wy:0, lg:1, sxwl:1, note:"" },
  { id:52, school:"镇田学校", gz:70, sslh:6, wl:3, yz:1, sy:0, gj:0, wy:0, lg:1, sxwl:0, note:"" },
  // ========== 清溪镇 ==========
  { id:53, school:"清溪中学", gz:103, sslh:9, wl:5, yz:1, sy:1, gj:1, wy:1, lg:1, sxwl:1, note:"" },
  { id:54, school:"海德双语学校(初中部)", gz:0, sslh:0, wl:0, yz:0, sy:0, gj:0, wy:0, lg:0, sxwl:0, note:"" },
  { id:55, school:"众美中学(初中部)", gz:0, sslh:0, wl:0, yz:0, sy:0, gj:0, wy:0, lg:0, sxwl:0, note:"" },
  // ========== 黄江镇 ==========
  { id:56, school:"黄江中学", gz:78, sslh:7, wl:4, yz:1, sy:0, gj:0, wy:0, lg:1, sxwl:0, note:"" },
  { id:57, school:"礼仁外国语学校(初中部)", gz:0, sslh:0, wl:0, yz:0, sy:0, gj:0, wy:0, lg:0, sxwl:0, note:"" },
  { id:58, school:"海德实验学校(初中部)", gz:0, sslh:0, wl:0, yz:0, sy:0, gj:0, wy:0, lg:0, sxwl:0, note:"" },
  // ========== 大朗镇 ==========
  { id:59, school:"大朗第一中学", gz:155, sslh:14, wl:8, yz:2, sy:2, gj:1, wy:1, lg:2, sxwl:1, note:"" },
  { id:60, school:"大朗中学", gz:110, sslh:10, wl:5, yz:1, sy:1, gj:1, wy:1, lg:1, sxwl:1, note:"" },
  { id:61, school:"大朗新民中学", gz:83, sslh:7, wl:4, yz:1, sy:0, gj:0, wy:0, lg:1, sxwl:0, note:"" },
  // ========== 寮步镇 ==========
  { id:62, school:"香市中学", gz:203, sslh:18, wl:10, yz:2, sy:2, gj:2, wy:2, lg:2, sxwl:1, note:"" },
  { id:63, school:"寮步中学", gz:85, sslh:7, wl:4, yz:1, sy:1, gj:1, wy:1, lg:1, sxwl:0, note:"" },
  { id:64, school:"宏伟中学", gz:0, sslh:0, wl:0, yz:0, sy:0, gj:0, wy:0, lg:0, sxwl:0, note:"" },
  // ========== 大岭山镇 ==========
  { id:65, school:"大岭山新风中学", gz:121, sslh:11, wl:6, yz:1, sy:1, gj:1, wy:1, lg:1, sxwl:1, note:"" },
  { id:66, school:"大岭山中学", gz:68, sslh:6, wl:3, yz:1, sy:0, gj:0, wy:0, lg:1, sxwl:0, note:"" },
  // ========== 石碣镇 ==========
  { id:67, school:"石碣中学", gz:99, sslh:9, wl:5, yz:1, sy:1, gj:1, wy:1, lg:1, sxwl:0, note:"" },
  { id:68, school:"袁崇焕中学", gz:142, sslh:12, wl:7, yz:1, sy:1, gj:1, wy:1, lg:2, sxwl:1, note:"" },
  { id:69, school:"石碣丽江学校", gz:0, sslh:0, wl:0, yz:0, sy:0, gj:0, wy:0, lg:0, sxwl:0, note:"" },
  // ========== 石龙镇 ==========
  { id:70, school:"石龙第二中学", gz:77, sslh:7, wl:4, yz:1, sy:0, gj:0, wy:0, lg:1, sxwl:0, note:"" },
  { id:71, school:"石龙第三中学", gz:91, sslh:8, wl:4, yz:1, sy:1, gj:0, wy:0, lg:1, sxwl:0, note:"" },
  { id:72, school:"石龙西湖学校", gz:0, sslh:0, wl:0, yz:0, sy:0, gj:0, wy:0, lg:0, sxwl:0, note:"" },
  // ========== 茶山镇 ==========
  { id:73, school:"茶山中学", gz:117, sslh:10, wl:6, yz:1, sy:1, gj:1, wy:1, lg:1, sxwl:1, note:"" },
  { id:74, school:"光正实验学校(初中部)", gz:0, sslh:0, wl:0, yz:0, sy:0, gj:0, wy:0, lg:0, sxwl:0, note:"" },
  // ========== 石排镇 ==========
  { id:75, school:"石排中学", gz:67, sslh:6, wl:3, yz:1, sy:0, gj:0, wy:0, lg:1, sxwl:0, note:"" },
  { id:76, school:"石竹实验学校(初中部)", gz:0, sslh:0, wl:0, yz:0, sy:0, gj:0, wy:0, lg:0, sxwl:0, note:"" },
  // ========== 企石镇 ==========
  { id:77, school:"企石中学", gz:62, sslh:5, wl:3, yz:1, sy:0, gj:0, wy:0, lg:0, sxwl:0, note:"" },
  { id:78, school:"星光学校", gz:0, sslh:0, wl:0, yz:0, sy:0, gj:0, wy:0, lg:0, sxwl:0, note:"" },
  // ========== 桥头镇 ==========
  { id:79, school:"桥头中学", gz:79, sslh:7, wl:4, yz:1, sy:0, gj:0, wy:0, lg:1, sxwl:0, note:"" },
  { id:80, school:"桥头光辉学校", gz:0, sslh:0, wl:0, yz:0, sy:0, gj:0, wy:0, lg:0, sxwl:0, note:"" },
  // ========== 横沥镇 ==========
  { id:81, school:"横沥中学", gz:86, sslh:8, wl:4, yz:1, sy:0, gj:0, wy:0, lg:1, sxwl:0, note:"" },
  { id:82, school:"松山湖明珠学校(初中部)", gz:0, sslh:0, wl:0, yz:0, sy:0, gj:0, wy:0, lg:0, sxwl:0, note:"" },
  // ========== 东坑镇 ==========
  { id:83, school:"东坑中学", gz:56, sslh:5, wl:3, yz:0, sy:0, gj:0, wy:0, lg:0, sxwl:0, note:"" },
  { id:84, school:"东坑旭东学校", gz:0, sslh:0, wl:0, yz:0, sy:0, gj:0, wy:0, lg:0, sxwl:0, note:"" },
  // ========== 谢岗镇 ==========
  { id:85, school:"谢岗中学", gz:48, sslh:4, wl:2, yz:0, sy:0, gj:0, wy:0, lg:0, sxwl:0, note:"" },
  { id:86, school:"振华学校", gz:0, sslh:0, wl:0, yz:0, sy:0, gj:0, wy:0, lg:0, sxwl:0, note:"" },
  // ========== 沙田镇 ==========
  { id:87, school:"沙田实验中学", gz:93, sslh:8, wl:5, yz:1, sy:1, gj:0, wy:0, lg:1, sxwl:0, note:"" },
  { id:88, school:"东方明珠学校(初中部)", gz:0, sslh:0, wl:0, yz:0, sy:0, gj:0, wy:0, lg:0, sxwl:0, note:"" },
  // ========== 道滘镇 ==========
  { id:89, school:"道滘中学", gz:77, sslh:7, wl:4, yz:1, sy:0, gj:0, wy:0, lg:1, sxwl:0, note:"" },
  { id:90, school:"道滘纪英学校", gz:0, sslh:0, wl:0, yz:0, sy:0, gj:0, wy:0, lg:0, sxwl:0, note:"" },
  // ========== 洪梅镇 ==========
  { id:91, school:"洪梅中学", gz:44, sslh:4, wl:2, yz:0, sy:0, gj:0, wy:0, lg:0, sxwl:0, note:"" },
  // ========== 望牛墩镇 ==========
  { id:92, school:"望牛墩中学", gz:63, sslh:6, wl:3, yz:1, sy:0, gj:0, wy:0, lg:0, sxwl:0, note:"" },
  { id:93, school:"北辰高级中学(初中部)", gz:0, sslh:0, wl:0, yz:0, sy:0, gj:0, wy:0, lg:0, sxwl:0, note:"" },
  // ========== 中堂镇 ==========
  { id:94, school:"中堂中学", gz:80, sslh:7, wl:4, yz:1, sy:0, gj:0, wy:0, lg:1, sxwl:0, note:"" },
  { id:95, school:"中堂实验中学", gz:0, sslh:0, wl:0, yz:0, sy:0, gj:0, wy:0, lg:0, sxwl:0, note:"" },
  // ========== 高埗镇 ==========
  { id:96, school:"高埗中学", gz:66, sslh:6, wl:3, yz:1, sy:0, gj:0, wy:0, lg:0, sxwl:0, note:"" },
  // ========== 樟木头镇 ==========
  { id:97, school:"樟木头中学", gz:71, sslh:6, wl:3, yz:1, sy:0, gj:0, wy:0, lg:1, sxwl:0, note:"" },
  { id:98, school:"樟木头鹏程学校", gz:0, sslh:0, wl:0, yz:0, sy:0, gj:0, wy:0, lg:0, sxwl:0, note:"" },
  // ========== 麻涌镇 ==========
  { id:99, school:"麻涌中学", gz:72, sslh:6, wl:3, yz:1, sy:0, gj:0, wy:0, lg:1, sxwl:0, note:"" },
  { id:100, school:"嘉荣外国语学校(初中部)", gz:0, sslh:0, wl:0, yz:0, sy:0, gj:0, wy:0, lg:0, sxwl:0, note:"" },
  { id:101, school:"嘉荣综合高中(初中部)", gz:0, sslh:0, wl:0, yz:0, sy:0, gj:0, wy:0, lg:0, sxwl:0, note:"" },
  // ========== 松山湖片区 ==========
  { id:102, school:"松山湖清澜山学校(初中部)", gz:0, sslh:0, wl:0, yz:0, sy:0, gj:0, wy:0, lg:0, sxwl:0, note:"" },
  { id:103, school:"松山湖莞美学校(初中部)", gz:0, sslh:0, wl:0, yz:0, sy:0, gj:0, wy:0, lg:0, sxwl:0, note:"" },
  // ========== 其他民办/特色初中 ==========
  { id:104, school:"博立雅外国语学校(初中)", gz:0, sslh:0, wl:0, yz:0, sy:0, gj:0, wy:0, lg:0, sxwl:0, note:"" },
  { id:105, school:"御花苑外国语学校(初中)", gz:0, sslh:0, wl:0, yz:0, sy:0, gj:0, wy:0, lg:0, sxwl:0, note:"" },
  { id:106, school:"南外实验学校(初中)", gz:0, sslh:0, wl:0, yz:0, sy:0, gj:0, wy:0, lg:0, sxwl:0, note:"" },
];

// 各高中名称列表
const QUOTA_HIGH_SCHOOLS = [
  { key:'gz', name:'莞中本部', shortName:'莞中' },
  { key:'sslh', name:'松山湖莞中', shortName:'松湖' },
  { key:'wl', name:'未来学校', shortName:'未来' },
  { key:'yz', name:'市一中', shortName:'一中' },
  { key:'sy', name:'市实验', shortName:'实验' },
  { key:'gj', name:'市高级', shortName:'高级' },
  { key:'wy', name:'市外语', shortName:'外语' },
  { key:'lg', name:'市六高', shortName:'六高' },
  { key:'sxwl', name:'水乡未来', shortName:'水乡' },
];
