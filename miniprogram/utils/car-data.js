const carBrands = [
  {
    brand: "大众",
    models: ["朗逸", "速腾", "宝来", "帕萨特", "迈腾", "途观L", "途岳", "探岳", "凌渡", "高尔夫", "Polo", "途安", "威然", "途凯", "ID.3", "ID.4 X", "ID.4 CROZZ", "ID.6 X", "ID.6 CROZZ", "辉昂", "途昂", "途锐", "揽境", "揽巡", "T-ROC探歌", "途观X", "帕萨特新能源", "途观L新能源", "高尔夫·纯电", "宝来·纯电"]
  },
  {
    brand: "丰田",
    models: ["卡罗拉", "雷凌", "凯美瑞", "亚洲龙", "RAV4荣放", "汉兰达", "普拉多", "兰德酷路泽", "威兰达", "凌放", "赛那", "皇冠陆放", "bZ4X", "bZ3", "致炫", "威驰", "威驰FS", "锋兰达", "卡罗拉锐放", "奕泽IZOA", "CHR", "C-HR EV", "RAV4荣放双擎E+", "汉兰达双擎", "凯美瑞双擎", "亚洲龙双擎", "皇冠", "柯斯达", "HIACE", "Granvia", "世极"]
  },
  {
    brand: "本田",
    models: ["思域", "型格", "雅阁", "英仕派", "CR-V", "皓影", "UR-V", "冠道", "飞度", "致在", "HR-V", "ZR-V", "e:NP1", "e:NS1", "享域", "凌派", "奥德赛", "艾力绅", "CR-V新能源", "皓影新能源", "雅阁新能源", "思域新能源", "思域两厢", "思域三厢", "思域HATCHBACK", "思域TYPE R", "型格HATCHBACK", "LIFE"]
  },
  {
    brand: "日产",
    models: ["轩逸", "天籁", "逍客", "奇骏", "楼兰", "途达", "劲客", "骐达", "蓝鸟", "轩逸·纯电", "ARIYA", "纳瓦拉", "途乐", "轩逸经典", "逍客经典", "奇骏·荣耀", "帕拉丁", "日产Z", "聆风"]
  },
  {
    brand: "比亚迪",
    models: ["秦PLUS", "汉", "唐", "宋PLUS", "元PLUS", "海豹", "海豚", "驱逐舰05", "护卫舰07", "腾势D9", "腾势N7", "腾势N8", "秦", "秦EV", "秦Pro", "宋", "宋EV", "宋Pro", "宋MAX", "元", "元EV", "元Pro", "e1", "e2", "e3", "e5", "e9", "F3", "速锐", "思锐", "G6", "G5", "G3", "L3", "S6", "S7", "M6", "唐EV", "唐DM-i", "唐DM-p", "汉EV", "汉DM-i", "汉DM-p", "海豹EV", "海豹DM-i", "海狮07", "海狮05", "海鸥", "方程豹豹5", "仰望U8", "仰望U9"]
  },
  {
    brand: "特斯拉",
    models: ["Model 3", "Model Y", "Model S", "Model X", "Cybertruck", "Roadster", "Semi"]
  },
  {
    brand: "宝马",
    models: ["3系", "5系", "X1", "X3", "X5", "1系", "2系", "4系", "X4", "X6", "X7", "i3", "iX3", "iX", "i4", "i5", "X2", "X1新能源", "5系新能源", "3系新能源", "M3", "M4", "M5", "M8", "X3 M", "X4 M", "X5 M", "X6 M", "M2", "Z4", "8系", "X5新能源", "7系", "6系GT"]
  },
  {
    brand: "奔驰",
    models: ["C级", "E级", "GLA", "GLB", "GLC", "A级", "B级", "CLA", "GLE", "GLS", "EQE", "EQS", "EQA", "EQB", "EQC", "G级", "S级", "A级新能源", "C级新能源", "E级新能源", "GLC新能源", "EQA新能源", "EQB新能源", "EQC新能源", "EQE新能源", "EQS新能源", "GLE新能源", "GLS新能源", "GLA新能源", "GLB新能源", "V级", "威霆", "迈巴赫S级", "迈巴赫GLS", "AMG A级", "AMG C级", "AMG E级", "AMG G级", "AMG GT", "CLS", "SLC", "R级", "GLK级", "GLC Coupe", "GLE Coupe", "X级", "EQV", "T级"]
  },
  {
    brand: "奥迪",
    models: ["A4L", "A6L", "Q5L", "Q3", "A3", "Q2L", "Q7", "Q8", "e-tron", "A5", "A7", "A8L", "Q5L e-tron", "Q6", "e-tron GT", "RS e-tron GT", "RS3", "RS4", "RS5", "RS6", "RS7", "RS Q8", "SQ5", "SQ7", "SQ8", "A4 allroad", "A6 allroad", "A4新能源", "A6新能源", "Q5新能源", "A3新能源", "Q2L e-tron", "Q2L新能源", "A1", "A3 Sportback e-tron", "Q3 Sportback", "Q5 Sportback", "Q8 e-tron", "e-tron Sportback"]
  },
  {
    brand: "别克",
    models: ["英朗", "威朗", "君威", "君越", "GL8", "昂科威", "昂科旗", "昂科拉", "微蓝6", "微蓝7", "世纪", "GL6", "VELITE 5", "阅朗", "威朗Pro", "君越Avenir", "GL8 Avenir", "GL8 ES", "GL8 福祉版", "微蓝7新能源", "微蓝6新能源", "昂科威Plus", "昂科威S", "Electra", "昂扬", "GS"]
  },
  {
    brand: "雪佛兰",
    models: ["科鲁泽", "科沃兹", "迈锐宝XL", "探界者", "开拓者", "创酷", "沃兰多", "畅巡", "星迈罗", "巡领者", "科鲁兹", "经典科鲁兹", "赛欧3", "赛欧", "乐风", "乐风RV", "创界", "开拓者RS", "探界者RS", "迈锐宝", "迈锐宝XL Redline", "科帕奇", "科鲁兹新能源", "畅巡新能源", "Monza", "Trax", "Seeker"]
  },
  {
    brand: "现代",
    models: ["伊兰特", "菲斯塔", "索纳塔", "途胜L", "胜达", "ix35", "库斯途", "悦动", "瑞纳", "伊兰特EV", "名图", "名图新能源", "第七代伊兰特", "第四代胜达", "第五代途胜", "帕里斯帝", "NEXO", "IONIQ 5", "IONIQ 6", "悦纳", "瑞纳新能源", "菲斯塔N Line", "伊兰特N Line", "Kona", "Kona EV", "昂希诺", "昂希诺EV", "Encino", "维拉克斯", "新胜达", "格越", "雅尊", "雅科仕", "劳恩斯", "捷恩斯", "飞思", "Veloster飞思", "伊兰特GT"]
  },
  {
    brand: "起亚",
    models: ["K3", "K5", "狮铂拓界", "赛图斯", "KX3傲跑", "智跑", "嘉华", "EV6", "焕驰", "奕跑", "福瑞迪", "K2", "K4", "K3新能源", "KX5", "KX7", "索兰托", "K9", "Stinger", "Stonic", "Soul", "Niro", "Niro EV", "极睿", "Telluride", "Carnival(嘉华)", "K5凯酷", "焕驰新能源", "奕跑新能源", "智跑Ace", "起亚EV6 GT"]
  },
  {
    brand: "马自达",
    models: ["昂克赛拉", "阿特兹", "CX-5", "CX-50", "CX-8", "CX-30", "MX-5", "CX-90", "CX-60", "CX-4", "CX-7", "CX-9", "Mazda3", "Mazda6", "Atenza阿特兹", "Axela昂克赛拉", "CX-30 EV", "MX-30", "RX-8", "RX-7", "BT-50", "Tribute", "Premacy"]
  },
  {
    brand: "斯巴鲁",
    models: ["森林人", "傲虎", "XV", "BRZ", "力狮", "翼豹", "WRX", "STI", "Ascent", "Crosstrek", "Solterra", "傲虎新能源", "森林人新能源", "XV新能源", "力狮旅行版", "BRZ新能源"]
  },
  {
    brand: "福特",
    models: ["福克斯", "蒙迪欧", "锐际", "探险者", "锐界", "领界", "EVOS", "Mustang Mach-E", "撼路者", "途睿欧", "金牛座", "翼虎", "翼搏", "锐界Plus", "锐际PHEV", "探险者PHEV", "领裕", "领睿", "EVOS新能源", "Mustang", "福克斯RS", "Ranger", "F-150", "F-150猛禽", "游骑侠Ranger", "Bronco", "烈马", "全顺", "新全顺", "新世代全顺", "途睿欧新能源", "领界EV", "领界新能源", "锐际新能源"]
  },
  {
    brand: "红旗",
    models: ["H5", "H7", "H9", "HS5", "HS7", "E-QM5", "LS5", "HQ9", "H6", "H6新能源", "E-HS9", "E-HS3", "H5经典", "H5新能源", "HS5经典", "HS3", "LS7", "E-LS5", "H9+", "HQ9 PHEV", "HQ9 EV", "红旗国雅", "国礼", "国耀", "L5", "S9", "S7", "E702"]
  },
  {
    brand: "吉利",
    models: ["星瑞", "星越L", "博越L", "帝豪", "第四代帝豪", "ICON", "缤瑞", "豪越L", "星越S", "帝豪L", "熊猫", "几何A", "几何E", "银河L7", "银河L6", "星瑞L", "星越L智擎", "星越L HiP", "博越", "博越X", "博越PRO", "豪越", "嘉际", "帝豪GL", "帝豪GS", "远景", "远景X6", "远景X3", "远景S1", "远景X1", "金刚", "熊猫mini", "熊猫新能源", "几何A Pro", "几何C", "几何G6", "几何M6", "银河E8", "极氪001", "极氪009", "极氪X", "极氪007", "领克01", "领克02", "领克03", "领克05", "领克06", "领克09", "领克08", "领克07", "Polestar极星1", "Polestar极星2", "Polestar极星3", "Polestar极星4", "smart精灵#1", "smart精灵#3", "枫叶80V", "枫叶60S", "曹操60"]
  },
  {
    brand: "长安",
    models: ["UNI-V", "UNI-K", "UNI-T", "CS75PLUS", "CS55PLUS", "CS35PLUS", "逸动", "锐程PLUS", "阿维塔11", "Lumin", "UNI-V智电iDD", "UNI-K智电iDD", "UNI-V新能源", "CS75", "CS75PLUS新能源", "CS55", "CS55PLUS新能源", "CS35", "CS35PLUS新能源", "逸动新能源", "锐程CC", "锐程CC新能源", "悦翔", "悦翔新能源", "奔奔E-Star", "奔奔E-Star新能源", "Lumin新能源", "CS95", "CS95PLUS", "CS85 COUPE", "CS15", "CS15新能源", "逸动ET", "RAETON CC", "UNI-S", "启源A07", "启源A06", "启源Q05", "深蓝SL03", "深蓝S7", "深蓝G318", "阿维塔12", "UNI-Z", "UNI-Z新能源"]
  },
  {
    brand: "长城",
    models: ["哈弗H6", "哈弗大狗", "哈弗神兽", "哈弗M6", "坦克300", "坦克500", "魏牌蓝山", "魏牌摩卡", "魏牌拿铁", "欧拉好猫", "欧拉闪电猫", "金刚炮", "哈弗H6S", "哈弗H6新能源", "哈弗H9", "哈弗H5", "哈弗H2", "哈弗H4", "哈弗F7", "哈弗F7x", "哈弗F5", "哈弗初恋", "哈弗赤兔", "哈弗酷狗", "哈弗龙系列", "坦克300新能源", "坦克400新能源", "坦克500新能源", "坦克700", "坦克800", "魏牌高山", "魏牌高山新能源", "魏牌蓝山新能源", "魏牌摩卡DHT-PHEV", "魏牌拿铁DHT-PHEV", "魏牌玛奇朵", "魏牌玛奇朵DHT-PHEV", "欧拉芭蕾猫", "欧拉朋克猫", "欧拉闪电猫新能源", "欧拉好猫GT", "欧拉好猫新能源", "欧拉iQ", "金刚炮新能源", "风骏5", "风骏7", "风骏9", "山海炮", "金刚炮AT", "金刚炮EV"]
  },
  {
    brand: "奇瑞",
    models: ["瑞虎8", "瑞虎7", "瑞虎5x", "艾瑞泽5", "艾瑞泽8", "捷途X70", "捷途X90", "星途揽月", "星途凌云", "QQ冰淇淋", "小蚂蚁", "瑞虎3x", "瑞虎3", "瑞虎5", "瑞虎8 PRO", "瑞虎8 PLUS", "瑞虎8 PLUS新能源", "瑞虎7 PRO", "瑞虎7 PLUS", "瑞虎7 PLUS新能源", "瑞虎5x PRO", "瑞虎5x PLUS", "艾瑞泽5 PRO", "艾瑞泽5 PLUS", "艾瑞泽GX", "艾瑞泽e", "艾瑞泽5e", "艾瑞泽8 PRO", "艾瑞泽8新能源", "捷途X70 PRO", "捷途X70 PLUS", "捷途X70S", "捷途X70M", "捷途X90 PRO", "捷途X90 PLUS", "捷途X90S", "捷途X95", "捷途X70 Coupe", "捷途X70M新能源", "捷途X70S新能源", "星途揽月新能源", "星途凌云新能源", "星途追风", "星途追风PHEV", "星途瑶光", "星途瑶光C-DM", "星途TXL", "星途LX", "QQ冰淇淋新能源", "小蚂蚁新能源", "eQ1", "eQ5", "艾瑞泽3", "风云2", "QQ", "QQ3", "东方之子", "旗云1", "旗云2", "旗云3", "瑞虎3xe", "瑞虎e", "捷途X70EV", "捷途X90EV", "星纪元ET", "星纪元ES", "iCAR 03", "iCAR 03新能源", "iCAR GT"]
  },
  {
    brand: "广汽传祺",
    models: ["影豹", "GA6", "GS4", "GS8", "M8", "M6", "GS3", "影酷", "GS4 PLUS", "GS4新能源", "GS4 COUPE", "GA8", "GA4", "GA3S", "GA3S PHEV", "GS5", "GS5 Super", "GS7", "GS8新能源", "GS8S", "M8 PHEV", "M8福祉版", "M6 PRO", "M6福祉版", "影豹R", "影豹J20", "影酷新能源", "影豹EMPOW", "GS3 Power", "M8宗师", "M8大师", "M8领秀", "E9", "E8", "E7", "E6", "EMPOW", "GS4 Max", "GS4 Plus新能源"]
  },
  {
    brand: "荣威",
    models: ["RX5", "RX8", "RX3", "RX6", "i5", "i6", "Ei5", "鲸", "龙猫", "RX5 MAX", "RX5新能源", "RX5 eMAX", "RX5燃料电池", "RX3新能源", "RX3 PRO", "RX8新能源", "RX9", "i5新能源", "i6新能源", "iMAX8", "iMAX8新能源", "D7", "D7 EV", "D7 DMH", "D5X DMH", "RX5经典", "RX5MAX新能源", "Ei6", "e950", "e550", "e50", "ERX5", "CLEVER", "科莱威", "iMAX8 EV", "D5X", "D6", "D6 DMH", "i8", "MARVEL X", "MARVEL R"]
  },
  {
    brand: "名爵",
    models: ["MG5", "MG6", "MG7", "ZS", "HS", "ONE", "MG4 EV", "MG5天蝎座", "MG6 XLINE", "MG6新能源", "MG5新能源", "ZS新能源", "HS新能源", "HS插电混动", "MG ONE", "MG ONE新能源", "MG5自动挡", "MG6自动挡", "MG7 2.0T", "MG7 1.5T", "MG MULAN", "MG Cyberster", "MG4 EV海外版", "MG5 1.5L", "MG5 1.5T", "MG6 1.5T", "MG6 1.5T插电混动", "ZS 1.5L", "ZS 1.3T", "HS 1.5T", "HS 2.0T", "HS 1.5T插电混动", "MG领航", "MG领航PHEV"]
  },
  {
    brand: "蔚来",
    models: ["ET7", "ET5", "ES7", "ES6", "ES8", "EC6", "EC7", "ET5旅行版", "ET7 100kWh", "ET7 75kWh", "ET5 100kWh", "ET5 75kWh", "ES7 100kWh", "ES7 75kWh", "ES6 100kWh", "ES6 75kWh", "ES8 100kWh", "ES8 75kWh", "EC6 100kWh", "EC6 75kWh", "EC7 100kWh", "EC7 75kWh", "ET5T 100kWh", "ET5T 75kWh", "ET9", "ET8", "ES9", "ES5", "EC5"]
  },
  {
    brand: "小鹏",
    models: ["P7", "P5", "G9", "G3i", "G6", "P7i", "X9", "P7 480G", "P7 480E", "P7 562E性能版", "P7 670E+", "P7 670E", "P7 586E", "P7 480G+", "P7 480N+", "P7 480N", "P5 460G", "P5 460E", "P5 510E", "P5 510G", "P5 550P", "P5 550E", "P5 600P", "P5 600E", "G3 460G", "G3 460i", "G3 520i", "G3 520i悦动版", "G3i 460G", "G3i 460N", "G3i 520N", "G3i 520G", "G3i 520E", "G9 570Pro", "G9 570Max", "G9 702Pro", "G9 702Max", "G9 650Pro性能版", "G9 650Max性能版", "G6 580Pro", "G6 580Max", "G6 755Pro", "G6 755Max", "G6 700Max", "P7i 610Pro", "P7i 610Max", "P7i 702Pro", "P7i 702Max", "X9 640Pro", "X9 640Max", "X9 702Pro", "X9 702Max", "X9 610Pro", "X9 610Max", "P7鹏翼版", "G3i潮跑版", "P5科技版", "P7i 550Pro", "P7i 550Max"]
  },
  {
    brand: "理想",
    models: ["L9", "L8", "L7", "L6", "MEGA", "L9 Max", "L9 Pro", "L8 Max", "L8 Pro", "L8 Air", "L7 Max", "L7 Pro", "L7 Air", "L6 Max", "L6 Pro", "L6 Air", "MEGA Max", "MEGA Pro", "理想ONE"]
  },
  {
    brand: "哪吒",
    models: ["哪吒U", "哪吒V", "哪吒S", "哪吒GT", "AYA", "哪吒U Pro", "哪吒U-II", "哪吒V Pro", "哪吒V-Ⅱ", "哪吒S(2024款)", "哪吒S耀世版", "哪吒GT(2024款)", "AYA(2024款)", "哪吒U(2024款)", "哪吒V(2024款)", "哪吒S新能源", "哪吒U新能源", "哪吒V新能源", "哪吒GT新能源", "AYA新能源", "哪吒X", "哪吒X(2024款)", "哪吒A", "哪吒A01", "哪吒S赛道版", "哪吒S性能版", "哪吒S舒适版", "哪吒S续航版"]
  },
  {
    brand: "零跑",
    models: ["C11", "C01", "T03", "C10", "C11增程版", "C01增程版", "C11纯电", "C11 TR", "C01纯电", "C01 T", "T03 200轻享版", "T03 310轻享版", "T03 403轻享版", "T03 403智享版", "T03 310舒享版", "T03 403舒享版", "C10 530舒享版", "C10 530智享版", "C10 530智驾版", "C10 610舒享版", "C10 610智享版", "C10 610智驾版", "C11 500舒享版", "C11 500智享版", "C11 500智驾版", "C11 650舒享版", "C11 650智享版", "C11 650智驾版", "C11 580四驱性能版", "C01 525舒享版", "C01 525智享版", "C01 525智驾版", "C01 625舒享版", "C01 625智享版", "C01 625智驾版", "C01 630四驱性能版", "零跑C01增程", "零跑C11增程", "零跑T03", "零跑C10", "S01", "S01 Pro"]
  },
  {
    brand: "五菱",
    models: ["宏光MINIEV", "五菱NanoEV", "五菱Air ev", "星光", "凯捷", "星辰", "征程", "宏光V", "荣光小卡", "宏光MINIEV GAMEBOY", "宏光MINIEV马卡龙", "宏光MINIEV敞篷版", "宏光MINIEV第三代马卡龙", "五菱NanoEV迪士尼限定款", "五菱Air ev晴空", "五菱星光", "五菱星光纯电", "五菱星光PHEV", "五菱凯捷280T", "五菱凯捷钣金版", "五菱凯捷福祉版", "五菱星辰", "五菱星辰混动版", "五菱星辰Plus", "五菱征程", "五菱征程燃油版", "五菱征程纯电版", "五菱宏光V", "五菱荣光V", "五菱荣光新卡", "五菱荣光小卡双排", "五菱荣光小卡单排", "五菱PN货车", "五菱小卡", "五菱单排货车", "五菱双排货车", "五菱宏光", "五菱宏光S", "五菱宏光S1", "五菱宏光S3", "五菱宏光PLUS"]
  },
  {
    brand: "宝骏",
    models: ["KiWi EV", "悦也", "云朵", "RC-5", "RS-3", "RS-5", "Valli", "RC-5W", "RS-3 Pro", "RS-5 Pro", "RC-6", "RM-5", "RC-5(2023款)", "RS-3(2023款)", "RS-5(2023款)", "Valli(2023款)", "KiWi EV(2024款)", "KiWi EV草莓熊限定款", "KiWi EV薰衣草限定款", "悦也(2024款)", "悦也Plus", "云朵(2024款)", "云朵Plus", "宝骏RC-5W福祉版", "宝骏RS-3福祉版", "宝骏RS-5福祉版", "宝骏Valli福祉版", "宝骏KiWi EV福祉版", "宝骏510", "宝骏530", "宝骏730", "宝骏360", "宝骏310", "宝骏310W", "宝骏510新能源", "宝骏E100", "宝骏E200", "宝骏E300", "宝骏E300 Plus"]
  },
  {
    brand: "东风",
    models: ["风神AX7", "风神奕炫", "风神奕炫GS", "风神E70", "风神E60", "风神L60", "风神AX4", "风神AX3", "风神AX5", "风神AX3 Pro", "风神奕炫MAX", "奕炫MAX", "奕炫MAX新能源", "风神AX7 PRO", "风神AX7 PHEV", "风神AX7 EV", "风神E70 PRO", "风神E70 500", "风神E70 600", "奕炫GS", "奕炫GS PRO", "奕炫EV", "奕炫PHEV", "皓极", "皓极混动", "皓极EV", "风神A60", "风神A30", "风神A9", "风神S30", "风神H30", "风神H30 Cross", "风神H30新能源", "风神H30 EV", "风神AX7新能源", "风神AX7油电混动", "风神E70换电版", "风神SKY EV01", "风行星海S7", "风行星海V9", "纳米01", "纳米EX1", "纳米BOX", "纳米BOX轻风版", "纳米BOX追风版", "纳米BOX有糖版"]
  },
  {
    brand: "Jeep",
    models: ["牧马人", "自由光", "自由侠", "指南者", "大指挥官", "自由侠新能源", "牧马人2.0T", "牧马人3.0L", "牧马人3.6L", "牧马人新能源", "牧马人罗宾汉", "牧马人撒哈拉", "自由光2.0L", "自由光2.4L", "自由光2.0T", "自由侠1.3T", "自由侠2.0L", "指南者1.3T", "指南者1.4T", "指南者2.4L", "大指挥官2.0T", "大指挥官PHEV", "自由光PHEV", "角斗士", "角斗士Rubicón", "角斗士Sahara"]
  },
  {
    brand: "路虎",
    models: ["揽胜", "揽胜运动版", "揽胜星脉", "揽胜极光", "发现", "发现运动版", "揽胜新能源", "揽胜运动版新能源", "揽胜极光新能源", "发现新能源", "揽胜3.0L L6", "揽胜4.4L V8", "揽胜5.0L V8", "揽胜P400e", "揽胜P510e", "揽胜L P400e", "揽胜L P510e", "揽胜运动版3.0L", "揽胜运动版4.4L", "揽胜运动版P400e", "揽胜星脉2.0T", "揽胜星脉3.0T", "揽胜极光2.0T", "揽胜极光L", "揽胜极光L新能源", "发现2.0T", "发现3.0T", "发现运动版2.0T", "发现运动版P300e"]
  },
  {
    brand: "保时捷",
    models: ["911", "718", "Panamera", "Cayenne", "Macan", "Taycan", "911 Carrera", "911 Carrera S", "911 Carrera 4S", "911 Turbo", "911 Turbo S", "911 GT3", "911 GT3 RS", "911 GT2 RS", "911 Speedster", "911 Targa", "911 Cabriolet", "911 Turbo Cabriolet", "718 Boxster", "718 Cayman", "718 Spyder", "718 GT4", "718 GT4 RS", "718 RS Spyder", "Panamera 4", "Panamera 4S", "Panamera 4 E-Hybrid", "Panamera 4S E-Hybrid", "Panamera Turbo", "Panamera Turbo S", "Panamera GTS", "Panamera Executive", "Panamera Sport Turismo"]
  },
  {
    brand: "凯迪拉克",
    models: ["CT5", "CT6", "XT5", "XT6", "XT4", "CT4", "LYRIQ", "IQ锐歌", "凯雷德", "ATS-L", "XTS", "CTS", "SLS", "SRX", "ESCALADE", "CT5 2.0T", "CT5 1.5T", "CT6 2.0T", "CT6 3.0T", "XT5 2.0T", "XT6 2.0T", "XT4 1.5T", "XT4 2.0T", "CT4 2.0T", "CT4 1.5T", "LYRIQ 600km", "LYRIQ 653km", "IQ锐歌 600km", "IQ锐歌 653km", "凯雷德 6.2L", "凯雷德 3.0T", "ATS-L 2.0T", "XTS 2.0T"]
  },
  {
    brand: "雷克萨斯",
    models: ["ES", "RX", "NX", "UX", "LS", "LM", "GX", "LX", "IS", "RC", "LC", "GS", "CT", "UX新能源", "NX新能源", "RX新能源", "ES 2.0L", "ES 2.5L", "ES 300h", "ES 260h", "RX 2.0T", "RX 2.5L", "RX 350h", "RX 450h+", "RX 500h", "NX 2.0L", "NX 2.5L", "NX 350h", "NX 400h+", "NX 350", "UX 2.0L", "UX 260h", "UX 300e", "LS 3.5L", "LS 500h", "LS 350", "LS 500h F SPORT", "LM 350h", "LM 500h", "GX 4.6L", "GX 5.7L", "LX 5.7L", "LX 600", "LX 700h"]
  },
  {
    brand: "林肯",
    models: ["冒险家", "航海家", "飞行家", "领航员", "MKZ", "MKC", "MKX", "Navigator", "Aviator", "Nautilus", "Corsair", "冒险家2.0T", "冒险家2.3T", "冒险家PHEV", "航海家2.0T", "航海家2.7T", "航海家PHEV", "飞行家3.0T", "飞行家PHEV", "领航员3.5T", "领航员L", "MKZ 2.0T", "MKZ 3.0L", "MKC 2.0T", "MKX 2.0T", "MKX 2.7T", "Navigator 3.5T", "Aviator 3.0T", "Nautilus 2.0T", "Nautilus 2.7T", "Corsair 2.0T", "Corsair 2.3T", "Corsair PHEV"]
  },
  {
    brand: "英菲尼迪",
    models: ["Q50L", "Q70L", "QX50", "QX60", "QX70", "QX80", "Q60", "QX30", "QX55", "Q50 2.0T", "Q50 3.0T", "Q50L 2.0T", "Q50L 3.5L", "Q70 2.5L", "Q70 3.5L", "Q70 3.7L", "Q70 5.6L", "QX50 2.5L", "QX50 2.0T", "QX60 2.5L", "QX60 3.5L", "QX60 2.5T", "QX60 PHEV", "QX70 3.7L", "QX70 5.6L", "QX80 5.6L", "Q60 2.0T", "Q60 3.0T", "QX30 1.6T", "QX30 2.0T", "QX55 2.0T", "Q50 Hybrid", "Q70 Hybrid", "QX60 Hybrid"]
  },
  {
    brand: "讴歌",
    models: ["RDX", "CDX", "MDX", "NSX", "TLX", "RLX", "RDX 2.0T", "RDX 3.0L", "RDX 3.5L", "CDX 1.5T", "CDX 2.0L", "CDX 2.0T", "CDX Hybrid", "MDX 3.0L", "MDX 3.5L", "MDX 3.5L Hybrid", "NSX 3.5L Hybrid", "TLX 2.0T", "TLX 3.0L", "TLX-L 2.4L", "TLX-L 3.0L", "RLX 3.5L", "RLX 3.5L Hybrid", "RDX A-Spec", "CDX A-Spec", "MDX A-Spec", "TLX A-Spec", "NSX TYPE S"]
  },
  {
    brand: "玛莎拉蒂",
    models: ["Levante", "Ghibli", "Quattroporte", "总裁", "Grecale", "MC20", "Levante 2.0T", "Levante 3.0T", "Levante 3.8T", "Levante GTS", "Levante Trofeo", "Levante Hybrid", "Ghibli 2.0T", "Ghibli 3.0T", "Ghibli 3.8T", "Ghibli S", "Ghibli S Q4", "Quattroporte 2.0T", "Quattroporte 3.0T", "Quattroporte 3.8T", "Quattroporte S", "Quattroporte S Q4", "Quattroporte GTS", "Quattroporte Trofeo", "总裁 2.0T", "总裁 3.0T", "总裁 3.8T", "总裁 S", "总裁 S Q4", "总裁 GTS", "总裁 Trofeo", "Grecale 2.0T", "Grecale 3.0T", "Grecale GT", "Grecale Modena", "Grecale Trofeo", "Grecale Folgore"]
  },
  {
    brand: "宾利",
    models: ["欧陆", "飞驰", "添越", "慕尚", "雅致", "欧陆GT", "欧陆GTC", "欧陆GT敞篷", "欧陆GT S", "欧陆GT V8", "欧陆GT W12", "欧陆GT Speed", "欧陆GT Speed敞篷版", "欧陆GT3-R", "欧陆GT极致版", "飞驰V8", "飞驰W12", "飞驰Hybrid", "飞驰Speed", "飞驰Mulliner", "飞驰Mulliner W12", "飞驰S", "添越V8", "添越W12", "添越Hybrid", "添越S", "添越Speed", "添越Mulliner", "添越Mulliner特别版", "添越长轴距版", "添越长轴距Mulliner版", "添越新能源", "慕尚6.8T", "慕尚加长版", "慕尚Mulliner"]
  },
  {
    brand: "劳斯莱斯",
    models: ["幻影", "古思特", "库里南", "魅影", "曜影", "闪灵", "Phantom", "Ghost", "Cullinan", "Wraith", "Dawn", "Spectre", "Phantom VIII", "Ghost Series II", "Cullinan Series II", "Wraith Black Badge", "Dawn Black Badge", "Ghost Black Badge", "Cullinan Black Badge", "幻影加长版", "幻影标准版", "幻影Coupe", "幻影Drophead", "古思特加长版", "古思特标准版", "库里南标准版", "库里南加长版", "库里南Black Badge", "魅影Coupe", "魅影Drophead", "曜影Coupe", "曜影Drophead", "闪灵Coupe", "闪灵2门4座", "闪灵2门敞篷"]
  },
  {
    brand: "高合",
    models: ["HiPhi X", "HiPhi Y", "HiPhi Z", "HiPhi Z GT", "HiPhi X 2024款", "HiPhi Y 2024款", "HiPhi Z 2024款", "HiPhi X 6座", "HiPhi X 4座", "HiPhi X 6座创远版", "HiPhi X 4座创远版", "HiPhi X 6座创享版", "HiPhi X 4座创享版", "HiPhi Y 560km 先锋版", "HiPhi Y 560km 精英版", "HiPhi Y 560km 旗舰版", "HiPhi Y 650km 四驱旗舰版", "HiPhi Y 765km 旗舰版", "HiPhi Z 705km 五座版", "HiPhi Z 705km 四座版", "HiPhi Z GT版", "HiPhi X 续航550km", "HiPhi X 续航630km", "HiPhi Y 续航560km", "HiPhi Y 续航650km", "HiPhi Y 续航765km", "HiPhi Z 续航705km"]
  },
  {
    brand: "AITO",
    models: ["问界M5", "问界M5 EV", "问界M5 增程版", "问界M5 纯电版", "问界M5 2024款", "问界M7", "问界M7 增程版", "问界M7 2024款", "问界M7 Ultra", "问界M9", "问界M9 2024款", "问界M9 增程版", "问界M9 纯电版", "问界M9 顶配版", "问界M5 四驱旗舰版", "问界M5 四驱至臻版", "问界M5 两驱标准版", "问界M5 两驱舒适版", "问界M5 四驱性能版", "问界M5 智驾版", "问界M5 智驾四驱版", "问界M5 纯电后驱标准版", "问界M5 纯电四驱标准版", "问界M5 纯电四驱性能版", "问界M5 纯电智驾版", "问界M7 Plus 五座版", "问界M7 Plus 六座版", "问界M7 Max 五座版", "问界M7 Max 六座版", "问界M7 Ultra 五座版", "问界M7 Ultra 六座版", "问界M9 Max 六座版", "问界M9 Max 五座版", "问界M9 Ultra 六座版", "问界M9 Ultra 五座版"]
  },
  {
    brand: "极氪",
    models: ["极氪001", "极氪009", "极氪X", "极氪007", "极氪001 2024款", "极氪009 2024款", "极氪X 2024款", "极氪007 2024款", "极氪001 2025款", "极氪009 2025款", "极氪X 2025款", "极氪007 2025款", "极氪001 WE版 86kWh", "极氪001 WE版 100kWh", "极氪001 ME版 100kWh", "极氪001 YOU版 100kWh", "极氪001 YOU版 140kWh", "极氪001 FR版", "极氪001 千里续航版", "极氪001 运动版", "极氪001 智能版", "极氪001 豪华版", "极氪001 旗舰版", "极氪009 WE版 116kWh", "极氪009 WE版 140kWh", "极氪009 ME版 140kWh", "极氪009 YOU版 140kWh", "极氪009 私人定制版", "极氪009 光辉版", "极氪X YOU版 四驱", "极氪X YOU版 后驱", "极氪X ME版 五座后驱", "极氪X WE版 五座后驱", "极氪X WE版 四驱", "极氪007 后驱版", "极氪007 四驱版", "极氪007 四驱性能版", "极氪007 后驱智驾版", "极氪007 四驱智驾版", "极氪007 四驱光幕版"]
  },
  {
    brand: "smart",
    models: ["smart精灵#1", "smart精灵#3", "smart精灵#1 2024款", "smart精灵#3 2024款", "smart精灵#1 2025款", "smart精灵#3 2025款", "smart精灵#1 Pro+", "smart精灵#1 Premium", "smart精灵#1 Pulse", "smart精灵#1 BRABUS性能版", "smart精灵#1 巴博斯性能版", "smart精灵#1 纯电续航400km", "smart精灵#1 纯电续航535km", "smart精灵#1 纯电续航560km", "smart精灵#1 纯电续航500km", "smart精灵#3 Pro+", "smart精灵#3 Premium", "smart精灵#3 Pulse", "smart精灵#3 BRABUS性能版", "smart精灵#3 巴博斯性能版", "smart精灵#3 纯电续航415km", "smart精灵#3 纯电续航520km", "smart精灵#3 纯电续航555km", "smart精灵#3 纯电续航580km", "smart #1", "smart #3", "smart fortwo", "smart forfour", "smart EQ fortwo", "smart EQ forfour", "smart fortwo新能源", "smart forfour新能源"]
  },
  {
    brand: "腾势",
    models: ["腾势D9", "腾势N7", "腾势N8", "腾势D9 2024款", "腾势N7 2024款", "腾势N8 2024款", "腾势D9 2025款", "腾势N7 2025款", "腾势N8 2025款", "腾势D9 DM-i 945km", "腾势D9 DM-i 970km", "腾势D9 EV 600km", "腾势D9 EV 620km", "腾势D9 四驱版", "腾势D9 两驱版", "腾势D9 创始版", "腾势D9 限量版", "腾势N7 550km", "腾势N7 630km", "腾势N7 702km", "腾势N7 两驱版", "腾势N7 四驱版", "腾势N7  Air版", "腾势N7 Pro版", "腾势N7 Max版", "腾势N7 选装包", "腾势N7 云辇-A", "腾势N8 215km", "腾势N8 245km", "腾势N8 DM", "腾势N8 EV", "腾势N8 四驱版", "腾势N8 两驱版", "腾势N8 六座版", "腾势N8 七座版", "腾势Z9", "腾势Z9 GT"]
  },
  {
    brand: "方程豹",
    models: ["方程豹豹5", "方程豹豹8", "方程豹豹3", "方程豹豹5 2024款", "方程豹豹8 2024款", "方程豹豹3 2025款", "方程豹豹5 探索版", "方程豹豹5 领航版", "方程豹豹5 云辇旗舰版", "方程豹豹5 顶配版", "方程豹豹5 基础版", "方程豹豹5 进阶版", "方程豹豹5 专业版", "方程豹豹5 旗舰版", "方程豹豹5 混动", "方程豹豹5 插电混动", "方程豹豹5 纯电", "方程豹豹5 四驱", "方程豹豹5 两驱", "方程豹豹8 探索版", "方程豹豹8 领航版", "方程豹豹8 云辇版", "方程豹豹8 旗舰版", "方程豹豹8 顶配版", "方程豹豹8 混动", "方程豹豹8 插电混动", "方程豹豹8 四驱", "方程豹豹8 六座版", "方程豹豹8 七座版"]
  },
  {
    brand: "仰望",
    models: ["仰望U8", "仰望U9", "仰望U7", "仰望U8 2024款", "仰望U9 2024款", "仰望U7 2025款", "仰望U8 豪华版", "仰望U8 越野玩家版", "仰望U8 越野探索版", "仰望U8 旗舰版", "仰望U8 运动版", "仰望U8 商务版", "仰望U8 基础版", "仰望U8 进阶版", "仰望U8 专业版", "仰望U8 顶级版", "仰望U8 纯电", "仰望U8 增程", "仰望U8 插电混动", "仰望U8 四驱", "仰望U9 敞篷版", "仰望U9 硬顶版", "仰望U9 赛道版", "仰望U9 性能版", "仰望U9 旗舰版", "仰望U9 基础版", "仰望U9 进阶版", "仰望U9 专业版", "仰望U9 顶级版", "仰望U9 纯电", "仰望U9 四驱", "仰望U7 行政版", "仰望U7 旗舰版", "仰望U7 运动版", "仰望U7 商务版", "仰望U7 基础版", "仰望U7 进阶版"]
  }
]

module.exports = {
  carBrands
}
