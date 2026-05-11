/**
 * 主题测试数据生成器
 * 为生成的商城网站提供不同行业主题的种子数据（分类、商品、SKU、图片）。
 */

const themes = {
    'clothing-male': {
        name: '男装商城',
        categories: ['上装', '裤装', '鞋靴', '配饰'],
        products: [
            { cat: 0, name: '经典纯棉T恤', desc: '100%精梳棉，亲肤透气，四季百搭基础款。', price: 79, stock: 200, skus: ['白色 S', '白色 M', '白色 L', '黑色 S', '黑色 M', '黑色 L', '灰色 M', '灰色 L'] },
            { cat: 0, name: '商务休闲衬衫', desc: '免烫抗皱面料，修身版型，适合职场与日常。', price: 199, stock: 150, skus: ['白色 39', '白色 40', '白色 41', '蓝色 39', '蓝色 40', '蓝色 41'] },
            { cat: 0, name: '轻薄防晒夹克', desc: 'UPF50+防紫外线，防风防水，可收纳连帽设计。', price: 299, stock: 100, skus: ['黑色 M', '黑色 L', '军绿 M', '军绿 L', '藏青 M', '藏青 L'] },
            { cat: 0, name: '美式复古卫衣', desc: '加绒保暖，宽松落肩版型，街头潮流风格。', price: 189, stock: 120, skus: ['灰色 M', '灰色 L', '炭黑 M', '炭黑 L', '墨绿 L'] },
            { cat: 1, name: '弹力修身西裤', desc: '四面弹力面料，抗皱免烫，商务通勤必备。', price: 259, stock: 90, skus: ['黑色 30', '黑色 32', '黑色 34', '深灰 30', '深灰 32', '深灰 34'] },
            { cat: 1, name: '水洗直筒牛仔裤', desc: '13.5oz日本赤耳丹宁，经典五袋款，越穿越有型。', price: 329, stock: 80, skus: ['原色 30', '原色 32', '原色 34', '浅蓝 30', '浅蓝 32'] },
            { cat: 1, name: '运动束脚卫裤', desc: '纯棉毛圈面料，弹力腰头抽绳，运动休闲两不误。', price: 139, stock: 160, skus: ['黑色 M', '黑色 L', '深灰 M', '深灰 L', '藏青 L'] },
            { cat: 1, name: '工装多口袋短裤', desc: '纯棉斜纹布，多口袋设计，夏季户外出行必备。', price: 149, stock: 130, skus: ['卡其 M', '卡其 L', '军绿 M', '军绿 L', '黑色 L'] },
            { cat: 2, name: '头层牛皮商务皮鞋', desc: '意大利进口头层小牛皮，手工擦色，橡胶防滑底。', price: 599, stock: 60, skus: ['黑色 39', '黑色 40', '黑色 41', '黑色 42', '棕色 40', '棕色 41'] },
            { cat: 2, name: '复古飞织运动鞋', desc: '3D飞织鞋面，爆米花中底，轻薄透气高回弹。', price: 349, stock: 100, skus: ['黑白 39', '黑白 40', '黑白 41', '黑白 42', '灰蓝 40', '灰蓝 41'] },
            { cat: 2, name: '厚底老爹鞋', desc: '复古做旧设计，增高5cm，潮流百搭款。', price: 429, stock: 70, skus: ['米白 39', '米白 40', '米白 41', '灰绿 40', '灰绿 41'] },
            { cat: 3, name: '头层牛皮自动扣皮带', desc: '优质头层牛皮，合金自动扣头，商务休闲通用。', price: 159, stock: 180, skus: ['黑色', '棕色'] },
            { cat: 3, name: '偏光太阳镜', desc: 'TAC偏光镜片，防紫外线UV400，轻量钛合金框架。', price: 199, stock: 110, skus: ['枪色', '金色', '黑色'] },
            { cat: 3, name: '商务双肩背包', desc: '防泼水面料，独立电脑仓，大容量通勤旅行两用。', price: 289, stock: 85, skus: ['黑色', '深灰'] },
        ],
    },

    'clothing-female': {
        name: '女装商城',
        categories: ['连衣裙', '上装', '下装', '鞋包'],
        products: [
            { cat: 0, name: '法式茶歇裙', desc: 'V领收腰A字版型，复古碎花印花，优雅浪漫。', price: 239, stock: 100, skus: ['碎花 S', '碎花 M', '碎花 L', '波点 S', '波点 M', '波点 L'] },
            { cat: 0, name: '气质通勤衬衫裙', desc: '收腰系带设计，垂感面料，职场约会皆宜。', price: 289, stock: 85, skus: ['藏青 S', '藏青 M', '藏青 L', '米白 S', '米白 M', '米白 L'] },
            { cat: 0, name: '蕾丝拼接吊带裙', desc: '精致蕾丝拼接，内衬舒适亲肤，约会派对首选。', price: 199, stock: 110, skus: ['黑色 S', '黑色 M', '酒红 S', '酒红 M', '白色 M'] },
            { cat: 0, name: '针织修身长裙', desc: '坑条针织面料，弹力包裹显瘦，秋冬内搭神器。', price: 179, stock: 130, skus: ['黑色 M', '黑色 L', '咖啡 M', '咖啡 L', '米白 M'] },
            { cat: 1, name: '真丝质感衬衫', desc: '仿真丝缎面，光泽柔美，飘带领设计优雅大方。', price: 219, stock: 95, skus: ['白色 S', '白色 M', '白色 L', '香槟 S', '香槟 M', '浅蓝 M'] },
            { cat: 1, name: '设计感针织开衫', desc: '仿羊绒混纺，珍珠扣点缀，温柔气质百搭款。', price: 269, stock: 75, skus: ['米白 M', '米白 L', '浅粉 M', '浅粉 L', '雾蓝 M'] },
            { cat: 1, name: '泡泡袖方领T恤', desc: '纯棉面料，复古方领设计，法式田园风格。', price: 109, stock: 160, skus: ['白色 S', '白色 M', '白色 L', '黑色 S', '黑色 M', '牛油果绿 M'] },
            { cat: 2, name: '高腰阔腿西装裤', desc: '垂感面料，拖地直筒版型，显高显瘦气场款。', price: 229, stock: 90, skus: ['黑色 S', '黑色 M', '黑色 L', '深灰 S', '深灰 M'] },
            { cat: 2, name: 'A字高腰短裙', desc: '挺括A字版型，隐形拉链，学院风百褶设计。', price: 159, stock: 120, skus: ['黑色 S', '黑色 M', '格子 S', '格子 M', '卡其 M'] },
            { cat: 2, name: '弹力小脚牛仔裤', desc: '高弹力牛仔，提臀收腹，修身显瘦。', price: 189, stock: 105, skus: ['深蓝 26', '深蓝 27', '深蓝 28', '浅蓝 26', '浅蓝 27', '浅蓝 28'] },
            { cat: 3, name: '尖头细跟高跟鞋', desc: '羊皮内里，7cm细跟，通勤约会气质款。', price: 359, stock: 65, skus: ['黑色 36', '黑色 37', '黑色 38', '裸色 36', '裸色 37', '酒红 37'] },
            { cat: 3, name: '真皮乐福鞋', desc: '头层牛皮，马衔扣装饰，舒适平底日行万步。', price: 329, stock: 80, skus: ['黑色 36', '黑色 37', '黑色 38', '白色 36', '白色 37', '棕色 37'] },
            { cat: 3, name: '菱格链条包', desc: '小羊皮菱格压纹，链条肩带，经典轻奢风。', price: 459, stock: 55, skus: ['黑色', '白色', '奶茶色'] },
            { cat: 3, name: '帆布托特包', desc: '加厚帆布，大容量，通勤上学日常百搭。', price: 139, stock: 140, skus: ['米白', '黑色', '军绿'] },
        ],
    },

    'clothing-mixed': {
        name: '男女服饰商城',
        categories: ['女装', '男装', '鞋靴', '箱包配饰'],
        products: [
            { cat: 0, name: '法式碎花连衣裙', desc: 'V领收腰A字版型，复古碎花印花，优雅浪漫。', price: 239, stock: 100, skus: ['碎花 S', '碎花 M', '碎花 L', '波点 S', '波点 M'] },
            { cat: 0, name: '真丝质感衬衫', desc: '仿真丝缎面，光泽柔美，飘带领设计。', price: 219, stock: 95, skus: ['白色 S', '白色 M', '香槟 S', '香槟 M', '浅蓝 M'] },
            { cat: 0, name: '高腰阔腿西装裤', desc: '垂感面料，拖地直筒版型，显高显瘦。', price: 229, stock: 90, skus: ['黑色 S', '黑色 M', '黑色 L', '深灰 M'] },
            { cat: 0, name: '针织修身长裙', desc: '坑条针织面料，弹力包裹显瘦。', price: 179, stock: 130, skus: ['黑色 M', '咖啡 M', '米白 M'] },
            { cat: 1, name: '经典纯棉T恤', desc: '100%精梳棉，亲肤透气，四季百搭。', price: 79, stock: 200, skus: ['白色 S', '白色 M', '白色 L', '黑色 M', '黑色 L'] },
            { cat: 1, name: '商务休闲衬衫', desc: '免烫抗皱面料，修身版型，职场日常两用。', price: 199, stock: 150, skus: ['白色 39', '白色 40', '蓝色 39', '蓝色 40'] },
            { cat: 1, name: '水洗直筒牛仔裤', desc: '13.5oz日本丹宁，经典五袋款。', price: 329, stock: 80, skus: ['原色 30', '原色 32', '浅蓝 30', '浅蓝 32'] },
            { cat: 1, name: '美式复古卫衣', desc: '加绒保暖，宽松落肩，街头潮流。', price: 189, stock: 120, skus: ['灰色 M', '灰色 L', '炭黑 M', '炭黑 L'] },
            { cat: 2, name: '复古飞织运动鞋', desc: '3D飞织鞋面，爆米花中底，轻薄高回弹。', price: 349, stock: 100, skus: ['黑白 39', '黑白 40', '黑白 41', '黑白 42', '灰蓝 40'] },
            { cat: 2, name: '头层牛皮商务皮鞋', desc: '意大利进口头层小牛皮，手工擦色。', price: 599, stock: 60, skus: ['黑色 39', '黑色 40', '黑色 41', '棕色 40'] },
            { cat: 2, name: '尖头细跟高跟鞋', desc: '羊皮内里，7cm细跟，通勤约会气质款。', price: 359, stock: 65, skus: ['黑色 36', '黑色 37', '裸色 36', '裸色 37'] },
            { cat: 3, name: '菱格链条包', desc: '小羊皮菱格压纹，链条肩带，经典轻奢风。', price: 459, stock: 55, skus: ['黑色', '白色', '奶茶色'] },
            { cat: 3, name: '商务双肩背包', desc: '防泼水面料，独立电脑仓，大容量通勤。', price: 289, stock: 85, skus: ['黑色', '深灰'] },
            { cat: 3, name: '偏光太阳镜', desc: 'TAC偏光镜片，UV400，钛合金框架。', price: 199, stock: 110, skus: ['枪色', '金色', '黑色'] },
        ],
    },

    'bookstore': {
        name: '在线书店',
        categories: ['文学小说', '科技编程', '人文社科', '少儿读物', '生活教育'],
        products: [
            { cat: 0, name: '《长安的荔枝》', desc: '马伯庸历史小说，大唐小吏的荔枝转运传奇。', price: 45, stock: 300, skus: ['平装', '精装'] },
            { cat: 0, name: '《活着》', desc: '余华代表作，讲述人在极端环境下的生存意志。', price: 35, stock: 500, skus: ['平装'] },
            { cat: 0, name: '《百年孤独》', desc: '加西亚·马尔克斯魔幻现实主义巨著，中文授权版。', price: 55, stock: 200, skus: ['平装', '精装'] },
            { cat: 0, name: '《三体》全套三册', desc: '刘慈欣科幻巨著，雨果奖获奖作品。', price: 93, stock: 250, skus: ['平装套装', '精装套装'] },
            { cat: 1, name: '《深入理解计算机系统》', desc: 'CSAPP经典教材，从程序员视角理解计算机系统。', price: 139, stock: 80, skus: ['原书第3版'] },
            { cat: 1, name: '《算法导论》', desc: 'CLRS算法圣经，计算机科学核心参考书。', price: 128, stock: 60, skus: ['原书第4版'] },
            { cat: 1, name: '《代码整洁之道》', desc: 'Robert C. Martin经典，编写可维护代码的实践指南。', price: 59, stock: 150, skus: ['平装'] },
            { cat: 1, name: '《JavaScript高级程序设计》', desc: '前端红宝书，第4版全面覆盖ES2020+。', price: 129, stock: 100, skus: ['第4版'] },
            { cat: 2, name: '《人类简史》', desc: '尤瓦尔·赫拉利从认知革命到人工智能的宏大叙事。', price: 68, stock: 180, skus: ['平装', '精装'] },
            { cat: 2, name: '《思考，快与慢》', desc: '丹尼尔·卡尼曼行为经济学经典，诺奖得主力作。', price: 69, stock: 120, skus: ['平装'] },
            { cat: 2, name: '《枪炮、病菌与钢铁》', desc: '贾雷德·戴蒙德普利策奖作品，人类社会发展史。', price: 55, stock: 140, skus: ['平装'] },
            { cat: 3, name: '《小王子》', desc: '安托万·德·圣-埃克苏佩里经典童话，中英双语彩绘版。', price: 32, stock: 400, skus: ['中文版', '中英双语'] },
            { cat: 3, name: '《哈利·波特》全套', desc: 'J.K.罗琳魔法世界，人民文学出版社中文版全七册。', price: 338, stock: 90, skus: ['平装套装'] },
            { cat: 3, name: '《猜猜我有多爱你》', desc: '全球畅销3000万册的亲子绘本，温暖治愈。', price: 39, stock: 200, skus: ['精装'] },
            { cat: 4, name: '《非暴力沟通》', desc: '马歇尔·卢森堡经典，改善人际关系的沟通方法。', price: 49, stock: 160, skus: ['平装'] },
        ],
    },

    'electronics': {
        name: '数码商城',
        categories: ['智能手机', '电脑平板', '智能穿戴', '影音娱乐', '智能家居'],
        products: [
            { cat: 0, name: '旗舰商务手机 S25', desc: '6.8英寸2K AMOLED屏，骁龙8Gen3芯片，5000mAh大电池。', price: 4999, stock: 50, skus: ['12+256G 曜石黑', '12+256G 陶瓷白', '16+512G 曜石黑', '16+512G 陶瓷白'] },
            { cat: 0, name: '性价比中端机 Note 14', desc: '6.67英寸120Hz屏，天玑8300，索尼IMX890主摄。', price: 1999, stock: 120, skus: ['8+128G 黑色', '8+128G 蓝色', '12+256G 黑色', '12+256G 蓝色'] },
            { cat: 0, name: '折叠屏手机 Fold X', desc: '7.8英寸内折屏，UTG超薄玻璃，IPX8防水。', price: 7999, stock: 25, skus: ['12+256G 幻影黑', '12+512G 幻影黑', '12+512G 流光金'] },
            { cat: 1, name: '轻薄本 AirBook 14', desc: '14英寸2.8K OLED，i7-13700H，16G+1T，1.2kg。', price: 5499, stock: 40, skus: ['i5 16+512 银', 'i7 16+1T 银', 'i7 16+1T 灰'] },
            { cat: 1, name: '电竞游戏本 Gamer 16', desc: '16英寸2.5K 240Hz，RTX4060，i9-13900H。', price: 8499, stock: 30, skus: ['16+512G', '32+1T'] },
            { cat: 1, name: '平板电脑 Pad Pro', desc: '12.9英寸Mini-LED屏，M2芯片，支持手写笔。', price: 6199, stock: 45, skus: ['128G WiFi', '256G WiFi', '512G 5G'] },
            { cat: 2, name: '智能手表 Watch 5', desc: '1.5英寸AMOLED常亮屏，血氧+ECG心电，7天续航。', price: 1899, stock: 80, skus: ['46mm 黑色', '46mm 银色', '42mm 星粉'] },
            { cat: 2, name: '真无线降噪耳机 Buds Pro', desc: '自适应ANC降噪，空间音频，单次8h续航。', price: 899, stock: 150, skus: ['陶瓷白', '曜石黑', '薄荷绿'] },
            { cat: 2, name: '智能手环 Band 8', desc: '1.62英寸AMOLED，100+运动模式，14天续航。', price: 249, stock: 300, skus: ['黑色', '橙色', '蓝色'] },
            { cat: 3, name: '便携蓝牙音箱 SoundGo', desc: '20W双单元，IP67防水，12h续航，户外必备。', price: 349, stock: 100, skus: ['黑色', '军绿', '橙色'] },
            { cat: 3, name: '4K投影仪 HomeCinema', desc: '真4K分辨率，2400ANSI流明，自动对焦梯形校正。', price: 4599, stock: 20, skus: ['标准版', 'Pro版含幕布'] },
            { cat: 3, name: '开放式运动耳机 AirPods Lite', desc: '不入耳设计，定向传音，运动舒适不掉落。', price: 699, stock: 90, skus: ['黑色', '白色'] },
            { cat: 4, name: '扫拖一体机器人 RoboClean X', desc: '激光导航，5000Pa吸力，自动洗拖布，智能避障。', price: 3299, stock: 35, skus: ['标准版', '自动上下水版'] },
            { cat: 4, name: '智能门锁 SmartLock 3', desc: '3D人脸识别+指纹+密码，C级锁芯，APP远程。', price: 1299, stock: 60, skus: ['黑色', '金色'] },
        ],
    },

    'general': {
        name: '综合百货',
        categories: ['家居生活', '美妆个护', '食品饮料', '运动户外', '母婴用品'],
        products: [
            { cat: 0, name: '记忆棉护颈枕头', desc: '慢回弹记忆棉，人体工学曲线，缓解颈椎疲劳。', price: 129, stock: 200, skus: ['标准款', '增高款', '儿童款'] },
            { cat: 0, name: '双层保温玻璃杯', desc: '高硼硅玻璃，食品级304不锈钢滤网，350ml。', price: 49, stock: 300, skus: ['透明', '烟灰', '墨绿'] },
            { cat: 0, name: '静音无叶塔扇', desc: '直流变频电机，12档风速，8h定时，遥控+触控。', price: 399, stock: 80, skus: ['白色', '深灰'] },
            { cat: 0, name: '加厚羽绒冬被', desc: '95%白鹅绒填充，1200g充绒量，立体仓格不跑绒。', price: 699, stock: 50, skus: ['200×230cm', '220×240cm'] },
            { cat: 1, name: '氨基酸洁面乳', desc: '日本进口氨基酸表活，温和不紧绷，敏感肌适用。', price: 79, stock: 250, skus: ['120g'] },
            { cat: 1, name: '防晒霜 SPF50+', desc: '物化结合，轻薄不油腻，PA++++，防水防汗。', price: 129, stock: 180, skus: ['50ml'] },
            { cat: 1, name: '电动牙刷 SonicClean', desc: '磁悬浮声波马达，37200次/分钟，IPX7防水。', price: 269, stock: 100, skus: ['黑色', '白色', '粉色'] },
            { cat: 1, name: '精华液套装', desc: '玻尿酸+烟酰胺+胜肽，补水美白抗老三合一。', price: 359, stock: 70, skus: ['30ml×3瓶'] },
            { cat: 2, name: '云南小粒咖啡豆', desc: '阿拉比卡精品豆，深度烘焙，巧克力坚果风味。', price: 89, stock: 150, skus: ['500g 咖啡豆', '500g 咖啡粉'] },
            { cat: 2, name: '每日坚果混合装', desc: '7种坚果果干科学配比，独立锁鲜小包，30袋装。', price: 139, stock: 200, skus: ['750g经典款', '750g升级款'] },
            { cat: 2, name: '有机枸杞原浆', desc: '宁夏中宁头茬枸杞，鲜果冷榨，30ml×10袋。', price: 69, stock: 180, skus: ['10袋装', '30袋装'] },
            { cat: 3, name: '超轻折叠登山杖', desc: '7075航空铝合金，外锁设计，EVA吸汗握把。', price: 89, stock: 120, skus: ['蓝色', '红色', '黑色'] },
            { cat: 3, name: '瑜伽垫 TPE双面防滑', desc: '6mm加厚，TPE环保材质，初学者体位线引导。', price: 99, stock: 160, skus: ['183×61cm 紫色', '183×61cm 灰色', '183×61cm 蓝色'] },
            { cat: 3, name: '户外防晒天幕', desc: '210T防撕裂银色涂层，UPF50+，3×4m配风绳地钉。', price: 179, stock: 90, skus: ['银胶款'] },
            { cat: 4, name: '婴儿湿巾 80抽×10包', desc: 'EDI纯水，无酒精无香精，珍珠纹加厚。', price: 59, stock: 300, skus: ['手口通用款'] },
        ],
    },
};

/**
 * 生成 MySQL INSERT 语句
 */
function generateMySQL(themeKey) {
    const theme = themes[themeKey];
    if (!theme) throw new Error('未知主题: ' + themeKey);

    let sql = `-- ============================================\n`;
    sql += `-- ${theme.name} 主题测试数据\n`;
    sql += `-- 主题标识: ${themeKey}\n`;
    sql += `-- ============================================\n\n`;

    // 清空旧数据
    sql += `-- 清空演示数据\n`;
    sql += `DELETE FROM ProductImages WHERE ProductId IN (SELECT ProductId FROM Products WHERE IsDeleted = 0);\n`;
    sql += `DELETE FROM ProductSkus WHERE ProductId IN (SELECT ProductId FROM Products WHERE IsDeleted = 0);\n`;
    sql += `DELETE FROM Products WHERE IsDeleted = 0;\n`;
    sql += `DELETE FROM Categories WHERE IsDeleted = 0;\n\n`;

    // 分类
    sql += `-- 分类\n`;
    theme.categories.forEach((cat, i) => {
        sql += `INSERT INTO Categories (CategoryName) VALUES ('${cat}');\n`;
    });

    // 商品
    sql += `\n-- 商品\n`;
    const productIds = [];
    theme.products.forEach((p, i) => {
        const catId = p.cat + 1; // SQL IDs 从1开始
        const escapedName = p.name.replace(/'/g, "''");
        const escapedDesc = p.desc.replace(/'/g, "''");
        sql += `INSERT INTO Products (CategoryId, ProductName, Description, Price, Stock) VALUES (${catId}, '${escapedName}', '${escapedDesc}', ${p.price}, ${p.stock});\n`;
        productIds.push(i + 1);
    });

    // 商品图片 (picsum.photos)
    sql += `\n-- 商品图片\n`;
    productIds.forEach((pid, i) => {
        sql += `INSERT INTO ProductImages (ProductId, ImageUrl, SortOrder) VALUES (${pid}, 'https://picsum.photos/seed/${themeKey}-p${i + 1}-main/800/650', 0);\n`;
        sql += `INSERT INTO ProductImages (ProductId, ImageUrl, SortOrder) VALUES (${pid}, 'https://picsum.photos/seed/${themeKey}-p${i + 1}-sub/800/650', 1);\n`;
    });

    // SKU
    sql += `\n-- SKU\n`;
    theme.products.forEach((p, i) => {
        const pid = i + 1;
        p.skus.forEach((skuName, j) => {
            const basePrice = p.price;
            const priceAdjust = skuName.includes('精装') || skuName.includes('Pro') || skuName.includes('512') || skuName.includes('1T') || skuName.includes('套装') ? basePrice * 1.2 :
                               skuName.includes('16+') || skuName.includes('32+') || skuName.includes('5G') ? basePrice * 1.15 :
                               skuName.includes('精装套装') ? basePrice * 1.3 : basePrice;
            const skuPrice = Math.round(priceAdjust);
            const skuStock = Math.floor(p.stock / p.skus.length);
            const escapedSku = skuName.replace(/'/g, "''");
            sql += `INSERT INTO ProductSkus (ProductId, SkuName, Price, Stock) VALUES (${pid}, '${escapedSku}', ${skuPrice}, ${skuStock});\n`;
        });
    });

    return sql;
}

/**
 * 生成 SQL Server INSERT 语句
 */
function generateSQLServer(themeKey) {
    let sql = generateMySQL(themeKey);
    // 替换 MySQL 语法
    sql = sql.replace(/AUTO_INCREMENT/g, 'IDENTITY(1,1)');
    sql = sql.replace(/`/g, '');
    sql = sql.replace(/TINYINT\(1\)/g, 'BIT');
    sql = sql.replace(/ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;/g, '');
    sql = sql.replace(/DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP/g, "DATETIME NOT NULL DEFAULT GETDATE()");
    sql = sql.replace(/DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP/g, 'DATETIME NOT NULL DEFAULT GETDATE()');
    sql = sql.replace(/NOW\(\)/g, 'GETDATE()');
    sql = sql.replace(/DATE_SUB\(NOW\(\), INTERVAL/g, 'DATEADD(DAY, -');
    sql = sql.replace(/ DAY\)/g, ', GETDATE())');
    sql = sql.replace(/DATE_ADD\(NOW\(\), INTERVAL/g, 'DATEADD(DAY, ');
    sql = sql.replace(/ YEAR\)/g, ', GETDATE())');
    sql = sql.replace(/CASE/g, 'CASE');
    return sql;
}

/**
 * 根据主题生成测试产品数据（用于嵌入到现有 seed SQL 中）。
 * 返回 { categoryInserts, productInserts, skuInserts, imageInserts }。
 */
function generateSeedInserts(themeKey, options = {}) {
    const theme = themes[themeKey];
    if (!theme) throw new Error('未知主题: ' + themeKey);
    const includeMerchantId = !!options.includeMerchantId;
    const merchantId = options.merchantId || 3;

    const categoryInserts = theme.categories.map(c => `('${c}')`).join(',\n');
    let productInserts = '';
    let skuInserts = '';
    let imageInserts = '';

    theme.products.forEach((p, i) => {
        const catId = p.cat + 1;
        const escapedName = p.name.replace(/'/g, "''");
        const escapedDesc = p.desc.replace(/'/g, "''");
        productInserts += `(${catId}, '${escapedName}', '${escapedDesc}', ${p.price}.00, ${p.stock}`;
        if (includeMerchantId) {
            productInserts += `, ${merchantId}`;
        }
        productInserts += `)`;
        if (i < theme.products.length - 1) productInserts += ',\n';

        imageInserts += `(${i + 1}, 'https://picsum.photos/seed/${themeKey}-p${i + 1}-main/800/650', 0),\n`;
        imageInserts += `(${i + 1}, 'https://picsum.photos/seed/${themeKey}-p${i + 1}-sub/800/650', 1)`;
        if (i < theme.products.length - 1) imageInserts += ',\n';

        p.skus.forEach((skuName) => {
            const basePrice = p.price;
            let priceAdj = basePrice;
            if (skuName.includes('精装') || skuName.includes('Pro') || skuName.includes('512') || skuName.includes('1T')) priceAdj = Math.round(basePrice * 1.2);
            else if (skuName.includes('16+') || skuName.includes('32+') || skuName.includes('5G') || skuName.includes('套装')) priceAdj = Math.round(basePrice * 1.15);
            const escapedSku = skuName.replace(/'/g, "''");
            const skuStock = Math.floor(p.stock / p.skus.length);
            skuInserts += `(${i + 1}, '${escapedSku}', ${priceAdj}.00, ${skuStock}),\n`;
        });
    });
    // trim trailing comma
    skuInserts = skuInserts.replace(/,\n$/, '');

    return { categoryInserts, productInserts, skuInserts, imageInserts, themeName: theme.name };
}

function getThemeList() {
    return Object.entries(themes).map(([key, val]) => ({ key, name: val.name }));
}

function escapeSql(value) {
    return String(value).replace(/'/g, "''");
}

function formatDateTime(date) {
    const pad = (n) => String(n).padStart(2, '0');
    return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())} ${pad(date.getHours())}:${pad(date.getMinutes())}:${pad(date.getSeconds())}`;
}

function sqlString(value, database, unicode = true) {
    const escaped = escapeSql(value);
    if (database === 'sqlserver' && unicode) {
        return `N'${escaped}'`;
    }
    return `'${escaped}'`;
}

function generateBackOfficeSeedSql(config, database = 'sqlserver') {
    const theme = themes[config.seedTheme || 'general'] || themes.general;
    const productCount = Math.max(12, theme.products.length);
    const now = new Date();
    const sql = [];
    const customerPasswordHash = config.modules && config.modules.passwordEncryption
        ? '53c645696c2f9ad7e58907af47de1d85144e29eec315c90d3f3335cdc7c21b0e'
        : '123456';
    const customerSalt = config.modules && config.modules.passwordEncryption ? 'SeedSaltCustomer2026' : null;
    const supportUsername = config.userSystem === 'three-types' ? 'merchant' : 'admin';
    const guardInsert = (uniqueExpr, insertSql) => {
        if (database === 'sqlserver') {
            return `IF NOT EXISTS (SELECT 1 FROM ${uniqueExpr})\nBEGIN\n${insertSql}\nEND;`;
        }
        return `INSERT INTO ${insertSql}\nFROM DUAL\nWHERE NOT EXISTS (SELECT 1 FROM ${uniqueExpr});`;
    };

    sql.push('-- Back-office Seed Data');

    for (let i = 1; i <= 12; i++) {
        const username = `demo_customer_${String(i).padStart(2, '0')}`;
        const email = `${username}@example.com`;
        const createdDate = formatDateTime(new Date(now.getTime() - i * 86400000));
        const discount = i % 4 === 0 ? '0.90' : i % 3 === 0 ? '0.95' : '1.00';
        const insertBody = database === 'sqlserver'
            ? `    INSERT INTO Users (Username, PasswordHash, Salt, Role, Email, Points, Balance, DiscountRate, CreatedDate, ModifiedDate, IsDeleted)\n    VALUES (${sqlString(username, database, false)}, ${sqlString(customerPasswordHash, database, false)}, ${customerSalt ? sqlString(customerSalt, database, false) : 'NULL'}, 'Customer', ${sqlString(email, database, false)}, ${i * 10}, ${i * 15}.00, ${discount}, '${createdDate}', '${createdDate}', 0);`
            : `Users (Username, PasswordHash, Salt, Role, Email, Points, Balance, DiscountRate, CreatedDate, ModifiedDate, IsDeleted)\nSELECT ${sqlString(username, database, false)}, ${sqlString(customerPasswordHash, database, false)}, ${customerSalt ? sqlString(customerSalt, database, false) : 'NULL'}, 'Customer', ${sqlString(email, database, false)}, ${i * 10}, ${i * 15}.00, ${discount}, '${createdDate}', '${createdDate}', 0`;
        sql.push(guardInsert(`Users WHERE Username = ${sqlString(username, database, false)} AND IsDeleted = 0`, insertBody));
    }

    for (let i = 1; i <= 12; i++) {
        const username = i === 1 ? 'customer' : `demo_customer_${String(i - 1).padStart(2, '0')}`;
        const orderNo = `SEEDAUTO${String(i).padStart(3, '0')}`;
        const productId = ((i - 1) % productCount) + 1;
        const unitPrice = Number(theme.products[(productId - 1) % theme.products.length].price || 99).toFixed(2);
        const quantity = i % 3 === 0 ? 2 : 1;
        const totalAmount = (Number(unitPrice) * quantity).toFixed(2);
        const status = ['Paid', 'Shipped', 'Received', 'Completed'][i % 4];
        const trackingCompany = status === 'Paid' ? null : '顺丰速运';
        const trackingNumber = status === 'Paid' ? null : `SF${String(i).padStart(6, '0')}`;
        const createdDate = formatDateTime(new Date(now.getTime() - i * 86400000));
        const orderInsert = database === 'sqlserver'
            ? `    INSERT INTO Orders (OrderNo, UserId, TotalAmount, Status, TrackingCompany, TrackingNumber, CreatedDate, ModifiedDate, IsDeleted)\n    SELECT ${sqlString(orderNo, database, false)}, UserId, ${totalAmount}, '${status}', ${trackingCompany ? sqlString(trackingCompany, database) : 'NULL'}, ${trackingNumber ? sqlString(trackingNumber, database, false) : 'NULL'}, '${createdDate}', '${createdDate}', 0\n    FROM Users WHERE Username = ${sqlString(username, database, false)} AND IsDeleted = 0;`
            : `Orders (OrderNo, UserId, TotalAmount, Status, TrackingCompany, TrackingNumber, CreatedDate, ModifiedDate, IsDeleted)\nSELECT ${sqlString(orderNo, database, false)}, UserId, ${totalAmount}, '${status}', ${trackingCompany ? sqlString(trackingCompany, database) : 'NULL'}, ${trackingNumber ? sqlString(trackingNumber, database, false) : 'NULL'}, '${createdDate}', '${createdDate}', 0 FROM Users WHERE Username = ${sqlString(username, database, false)} AND IsDeleted = 0`;
        sql.push(guardInsert(`Orders WHERE OrderNo = ${sqlString(orderNo, database, false)}`, orderInsert));

        const orderIdLookup = database === 'sqlserver'
            ? `(SELECT TOP 1 OrderId FROM Orders WHERE OrderNo = ${sqlString(orderNo, database, false)})`
            : `(SELECT OrderId FROM Orders WHERE OrderNo = ${sqlString(orderNo, database, false)} LIMIT 1)`;
        const skuLookup = database === 'sqlserver'
            ? `(SELECT TOP 1 SkuId FROM ProductSkus WHERE ProductId = ${productId} AND IsDeleted = 0 ORDER BY SkuId)`
            : `(SELECT SkuId FROM ProductSkus WHERE ProductId = ${productId} AND IsDeleted = 0 ORDER BY SkuId LIMIT 1)`;
        const itemInsert = database === 'sqlserver'
            ? `IF NOT EXISTS (SELECT 1 FROM OrderItems WHERE OrderId = ${orderIdLookup} AND ProductId = ${productId})\nBEGIN\n    INSERT INTO OrderItems (OrderId, ProductId, SkuId, Quantity, UnitPrice, CreatedDate, ModifiedDate, IsDeleted)\n    VALUES (${orderIdLookup}, ${productId}, ${skuLookup}, ${quantity}, ${unitPrice}, '${createdDate}', '${createdDate}', 0);\nEND;`
            : `INSERT INTO OrderItems (OrderId, ProductId, SkuId, Quantity, UnitPrice, CreatedDate, ModifiedDate, IsDeleted)\nSELECT ${orderIdLookup}, ${productId}, ${skuLookup}, ${quantity}, ${unitPrice}, '${createdDate}', '${createdDate}', 0\nFROM DUAL\nWHERE NOT EXISTS (SELECT 1 FROM OrderItems WHERE OrderId = ${orderIdLookup} AND ProductId = ${productId});`;
        sql.push(itemInsert);

        const addressInsert = database === 'sqlserver'
            ? `IF NOT EXISTS (SELECT 1 FROM OrderAddress WHERE OrderId = ${orderIdLookup})\nBEGIN\n    INSERT INTO OrderAddress (OrderId, ReceiverName, Phone, AddressDetail, CreatedDate, ModifiedDate, IsDeleted)\n    VALUES (${orderIdLookup}, ${sqlString(`测试用户${i}`, database)}, '13800000000', ${sqlString(`上海市浦东新区测试路 ${100 + i} 号`, database)}, '${createdDate}', '${createdDate}', 0);\nEND;`
            : `INSERT INTO OrderAddress (OrderId, ReceiverName, Phone, AddressDetail, CreatedDate, ModifiedDate, IsDeleted)\nSELECT ${orderIdLookup}, ${sqlString(`测试用户${i}`, database)}, '13800000000', ${sqlString(`上海市浦东新区测试路 ${100 + i} 号`, database)}, '${createdDate}', '${createdDate}', 0\nFROM DUAL\nWHERE NOT EXISTS (SELECT 1 FROM OrderAddress WHERE OrderId = ${orderIdLookup});`;
        sql.push(addressInsert);

        sql.push(
            database === 'sqlserver'
                ? `IF NOT EXISTS (SELECT 1 FROM OrderStatusLog WHERE OrderNo = ${sqlString(orderNo, database, false)} AND ToStatus = '${status}')\nBEGIN\n    INSERT INTO OrderStatusLog (OrderNo, FromStatus, ToStatus, Remark, CreatedDate, IsDeleted)\n    VALUES (${sqlString(orderNo, database, false)}, NULL, '${status}', ${sqlString('系统生成测试订单', database)}, '${createdDate}', 0);\nEND;`
                : `INSERT INTO OrderStatusLog (OrderNo, FromStatus, ToStatus, Remark, CreatedDate, IsDeleted)\nSELECT ${sqlString(orderNo, database, false)}, NULL, '${status}', ${sqlString('系统生成测试订单', database)}, '${createdDate}', 0\nFROM DUAL\nWHERE NOT EXISTS (SELECT 1 FROM OrderStatusLog WHERE OrderNo = ${sqlString(orderNo, database, false)} AND ToStatus = '${status}');`
        );

        sql.push(
            database === 'sqlserver'
                ? `IF NOT EXISTS (SELECT 1 FROM StockLog WHERE OrderNo = ${sqlString(orderNo, database, false)})\nBEGIN\n    INSERT INTO StockLog (OrderNo, ChangeType, CreatedDate, ModifiedDate, IsDeleted)\n    VALUES (${sqlString(orderNo, database, false)}, 'deduct', '${createdDate}', '${createdDate}', 0);\nEND;`
                : `INSERT INTO StockLog (OrderNo, ChangeType, CreatedDate, ModifiedDate, IsDeleted)\nSELECT ${sqlString(orderNo, database, false)}, 'deduct', '${createdDate}', '${createdDate}', 0\nFROM DUAL\nWHERE NOT EXISTS (SELECT 1 FROM StockLog WHERE OrderNo = ${sqlString(orderNo, database, false)});`
        );
    }

    if (config.modules && config.modules.floorModules) {
        for (let i = 1; i <= 6; i++) {
            const productId = i;
            sql.push(
                database === 'sqlserver'
                    ? `IF NOT EXISTS (SELECT 1 FROM FeaturedProducts WHERE ProductId = ${productId} AND Type = 'New' AND IsDeleted = 0)\nBEGIN\n    INSERT INTO FeaturedProducts (ProductId, Type, SortOrder) VALUES (${productId}, 'New', ${i});\nEND;`
                    : `INSERT INTO FeaturedProducts (ProductId, Type, SortOrder)\nSELECT ${productId}, 'New', ${i} FROM DUAL\nWHERE NOT EXISTS (SELECT 1 FROM FeaturedProducts WHERE ProductId = ${productId} AND Type = 'New' AND IsDeleted = 0);`
            );
            const hotProductId = Math.max(1, productCount - i + 1);
            sql.push(
                database === 'sqlserver'
                    ? `IF NOT EXISTS (SELECT 1 FROM FeaturedProducts WHERE ProductId = ${hotProductId} AND Type = 'Hot' AND IsDeleted = 0)\nBEGIN\n    INSERT INTO FeaturedProducts (ProductId, Type, SortOrder) VALUES (${hotProductId}, 'Hot', ${i});\nEND;`
                    : `INSERT INTO FeaturedProducts (ProductId, Type, SortOrder)\nSELECT ${hotProductId}, 'Hot', ${i} FROM DUAL\nWHERE NOT EXISTS (SELECT 1 FROM FeaturedProducts WHERE ProductId = ${hotProductId} AND Type = 'Hot' AND IsDeleted = 0);`
            );
        }
    }

    if (config.modules && config.modules.productReviews) {
        for (let i = 1; i <= 12; i++) {
            const username = i === 1 ? 'customer' : `demo_customer_${String(i - 1).padStart(2, '0')}`;
            const productId = ((i - 1) % productCount) + 1;
            const comment = `系统测试评价 #${i}`;
            const reply = i % 3 === 0 ? '商家已回复，感谢支持。' : null;
            const createdDate = formatDateTime(new Date(now.getTime() - i * 3600000));
            const insertReview = database === 'sqlserver'
                ? `    INSERT INTO ProductReviews (ProductId, UserId, Rating, Comment, Reply, CreatedDate, ModifiedDate, IsDeleted)\n    SELECT ${productId}, UserId, ${((i - 1) % 5) + 1}, ${sqlString(comment, database)}, ${reply ? sqlString(reply, database) : 'NULL'}, '${createdDate}', '${createdDate}', 0\n    FROM Users WHERE Username = ${sqlString(username, database, false)} AND IsDeleted = 0;`
                : `ProductReviews (ProductId, UserId, Rating, Comment, Reply, CreatedDate, ModifiedDate, IsDeleted)\nSELECT ${productId}, UserId, ${((i - 1) % 5) + 1}, ${sqlString(comment, database)}, ${reply ? sqlString(reply, database) : 'NULL'}, '${createdDate}', '${createdDate}', 0 FROM Users WHERE Username = ${sqlString(username, database, false)} AND IsDeleted = 0`;
            sql.push(guardInsert(`ProductReviews WHERE Comment = ${sqlString(comment, database)}`, insertReview));
        }
    }

    if (config.modules && config.modules.signalRChat) {
        for (let i = 1; i <= 6; i++) {
            const username = i === 1 ? 'customer' : `demo_customer_${String(i - 1).padStart(2, '0')}`;
            const productId = ((i - 1) % productCount) + 1;
            const createdDate = formatDateTime(new Date(now.getTime() - i * 7200000));
            const sessionInsert = database === 'sqlserver'
                ? `IF NOT EXISTS (\n    SELECT 1 FROM ChatSessions\n    WHERE UserId = (SELECT TOP 1 UserId FROM Users WHERE Username = ${sqlString(username, database, false)})\n      AND MerchantId = (SELECT TOP 1 UserId FROM Users WHERE Username = ${sqlString(supportUsername, database, false)})\n      AND ProductId = ${productId}\n      AND IsDeleted = 0)\nBEGIN\n    INSERT INTO ChatSessions (UserId, MerchantId, ProductId, Status, CreatedDate, ModifiedDate, IsDeleted)\n    SELECT cu.UserId, su.UserId, ${productId}, 'Active', '${createdDate}', '${createdDate}', 0\n    FROM Users cu CROSS JOIN Users su\n    WHERE cu.Username = ${sqlString(username, database, false)} AND su.Username = ${sqlString(supportUsername, database, false)};\nEND;`
                : `INSERT INTO ChatSessions (UserId, MerchantId, ProductId, Status, CreatedDate, ModifiedDate, IsDeleted)\nSELECT cu.UserId, su.UserId, ${productId}, 'Active', '${createdDate}', '${createdDate}', 0\nFROM Users cu CROSS JOIN Users su\nWHERE cu.Username = ${sqlString(username, database, false)} AND su.Username = ${sqlString(supportUsername, database, false)}\n  AND NOT EXISTS (\n      SELECT 1 FROM ChatSessions s WHERE s.UserId = cu.UserId AND s.MerchantId = su.UserId AND s.ProductId = ${productId} AND s.IsDeleted = 0\n  );`;
            sql.push(sessionInsert);
        }
    }

    if (config.modules && config.modules.notificationCenter) {
        for (let i = 1; i <= 12; i++) {
            const title = `系统测试通知 #${i}`;
            const createdDate = formatDateTime(new Date(now.getTime() - i * 3600000));
            const insertNotify = database === 'sqlserver'
                ? `    INSERT INTO Notifications (UserId, Title, Content, Type, RelatedId, IsRead, CreatedDate, IsDeleted)\n    SELECT UserId, ${sqlString(title, database)}, ${sqlString('这是一条用于后台联调和分页展示的系统通知。', database)}, 'system', NULL, ${i % 2 === 0 ? 1 : 0}, '${createdDate}', 0\n    FROM Users WHERE Username = 'admin' AND IsDeleted = 0;`
                : `Notifications (UserId, Title, Content, Type, RelatedId, IsRead, CreatedDate, IsDeleted)\nSELECT UserId, ${sqlString(title, database)}, ${sqlString('这是一条用于后台联调和分页展示的系统通知。', database)}, 'system', NULL, ${i % 2 === 0 ? 1 : 0}, '${createdDate}', 0 FROM Users WHERE Username = 'admin' AND IsDeleted = 0`;
            sql.push(guardInsert(`Notifications WHERE Title = ${sqlString(title, database)} AND IsDeleted = 0`, insertNotify));
        }
    }

    if (config.userSystem === 'three-types') {
        for (let i = 1; i <= 6; i++) {
            const username = `demo_customer_${String(i).padStart(2, '0')}`;
            const storeName = `测试商家店铺 ${i}`;
            const createdDate = formatDateTime(new Date(now.getTime() - i * 5400000));
            const insertApplication = database === 'sqlserver'
                ? `    INSERT INTO MerchantApplications (UserId, StoreName, ContactName, ContactPhone, Description, Status, CreatedDate, ModifiedDate, IsDeleted)\n    SELECT UserId, ${sqlString(storeName, database)}, ${sqlString(`联系人${i}`, database)}, '13900000000', ${sqlString('系统自动生成的入驻申请。', database)}, 'Pending', '${createdDate}', '${createdDate}', 0\n    FROM Users WHERE Username = ${sqlString(username, database, false)} AND IsDeleted = 0;`
                : `MerchantApplications (UserId, StoreName, ContactName, ContactPhone, Description, Status, CreatedDate, ModifiedDate, IsDeleted)\nSELECT UserId, ${sqlString(storeName, database)}, ${sqlString(`联系人${i}`, database)}, '13900000000', ${sqlString('系统自动生成的入驻申请。', database)}, 'Pending', '${createdDate}', '${createdDate}', 0 FROM Users WHERE Username = ${sqlString(username, database, false)} AND IsDeleted = 0`;
            sql.push(guardInsert(`MerchantApplications WHERE StoreName = ${sqlString(storeName, database)} AND IsDeleted = 0`, insertApplication));
        }
    }

    return sql.join('\n\n');
}

module.exports = { themes, generateMySQL, generateSQLServer, generateSeedInserts, getThemeList, generateBackOfficeSeedSql };
