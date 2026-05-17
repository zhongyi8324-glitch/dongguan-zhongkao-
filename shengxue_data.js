// 升学数据 - 各高中升学率统计（用户提供准确数据）
const SHENGXUE_DATA = [
  // === 第一梯队：特重本率≥70% ===
  { rank:1, name:"东莞中学", abbr:"莞中", score:"743/743", type:"公办", tier:1, specialRate:93, benkeRate:99, note:"" },
  { rank:1, name:"东莞中学松山湖学校", abbr:"松莞", score:"739/742", type:"公办", tier:1, specialRate:92, benkeRate:99, note:"" },
  { rank:1, name:"东莞市松山湖未来学校", abbr:"松未", score:"733/736", type:"公办", tier:1, specialRate:85, benkeRate:99, note:"" },
  { rank:1, name:"东莞市第一中学", abbr:"一中", score:"728/736", type:"公办", tier:1, specialRate:71, benkeRate:98, note:"" },

  // === 第二梯队：特重本率40-69% ===
  { rank:2, name:"东莞市外国语学校", abbr:"莞外", score:"693/721", type:"公办", tier:2, specialRate:51, benkeRate:97, note:"" },
  { rank:2, name:"东莞市高级中学", abbr:"高级", score:"719/727", type:"公办", tier:2, specialRate:55, benkeRate:96, note:"" },
  { rank:2, name:"东莞市第六高级中学", abbr:"六中", score:"717/731", type:"公办", tier:2, specialRate:44, benkeRate:95, note:"寮步" },
  { rank:2, name:"东莞市实验学校", abbr:"实验", score:"711/723", type:"公办", tier:2, specialRate:46, benkeRate:95, note:"" },
  { rank:2, name:"东莞中学(初中部)松山湖", abbr:"龙中", score:"708/709", type:"公办", tier:2, specialRate:51, benkeRate:95, note:"松山湖" },

  // === 第三梯队：特重本率<40%或无数据 ===
  { rank:3, name:"东莞市常平中学", abbr:"常中", score:"702/716", type:"公办", tier:3, specialRate:25, benkeRate:89, note:"" },
  { rank:3, name:"东莞市湾区中学", abbr:"湾区", score:"—", type:"公办", tier:3, specialRate:null, benkeRate:null, note:"沙田·初高一体 | 预估700-710" },
  { rank:3, name:"东莞市万江中学", abbr:"万江", score:"700/715", type:"公办", tier:3, specialRate:19.7, benkeRate:86, note:"" },
  { rank:3, name:"东莞市第二高级中学", abbr:"二中", score:"696/697", type:"公办", tier:3, specialRate:21, benkeRate:87, note:"东城" },
  { rank:3, name:"东莞市第七高级中学", abbr:"七中", score:"676/683", type:"公办", tier:3, specialRate:19, benkeRate:90, note:"企石" },
  { rank:3, name:"东莞市第九高级中学", abbr:"九中", score:"—", type:"公办", tier:3, specialRate:null, benkeRate:null, note:"清溪·纯高中 | 预估690" },
  { rank:3, name:"东莞市第十一高级中学", abbr:"十一中", score:"676/691", type:"公办", tier:3, specialRate:null, benkeRate:null, note:"桥头" },
  { rank:3, name:"东莞市第十二高级中学", abbr:"十二中", score:"679/683", type:"公办", tier:3, specialRate:null, benkeRate:null, note:"东坑" },
  { rank:3, name:"东莞市厚街中学", abbr:"厚街", score:"679/678", type:"公办", tier:3, specialRate:null, benkeRate:null, note:"" },
  { rank:3, name:"东莞市第八高级中学", abbr:"八中", score:"639/648", type:"公办", tier:3, specialRate:13.3, benkeRate:81, note:"樟木头" },
  { rank:3, name:"东莞市虎门中学", abbr:"虎中", score:"665/666", type:"公办", tier:3, specialRate:20, benkeRate:90, note:"" },
  { rank:3, name:"东莞市塘厦中学", abbr:"塘中", score:"653/659", type:"公办", tier:3, specialRate:null, benkeRate:null, note:"" },
  { rank:3, name:"东莞市麻涌中学", abbr:"麻涌", score:"651/643", type:"公办", tier:3, specialRate:null, benkeRate:null, note:"" },
  { rank:3, name:"东莞市第十高级中学", abbr:"十中", score:"650/654", type:"公办", tier:3, specialRate:null, benkeRate:null, note:"沙田" },
  { rank:3, name:"东莞市大岭山中学", abbr:"大岭山", score:"648/637", type:"公办", tier:3, specialRate:null, benkeRate:null, note:"" },
  { rank:3, name:"东莞市长安中学", abbr:"长安", score:"646/651", type:"公办", tier:3, specialRate:null, benkeRate:null, note:"" },
  { rank:3, name:"东莞市第四高级中学", abbr:"四中", score:"645/646", type:"公办", tier:3, specialRate:null, benkeRate:null, note:"中堂" },
  { rank:3, name:"东莞市第五高级中学", abbr:"五中", score:"643/637", type:"公办", tier:3, specialRate:null, benkeRate:null, note:"南城 | 特重本0-10% 本科30-70%" },
  { rank:3, name:"东莞市济川中学", abbr:"济川", score:"634/635", type:"公办", tier:3, specialRate:null, benkeRate:null, note:"道滘" },
  { rank:3, name:"东莞市水乡未来学校", abbr:"水乡未来", score:"—", type:"公办", tier:3, specialRate:null, benkeRate:null, note:"洪梅·初高一体 | 预估710-720" },

  // === 中职/3+4 ===
  { rank:4, name:"东莞市商业学校(普高)", abbr:"商业普高", score:"635/637", type:"中职", tier:4, specialRate:null, benkeRate:null, note:"普高班" },
  { rank:4, name:"东莞理工学校3+4", abbr:"理工3+4", score:"662", type:"中职", tier:4, specialRate:null, benkeRate:null, note:"软件与信息服务" },
  { rank:4, name:"东莞机电工程学校3+4", abbr:"工程3+4", score:"647", type:"中职", tier:4, specialRate:null, benkeRate:null, note:"机电技术应用" },
  { rank:4, name:"经贸/商业/轻工类中职", abbr:"经贸等", score:"600-630", type:"中职", tier:4, specialRate:null, benkeRate:null, note:"综合类中职" },

  // === 民办高中 ===
  { rank:5, name:"东华高级中学", abbr:"东华", score:"741/693/685/638", type:"民办", tier:5, specialRate:70, benkeRate:95, note:"公费/正取/自费·东城-生态园-松山湖" },
  { rank:5, name:"东莞市虎门外语学校", abbr:"虎外", score:"747/686", type:"民办", tier:5, specialRate:74, benkeRate:99, note:"公费/自费" },
  { rank:5, name:"东莞市光明中学", abbr:"光明", score:"736/621/604", type:"民办", tier:5, specialRate:45, benkeRate:null, note:"公费/自费/国际" },
  { rank:5, name:"翰林实验学校", abbr:"翰林", score:"740/624/521", type:"民办", tier:5, specialRate:null, benkeRate:93, note:"公费/自费/国际 | 特重本40-50%" },
  { rank:5, name:"南开实验学校", abbr:"南开", score:"735/653", type:"民办", tier:5, specialRate:64, benkeRate:98, note:"公费/自费" },
  { rank:5, name:"海德实验中学", abbr:"海德", score:"631", type:"民办", tier:5, specialRate:40, benkeRate:85, note:"" },
  { rank:5, name:"石竹学校", abbr:"石竹", score:"574", type:"民办", tier:5, specialRate:31, benkeRate:81, note:"低分保底" },
];
