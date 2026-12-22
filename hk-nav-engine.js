/* Auto-generated from google_maps_navigator.html (v1.2.0) — DO NOT EDIT DIRECTLY.
 * Single Source of Truth for HK Anti-Drift Address Engine.
 * Live URL: https://moses328.github.io/hk-navigator/hk-nav-engine.js
 */
(function (global) {
  'use strict';


      const VERIFIED_BUILDINGS = [
        // 金獅花園 第II期 (Golden Lion Garden Phase II) — ALL 7 blocks exact from ALS
        { estate: '金獅花園', phaseRaw: '第II期', phaseNum: '2', blockNo: 'A', blockDesc: '座', building: '金富閣', eng: 'Golden Lion Garden Phase II Block A Golden Wealth Court', street: '新界沙田隔田街1-3號', lat: 22.36761, lng: 114.18168, e: '836763', n: '825383', geo: '3676325383T20050430', aliases: ['大圍', '沙田', 'golden lion'] },
        { estate: '金獅花園', phaseRaw: '第II期', phaseNum: '2', blockNo: 'B', blockDesc: '座', building: '金貴閣', eng: 'Golden Lion Garden Phase II Block B Golden Mascot Court', street: '新界沙田隔田街1-3號', lat: 22.36751, lng: 114.18145, e: '836739', n: '825371', geo: '3673925371T20050430', aliases: ['大圍', '沙田', 'golden lion'] },
        { estate: '金獅花園', phaseRaw: '第II期', phaseNum: '2', blockNo: 'C', blockDesc: '座', building: '金安閣', eng: 'Golden Lion Garden Phase II Block C Golden Peace Court', street: '新界沙田隔田街1-3號', lat: 22.36725, lng: 114.18123, e: '836717', n: '825343', geo: '3671725343T20050430', aliases: ['大圍', '沙田', 'golden lion'] },
        { estate: '金獅花園', phaseRaw: '第II期', phaseNum: '2', blockNo: 'D', blockDesc: '座', building: '金寧閣', eng: 'Golden Lion Garden Phase II Block D Golden Comfort Court', street: '新界沙田隔田街1-3號', lat: 22.36714, lng: 114.18113, e: '836706', n: '825331', geo: '3670625331T20050430', aliases: ['大圍', '沙田', 'golden lion'] },
        { estate: '金獅花園', phaseRaw: '第II期', phaseNum: '2', blockNo: 'E', blockDesc: '座', building: '金福閣', eng: 'Golden Lion Garden Phase II Block E Golden Fortune Court', street: '新界沙田隔田街1-3號', lat: 22.36788, lng: 114.18104, e: '836697', n: '825412', geo: '3669725412T20050430', aliases: ['大圍', '沙田', 'golden lion'] },
        { estate: '金獅花園', phaseRaw: '第II期', phaseNum: '2', blockNo: 'F', blockDesc: '座', building: '金滿閣', eng: 'Golden Lion Garden Phase II Block F Golden Fullness Court', street: '新界沙田隔田街1-3號', lat: 22.36804, lng: 114.18132, e: '836726', n: '825430', geo: '3672625430T20050430', aliases: ['大圍', '沙田', 'golden lion'] },
        { estate: '金獅花園', phaseRaw: '第II期', phaseNum: '2', blockNo: 'G', blockDesc: '座', building: '金冠閣', eng: 'Golden Lion Garden Phase II Block G Golden Coronet Court', street: '新界沙田隔田街1-3號', lat: 22.36788, lng: 114.18145, e: '836739', n: '825412', geo: '3673925412T20050430', aliases: ['大圍', '沙田', 'golden lion'] },

        // 金獅花園 第I期 (Golden Lion Garden Phase I) — ALL 6 blocks exact from ALS
        { estate: '金獅花園', phaseRaw: '第I期', phaseNum: '1', blockNo: 'A', blockDesc: '座', building: '金康閣', eng: 'Golden Lion Garden Phase I Block A Golden Healthy Court', street: '新界沙田翠田街5-7號', lat: 22.36952, lng: 114.18442, e: '837045', n: '825594', geo: '3704525594T20050430', aliases: ['大圍', '沙田', 'golden lion'] },
        { estate: '金獅花園', phaseRaw: '第I期', phaseNum: '1', blockNo: 'B', blockDesc: '座', building: '金麗閣', eng: 'Golden Lion Garden Phase I Block B Golden Beauty Court', street: '新界沙田翠田街5-7號', lat: 22.36928, lng: 114.18419, e: '837021', n: '825567', geo: '3702125567T20050430', aliases: ['大圍', '沙田', 'golden lion'] },
        { estate: '金獅花園', phaseRaw: '第I期', phaseNum: '1', blockNo: 'C', blockDesc: '座', building: '金祥閣', eng: 'Golden Lion Garden Phase I Block C Golden Harmony Court', street: '新界沙田翠田街5-7號', lat: 22.36937, lng: 114.18388, e: '836990', n: '825577', geo: '3699025577T20050430', aliases: ['大圍', '沙田', 'golden lion'] },
        { estate: '金獅花園', phaseRaw: '第I期', phaseNum: '1', blockNo: 'D', blockDesc: '座', building: '金華閣', eng: 'Golden Lion Garden Phase I Block D Golden Carnival Court', street: '新界沙田翠田街5-7號', lat: 22.36967, lng: 114.18381, e: '836982', n: '825611', geo: '3698225611T20050430', aliases: ['大圍', '沙田', 'golden lion'] },
        { estate: '金獅花園', phaseRaw: '第I期', phaseNum: '1', blockNo: 'E', blockDesc: '座', building: '金輝閣', eng: 'Golden Lion Garden Phase I Block E Golden Glory Court', street: '新界沙田翠田街5-7號', lat: 22.36979, lng: 114.18410, e: '837012', n: '825624', geo: '3701225624T20050430', aliases: ['大圍', '沙田', 'golden lion'] },
        { estate: '金獅花園', phaseRaw: '第I期', phaseNum: '1', blockNo: 'F', blockDesc: '座', building: '金豐閣', eng: 'Golden Lion Garden Phase I Block F Golden Harvest Court', street: '新界沙田翠田街5-7號', lat: 22.36992, lng: 114.18437, e: '837040', n: '825638', geo: '3704025638T20050430', aliases: ['大圍', '沙田', 'golden lion'] },

        // 溱岸8號 (The Riverpark) — ALL 4 blocks exact from ALS
        { estate: '溱岸8號', phaseRaw: '', phaseNum: '', blockNo: '1', blockDesc: '座', building: '', eng: 'The Riverpark Block 1', street: '新界沙田車公廟路8號', lat: 22.37507, lng: 114.18713, e: '837324', n: '826209', geo: '3732426209T20130315', aliases: ['大圍', '沙田', '車公廟', 'the riverpark', 'riverpark'] },
        { estate: '溱岸8號', phaseRaw: '', phaseNum: '', blockNo: '2', blockDesc: '座', building: '', eng: 'The Riverpark Block 2', street: '新界沙田車公廟路8號', lat: 22.37524, lng: 114.18686, e: '837296', n: '826228', geo: '3729626228T20130315', aliases: ['大圍', '沙田', '車公廟', 'the riverpark', 'riverpark'] },
        { estate: '溱岸8號', phaseRaw: '', phaseNum: '', blockNo: '3', blockDesc: '座', building: '', eng: 'The Riverpark Block 3', street: '新界沙田車公廟路8號', lat: 22.37528, lng: 114.18620, e: '837228', n: '826232', geo: '3722826232T20130315', aliases: ['大圍', '沙田', '車公廟', 'the riverpark', 'riverpark'] },
        { estate: '溱岸8號', phaseRaw: '', phaseNum: '', blockNo: '5', blockDesc: '座', building: '', eng: 'The Riverpark Block 5', street: '新界沙田車公廟路8號', lat: 22.37501, lng: 114.18592, e: '837200', n: '826202', geo: '3720026202T20130315', aliases: ['大圍', '沙田', '車公廟', 'the riverpark', 'riverpark'] },

        // 名城 (Festival City) — verified blocks from ALS
        { estate: '名城', phaseRaw: '第2期(盛薈)', phaseNum: '2', blockNo: '1', blockDesc: '座', building: '北翼', eng: 'Festival City Phase 2 Block 1', street: '新界沙田大圍美田路1號', lat: 22.36870, lng: 114.17370, e: '835941', n: '825503', geo: '3594125503T20110104', aliases: ['大圍', '沙田', '盛薈', 'festival city'] },
        { estate: '名城', phaseRaw: '第2期(盛薈)', phaseNum: '2', blockNo: '2', blockDesc: '座', building: '北翼', eng: 'Festival City Phase 2 Block 2', street: '新界沙田大圍美田路1號', lat: 22.36902, lng: 114.17402, e: '835974', n: '825539', geo: '3597425539T20110107', aliases: ['大圍', '沙田', '盛薈', 'festival city'] },
        { estate: '名城', phaseRaw: '第2期(盛薈)', phaseNum: '2', blockNo: '3', blockDesc: '座', building: '北翼', eng: 'Festival City Phase 2 Block 3', street: '新界沙田大圍美田路1號', lat: 22.36935, lng: 114.17437, e: '836010', n: '825575', geo: '3601025575T20110104', aliases: ['大圍', '沙田', '盛薈', 'festival city'] },
        { estate: '名城', phaseRaw: '第2期(盛薈)', phaseNum: '2', blockNo: '5', blockDesc: '座', building: '北翼', eng: 'Festival City Phase 2 Block 5', street: '新界沙田大圍美田路1號', lat: 22.36967, lng: 114.17470, e: '836044', n: '825611', geo: '3604425611T20110104', aliases: ['大圍', '沙田', '盛薈', 'festival city'] },
        { estate: '名城', phaseRaw: '第3期(盛世)', phaseNum: '3', blockNo: '1', blockDesc: '座', building: '北翼', eng: 'Festival City Phase 3 Block 1', street: '新界沙田大圍美田路1號', lat: 22.37112, lng: 114.17657, e: '836237', n: '825771', geo: '3623725771T20110104', aliases: ['大圍', '沙田', '盛世', 'festival city'] },
        { estate: '名城', phaseRaw: '第3期(盛世)', phaseNum: '3', blockNo: '2', blockDesc: '座', building: '北翼', eng: 'Festival City Phase 3 Block 2', street: '新界沙田大圍美田路1號', lat: 22.37128, lng: 114.17696, e: '836277', n: '825789', geo: '3627725789T20110104', aliases: ['大圍', '沙田', '盛世', 'festival city'] },
        { estate: '名城', phaseRaw: '第3期(盛世)', phaseNum: '3', blockNo: '3', blockDesc: '座', building: '北翼', eng: 'Festival City Phase 3 Block 3', street: '新界沙田大圍美田路1號', lat: 22.37154, lng: 114.17735, e: '836317', n: '825818', geo: '3631725818T20110104', aliases: ['大圍', '沙田', '盛世', 'festival city'] },
        { estate: '名城', phaseRaw: '第3期(盛世)', phaseNum: '3', blockNo: '5', blockDesc: '座', building: '北翼', eng: 'Festival City Phase 3 Block 5', street: '新界沙田大圍美田路1號', lat: 22.37186, lng: 114.17778, e: '836361', n: '825853', geo: '3636125853T20110104', aliases: ['大圍', '沙田', '盛世', 'festival city'] },

        // Additional common HK estates verified from ALS
        { estate: '德福花園', phaseRaw: '', phaseNum: '', blockNo: 'P', blockDesc: '座', building: '', eng: 'Telford Gardens Block P', street: '九龍九龍灣偉業街33號', lat: 22.32273, lng: 114.21363, e: '', n: '', geo: '', aliases: ['九龍灣', 'telford'] },
        { estate: '太古城', phaseRaw: '安盛臺', phaseNum: '', blockNo: '', blockDesc: '', building: '寧安閣', eng: 'Taikoo Shing On Shing Terrace Ning On Mansion', street: '香港鰂魚涌太古城道', lat: 22.28612, lng: 114.21481, e: '', n: '', geo: '', aliases: ['鰂魚涌', 'taikoo'] },
        { estate: '沙田第一城', phaseRaw: '', phaseNum: '', blockNo: '14', blockDesc: '座', building: '', eng: 'City One Shatin Block 14', street: '新界沙田寶城街', lat: 22.38795, lng: 114.20159, e: '', n: '', geo: '', aliases: ['沙田', 'city one'] },
        { estate: '愉景新城', phaseRaw: '', phaseNum: '', blockNo: '8', blockDesc: '座', building: '', eng: 'Discovery Park Block 8', street: '新界荃灣青山公路荃灣段398號', lat: 22.37640, lng: 114.11227, e: '', n: '', geo: '', aliases: ['荃灣', 'd park'] },
        { estate: '朗豪坊', phaseRaw: '', phaseNum: '', blockNo: '', blockDesc: '', building: '旺角綜合大樓', eng: 'Langham Place', street: '九龍旺角亞皆老街8號', lat: 22.31798, lng: 114.16801, e: '', n: '', geo: '', aliases: ['旺角', 'langham'] }
      ];

      const QUICK_EXAMPLES = [
        '17樓A室 政府宿舍, 樂楓徑6號',
        'Shatin Pui Ying College.RM 307,3/F, Wo Che Estate',
        'UNIT 9, 10/F, BLOCK B, NEW TRADE PLAZA NO.6, ON PING STREET',
        'FLAT F,17/F,BLOCK 12, CITY ONE',
        '大圍溱岸8號第一座11樓G室',
        '大圍沙田 金獅花園二期D座',
        '大埔林村新塘村12號地下',
        'G/F, No. 18, Pai Tau Village, Sha Tin',
        '火炭駿景園7座15樓C室',
        '上水天平邨天明樓12樓5室'
      ];

      // Simplified HK coastlines for offline map context
      const HK_POLYGONS = [
        [[22.281,114.115],[22.288,114.128],[22.289,114.145],[22.285,114.160],[22.283,114.173],[22.285,114.185],[22.293,114.198],[22.292,114.212],[22.285,114.228],[22.275,114.243],[22.255,114.256],[22.238,114.258],[22.212,114.256],[22.208,114.236],[22.222,114.212],[22.238,114.192],[22.244,114.174],[22.245,114.152],[22.255,114.132],[22.270,114.118]],
        [[22.56,113.83],[22.56,114.32],[22.36,114.32],[22.34,114.28],[22.29,114.26],[22.292,114.240],[22.296,114.226],[22.302,114.212],[22.313,114.197],[22.303,114.185],[22.293,114.174],[22.294,114.166],[22.304,114.158],[22.319,114.155],[22.333,114.144],[22.348,114.122],[22.365,114.104],[22.371,114.072],[22.368,114.020],[22.375,113.962],[22.398,113.922],[22.432,113.895],[22.478,113.878],[22.515,113.920]]
      ];

      // ============================================================
      // 2. Hong Kong Anti-Drift Address Cleaner & Normalizer
      // ============================================================
      const CN_NUM_MAP = { '一': 1, '二': 2, '三': 3, '四': 4, '五': 5, '六': 6, '七': 7, '八': 8, '九': 9, '十': 10 };
      const CN_DIGITS = ['', '一', '二', '三', '四', '五', '六', '七', '八', '九', '十', '十一', '十二', '十三', '十四', '十五', '十六', '十七', '十八', '十九', '二十'];
      const ROMAN_MAP = { I: 1, II: 2, III: 3, IV: 4, V: 5, VI: 6, VII: 7, VIII: 8, IX: 9, X: 10, XI: 11, XII: 12 };

      function normalizeNumToken(tok) {
        if (!tok) return '';
        const t = String(tok).trim().toUpperCase();
        if (/^\d+$/.test(t)) return String(parseInt(t, 10));
        if (ROMAN_MAP[t]) return String(ROMAN_MAP[t]);
        if (CN_NUM_MAP[t]) return String(CN_NUM_MAP[t]);
        if (t.length === 2 && t[0] === '十' && CN_NUM_MAP[t[1]]) return String(10 + CN_NUM_MAP[t[1]]);
        if (t.length === 2 && t[1] === '十' && CN_NUM_MAP[t[0]]) return String(CN_NUM_MAP[t[0]] * 10);
        if (t.length === 3 && t[1] === '十' && CN_NUM_MAP[t[0]] && CN_NUM_MAP[t[2]]) {
          return String(CN_NUM_MAP[t[0]] * 10 + CN_NUM_MAP[t[2]]);
        }
        return t;
      }

      function normalizeBlockToken(tok) {
        if (!tok) return '';
        const t = String(tok).trim().toUpperCase().replace(/^BLOCK\s*|^BLK\s*|^TOWER\s*|^第/, '');
        if (/^\d+[A-Z]?$/.test(t)) return t.replace(/^0+/, '') || '0';
        const cn = normalizeNumToken(t);
        return cn || t;
      }

      function formatPhaseNice(phaseRaw) {
        if (!phaseRaw) return '';
        const raw = phaseRaw.trim();
        const m = raw.match(/第?\s*([0-9]+|[一二三四五六七八九十]+|XII|XI|VIII|VII|VI|IV|IX|III|II|I|V|X)\s*期/i)
          || raw.match(/phase\s*([0-9]+|XII|XI|VIII|VII|VI|IV|IX|III|II|I|V|X)/i);
        if (m) {
          const num = parseInt(normalizeNumToken(m[1]), 10);
          if (num >= 1 && num <= 20) return CN_DIGITS[num] + '期';
          if (Number.isFinite(num)) return num + '期';
        }
        return raw;
      }

      function extractPhaseNum(str) {
        if (!str) return '';
        const m = str.match(/第?\s*(\d{1,2}|[一二三四五六七八九十]+|XII|XI|VIII|VII|VI|IV|IX|III|II|I|V|X)\s*期/i)
          || str.match(/phase\s*(\d{1,2}|XII|XI|VIII|VII|VI|IV|IX|III|II|I|V|X)\b/i);
        return m ? normalizeNumToken(m[1]) : '';
      }

      function extractBlockId(str) {
        if (!str) return '';
        const m = str.match(/第?\s*(\d{1,2}[A-Za-z]?|[A-Za-z]\d?|[一二三四五六七八九十]{1,3})\s*(?:座|棟|幢)/)
          || str.match(/(?:block|blk|tower|twr)\s*(\d{1,2}[A-Za-z]?|[A-Za-z]\d?)\b/i);
        return m ? normalizeBlockToken(m[1]) : '';
      }

      // Hong Kong regions, districts & sub-districts that should NOT be extracted as part of building names
      const HK_REGIONS_ZH = [
        '香港特別行政區', '香港島', '新界東', '新界西', '新界北', '九龍東', '九龍西', '西九龍',
        '中西區', '油尖旺區', '深水埗區', '九龍城區', '黃大仙區', '觀塘區',
        '灣仔區', '沙田區', '大埔區', '荃灣區', '葵青區', '屯門區', '元朗區', '西貢區', '離島區',
        '港島區', '九龍區', '新界區', '半山區', '北區', '東區', '南區',
        '香港', '港島', '九龍', '新界', '離島',
        // NT East & North (沙田、大圍、火炭、上水、粉嶺等)
        '沙田圍', '小瀝源', '馬鞍山', '烏溪沙', '白石角', '大水坑', '九肚山', '車公廟',
        '沙田', '大圍', '火炭', '石門', '顯徑',
        '上水', '粉嶺', '聯和墟', '落馬洲', '打鼓嶺', '沙頭角', '皇后山', '古洞', '坪輋',
        '大埔墟', '康樂園', '大埔', '太和', '汀角', '林村',
        '將軍澳', '調景嶺', '清水灣', '白沙灣', '西貢', '坑口', '寶琳', '寶林',
        // NT West & Lantau
        '青龍頭', '大窩口', '荃灣', '深井', '汀九', '馬灣',
        '葵涌', '葵芳', '葵興', '青衣', '荔景',
        '掃管笏', '洪水橋', '屯門', '兆康', '藍地',
        '天水圍', '錦上路', '流浮山', '元朗', '錦田', '屏山', '新田', '八鄉',
        '大嶼山', '愉景灣', '赤鱲角', '南丫島', '東涌', '梅窩', '長洲', '坪洲',
        // Kowloon
        '九龍灣', '牛頭角', '秀茂坪', '茶果嶺', '安達臣', '觀塘', '藍田', '油塘', '順利',
        '黃大仙', '鑽石山', '新蒲崗', '慈雲山', '牛池灣', '橫頭磡', '彩虹', '樂富', '竹園',
        '九龍城', '九龍塘', '土瓜灣', '何文田', '馬頭圍', '馬頭角', '紅磡', '黃埔', '啟德',
        '深水埗', '長沙灣', '荔枝角', '石硤尾', '又一村', '美孚', '南昌',
        '尖沙咀', '油麻地', '大角咀', '柯士甸', '旺角', '太子', '佐敦', '尖東', '奧運',
        // HK Island
        '堅尼地城', '西營盤', '石塘咀', '中半山', '西半山', '東半山', '中環', '金鐘', '上環', '西環', '半山', '山頂',
        '銅鑼灣', '跑馬地', '渣甸山', '灣仔', '大坑', '天后',
        '炮台山', '鰂魚涌', '西灣河', '筲箕灣', '小西灣', '北角', '太古', '柴灣',
        '香港仔', '鴨脷洲', '黃竹坑', '薄扶林', '數碼港', '淺水灣', '深水灣', '赤柱', '石澳', '田灣', '華富'
      ].sort((a, b) => b.length - a.length);

      const HK_REGIONS_EN = [
        'new territories', 'hong kong island', 'hong kong', 'kowloon bay', 'kowloon tong', 'kowloon city', 'west kowloon', 'kowloon',
        'sha tin wai', 'siu lek yuen', 'ma on shan', 'wu kai sha', 'pak shek kok', 'kau to shan', 'che kung temple', 'shek mun', 'hin keng',
        'sha tin', 'shatin', 'tai wai', 'taiwai', 'fo tan', 'fotan', 'sheung shui', 'sheungshui', 'luen wo hui', 'kwu tung', 'fanling', 'fan ling',
        'tai po market', 'tai po', 'taipo', 'lam tsuen', 'tseung kwan o', 'hang hau', 'po lam', 'lohas park', 'sai kung',
        'tsuen wan', 'kwai chung', 'kwai fong', 'kwai hing', 'tsing yi', 'tuen mun', 'yuen long', 'tin shui wai', 'tung chung',
        'kwun tong', 'ngau tau kok', 'lam tin', 'yau tong', 'wong tai sin', 'diamond hill', 'san po kong', 'hung hom', 'whampoa', 'kai tak',
        'ho man tin', 'to kwa wan', 'sham shui po', 'cheung sha wan', 'lai chi kok', 'mei foo', 'mong kok', 'mongkok', 'prince edward',
        'yau ma tei', 'tai kok tsui', 'jordan', 'tsim sha tsui', 'central', 'admiralty', 'sheung wan', 'sai ying pun', 'kennedy town',
        'causeway bay', 'happy valley', 'wan chai', 'wanchai', 'tin hau', 'fortress hill', 'north point', 'quarry bay', 'tai koo',
        'sai wan ho', 'shau kei wan', 'chai wan', 'aberdeen', 'ap lei chau', 'wong chuk hang', 'stanley', 'repulse bay',
        'n.t.', 'nt', 'h.k.', 'hk', 'kln', 'tko'
      ].sort((a, b) => b.length - a.length);

      // English -> Official Chinese Hong Kong Buildings, Estates, Industrial/Commercial Plazas & Villages
      const HK_EN_TO_ZH = [
        // Sha Tin / Shek Mun / Fo Tan / Tai Wai Commercial & Industrial
        ['new trade plaza', '新貿中心'],
        ['kings wing plaza 1', '京瑞廣場一期'], ['kings wing plaza i', '京瑞廣場一期'],
        ['kings wing plaza 2', '京瑞廣場二期'], ['kings wing plaza ii', '京瑞廣場二期'],
        ['kings wing plaza', '京瑞廣場'],
        ['metropole square', '都會廣場'],
        ['shatin industrial centre', '沙田工業中心'], ['sha tin industrial centre', '沙田工業中心'],
        ['shatin galleria', '沙田商業中心'], ['sha tin galleria', '沙田商業中心'],
        ['grand central plaza', '新城市中央廣場'], ['new town plaza', '新城市廣場'],
        ['fo tan industrial centre', '火炭工業中心'], ['fotan industrial centre', '火炭工業中心'],
        ['wah lok industrial centre', '華樂工業中心'],
        ['goldfield industrial centre', '金豪工業大廈'],
        ['century industrial centre', '世紀工業中心'],
        ['worldwide industrial centre', '環球工業中心'],
        ['veristrong industrial centre', '威力工業中心'],
        ['leader industrial centre', '利達工業中心'],
        ['shing chuen industrial building', '成全工業大廈'],
        ['shui sum industrial building', '瑞森工業大廈'],
        ['sui fai factory estate', '穗輝工廠大廈'],
        ['yue cheung centre', '裕昌中心'],
        ['enterprise square', '企業廣場'],
        ['billion centre', '億京中心'],
        // Sha Tin / Tai Wai / Fo Tan Residential
        ['golden lion garden', '金獅花園'], ['golden lion', '金獅花園'],
        ['the riverpark', '溱岸8號'], ['riverpark', '溱岸8號'],
        ['festival city', '名城'],
        ['the pavilia farm', '柏傲莊'], ['pavilia farm', '柏傲莊'],
        ['the wai', '圍方'],
        ['grandway garden', '富嘉花園'], ['holford garden', '海福花園'],
        ['julimount garden', '瑞峰花園'], ['world-wide gardens', '世界花園'],
        ['peak one', '壹號雲頂'],
        ['hin keng estate', '顯徑邨'], ['lung hang estate', '隆亨邨'],
        ['sun chui estate', '新翠邨'], ['chun shek estate', '秦石邨'],
        ['mei lam estate', '美林邨'], ['mei chung court', '美松苑'], ['mei shing court', '美城苑'],
        ['royal ascot', '駿景園'], ['jubilee garden', '銀禧花園'],
        ['the palazzo', '御龍山'], ['sui wo court', '穗禾苑'], ['sui wo', '穗禾苑'], ['the arles', '星凱堤岸'],
        ['city one shatin', '沙田第一城'], ['city one sha tin', '沙田第一城'], ['city one', '沙田第一城'],
        ['lucky plaza', '好運中心'], ['shatin centre', '沙田中心'], ['sha tin centre', '沙田中心'],
        ['hilton plaza', '希爾頓中心'], ['wai wah centre', '偉華中心'],
        ['belair gardens', '富豪花園'], ['garden rivera', '河畔花園'],
        ['garden vista', '翠湖花園'], ['pictorial garden', '碧濤花園'], ['ravavana garden', '濱景花園'],
        ['double cove', '迎海'], ['lake silver', '銀湖天峰'], ['sunshine city', '新港城'],
        ['ma on shan centre', '馬鞍山中心'], ['bayshore towers', '海柏花園'], ['vista paradiso', '聽濤雅苑'],
        // Sheung Shui / Fanling / Tai Po
        ['sheung shui town centre', '上水名都'], ['sheung shui centre', '上水中心'],
        ['landmark north', '上水廣場'], ['metropolis plaza', '新都廣場'], ['lung fung garden', '龍豐花園'],
        ['tin ping estate', '天平邨'], ['choi yuen estate', '彩園邨'],
        ['ching ho estate', '清河邨'], ['tai ping estate', '太平邨'],
        ['fanling town centre', '粉嶺名都'], ['fanling centre', '粉嶺中心'],
        ['flora plaza', '花都廣場'], ['dawning views', '牽晴間'], ['avon park', '碧湖花園'],
        ['regentville', '帝庭軒'], ['green code', '逸峯'], ["queen's hill estate", '皇后山邨'], ['queens hill estate', '皇后山邨'],
        ['wah ming estate', '華明邨'], ['wah sum estate', '華心邨'], ['cheung wah estate', '祥華邨'],
        ['ka fuk estate', '嘉福邨'], ['yung shing court', '雍盛苑'], ['cheong shing court', '昌盛苑'],
        ['wing fok centre', '榮福中心'], ['wing fai centre', '榮輝中心'], ['belair monte', '綠悠軒'],
        ['tai po mega mall', '大埔超級城'], ['tai po centre', '大埔中心'], ['uptown plaza', '新達廣場'], ['serenity park', '太湖花園'],
        // Kowloon / HK Island / NT West
        ['telford gardens', '德福花園'], ['telford garden', '德福花園'], ['telford plaza', '德福廣場'],
        ['taikoo shing', '太古城'], ['tai koo shing', '太古城'],
        ['discovery park', '愉景新城'], ['d park', '愉景新城'],
        ['langham place', '朗豪坊'], ['festival walk', '又一城'], ['grand century place', '新世紀廣場'],
        ['olympian city', '奧海城'], ['harbour city', '海港城'], ['times square', '時代廣場'],
        ['pacific place', '太古廣場'], ['hysan place', '希慎廣場'], ['international finance centre', '國際金融中心'],
        ['international commerce centre', '環球貿易廣場'], ['metroplaza', '新都會廣場'], ['maritime square', '青衣城'],
        ['tierra verde', '盈翠半島'], ['tuen mun town plaza', '屯門市廣場'], ['nina tower', '如心廣場'], ['citywalk', '荃新天地'],
        ['ocean shores', '維景灣畔'], ['metro town', '都會駅'], ['park central', '將軍澳中心'], ['the wings', '天晉'],
        ['mei foo sun chuen', '美孚新邨'], ['whampoa garden', '黃埔花園'],
        ['laguna city', '麗港城'], ['metro city', '新都城'], ['lohas park', '日出康城'],
        ['yoho town', 'YOHO Town'], ['kingswood villas', '嘉湖山莊'],
        // Pak Shek Kok (白石角) & Ma On Shan / Sha Tin New Estates
        ['centra horizon', '海日灣II'], ['the horizon', '海日灣'],
        ['st. martin', '雲滙'], ['st martin', '雲滙'],
        ['the graces - providence bay', '海鑽・天賦海灣'], ['the graces', '海鑽・天賦海灣'],
        ['providence peak', '溋玥・天賦海灣'], ['providence bay', '天賦海灣'],
        ['mayfair by the sea 8', '逸瓏灣8'], ['mayfair by the sea ii', '逸瓏灣II'],
        ['mayfair by the sea i', '逸瓏灣I'], ['mayfair by the sea', '逸瓏灣'],
        ['solaria', '嘉熙'], ['ontolo', '朗濤'],
        ['silicon hill', 'Silicon Hill'], ['university hill', 'University Hill'],
        ['double cove', '迎海'], ['lake silver', '銀湖天峰'], ['the pavilia farm', '柏傲莊'],
        // Kau To Shan (九肚山) & Sai Sha (西沙) & Ma On Shan HOS
        ['mount regalia', '富豪山峯'], ['el futuro', '名日九肚山'], ['kau to highland', '玖瓏山'],
        ['la vetta', '澐灃'], ['the cavaridge', '澐瀚'], ['le cap', '尚珩'], ['the crest', '駿嶺薈'],
        ['sierra sea', 'SIERRA SEA'], ['kam pak court', '錦柏苑'],
        ['kam chun court', '錦駿苑'], ['kam fai court', '錦暉苑'], ['kam tai court', '錦泰苑'],
        ['kam fung court', '錦豐苑'], ['kam ying court', '錦英苑'], ['kam lung court', '錦龍苑'],
        // Common Schools, Hospitals & Public Estates
        ['shatin pui ying college', '沙田培英中學'], ['sha tin pui ying college', '沙田培英中學'],
        ['shatin government secondary school', '沙田官立中學'], ['sha tin government secondary school', '沙田官立中學'],
        ['shatin methodist college', '沙田循道衛理中學'], ['sha tin methodist college', '沙田循道衛理中學'],
        ['shatin tsung tsin secondary school', '沙田崇真中學'], ['sha tin tsung tsin secondary school', '沙田崇真中學'],
        ['baptist lui ming choi secondary school', '浸信會呂明才中學'],
        ['immaculate heart of mary college', '聖母無玷聖心書院'],
        ["st. rose of lima's college", '聖羅撒書院'], ["st rose of lima's college", '聖羅撒書院'],
        ['prince of wales hospital', '威爾斯親王醫院'], ['north district hospital', '北區醫院'],
        ['alice ho miu ling nethersole hospital', '雅麗氏何妙齡那打素醫院'],
        ['wo che estate', '禾輋邨'], ['lek yuen estate', '瀝源邨'], ['sha kok estate', '沙角邨'],
        ['jat min chuen', '乙明邨'], ['pok hong estate', '博康邨'], ['chun yeung estate', '駿洋邨'], ['shui chuen o estate', '水泉澳邨'],
        // Common Villages (村屋 -> 村名)
        ['pai tau village', '排頭村'], ['tin sam village', '田心村'], ['tsang tai uk', '曾大屋'],
        ['tai wai village', '大圍村'], ['chik chuen wai', '大圍村'], ['kwei tei new village', '桂地新村'],
        ['wo che village', '禾輋村'], ['siu lek yuen village', '小瀝源村'], ['yin kong village', '燕崗村'],
        ['ho sheung heung', '河上鄉'], ['kwu tung village', '古洞村'], ['sheung shui wai', '上水圍'],
        ['fanling wai', '粉嶺圍'], ['kwan tei north village', '軍地北村'], ['kwan tei village', '軍地村'],
        ['lung yeuk tau', '龍躍頭'], ['san tong village', '新塘村'], ['shui tau village', '水頭村'],
        ['pak kong new village', '北港新村'], ['pak kong village', '北港村']
      ].sort((a, b) => b[0].length - a[0].length);

      // Standalone institution / facility suffixes that take priority over surrounding housing estates (e.g. Shatin Pui Ying College inside Wo Che Estate)
      const INSTITUTION_EN_RE = /\b(?:college|secondary school|primary school|school|kindergarten|nursery|academy|institute|university|hospital|clinic|church|chapel|community hall|community centre|community center|sports centre|sports center|public library|library|elderly home|care home|social centre|youth centre)\b/i;
      const INSTITUTION_ZH_RE = /(?:中學|小學|學校|幼稚園|幼兒園|書院|學院|大學|醫院|診所|醫務所|教會|教堂|社區會堂|社區中心|體育館|圖書館|游泳池|護老院|安老院|護理安老院|青年中心|長者中心|綜合服務中心|政府合署|市政大廈|消防局|警署)$/;
      const SURROUNDING_ESTATE_EN_RE = /\b[a-z][a-z'\-\s]{1,28}\s+(?:estate|chuen)\b/i;
      const SURROUNDING_ESTATE_ZH_RE = /[\u4e00-\u9fff]{1,6}(?:新邨|邨)$/;

      // If a district token is immediately followed by one of these suffixes, it is part of the building/estate/street name itself
      // (e.g., 沙田第一城, 上水中心, 粉嶺名都, 火炭工業中心, 太古城, 顯徑邨, 大圍道)
      const DISTRICT_BINDING_SUFFIX_RE = /^(?:第一城|第二城|第三城|時代廣場|市廣場|中心|廣場|名都|城|花園|新邨|新村|邨|村|苑|閣|樓|大廈|大樓|商場|工業|工廈|商業|貿易|大酒店|酒店|醫院|大學|中學|小學|學校|公園|街市|市政|政府|大會堂|體育館|游泳池|運動場|總站|站|碼頭|隧道|公路|幹線|大道|正街|大街|新街|舊街|橫街|東街|西街|南街|北街|樓路|村路|圍路|新路|南路|北路|東路|西路|道|街|路|徑|里|巷|圍邨|圍村|圍道|圍街|坊|台|臺|軒|居|庭|莊|山莊|別墅|戲院|廟|寺|堂|[一二三四五六七八九十\d]+號)/;

      // Map sub-districts to official ALS district keywords for silent disambiguation tie-breaking only
      const REGION_TO_ALS_HINT = {
        '大圍': '沙田', '火炭': '沙田', '馬鞍山': '沙田', '石門': '沙田', '小瀝源': '沙田', '烏溪沙': '沙田', '沙田圍': '沙田', '顯徑': '沙田',
        '上水': '北區', '粉嶺': '北區', '聯和墟': '北區', '古洞': '北區', '皇后山': '北區',
        '太和': '大埔', '大埔墟': '大埔', '白石角': '大埔',
        '將軍澳': '西貢', '坑口': '西貢', '寶琳': '西貢', '調景嶺': '西貢',
        '天水圍': '元朗', '錦田': '元朗', '洪水橋': '元朗',
        '九龍灣': '觀塘', '牛頭角': '觀塘', '藍田': '觀塘', '油塘': '觀塘',
        '太古': '東區', '鰂魚涌': '東區', '北角': '東區', '柴灣': '東區'
      };

      function stripHKRegions(input) {
        let rest = String(input || '').trim();
        const strippedRegions = [];
        const addRegion = (tok) => { if (tok && !strippedRegions.includes(tok)) strippedRegions.push(tok); };

        // 1. Strip parenthesized region/district tags e.g. "(沙田大圍)" or "（火炭）"
        rest = rest.replace(/[（(]\s*([^）)]+?)\s*[）)]/g, (full, inner) => {
          const check = stripHKRegionsTokensOnly(inner);
          if (check.allMatched && check.tokens.length) {
            check.tokens.forEach(addRegion);
            return ' ';
          }
          return full;
        }).replace(/\s+/g, ' ').trim();

        // 2. Iteratively strip leading Chinese region/district prefixes
        let changed = true;
        while (changed && rest.length > 0) {
          changed = false;
          for (const reg of HK_REGIONS_ZH) {
            if (!rest.startsWith(reg)) continue;
            const after = rest.slice(reg.length);
            const afterTrim = after.replace(/^[\s,，、·/／\-]+/, '');
            if (!afterTrim) continue; // Never strip if nothing remains
            // Protect proper estate/building/street/institution names (e.g. 上水中心, 粉嶺名都, 沙田第一城, 沙田培英中學, 沙田官立中學)
            if (!/^[\s,，、·/／\-]/.test(after) && DISTRICT_BINDING_SUFFIX_RE.test(after)) continue;
            const firstSegZh = rest.split(/[\s,，]+/)[0];
            if (!/^[\s,，、·/／\-]/.test(after) && INSTITUTION_ZH_RE.test(firstSegZh)) continue;
            if (/^(?:中心|廣場|名都|第一城|市廣場|時代廣場)/.test(afterTrim)) continue;
            addRegion(reg);
            rest = afterTrim;
            changed = true;
            break;
          }
        }

        // 3. Iteratively strip trailing Chinese/English region/district tokens separated by space or comma
        changed = true;
        while (changed && rest.length > 0) {
          changed = false;
          for (const reg of HK_REGIONS_ZH) {
            const re = new RegExp(`(?:^|[\\s,，、]+)(${reg})\\s*$`);
            const m = rest.match(re);
            if (m && rest.slice(0, m.index).trim().length > 0) {
              addRegion(m[1]);
              rest = rest.slice(0, m.index).replace(/[\s,，、]+$/, '').trim();
              changed = true;
              break;
            }
          }
          if (changed) continue;
          for (const regEn of HK_REGIONS_EN) {
            const esc = regEn.replace(/\./g, '\\.');
            const re = new RegExp(`(?:[\\s,，]+)(${esc})\\s*$`, 'i');
            const m = rest.match(re);
            if (m && rest.slice(0, m.index).trim().length > 0) {
              addRegion(m[1]);
              rest = rest.slice(0, m.index).replace(/[\s,，]+$/, '').trim();
              changed = true;
              break;
            }
          }
        }

        // 4. Also strip leading English region/district tokens (separated by comma or space, unless part of building/institution name)
        changed = true;
        while (changed && rest.length > 0) {
          changed = false;
          for (const regEn of HK_REGIONS_EN) {
            const esc = regEn.replace(/\./g, '\\.');
            const re = new RegExp(`^(${esc})(?:(\\s*,\\s*)|(\\s+))(.+)$`, 'i');
            const m = rest.match(re);
            if (m && m[4].trim().length > 0) {
              const usedComma = Boolean(m[2]);
              const remainder = m[4].trim();
              const firstClause = remainder.split(',')[0].trim();
              // Protect official institution/building names like "Shatin Pui Ying College", "Sha Tin Industrial Centre", "Sheung Shui Centre"
              if (!usedComma && (INSTITUTION_EN_RE.test(firstClause) || /^(?:industrial|centre|center|plaza|galleria|town|village|garden|estate|court|mansion|tower|building|road|street|way)\b/i.test(remainder))) {
                continue;
              }
              addRegion(m[1]);
              rest = remainder;
              changed = true;
              break;
            }
          }
        }

        return { cleaned: rest || String(input || '').trim(), strippedRegions };
      }

      const GENERIC_BUILDING_ZH_RE = /^(?:政府宿舍|公務員宿舍|紀律部隊宿舍|警察宿舍|警務處宿舍|消防宿舍|消防處宿舍|懲教署宿舍|海關宿舍|入境處宿舍|醫管局宿舍|醫院宿舍|職員宿舍|員工宿舍|護士宿舍|已婚宿舍|已婚人員宿舍|單身宿舍|學生宿舍|教職員宿舍|宿舍|唐樓|洋樓|單幢樓|獨立屋|村屋|貨倉|倉庫|地盤|寫字樓|商廈|商業大廈|工業大廈|工廠大廈|住宅大廈|住宅)$/;
      const GENERIC_BUILDING_EN_RE = /^(?:government quarters|civil servant quarters|disciplined services quarters|police quarters|fire services quarters|staff quarters|married quarters|nurses quarters|student quarters|quarters|warehouse|construction site|site office|tenement|walk-up|residential building|commercial building|industrial building)$/i;

      function isGenericBuildingName(name) {
        const s = String(name || '').trim().replace(/^[,，\s]+|[,，\s]+$/g, '');
        if (!s) return true;
        // Strip block tokens to test base generic name (e.g. "政府宿舍A座" -> "政府宿舍")
        const base = stripBlockToken(s);
        return GENERIC_BUILDING_ZH_RE.test(s) || GENERIC_BUILDING_ZH_RE.test(base)
          || GENERIC_BUILDING_EN_RE.test(s) || GENERIC_BUILDING_EN_RE.test(base);
      }

      function stripHKStreets(input) {
        let rest = String(input || '').trim();
        const strippedStreets = [];
        const strippedGenericLabels = [];
        let streetFallback = '';
        let keptStreetAsPrimary = false;
        const addStreet = (tok) => {
          const t = String(tok || '').trim().replace(/^[,，\s]+|[,，\s]+$/g, '');
          if (t && !strippedStreets.includes(t)) strippedStreets.push(t);
        };
        const recordStreetFallback = (tok) => {
          const t = String(tok || '').trim().replace(/^[,，\s]+|[,，\s]+$/g, '');
          if (t && !streetFallback) streetFallback = t;
        };

        const applyIfRemainder = (re, isNumbered) => {
          rest = rest.replace(re, (match) => {
            const cleanMatch = match.trim().replace(/^[,，\s]+|[,，\s]+$/g, '');
            if (isNumbered) recordStreetFallback(cleanMatch);
            const candidate = rest.replace(match, ' ').replace(/[,，]+/g, ' ').replace(/\s+/g, ' ').trim();
            const coreCand = stripHKRegions(candidate).cleaned;
            if (coreCand.length >= 2) {
              // If the ONLY remaining building label is generic (e.g. 政府宿舍, 唐樓), KEEP the numbered street as primary!
              if (isNumbered && isGenericBuildingName(coreCand)) {
                if (!strippedGenericLabels.includes(coreCand)) strippedGenericLabels.push(coreCand);
                keptStreetAsPrimary = true;
                return cleanMatch;
              }
              addStreet(match);
              return ' ';
            }
            return match;
          }).replace(/\s+/g, ' ').trim();
        };

        // 1. English numbered street e.g. "NO.6, ON PING STREET", "No. 1-3 Kak Tin St", "8 Che Kung Miu Road"
        applyIfRemainder(/(?:,?\s*)(?:no\.?\s*)?\d+(?:\s*[-–—&]\s*\d+)?[a-z]?(?:\s*,\s*|\s+)(?:[a-z][a-z'\-]*\s+){1,4}(?:street|st\.?|road|rd\.?|avenue|ave\.?|lane|ln\.?|drive|dr\.?|way|path|terrace|crescent|cres\.?|circuit|close|place|pl\.?|boulevard|blvd\.?|highway|hwy\.?|promenade|square|sq\.?)\b\.?/gi, true);

        // 2. English unnumbered street suffix e.g. ", ON PING STREET" or "ON PING ST" (exclude Place/Square/Terrace without number)
        applyIfRemainder(/(?:,\s*|\s+)(?:[a-z][a-z'\-]*\s+){1,4}(?:street|st\.?|road|rd\.?|avenue|ave\.?|lane|ln\.?|drive|dr\.?|path|crescent|cres\.?|highway|hwy\.?)\b\.?/gi, false);

        // 3. Chinese numbered street e.g. "安平街6號", "樂楓徑6號", "隔田街1-3號", "青山公路荃灣段398號", "車公廟路8號"
        applyIfRemainder(/(?:[,，\s]*)(?:[\u4e00-\u9fff]{1,10}(?:大道|公路(?:[\u4e00-\u9fff]{1,6}段)?|正街|大街|新街|舊街|橫街|東街|西街|南街|北街|道|街|路|徑|里|巷|坊))\s*\d+(?:\s*[-–—至及&]\s*\d+)?[A-Za-z]?號[A-Za-z]?/g, true);

        // 4. Chinese unnumbered street when building/estate name remains e.g. "安平街 新貿中心"
        applyIfRemainder(/(?:[,，\s]*)(?:[\u4e00-\u9fff]{2,8}(?:大道|公路(?:[\u4e00-\u9fff]{1,6}段)?|正街|大街|新街|舊街|橫街|道|街|路|徑|里|巷))(?=\s|[,，]|$)/g, false);

        // If we kept a numbered street because the building label was generic (e.g. 政府宿舍, 樂楓徑6號), strip the generic label from rest!
        if (keptStreetAsPrimary && strippedGenericLabels.length) {
          for (const g of strippedGenericLabels) {
            rest = rest.replace(g, ' ');
          }
        }

        rest = rest.replace(/^[,，\s]+|[,，\s]+$/g, '').replace(/\s+/g, ' ').trim();
        return {
          cleaned: rest || String(input || '').trim(),
          strippedStreets,
          strippedGenericLabels,
          streetFallback,
          keptStreetAsPrimary
        };
      }

      function expandEnglishAbbreviations(str) {
        if (!/[A-Za-z]{2,}/.test(str)) return str;
        if (/^https?:\/\//i.test(str) || /geo:/i.test(str)) return str;
        return String(str)
          .replace(/\bTWR\.?(?=\s|\d|,|$)/gi, 'Tower')
          .replace(/\bCRT\.?(?=\s+[A-Za-z0-9]|\s|,|$)/gi, 'Court')
          .replace(/\bBLK\.?(?=\s|\d|[A-Za-z]\b|,|$)/gi, 'Block')
          .replace(/\bPH\.?(?=\s*(?:\d|I|II|III|IV|V)\b)/gi, 'Phase')
          .replace(/\bHSE\.?(?=\s|\d|,|$)/gi, 'House')
          .replace(/\bBLDG\.?(?=\s|,|$)/gi, 'Building')
          .replace(/\bGDNS\.?(?=\s|,|$)/gi, 'Gardens')
          .replace(/\bGDN\.?(?=\s|,|$)/gi, 'Garden')
          .replace(/\bEST\.?(?=\s|,|$)/gi, 'Estate')
          .replace(/\bCTR\.?(?=\s|,|$)/gi, 'Centre')
          .replace(/\bPLZ\.?(?=\s|,|$)/gi, 'Plaza')
          .replace(/\bMNSN\.?(?=\s|,|$)/gi, 'Mansion')
          .replace(/\bIND\.?(?=\s|,|$)/gi, 'Industrial')
          .replace(/\bCOMM\.?(?=\s|,|$)/gi, 'Commercial')
          .replace(/\b(?:VLG|VIL)\.?(?=\s|,|$)/gi, 'Village');
      }

      function extractSubZone(str) {
        // Match double-layer sub-zone like "Court B", "Court A", "Court 1" (NOT HOS estate suffix like "Choi Wo Court")
        const m = String(str || '').match(/\b(?:court|crt)\.?\s+([A-Za-z]|\d{1,2})\b/i);
        if (m) return `Court ${m[1].toUpperCase()}`;
        return '';
      }

      const HK_EN_HOUSE_TO_ZH = [
        ['pak foon house', '柏歡閣'],
        ['pak yuet house', '柏悅閣'],
        ['pak hong house', '柏康閣'],
        ['golden comfort court', '金寧閣'],
        ['golden dragon court', '金龍閣'],
        ['golden horse court', '金馬閣'],
        ['golden lion court', '金獅閣'],
        ['golden phoenix court', '金鳳閣'],
        ['golden wealth court', '金富閣'],
        ['golden fortune court', '金福閣']
      ];

      function translateEnglishAddress(cleaned, blockId, phaseNum, subZone = '') {
        let text = String(cleaned || '').trim();
        let translatedEstate = '';
        let translatedHouse = '';
        let translatedFromEn = false;

        // Only run English dictionary translation if Latin characters exist
        if (/[A-Za-z]{2,}/.test(text)) {
          const low = text.toLowerCase();
          for (const [en, zh] of HK_EN_TO_ZH) {
            const esc = en.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
            const re = new RegExp(`\\b${esc}\\b`, 'i');
            if (re.test(low)) {
              translatedEstate = zh;
              translatedFromEn = true;
              text = text.replace(re, ' ').trim();
              break;
            }
          }
          const lowRest = text.toLowerCase();
          for (const [enH, zhH] of HK_EN_HOUSE_TO_ZH) {
            const esc = enH.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
            const re = new RegExp(`\\b${esc}\\b`, 'i');
            if (re.test(lowRest)) {
              translatedHouse = zhH;
              text = text.replace(re, ' ').trim();
              break;
            }
          }
        }

        if (translatedEstate) {
          // If it's a village (村屋), return ONLY the village name (drop block/house number)
          if (/(?:新村|圍村|村|圍|鄉|屋|頭)$/.test(translatedEstate) && !/邨$/.test(translatedEstate)) {
            return {
              cleaned: translatedEstate,
              estateGuess: translatedEstate,
              chineseBlockName: '',
              translatedFromEn: true,
              isVillage: true
            };
          }
          // Rebuild clean Chinese: Estate + optional Court subZone + Phase + Block + optional Chinese House Name
          const sz = subZone ? ` ${subZone} ` : '';
          const ph = phaseNum ? formatPhaseNice(`${phaseNum}期`) : '';
          const blk = blockId ? `${blockId}座` : '';
          const rebuilt = `${translatedEstate}${sz}${ph}${blk}${translatedHouse}`.replace(/\s+/g, ' ').trim();
          return {
            cleaned: rebuilt,
            estateGuess: translatedEstate,
            chineseBlockName: translatedHouse,
            translatedFromEn: true,
            isVillage: false
          };
        }

        return {
          cleaned: text,
          estateGuess: '',
          chineseBlockName: translatedHouse,
          translatedFromEn: false,
          isVillage: false
        };
      }

      function extractChineseVillageHouse(cleaned) {
        const s = String(cleaned || '').trim();
        // Match Chinese village name like 排頭村, 新塘村, 軍地北村, 燕崗村, 桂地新村, 田心村, 水頭村, 大圍村, 上水圍
        // Exclude 邨 (public housing estate) and street suffixes (村道/村路/圍道/圍街/圍方)
        const m = s.match(/([\u4e00-\u9fff]{1,6}(?:新村|圍村|村))(?!道|路|街|里|巷|花園|廣場|中心|大廈|邨)/);
        if (m) {
          const vName = m[1];
          // Confirm it looks like a village house (nothing else major, or followed by house no / block / floor)
          const rest = s.slice(m.index + vName.length).trim();
          if (!rest || /^(?:第?\s*\d+[A-Za-z]?號?|第?[0-9A-Za-z一二三四五六七八九十]+座|屋|[A-Za-z0-9\-]+號?|\s)*$/.test(rest)) {
            return { isVillage: true, villageName: vName, strippedHouse: rest };
          }
        }
        return { isVillage: false, villageName: '', strippedHouse: '' };
      }

      function stripHKRegionsTokensOnly(str) {
        let s = String(str || '').trim();
        const tokens = [];
        let changed = true;
        while (changed && s) {
          changed = false;
          for (const reg of HK_REGIONS_ZH) {
            if (s.startsWith(reg)) {
              tokens.push(reg);
              s = s.slice(reg.length).replace(/^[\s,，、·/／\-]+/, '');
              changed = true;
              break;
            }
          }
        }
        return { allMatched: s.length === 0 && tokens.length > 0, tokens };
      }

      const NON_CHINESE_BLOCK_NAME_RE = /^(?:[東西南北中]翼|翼|商場|平台|停車場|會所|地庫|地下|低座|高座|主樓|副樓)$/;

      function isNumericOrEnglishBlock(blockId) {
        if (!blockId) return false;
        const norm = normalizeBlockToken(blockId);
        return /^(?:\d+[A-Z]?|[A-Z]\d?)$/.test(norm);
      }

      function stripBlockToken(str) {
        if (!str) return '';
        return String(str)
          .replace(/第?\s*(?:\d{1,2}[A-Za-z]?|[A-Za-z]\d?|[一二三四五六七八九十]{1,3})\s*(?:座|棟|幢)/g, ' ')
          .replace(/(?:block|blk|tower|twr)\s*(?:\d{1,2}[A-Za-z]?|[A-Za-z]\d?)\b/gi, ' ')
          .replace(/\s+/g, ' ')
          .trim();
      }

      function extractChineseBlockName(rec) {
        let bld = String(rec.building || '').trim();
        if (!bld) return '';
        const est = (rec.estate || '').trim();
        const phRaw = (rec.phaseRaw || '').trim();
        const phNice = formatPhaseNice(phRaw);

        // Remove parenthesized block/phase annotations like "(D座)", "（第1座）", "(Block D)"
        bld = bld.replace(/[（(]\s*(?:第?\s*(?:\d{1,2}[A-Za-z]?|[A-Za-z]\d?|[一二三四五六七八九十]{1,3})\s*(?:座|棟|幢)|(?:block|blk|tower|twr)\s*[0-9A-Za-z]+)\s*[）)]/gi, ' ').trim();
        // Unwrap parentheses if the entire remaining name is wrapped e.g. "(金寧閣)"
        bld = bld.replace(/^[（(]\s*([^）)]+)\s*[）)]$/, '$1').trim();

        // Remove redundant estate / phase / block prefixes that ALS sometimes repeats inside BuildingName
        if (est && bld.startsWith(est)) bld = bld.slice(est.length).trim();
        if (phRaw && bld.startsWith(phRaw)) bld = bld.slice(phRaw.length).trim();
        if (phNice && bld.startsWith(phNice)) bld = bld.slice(phNice.length).trim();
        bld = bld.replace(/^第?\s*(?:\d{1,2}[A-Za-z]?|[A-Za-z]\d?|[一二三四五六七八九十]{1,3})\s*(?:座|棟|幢)\s*/g, '').trim();
        bld = bld.replace(/^(?:block|blk|tower|twr)\s*(?:\d{1,2}[A-Za-z]?|[A-Za-z]\d?)\s*/i, '').trim();
        bld = bld.replace(/^[\s\-–—/／·、:：]+|[\s\-–—/／·、:：]+$/g, '').trim();

        // Unwrap again if block prefix was followed by "(金寧閣)"
        bld = bld.replace(/^[（(]\s*([^）)]+)\s*[）)]$/, '$1').trim();

        if (!/[\u4e00-\u9fff]{2,}/.test(bld)) return '';
        if (NON_CHINESE_BLOCK_NAME_RE.test(bld)) return '';
        return bld;
      }

      function formatCanonicalName(rec) {
        const est = (rec.estate || '').trim();
        const ph = formatPhaseNice(rec.phaseRaw || '');
        const blk = rec.blockNo ? (rec.blockNo + (rec.blockDesc || '座')) : '';
        const chiName = rec.chineseBlockName !== undefined ? rec.chineseBlockName : extractChineseBlockName(rec);
        const rawBld = (rec.building || '').trim();
        const bld = chiName || (rawBld && rawBld !== blk ? rawBld : '');
        let out = '';
        const append = (part) => {
          if (!part || out.includes(part)) return;
          if (out && /[A-Za-z0-9]$/.test(out) && /^\d/.test(part)) out += ' ';
          out += part;
        };
        if (est) append(est);
        if (ph) append(ph);
        if (blk) append(blk);
        if (bld && bld !== blk) append(bld);
        if (out) return out;
        if (rec.streetShort) return rec.streetShort;
        if (rec.street) return stripHKRegions(rec.street).cleaned || rec.street;
        return '香港建築物';
      }

      function toHalfWidth(s) {
        return String(s).replace(/[\uFF01-\uFF5E]/g, ch => String.fromCharCode(ch.charCodeAt(0) - 0xFEE0)).replace(/\u3000/g, ' ');
      }

      function normalizeAddressDelimiters(str) {
        // Don't touch URLs or direct decimal coordinates
        if (/^https?:\/\//i.test(str) || /geo:/i.test(str) || /^\s*-?\d+\.\d+\s*[,\s，]\s*-?\d+\.\d+\s*$/.test(str)) {
          return str;
        }
        // Normalize glued Saint names like "ST.MARTIN" -> "ST. MARTIN", "ST.BARTHS" -> "ST. BARTHS"
        let pre = String(str).replace(/\b(st)\.(?=[A-Za-z]{3,})/gi, '$1. ');
        // Normalize glued unit abbreviations like "FLT.B3" -> "FLT. B3", "RM.307" -> "RM. 307", "NO.12" -> "NO. 12"
        pre = pre.replace(/\b(flt|flat|unit|rm|apt|no|blk|twr|crt|ph)\.(?=[0-9A-Za-z])/gi, '$1. ');
        // Protect common abbreviations (No., Rm., St., Rd., Ave., Dr., Blk., Bldg., Flat., Flt., Unit., N.T., H.K., Kln.)
        const abbrRe = /\b(no|rm|st|rd|ave|dr|ln|pl|sq|blk|bldg|twr|crt|ph|hse|gdn|gdns|est|ctr|plz|flat|flt|unit|apt|fl|n\.t|h\.k|kln)\./gi;
        const marks = [];
        let s = pre.replace(abbrRe, (m) => {
          const idx = marks.length;
          marks.push(m);
          return `__ABBR${idx}__`;
        });
        // Replace period used as a separator between words/clauses (e.g. "College.RM 307") with ", "
        s = s.replace(/([A-Za-z\u4e00-\u9fff])\.(?=[A-Za-z\u4e00-\u9fff])/g, '$1, ');
        s = s.replace(/\s*\.\s+/g, ', ');
        s = s.replace(/__ABBR(\d+)__/g, (_, i) => marks[Number(i)]);
        return s;
      }

      function extractPrimaryInstitution(input) {
        const s = String(input || '').trim();
        const strippedContextEstates = [];
        // Split on commas or multiple spaces
        const clauses = s.split(/[,，]+/).map(x => x.trim()).filter(Boolean);
        if (clauses.length >= 2) {
          const instClauses = clauses.filter(c => INSTITUTION_EN_RE.test(c) || INSTITUTION_ZH_RE.test(c));
          const nonInstClauses = clauses.filter(c => !(INSTITUTION_EN_RE.test(c) || INSTITUTION_ZH_RE.test(c)));
          const estateClauses = nonInstClauses.filter(c => SURROUNDING_ESTATE_EN_RE.test(c) || SURROUNDING_ESTATE_ZH_RE.test(c));
          if (instClauses.length > 0 && estateClauses.length > 0) {
            estateClauses.forEach(e => strippedContextEstates.push(e));
            return {
              cleaned: instClauses.join(' ').trim(),
              strippedContextEstates,
              isInstitution: true
            };
          }
        }
        // Also handle Chinese without comma: "沙田禾輋邨沙田培英中學" or "禾輋邨沙田培英中學" or "沙田培英中學 禾輋邨"
        const sClean = s.replace(/^[,，\s]+|[,，\s]+$/g, '');
        const zhEstThenInst = sClean.match(/^([\u4e00-\u9fff]{2,10}(?:新邨|邨))\s*([\u4e00-\u9fff]{2,14}(?:中學|小學|學校|幼稚園|幼兒園|書院|學院|大學|醫院|診所|教會|教堂|社區會堂|社區中心|體育館|圖書館|護老院|安老院))$/);
        if (zhEstThenInst) {
          strippedContextEstates.push(zhEstThenInst[1]);
          return { cleaned: zhEstThenInst[2], strippedContextEstates, isInstitution: true };
        }
        const zhInstThenEst = sClean.match(/^([\u4e00-\u9fff]{2,14}(?:中學|小學|學校|幼稚園|幼兒園|書院|學院|大學|醫院|診所|教會|教堂|社區會堂|社區中心|體育館|圖書館|護老院|安老院))\s+([\u4e00-\u9fff]{2,10}(?:新邨|邨))$/);
        if (zhInstThenEst) {
          strippedContextEstates.push(zhInstThenEst[2]);
          return { cleaned: zhInstThenEst[1], strippedContextEstates, isInstitution: true };
        }
        return {
          cleaned: s,
          strippedContextEstates,
          isInstitution: INSTITUTION_EN_RE.test(s) || INSTITUTION_ZH_RE.test(s)
        };
      }

      function parseHKAddress(raw) {
        const original = raw.trim();
        let cleaned = expandEnglishAbbreviations(normalizeAddressDelimiters(toHalfWidth(original)));
        // Strip decorative middle dots between Chinese characters (e.g. "銀湖・天峰七座" -> "銀湖天峰七座", "富豪‧山峯" -> "富豪山峯")
        cleaned = cleaned.replace(/([\u4e00-\u9fff])\s*[・‧·•]\s*([\u4e00-\u9fff])/g, '$1$2');
        const strippedFloorUnits = [];

        const stripPatterns = [
          // English floor/unit e.g. "2/F Flat 3", "Flat 3, 2/F", "FLT.B3, 17/F", "UNIT 9, 10/F", "RM 307, 3/F", "Workshop 5"
          /(?:,?\s*)\b(?:g|ug|lg|m|b\d?|\d{1,3})\s*\/\s*f\b/gi,
          /(?:,?\s*)\b(?:flat|flt|unit|rm|room|suite|apt|shop|workshop|office)\.?\s*[0-9A-Za-z\-]+(?:\s*(?:&|,)\s*(?!(?:block|blk|tower|twr|phase|wing|house|court|garden|estate|no)\b)[0-9A-Za-z\-]{1,4}\b)*/gi,
          // Chinese floor + optional unit e.g. "2樓3室", "15樓A室", "地下2號舖"
          /(?:,?\s*)(?:\d{1,3}|[一二三四五六七八九十百]+|地下|平台|高層|低層|中層|閣樓|地下上層|天台)\s*(?:樓|層)\s*(?:[0-9A-Za-z\-]+\s*(?:室|號室|單位|號舖|舖|號))?/g,
          // Standalone 地下 / 天台 / 閣樓
          /(?:,?\s*)(?:地下|天台|閣樓)\s*(?:[0-9A-Za-z\-]+\s*(?:室|號室|單位|號舖|舖|號))?/g,
          // Trailing unit e.g. "3室", "12A單位", "302室"
          /(?:,?\s*)(?:[0-9A-Za-z\-]+)\s*(?:室|號室|單位|號舖|舖)\s*$/g,
          // Shorthand floor+unit after block/tower/棟 e.g. "3棟 6B", "第3座 12A", "Tower 2 15C"
          /(?<=(?:座|棟|幢|\b(?:block|blk|tower|twr)\s*[0-9A-Za-z]+)\s*,?\s*)\b\d{1,2}[A-Za-z]\b(?=\s*(?:[,，]|$))/gi,
          // Trailing floor shortcut e.g. "12樓"
          /(?:,?\s*)(?:高層|低層|中層)\s*$/g
        ];

        for (const re of stripPatterns) {
          cleaned = cleaned.replace(re, (match) => {
            const m = match.trim().replace(/^,+/, '').trim();
            if (m && !strippedFloorUnits.includes(m)) strippedFloorUnits.push(m);
            return ', ';
          });
        }

        // 1. Standalone institution priority over surrounding housing estate (e.g. Shatin Pui Ying College vs Wo Che Estate)
        const instResult = extractPrimaryInstitution(cleaned);
        cleaned = instResult.cleaned;
        const strippedContextEstates = instResult.strippedContextEstates;
        const isInstitution = instResult.isInstitution;

        // 2. Strip leading/trailing HK regions first so region prefixes (e.g. 沙田石門) are separated cleanly from street names
        const preRegion = stripHKRegions(cleaned);
        cleaned = preRegion.cleaned;
        const strippedRegions = [...preRegion.strippedRegions];

        // 3. Strip street names & street numbers (both Chinese & English), keeping numbered street if building label is generic (e.g. 政府宿舍)
        const streetResult = stripHKStreets(cleaned);
        cleaned = streetResult.cleaned;
        const strippedStreets = streetResult.strippedStreets;
        const strippedGenericLabels = streetResult.strippedGenericLabels || [];
        const streetFallback = streetResult.streetFallback || '';
        const keptStreetAsPrimary = Boolean(streetResult.keptStreetAsPrimary);

        // 4. Clean extra commas/spaces and strip any newly exposed HK region/district names
        cleaned = cleaned.replace(/[,，]+/g, ' ').replace(/\s+/g, ' ').trim();
        const postRegion = stripHKRegions(cleaned);
        cleaned = postRegion.cleaned;
        for (const r of postRegion.strippedRegions) {
          if (!strippedRegions.includes(r)) strippedRegions.push(r);
        }

        // 5. Extract subZone (e.g. Court B), phase & block before English->Chinese translation
        const subZone = extractSubZone(cleaned);
        let phaseNum = extractPhaseNum(cleaned);
        let blockId = extractBlockId(cleaned);
        const rawBlockMatch = cleaned.match(/第?\s*(?:\d{1,2}[A-Za-z]?|[A-Za-z]\d?|[一二三四五六七八九十]{1,3})\s*(?:座|棟|幢)/)
          || cleaned.match(/(?:block|blk|tower|twr)\s*(?:\d{1,2}[A-Za-z]?|[A-Za-z]\d?)\b/i);
        const rawBlockToken = rawBlockMatch ? rawBlockMatch[0].replace(/\s+/g, '') : '';

        // 6. Translate English building/estate/institution/village names to official Chinese
        const tr = translateEnglishAddress(cleaned, blockId, phaseNum, subZone);
        cleaned = tr.cleaned;
        let estateGuess = tr.estateGuess;
        const chineseBlockName = tr.chineseBlockName || '';
        let isVillage = tr.isVillage;
        const translatedFromEn = tr.translatedFromEn;

        // 7. Village house handling (村屋僅保留村名，剝離門牌號／座數)
        if (!isVillage && !isInstitution && !keptStreetAsPrimary) {
          const vh = extractChineseVillageHouse(cleaned);
          if (vh.isVillage) {
            isVillage = true;
            estateGuess = vh.villageName;
            cleaned = vh.villageName;
            blockId = '';
            phaseNum = '';
            if (vh.strippedHouse) strippedStreets.push(vh.strippedHouse);
          }
        } else if (isVillage) {
          // English village house: also strip standalone "No. 18" / "House 8" from note/streets
          const noMatch = original.match(/\b(?:no\.?|house)\s*\d+[A-Za-z]?\b/i);
          if (noMatch && !strippedStreets.includes(noMatch[0])) strippedStreets.push(noMatch[0]);
          blockId = '';
          phaseNum = '';
        }

        // If Chinese estateGuess not yet set, derive it by stripping subZone, phase & block from cleaned
        if (!estateGuess && cleaned && !/[A-Za-z]{3,}/.test(cleaned.replace(/\bcourt\s+[A-Za-z0-9]+\b/gi, ''))) {
          estateGuess = stripBlockToken(cleaned)
            .replace(/\bcourt\s+[A-Za-z0-9]+\b/gi, ' ')
            .replace(/第?\s*(?:\d{1,2}|[一二三四五六七八九十]+|XII|XI|VIII|VII|VI|IV|IX|III|II|I|V|X)\s*期/gi, '')
            .replace(/\s+/g, ' ')
            .trim();
        }

        const strippedParts = [...strippedRegions, ...strippedStreets, ...strippedContextEstates, ...strippedGenericLabels, ...strippedFloorUnits];
        const floorUnitParts = [...strippedFloorUnits, ...strippedGenericLabels];
        const floorUnit = floorUnitParts.join(' ');
        const coreQuery = cleaned || original;

        return {
          original,
          cleaned: cleaned || original,
          coreQuery,
          estateGuess,
          subZone,
          chineseBlockName,
          strippedParts,
          strippedRegions,
          strippedStreets,
          strippedContextEstates,
          strippedGenericLabels,
          strippedFloorUnits,
          streetFallback,
          keptStreetAsPrimary,
          floorUnit,
          phaseNum,
          blockId,
          rawBlockToken,
          translatedFromEn,
          isVillage,
          isInstitution
        };
      }

      // ============================================================
      // 3. Coordinate Math & Smart URL/Coord Parser
      // ============================================================
      const R_EARTH = 6371000;
      const toRad = d => (d * Math.PI) / 180;
      const toDeg = r => (r * 180) / Math.PI;

      function haversineMeters(lat1, lng1, lat2, lng2) {
        const dLat = toRad(lat2 - lat1), dLng = toRad(lng2 - lng1);
        const a = Math.sin(dLat / 2) ** 2 + Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLng / 2) ** 2;
        return 2 * R_EARTH * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
      }

      function formatDMS(lat, lng) {
        const fmt = (val, pos, neg) => {
          const hemi = val >= 0 ? pos : neg, abs = Math.abs(val);
          const d = Math.floor(abs), mFull = (abs - d) * 60, m = Math.floor(mFull);
          const s = ((mFull - m) * 60).toFixed(2);
          return `${d}°${String(m).padStart(2, '0')}'${String(s).padStart(5, '0')}"${hemi}`;
        };
        return `${fmt(lat, 'N', 'S')} ${fmt(lng, 'E', 'W')}`;
      }

      function isHongKongCoords(lat, lng) {
        if (lat < 22.14 || lng < 113.82 || lng > 114.45) return false;
        if (lng < 114.00) return lat <= 22.495;
        if (lng < 114.09) return lat <= 22.518;
        if (lng < 114.17) return lat <= 22.532;
        return lat <= 22.555;
      }

      function inMainlandChinaBox(lat, lng) {
        if (lng < 72.004 || lng > 137.8347 || lat < 0.8293 || lat > 55.8271) return false;
        const isHK = isHongKongCoords(lat, lng);
        const isMO = lat >= 22.10 && lat <= 22.22 && lng >= 113.52 && lng <= 113.60;
        const isTW = lat >= 21.85 && lat <= 25.40 && lng >= 119.90 && lng <= 122.10;
        return !(isHK || isMO || isTW);
      }

      const PI = Math.PI, X_PI = (PI * 3000.0) / 180.0, A_AXIS = 6378245.0, EE = 0.00669342162296594323;
      function tLat(x, y) {
        let r = -100 + 2 * x + 3 * y + 0.2 * y * y + 0.1 * x * y + 0.2 * Math.sqrt(Math.abs(x));
        r += ((20 * Math.sin(6 * x * PI) + 20 * Math.sin(2 * x * PI)) * 2) / 3;
        r += ((20 * Math.sin(y * PI) + 40 * Math.sin((y / 3) * PI)) * 2) / 3;
        r += ((160 * Math.sin((y / 12) * PI) + 320 * Math.sin((y * PI) / 30)) * 2) / 3;
        return r;
      }
      function tLng(x, y) {
        let r = 300 + x + 2 * y + 0.1 * x * x + 0.1 * x * y + 0.1 * Math.sqrt(Math.abs(x));
        r += ((20 * Math.sin(6 * x * PI) + 20 * Math.sin(2 * x * PI)) * 2) / 3;
        r += ((20 * Math.sin(x * PI) + 40 * Math.sin((x / 3) * PI)) * 2) / 3;
        r += ((150 * Math.sin((x / 12) * PI) + 300 * Math.sin((x / 30) * PI)) * 2) / 3;
        return r;
      }
      function wgs84ToGcj02(lat, lng, force) {
        if (!force && !inMainlandChinaBox(lat, lng)) return { lat, lng, converted: false };
        let dLat = tLat(lng - 105, lat - 35), dLng = tLng(lng - 105, lat - 35);
        const radLat = (lat / 180) * PI;
        let magic = Math.sin(radLat); magic = 1 - EE * magic * magic;
        const sm = Math.sqrt(magic);
        dLat = (dLat * 180) / (((A_AXIS * (1 - EE)) / (magic * sm)) * PI);
        dLng = (dLng * 180) / ((A_AXIS / sm) * Math.cos(radLat) * PI);
        return { lat: lat + dLat, lng: lng + dLng, converted: true };
      }
      function gcj02ToBd09(lat, lng) {
        const z = Math.sqrt(lng * lng + lat * lat) + 0.00002 * Math.sin(lat * X_PI);
        const th = Math.atan2(lat, lng) + 0.000003 * Math.cos(lng * X_PI);
        return { lat: z * Math.sin(th) + 0.006, lng: z * Math.cos(th) + 0.0065 };
      }

      const OLC_ALPHA = '23456789CFGHJMPQRVWX';
      const OLC_PAIR_RES = [20, 1, 0.05, 0.0025, 0.000125];
      function encodePlusCode(lat, lng, codeLen = 11) {
        lat = Math.min(90 - 1e-10, Math.max(-90, lat)) + 90;
        let nLng = lng; while (nLng < -180) nLng += 360; while (nLng >= 180) nLng -= 360; nLng += 180;
        let code = '', remLat = lat, remLng = nLng;
        for (let i = 0; i < 5; i++) {
          const res = OLC_PAIR_RES[i];
          const ld = Math.floor(remLat / res), gd = Math.floor(remLng / res);
          remLat -= ld * res; remLng -= gd * res;
          code += OLC_ALPHA[Math.min(19, ld)] + OLC_ALPHA[Math.min(19, gd)];
          if (i === 3) code += '+';
        }
        if (codeLen > 10) {
          const row = Math.min(4, Math.floor(remLat / (OLC_PAIR_RES[4] / 5)));
          const col = Math.min(3, Math.floor(remLng / (OLC_PAIR_RES[4] / 4)));
          code += OLC_ALPHA[row * 4 + col];
        }
        return code;
      }

      function parseDirectCoordOrUrl(text) {
        let m = text.match(/!3d(-?\d+\.\d+)!4d(-?\d+\.\d+)/);
        if (m) return { lat: parseFloat(m[1]), lng: parseFloat(m[2]), label: 'Google Maps 網址精確座標' };
        m = text.match(/[?&](?:q|query|destination|ll|center)=(-?\d+\.\d+)(?:,|%2C)\s*(-?\d+\.\d+)/i);
        if (m) return { lat: parseFloat(m[1]), lng: parseFloat(m[2]), label: 'Google Maps 網址座標' };
        m = text.match(/@(-?\d+\.\d+),(-?\d+\.\d+)/);
        if (m) return { lat: parseFloat(m[1]), lng: parseFloat(m[2]), label: 'Google Maps 中心點' };
        m = text.match(/geo:\s*(-?\d+\.\d+)\s*,\s*(-?\d+\.\d+)/i);
        if (m) return { lat: parseFloat(m[1]), lng: parseFloat(m[2]), label: 'geo: URI 座標' };
        m = text.match(/^\s*(-?\d{1,2}\.\d{3,})\s*[,\s，]\s*(-?\d{1,3}\.\d{3,})\s*$/);
        if (m) return { lat: parseFloat(m[1]), lng: parseFloat(m[2]), label: '直接座標輸入' };
        return null;
      }

      // ============================================================
      // 4. HK Gov ALS API Resolver + Anti-Drift Re-Ranker
      // ============================================================
      function normalizeALSItem(item) {
        const prem = item?.Address?.PremisesAddress;
        if (!prem) return null;
        const c = prem.ChiPremisesAddress || {};
        const e = prem.EngPremisesAddress || {};
        const g = prem.GeospatialInformation || {};
        const lat = parseFloat(g.Latitude), lng = parseFloat(g.Longitude);
        if (!Number.isFinite(lat) || !Number.isFinite(lng)) return null;

        const est = (c.ChiEstate && c.ChiEstate.EstateName) || '';
        const phRaw = (c.ChiEstate && c.ChiEstate.ChiPhase && c.ChiEstate.ChiPhase.PhaseName) || '';
        const blkObj = c.ChiBlock || {};
        const building = (c.BuildingName || '').trim();
        let blockNo = (blkObj.BlockNo || '').trim();
        if (!blockNo && building) {
          blockNo = extractBlockId(building);
        }
        const blockDesc = (blkObj.BlockDescriptor || '座').trim();
        const st = c.ChiStreet || {};
        const num = st.BuildingNoFrom ? (st.BuildingNoFrom + (st.BuildingNoTo ? `-${st.BuildingNoTo}` : '') + '號') : '';
        const streetShort = `${st.StreetName || ''}${num}`.trim();
        const street = `${c.Region || ''}${st.LocationName || (c.ChiDistrict?.DcDistrict || '')}${streetShort}`;

        const engParts = [
          e.EngEstate?.EstateName,
          e.EngEstate?.EngPhase?.PhaseName,
          e.EngBlock?.BlockNo ? `${e.EngBlock.BlockDescriptor || 'Block'} ${e.EngBlock.BlockNo}` : '',
          e.BuildingName
        ].filter(Boolean);

        const chineseBlockName = extractChineseBlockName({ estate: est, phaseRaw: phRaw, blockNo, blockDesc, building });

        return {
          estate: est,
          phaseRaw: phRaw,
          phaseNum: extractPhaseNum(phRaw),
          blockNo,
          blockDesc,
          building,
          chineseBlockName,
          streetShort,
          canonical: formatCanonicalName({ estate: est, phaseRaw: phRaw, blockNo, blockDesc, building, chineseBlockName, streetShort, street }),
          eng: engParts.join(' '),
          street: street.trim(),
          lat,
          lng,
          e: g.Easting || '',
          n: g.Northing || '',
          geo: prem.GeoAddress || '',
          alsScore: Number(item?.ValidationInformation?.Score || 0),
          source: 'HK Gov ALS 即時'
        };
      }

      function computeSupplementedChineseName(rec, parsed) {
        const blkId = parsed?.blockId || normalizeBlockToken(rec.blockNo);
        const chiName = rec.chineseBlockName !== undefined ? rec.chineseBlockName : extractChineseBlockName(rec);
        if (!chiName) return '';
        if (!isNumericOrEnglishBlock(blkId)) return '';
        const orig = String(parsed?.original || '');
        if (orig && orig.includes(chiName)) return '';
        return chiName;
      }

      function scoreCandidate(rec, parsed) {
        let score = rec.alsScore || 50;
        const chiName = rec.chineseBlockName !== undefined ? rec.chineseBlockName : extractChineseBlockName(rec);
        let flags = { phaseExact: false, blockExact: false, phaseMismatch: false, blockMismatch: false, chineseNameSupplemented: false };

        if (parsed.blockId) {
          const recBlk = normalizeBlockToken(rec.blockNo);
          if (recBlk && recBlk === parsed.blockId) {
            score += 65; flags.blockExact = true;
            // When user provides a numeric/English block, prefer candidate with official Chinese block name
            if (chiName) score += 15;
          } else if (recBlk) {
            score -= 55; flags.blockMismatch = true;
          } else {
            score -= 20;
          }
        }
        if (parsed.phaseNum) {
          const recPh = rec.phaseNum || extractPhaseNum(rec.phaseRaw);
          if (recPh && recPh === parsed.phaseNum) {
            score += 50; flags.phaseExact = true;
          } else if (recPh) {
            score -= 45; flags.phaseMismatch = true;
          }
        }
        const hay = `${rec.estate} ${rec.building} ${rec.street} ${(rec.aliases || []).join(' ')}`.toLowerCase();
        if (rec.estate && parsed.coreQuery.includes(rec.estate)) score += 35;
        if (rec.building && parsed.coreQuery.includes(rec.building)) score += 30;
        // Use stripped regions purely as a gentle tie-breaker for identically named buildings across districts
        for (const reg of (parsed.strippedRegions || [])) {
          const rLow = reg.toLowerCase();
          const mapped = (REGION_TO_ALS_HINT[reg] || '').toLowerCase();
          if (hay.includes(rLow) || (mapped && hay.includes(mapped))) {
            score += 6;
            break;
          }
        }
        if (rec.streetShort && parsed.cleaned.includes(rec.streetShort.slice(0, 2))) score += 4;

        const supplementedChineseName = computeSupplementedChineseName({ ...rec, chineseBlockName: chiName }, parsed);
        if (supplementedChineseName) flags.chineseNameSupplemented = true;

        return { ...rec, chineseBlockName: chiName, supplementedChineseName, rankScore: score, flags };
      }

      function searchOfflineVerified(parsed) {
        const q = parsed.cleaned.toLowerCase();
        const hits = [];
        for (const rawRec of VERIFIED_BUILDINGS) {
          const chineseBlockName = extractChineseBlockName(rawRec);
          const canonical = formatCanonicalName({ ...rawRec, chineseBlockName });
          const estHit = rawRec.estate && q.includes(rawRec.estate.toLowerCase());
          const bldHit = rawRec.building && q.includes(rawRec.building.toLowerCase());
          const engHit = rawRec.eng && q.includes(rawRec.estate.toLowerCase());
          const aliasHit = (rawRec.aliases || []).some(a => a.length >= 2 && q.includes(a.toLowerCase()) && (estHit || bldHit));
          if (estHit || bldHit || engHit || aliasHit) {
            hits.push({
              ...rawRec,
              chineseBlockName,
              canonical,
              alsScore: (estHit ? 50 : 0) + (bldHit ? 35 : 0),
              source: '內建政府驗證庫'
            });
          }
        }
        const scored = hits.map(r => scoreCandidate(r, parsed)).sort((a, b) => b.rankScore - a.rankScore);
        if (scored.length > 0) {
          if (parsed.blockId && scored[0].flags.blockMismatch) return [];
          if (parsed.phaseNum && scored[0].flags.phaseMismatch) return [];
        }
        return scored;
      }

      async function resolveHKAddress(rawInput, onProgress) {
        const localParsed = parseHKAddress(rawInput);

        // First check if user pasted a direct URL or coordinates
        const direct = parseDirectCoordOrUrl(rawInput);
        if (direct) {
          return {
            parsed: localParsed,
            best: {
              canonical: direct.label,
              eng: '',
              street: `${direct.lat.toFixed(6)}, ${direct.lng.toFixed(6)}`,
              lat: direct.lat,
              lng: direct.lng,
              e: '', n: '', geo: '',
              estate: '', phaseRaw: '', phaseNum: '', blockNo: '', building: '',
              chineseBlockName: '', supplementedChineseName: '',
              flags: { phaseExact: false, blockExact: false, chineseNameSupplemented: false },
              source: '座標／網址直接解析'
            },
            siblings: [],
            others: [],
            mode: 'direct'
          };
        }

        // Step 1: Optional Gemini AI smart analysis (handles arbitrary irregular HK buildings, typos, English, villages, quarters)
        let parsed = localParsed;
        const geminiKey = getSavedGeminiKey();
        let aiResult = null;
        if (geminiKey) {
          if (onProgress) onProgress('① Gemini AI 分析地址中...');
          aiResult = await analyzeAddressWithAI(rawInput, localParsed, geminiKey);
          if (aiResult && aiResult.primaryName) {
            parsed = mergeAIAnalysisIntoParsed(localParsed, aiResult);
          }
        }

        // Step 2: Query live HK Government ALS API (free, official, CORS: *) for ground-truth coordinates & official street
        if (onProgress) onProgress(geminiKey ? '② 查詢香港政府 ALS 基準座標...' : '查詢香港政府 ALS...');
        let allItems = [];
        let usedSource = 'live';
        let alsBlocked = false;
        try {
          const ctrl = new AbortController();
          const timer = setTimeout(() => ctrl.abort(), 6500);
          const url = `https://www.als.gov.hk/lookup?q=${encodeURIComponent(parsed.coreQuery)}&n=30`;
          const res = await fetch(url, { headers: { Accept: 'application/json' }, signal: ctrl.signal });
          clearTimeout(timer);
          if (!res.ok) throw new Error('ALS HTTP ' + res.status);
          const data = await res.json();
          const rawList = data?.SuggestedAddress || [];
          allItems = rawList.map(normalizeALSItem).filter(Boolean);

          // If user gave a numeric/English block and first pass didn't find that exact block (or lacked its Chinese name),
          // also query estate/phase without block token to pull all blocks and match its official Chinese building name
          if (parsed.blockId) {
            const firstRanked = allItems.map(r => scoreCandidate(r, parsed));
            const exactHits = firstRanked.filter(r => r.flags.blockExact);
            const needEstatePass = exactHits.length === 0 || !exactHits.some(r => r.chineseBlockName);
            const estateOnly = stripBlockToken(parsed.coreQuery);
            if (needEstatePass && estateOnly && estateOnly !== parsed.coreQuery) {
              const resEst = await fetch(`https://www.als.gov.hk/lookup?q=${encodeURIComponent(estateOnly)}&n=50`, { headers: { Accept: 'application/json' } });
              if (resEst.ok) {
                const dEst = await resEst.json();
                const extra = (dEst?.SuggestedAddress || []).map(normalizeALSItem).filter(Boolean);
                allItems = [...allItems, ...extra];
              }
            }
          }

          // If primary query returned nothing and we have a streetFallback (e.g. 樂楓徑6號 / 安平街6號), query ALS by street number!
          if (allItems.length === 0 && parsed.streetFallback && parsed.streetFallback !== parsed.coreQuery) {
            const resSt = await fetch(`https://www.als.gov.hk/lookup?q=${encodeURIComponent(parsed.streetFallback)}&n=20`, { headers: { Accept: 'application/json' } });
            if (resSt.ok) {
              const dSt = await resSt.json();
              allItems = (dSt?.SuggestedAddress || []).map(normalizeALSItem).filter(Boolean);
            }
          }

          // If still empty and we had a stripped region, retry once with last region for coordinate lookup only
          if (allItems.length === 0 && parsed.strippedRegions.length > 0) {
            const withRegion = `${parsed.strippedRegions[parsed.strippedRegions.length - 1]}${parsed.coreQuery}`;
            const res2 = await fetch(`https://www.als.gov.hk/lookup?q=${encodeURIComponent(withRegion)}&n=30`, { headers: { Accept: 'application/json' } });
            if (res2.ok) {
              const d2 = await res2.json();
              allItems = (d2?.SuggestedAddress || []).map(normalizeALSItem).filter(Boolean);
            }
          }
        } catch (err) {
          usedSource = 'offline';
          alsBlocked = true;
        }

        // Deduplicate by geo / canonical+coord, preferring records that carry an official Chinese block name
        const dedupMap = new Map();
        for (const it of allItems) {
          const k = it.geo || `${it.canonical}|${it.lat.toFixed(5)}|${it.lng.toFixed(5)}`;
          const prev = dedupMap.get(k);
          if (!prev) {
            dedupMap.set(k, it);
          } else if (it.chineseBlockName && !prev.chineseBlockName) {
            dedupMap.set(k, it);
          } else if (Boolean(it.chineseBlockName) === Boolean(prev.chineseBlockName) && it.alsScore > prev.alsScore) {
            dedupMap.set(k, it);
          }
        }

        let ranked = [...dedupMap.values()].map(r => scoreCandidate(r, parsed)).sort((a, b) => b.rankScore - a.rankScore);

        // Fallback to verified offline database if ALS unreachable (e.g. sandboxed preview) or empty
        if (ranked.length === 0) {
          ranked = searchOfflineVerified(parsed);
          usedSource = ranked.length ? 'offline' : (alsBlocked ? 'blocked' : 'none');
        }

        if (ranked.length === 0) {
          return { parsed, best: null, siblings: [], others: [], mode: usedSource, alsBlocked, aiResult };
        }

        let best = ranked[0];
        // If best matched a numeric/English block without a Chinese name, check if another record for the exact same block has one
        if (best.blockNo && !best.chineseBlockName) {
          const bestBlk = normalizeBlockToken(best.blockNo);
          const richer = ranked.find(r =>
            r !== best &&
            r.chineseBlockName &&
            (!best.estate || !r.estate || r.estate === best.estate) &&
            normalizeBlockToken(r.blockNo) === bestBlk &&
            (r.phaseNum === best.phaseNum || !best.phaseNum || !r.phaseNum)
          );
          if (richer) {
            const merged = {
              ...best,
              building: richer.building || best.building,
              chineseBlockName: richer.chineseBlockName
            };
            merged.canonical = formatCanonicalName(merged);
            const supp = computeSupplementedChineseName(merged, parsed);
            merged.supplementedChineseName = supp;
            merged.flags = { ...best.flags, chineseNameSupplemented: Boolean(supp) };
            best = merged;
          }
        }

        // Step 3: Verify building/block variants + street fallback against Google Maps BEFORE showing final result!
        if (onProgress) onProgress(getSavedGmapsKey() ? '③ Google Maps 導航實測（防飄移・防廣告）...' : '③ 校驗座數譯名與街號後備...');
        best = await verifyBlockVariants(best, parsed);
        if (aiResult) {
          best.source = best.source.includes('AI') ? best.source : `AI＋${best.source}`;
        }

        // Collect sibling blocks from same estate + phase for anti-drift visual check
        const siblings = ranked
          .filter(r => best.estate && r.estate === best.estate && (r.phaseNum === best.phaseNum && r.phaseRaw === best.phaseRaw) && r.blockNo)
          .sort((a, b) => a.blockNo.localeCompare(b.blockNo, undefined, { numeric: true }));

        const sibSet = new Set(siblings.map(s => s.canonical + '|' + s.lat));
        const others = ranked.filter(r => !sibSet.has(r.canonical + '|' + r.lat) && r.canonical !== best.canonical).slice(0, 6);

        return { parsed, best, siblings, others, mode: usedSource, alsBlocked, aiResult };
      }

      // ============================================================
      // 4B. Gemini AI Address Analyzer + Google Maps Verification Engine
      //     ① Gemini AI extracts Chinese name, variants & street fallback
      //     ② Google Maps Places checks navigability, zero drift & zero ads
      //     ③ Auto-falls back to street+number (e.g. 樂楓徑6號) if building fails
      // ============================================================
      const GMAPS_KEY_STORAGE = 'hk_antidrift_gmaps_api_key_v1';
      const GEMINI_KEY_STORAGE = 'hk_antidrift_gemini_api_key_v1';
      const GEMINI_MODEL_STORAGE = 'hk_antidrift_gemini_model_v1';
      const AI_PROVIDER_STORAGE = 'hk_antidrift_ai_provider_v1';
      const AI_CUSTOM_URL_STORAGE = 'hk_antidrift_ai_custom_url_v1';

      const AI_PROVIDERS = {
        vertex_express: {
          name: 'Vertex AI Express',
          kind: 'gemini',
          keyLabel: 'Vertex AI Express API Key（香港免 VPN 直連 Gemini，免費試用 90 日）',
          placeholder: 'AQ.Ab8RN6... 或 AIza...',
          models: [
            { id: 'gemini-2.5-flash', label: 'gemini-2.5-flash（快速・推薦）' },
            { id: 'gemini-2.5-pro', label: 'gemini-2.5-pro（精準）' }
          ],
          buildUrl: (model, key) => `https://aiplatform.googleapis.com/v1/publishers/google/models/${encodeURIComponent(model)}:generateContent?key=${encodeURIComponent(key)}`
        },
        deepseek: {
          name: 'DeepSeek',
          kind: 'openai',
          keyLabel: 'DeepSeek API Key（香港免 VPN・platform.deepseek.com）',
          placeholder: 'sk-...',
          endpoint: 'https://api.deepseek.com/chat/completions',
          models: [
            { id: 'deepseek-chat', label: 'deepseek-chat（快速・推薦）' },
            { id: 'deepseek-reasoner', label: 'deepseek-reasoner（深度推理）' }
          ]
        },
        qwen_intl: {
          name: '阿里雲 Qwen',
          kind: 'openai',
          keyLabel: '阿里雲 Model Studio API Key（香港免 VPN・國際版）',
          placeholder: 'sk-...',
          endpoint: 'https://dashscope-intl.aliyuncs.com/compatible-mode/v1/chat/completions',
          models: [
            { id: 'qwen-plus', label: 'qwen-plus（平衡・推薦）' },
            { id: 'qwen-turbo', label: 'qwen-turbo（極速）' },
            { id: 'qwen-max', label: 'qwen-max（精準）' }
          ]
        },
        gemini_studio: {
          name: 'Google AI Studio',
          kind: 'gemini',
          keyLabel: 'Google AI Studio API Key（香港需開 VPN 先用到）',
          placeholder: 'AIza...',
          models: [
            { id: 'gemini-2.5-flash', label: 'gemini-2.5-flash（快速）' },
            { id: 'gemini-2.5-pro', label: 'gemini-2.5-pro（精準）' }
          ],
          buildUrl: (model, key) => `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent?key=${encodeURIComponent(key)}`
        },
        custom_openai: {
          name: '自訂 OpenAI 相容',
          kind: 'openai',
          keyLabel: '自訂 API Key（如 OpenRouter 或自建中轉站）',
          placeholder: 'sk-...',
          endpoint: '',
          models: []
        }
      };

      function getSavedGmapsKey() { try { return (localStorage.getItem(GMAPS_KEY_STORAGE) || '').trim(); } catch (_) { return ''; } }
      function saveGmapsKey(k) { try { if (k) localStorage.setItem(GMAPS_KEY_STORAGE, k); else localStorage.removeItem(GMAPS_KEY_STORAGE); } catch (_) {} }
      function getSavedGeminiKey() { try { return (localStorage.getItem(GEMINI_KEY_STORAGE) || '').trim(); } catch (_) { return ''; } }
      function saveGeminiKey(k) { try { if (k) localStorage.setItem(GEMINI_KEY_STORAGE, k); else localStorage.removeItem(GEMINI_KEY_STORAGE); } catch (_) {} }
      function getSavedAiProvider() {
        try {
          const p = (localStorage.getItem(AI_PROVIDER_STORAGE) || 'vertex_express').trim();
          return AI_PROVIDERS[p] ? p : 'vertex_express';
        } catch (_) { return 'vertex_express'; }
      }
      function saveAiProvider(p) { try { if (p && AI_PROVIDERS[p]) localStorage.setItem(AI_PROVIDER_STORAGE, p); } catch (_) {} }
      function getSavedGeminiModel() {
        try {
          const m = (localStorage.getItem(GEMINI_MODEL_STORAGE) || '').trim();
          if (m) return m;
          const prov = AI_PROVIDERS[getSavedAiProvider()];
          return prov?.models?.[0]?.id || 'gemini-2.5-flash';
        } catch (_) { return 'gemini-2.5-flash'; }
      }
      function saveGeminiModel(m) { try { if (m) localStorage.setItem(GEMINI_MODEL_STORAGE, m); } catch (_) {} }
      function getSavedCustomAiUrl() { try { return (localStorage.getItem(AI_CUSTOM_URL_STORAGE) || '').trim(); } catch (_) { return ''; } }
      function saveCustomAiUrl(u) { try { if (u) localStorage.setItem(AI_CUSTOM_URL_STORAGE, u); else localStorage.removeItem(AI_CUSTOM_URL_STORAGE); } catch (_) {} }

      const AI_SYSTEM_PROMPT = `你是香港派送與 Google Maps 防飄移地址專家。請把用戶輸入的原始香港地址（中文、英文、混合、錯別字、簡寫均可）解析為最精準、在 Google Maps 香港可以直接導航且不會彈出廣告或飄移的繁體中文候選清單。

必須嚴格遵守以下香港規則：
1. 地區名（沙田、大圍、上水、粉嶺、火炭、九龍灣、新界、Sha Tin、Tai Wai 等）、街名門牌、樓層室號一律不應留在最終屋苑大廈名中（但若地區名是正式專名一部分，例如「沙田第一城」「沙田培英中學」「上水中心」「粉嶺名都」「火炭工業中心」，必須保留）。
2. 英文屋苑／大廈／學校／村屋必須轉譯為香港官方繁體中文（如 NEW TRADE PLAZA -> 新貿中心、CITY ONE -> 沙田第一城、Shatin Pui Ying College -> 沙田培英中學、Pai Tau Village -> 排頭村）。
3. 若數字或英文座數有對應中文座名（如金獅花園二期D座 -> 金獅花園二期D座金寧閣），請補足中文座名。
4. 獨立機構／學校／醫院／教堂若位於公共屋邨內（如 Shatin Pui Ying College, Wo Che Estate），只保留機構名（沙田培英中學），刪去外圍屋邨。
5. 村屋一律只保留村名（如新塘村、排頭村），去掉門牌號與樓層。
6. 若建築名稱只是非唯一泛稱（如「政府宿舍」「公務員宿舍」「員工宿舍」「唐樓」「貨倉」「地盤」），不可單獨用該泛稱搜尋，必須改用唯一的「街名＋門牌號」（如「樂楓徑6號」），並將泛稱移入 floorUnitNote。
7. 商貿／工業大廈（如「新貿中心B座」）在 Google Maps 加座數易彈出廣告，候選清單請把去座數的「新貿中心」排前面。
8. 數字座數屋苑（如「溱岸8號第一座」「沙田第一城12座」），請按 Google Maps 香港實際索引習慣排最準的寫法在第一位。
9. 若原始地址含街道門牌（例如「樂楓徑6號」「安平街6號」），無論如何都必須在 streetFallback 填入清洗後（無地區名）的中文街名門牌，並放在 candidates 最後作為導航失敗時的自動後備。

只輸出純 JSON，不要 markdown 標記，格式如下：
{
  "primaryName": "最推薦的最終繁體中文搜尋名稱",
  "estateName": "主體屋苑／大廈／機構名（不含座數，純街號可留空）",
  "phase": "期數如二期，無則空字串",
  "blockNo": "座數代碼如1、12、D，無或需刪座數則空字串",
  "chineseBlockName": "座數中文名如金寧閣，無則空字串",
  "streetFallback": "純中文門牌街名如樂楓徑6號，無則空字串",
  "floorUnitNote": "被剝離的樓層、單位或泛稱備註如17樓A室 政府宿舍",
  "addressType": "residential | commercial | institution | village | street_only",
  "candidates": [
    { "query": "候選1", "style": "ai_primary", "label": "短標籤" }
  ],
  "reason": "一句繁體中文說明為何這樣提取"
}`;

      function parseAIJsonPayload(rawText, modelLabel) {
        if (!rawText) return null;
        const jsonText = rawText.replace(/^```json\s*|\s*```$/g, '').trim();
        const parsedAI = JSON.parse(jsonText);
        if (!parsedAI || typeof parsedAI.primaryName !== 'string' || !parsedAI.primaryName.trim()) return null;
        return {
          primaryName: parsedAI.primaryName.trim(),
          estateName: String(parsedAI.estateName || '').trim(),
          phase: String(parsedAI.phase || '').trim(),
          blockNo: normalizeBlockToken(parsedAI.blockNo || ''),
          chineseBlockName: String(parsedAI.chineseBlockName || '').trim(),
          streetFallback: String(parsedAI.streetFallback || '').trim(),
          floorUnitNote: String(parsedAI.floorUnitNote || '').trim(),
          addressType: String(parsedAI.addressType || '').trim(),
          candidates: Array.isArray(parsedAI.candidates) ? parsedAI.candidates.filter(c => c && c.query).slice(0, 6) : [],
          reason: String(parsedAI.reason || '').trim(),
          model: modelLabel
        };
      }

      async function analyzeAddressWithAI(rawInput, localParsed, apiKey) {
        if (!apiKey) return null;
        const provKey = getSavedAiProvider();
        const prov = AI_PROVIDERS[provKey] || AI_PROVIDERS.vertex_express;
        const model = getSavedGeminiModel() || prov.models?.[0]?.id || 'gemini-2.5-flash';
        const userMsg = `原始香港地址：${rawInput}\n本機初步提取參考：${localParsed.cleaned}${localParsed.streetFallback ? `\n偵測到門牌街名：${localParsed.streetFallback}` : ''}`;

        const ctrl = new AbortController();
        const timer = setTimeout(() => ctrl.abort(), 9500);
        try {
          if (prov.kind === 'gemini') {
            const payload = JSON.stringify({
              systemInstruction: { parts: [{ text: AI_SYSTEM_PROMPT }] },
              contents: [{ role: 'user', parts: [{ text: userMsg }] }],
              generationConfig: { temperature: 0.1, responseMimeType: 'application/json' }
            });
            const primaryUrl = prov.buildUrl(model, apiKey);
            let res = await fetch(primaryUrl, {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              signal: ctrl.signal,
              body: payload
            });
            // Auto-fallback between Vertex Express & AI Studio if user pasted the other Google key
            if (!res.ok) {
              const altProv = provKey === 'vertex_express' ? AI_PROVIDERS.gemini_studio : AI_PROVIDERS.vertex_express;
              res = await fetch(altProv.buildUrl(model, apiKey), {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                signal: ctrl.signal,
                body: payload
              });
            }
            if (!res.ok) return null;
            const data = await res.json();
            const txt = data?.candidates?.[0]?.content?.parts?.[0]?.text || '';
            return parseAIJsonPayload(txt, `${prov.name} / ${model}`);
          } else {
            const endpoint = provKey === 'custom_openai' ? getSavedCustomAiUrl() : prov.endpoint;
            if (!endpoint) return null;
            const res = await fetch(endpoint, {
              method: 'POST',
              headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${apiKey}`
              },
              signal: ctrl.signal,
              body: JSON.stringify({
                model,
                temperature: 0.1,
                response_format: { type: 'json_object' },
                messages: [
                  { role: 'system', content: AI_SYSTEM_PROMPT },
                  { role: 'user', content: userMsg }
                ]
              })
            });
            if (!res.ok) return null;
            const data = await res.json();
            const txt = data?.choices?.[0]?.message?.content || '';
            return parseAIJsonPayload(txt, `${prov.name} / ${model}`);
          }
        } catch (_) {
          return null;
        } finally {
          clearTimeout(timer);
        }
      }

      function mergeAIAnalysisIntoParsed(localParsed, ai) {
        const merged = { ...localParsed, aiAnalysis: ai };
        merged.cleaned = ai.primaryName || localParsed.cleaned;
        merged.coreQuery = ai.primaryName || localParsed.coreQuery;
        if (ai.estateName) merged.estateGuess = ai.estateName;
        if (ai.streetFallback) merged.streetFallback = ai.streetFallback;
        if (ai.floorUnitNote) merged.floorUnit = ai.floorUnitNote;
        if (ai.addressType === 'village') {
          merged.isVillage = true;
          merged.blockId = '';
          merged.phaseNum = '';
        } else if (ai.addressType === 'street_only') {
          merged.keptStreetAsPrimary = true;
          merged.blockId = '';
        } else {
          if (ai.blockNo) merged.blockId = ai.blockNo;
          if (ai.phase) merged.phaseNum = extractPhaseNum(ai.phase) || merged.phaseNum;
        }
        if (ai.addressType === 'institution') merged.isInstitution = true;
        return merged;
      }

      function numToChinese(n) {
        const num = parseInt(n, 10);
        if (!Number.isFinite(num) || num <= 0) return '';
        if (num <= 20) return CN_DIGITS[num];
        if (num < 100) {
          const tens = Math.floor(num / 10), ones = num % 10;
          return `${CN_DIGITS[tens]}十${ones ? CN_DIGITS[ones] : ''}`;
        }
        return String(num);
      }

      // Verified non-drifting Google Maps block-naming styles for common HK estates & commercial/industrial buildings
      // style: 'di_cn' (第一座), 'di_num' (第1座), 'num' (1座), 'letter_chi' (D座金寧閣), 'letter' (P座), 'no_block' (刪去座數防彈廣告)
      const GMAPS_VERIFIED_BLOCK_STYLE = {
        '溱岸8號': { style: 'di_cn', driftStyles: ['num', 'cn'], note: 'Google Maps 以「第一座／第二座」索引，裸數字「1座」易飄移至屋苑中心並彈出廣告搜尋頁' },
        '名城': { style: 'di_num', driftStyles: ['num', 'cn'], note: 'Google Maps 以「第1座」格式索引，避免裸數字飄移' },
        '沙田第一城': { style: 'num', driftStyles: ['di_num', 'di_cn', 'cn'], note: 'Google Maps 直接以「沙田第一城12座」索引（不加「第」字），加「第」字反而會飄移' },
        '銀湖天峰': { style: 'num', driftStyles: ['di_num', 'di_cn', 'cn'], note: 'Google Maps 實際索引為「銀湖天峰7座」（無中點、阿拉伯數字、無「第」字）' },
        '愉景新城': { style: 'di_num', driftStyles: ['cn'], note: 'Google Maps 以「第8座」格式索引' },
        '駿景園': { style: 'di_num', driftStyles: ['num', 'cn'], note: 'Google Maps 以「第7座」格式索引' },
        '牽晴間': { style: 'di_num', driftStyles: ['num', 'cn'], note: 'Google Maps 以「第5座」格式索引' },
        '銀禧花園': { style: 'di_num', driftStyles: ['num', 'cn'], note: 'Google Maps 以「第3座」格式索引' },
        '御龍山': { style: 'di_num', driftStyles: ['num', 'cn'], note: 'Google Maps 以「第9座」格式索引' },
        '海日灣': { style: 'di_num', driftStyles: ['cn'], note: '已保留雙層 Court＋座數結構；如 Google Maps 搜尋單座飄移，亦可點「海日灣（屋苑主入口）」直達' },
        '富豪山峯': { style: 'no_block', driftStyles: ['num', 'di_num', 'cn', 'di_cn'], note: 'Google Maps 僅索引「富豪山峯」屋苑主入口（九肚山麗坪路23號），加座數會搵唔到或飄移，已自動改用「富豪山峯」' },
        '金獅花園': { style: 'letter_chi', driftStyles: [], note: '帶中文座名（如 D座金寧閣）可直達大廈卡片不飄移' },
        '德福花園': { style: 'letter', driftStyles: [], note: '英文座數直接鎖定座數位置' },
        // Commercial / Industrial complexes where adding Block A/B pops up Google Maps Ads
        '新貿中心': { style: 'no_block', driftStyles: ['letter', 'di_letter', 'num', 'di_num'], note: 'Google Maps 搜尋「新貿中心B座」會彈出廣告，已自動刪去座數改為「新貿中心」' },
        '沙田工業中心': { style: 'no_block', driftStyles: ['letter', 'di_letter', 'num', 'di_num'], note: 'Google Maps 僅索引大廈主體，已自動刪去座數避免彈出廣告' },
        '火炭工業中心': { style: 'no_block', driftStyles: ['letter', 'di_letter', 'num', 'di_num'], note: 'Google Maps 僅索引大廈主體，已自動刪去座數避免彈出廣告' },
        '華樂工業中心': { style: 'no_block', driftStyles: ['letter', 'di_letter', 'num', 'di_num'], note: 'Google Maps 僅索引大廈主體，已自動刪去座數避免彈出廣告' },
        '金豪工業大廈': { style: 'no_block', driftStyles: ['letter', 'di_letter', 'num', 'di_num'], note: 'Google Maps 僅索引大廈主體，已自動刪去座數避免彈出廣告' },
        '世紀工業中心': { style: 'no_block', driftStyles: ['letter', 'di_letter', 'num', 'di_num'], note: 'Google Maps 僅索引大廈主體，已自動刪去座數避免彈出廣告' },
        '環球工業中心': { style: 'no_block', driftStyles: ['letter', 'di_letter', 'num', 'di_num'], note: 'Google Maps 僅索引大廈主體，已自動刪去座數避免彈出廣告' },
        '都會廣場': { style: 'no_block', driftStyles: ['letter', 'di_letter', 'num', 'di_num'], note: 'Google Maps 僅索引大廈主體，已自動刪去座數避免彈出廣告' },
        '京瑞廣場': { style: 'no_block', driftStyles: ['letter', 'di_letter', 'num', 'di_num'], note: 'Google Maps 僅索引大廈主體，已自動刪去座數避免彈出廣告' },
        '企業廣場': { style: 'no_block', driftStyles: ['letter', 'di_letter', 'num', 'di_num'], note: 'Google Maps 僅索引大廈主體，已自動刪去座數避免彈出廣告' },
        '億京中心': { style: 'no_block', driftStyles: ['letter', 'di_letter', 'num', 'di_num'], note: 'Google Maps 僅索引大廈主體，已自動刪去座數避免彈出廣告' },
        '新城市中央廣場': { style: 'no_block', driftStyles: ['letter', 'di_letter', 'num', 'di_num'], note: 'Google Maps 僅索引大廈主體，已自動刪去座數避免彈出廣告' }
      };

      const COMMERCIAL_INDUSTRIAL_NO_BLOCK_RE = /(?:工業中心|工業大廈|工廈|工廠大廈|商貿中心|貿易中心|商業中心|商業大廈|貿易廣場|新貿中心)$/;

      function isCommercialNoBlockBuilding(estateName) {
        if (!estateName) return false;
        const rule = GMAPS_VERIFIED_BLOCK_STYLE[estateName];
        if (rule) return rule.style === 'no_block';
        return COMMERCIAL_INDUSTRIAL_NO_BLOCK_RE.test(estateName);
      }

      function generateBlockVariants(rec, parsed) {
        const est = (rec.estate || '').trim();
        const subZone = (rec.subZone || parsed?.subZone || '').trim();
        const ph = formatPhaseNice(rec.phaseRaw || '');
        const blkRaw = normalizeBlockToken(rec.blockNo);
        const desc = (rec.blockDesc || '座').trim() || '座';
        const chiName = rec.chineseBlockName !== undefined ? rec.chineseBlockName : extractChineseBlockName(rec);
        const rawBld = (rec.building || '').trim();
        const suffix = chiName || (rawBld && rawBld !== (blkRaw + desc) ? rawBld : '');
        const base = `${est}${subZone ? ' ' + subZone : ''}${ph}`.replace(/\s+/g, ' ').trim();
        const streetFb = (parsed?.streetFallback || rec.streetShort || '').trim();
        const ai = parsed?.aiAnalysis || null;

        const variants = [];
        const pushVar = (style, blockLabel, customQuery, kind = 'building') => {
          const sep = (base && /[A-Za-z0-9]$/.test(base) && !/^\s/.test(blockLabel)) ? ' ' : '';
          const query = (customQuery || `${base}${sep}${blockLabel}${suffix}`).trim();
          if (!query || variants.some(v => v.query === query)) return;
          variants.push({ style, blockLabel: blockLabel || query, query, kind, status: 'pending', driftMeters: null, placeId: '', matchedName: '', lat: null, lng: null, rejectReason: '' });
        };

        // Case A: Generic building label replaced by street number (e.g. 政府宿舍 -> 樂楓徑6號)
        if (parsed?.keptStreetAsPrimary && streetFb) {
          pushVar('street_fallback', `${streetFb}（門牌街號）`, streetFb, 'street');
          for (const g of (parsed.strippedGenericLabels || [])) {
            pushVar('generic_rejected', `${g}（泛稱）`, g, 'generic');
          }
          return variants;
        }

        // Case B: AI supplied custom candidate queries
        if (ai && Array.isArray(ai.candidates) && ai.candidates.length > 0) {
          for (const c of ai.candidates) {
            const q = String(c.query || '').trim();
            if (!q) continue;
            const isSt = (c.style === 'street_fallback' || c.kind === 'street' || q === streetFb);
            pushVar(isSt ? 'street_fallback' : (c.style || 'ai_candidate'), c.label || q, q, isSt ? 'street' : 'building');
          }
        }

        // Case C: Standard block variants when estate + blockNo exist
        if (base && blkRaw) {
          if (isCommercialNoBlockBuilding(est)) {
            pushVar('no_block', `${base}（刪座數）`, base, 'no_block');
          }
          if (/^\d+$/.test(blkRaw)) {
            const numStr = String(parseInt(blkRaw, 10));
            const cnStr = numToChinese(numStr);
            pushVar('di_cn', cnStr ? `第${cnStr}${desc}` : `第${numStr}${desc}`, null, 'block');
            pushVar('di_num', `第${numStr}${desc}`, null, 'block');
            pushVar('num', `${numStr}${desc}`, null, 'block');
            if (cnStr) pushVar('cn', `${cnStr}${desc}`, null, 'block');
          } else if (/^[A-Z]\d?$/.test(blkRaw)) {
            pushVar(chiName ? 'letter_chi' : 'letter', `${blkRaw}${desc}`, null, 'block');
            pushVar('di_letter', `第${blkRaw}${desc}`, null, 'block');
          }
          if (subZone && est) {
            pushVar('estate_main', `${est}（屋苑主入口）`, est, 'building');
          }
          // Include no-block building fallback for Google Maps live ad-check if not already added
          if (getSavedGmapsKey() && !variants.some(v => v.query === base)) {
            pushVar('no_block', `${base}（主體）`, base, 'no_block');
          }
        } else if (rec.canonical) {
          pushVar('primary', rec.canonical, rec.canonical, 'building');
        }

        // Always append numbered street fallback (e.g. 樂楓徑6號 / 安平街6號) as safety net for Google Maps live verification
        if (streetFb && !parsed?.isVillage && !variants.some(v => v.query === streetFb)) {
          pushVar('street_fallback', `${streetFb}（街號後備）`, streetFb, 'street');
        }
        return variants;
      }

      let gmapsSdkPromise = null;
      let gmapsSdkKeyLoaded = '';
      function loadGooglePlacesSDK(apiKey) {
        if (!apiKey) return Promise.resolve(null);
        if (window.google?.maps?.places && gmapsSdkKeyLoaded === apiKey) return Promise.resolve(window.google.maps);
        if (gmapsSdkPromise && gmapsSdkKeyLoaded === apiKey) return gmapsSdkPromise;
        gmapsSdkKeyLoaded = apiKey;
        gmapsSdkPromise = new Promise((resolve) => {
          const cbName = '__hkNavGmapsInit_' + Date.now();
          const timer = setTimeout(() => resolve(null), 6000);
          window[cbName] = () => { clearTimeout(timer); delete window[cbName]; resolve(window.google?.maps || null); };
          const s = document.createElement('script');
          s.src = `https://maps.googleapis.com/maps/api/js?key=${encodeURIComponent(apiKey)}&libraries=places&language=zh-HK&region=HK&callback=${cbName}`;
          s.async = true;
          s.onerror = () => { clearTimeout(timer); resolve(null); };
          document.head.appendChild(s);
        });
        return gmapsSdkPromise;
      }

      function nameMatchesBlock(returnedName, blockNo, chineseBlockName) {
        if (!returnedName) return false;
        if (chineseBlockName && returnedName.includes(chineseBlockName)) return true;
        const blk = normalizeBlockToken(blockNo);
        if (!blk) return true;
        if (/^\d+$/.test(blk)) {
          const cn = numToChinese(blk);
          const pats = [`第${blk}座`, `${blk}座`, `Block ${blk}`, `Tower ${blk}`, `Blk ${blk}`];
          if (cn) pats.push(`第${cn}座`, `${cn}座`);
          return pats.some(p => returnedName.toLowerCase().includes(p.toLowerCase()));
        }
        return new RegExp(`(?:第?\\s*${blk}\\s*座|(?:block|tower|blk)\\s*${blk}\\b)`, 'i').test(returnedName);
      }

      // Reject random shop / business ad results when searching for a building or street address
      const SHOP_AD_TYPES = new Set([
        'store', 'restaurant', 'cafe', 'food', 'bakery', 'bar', 'beauty_salon', 'hair_care',
        'clothing_store', 'electronics_store', 'furniture_store', 'real_estate_agency',
        'lawyer', 'accounting', 'insurance_agency', 'dentist', 'doctor', 'gym', 'spa', 'travel_agency'
      ]);
      const VALID_PLACE_TYPES = new Set([
        'premise', 'subpremise', 'street_address', 'route', 'school', 'secondary_school', 'primary_school',
        'university', 'hospital', 'church', 'place_of_worship', 'local_government_office', 'neighborhood', 'sublocality'
      ]);

      function evaluateGooglePlaceResult(v, top, rec) {
        const hasRef = Number.isFinite(rec.lat) && Number.isFinite(rec.lng);
        const glat = typeof top.geometry?.location?.lat === 'function' ? top.geometry.location.lat() : top.geometry?.location?.lat;
        const glng = typeof top.geometry?.location?.lng === 'function' ? top.geometry.location.lng() : top.geometry?.location?.lng;
        const drift = (hasRef && Number.isFinite(glat) && Number.isFinite(glng))
          ? Math.round(haversineMeters(rec.lat, rec.lng, glat, glng))
          : null;
        const types = Array.isArray(top.types) ? top.types : [];
        const hasValidBuildingType = types.some(t => VALID_PLACE_TYPES.has(t));
        const looksLikeRandomShop = !hasValidBuildingType && types.some(t => SHOP_AD_TYPES.has(t));
        const topName = String(top.name || '');

        if (v.kind === 'generic') {
          return { ok: false, drift, glat, glng, reason: '非唯一泛稱' };
        }
        if (looksLikeRandomShop && !topName.includes(rec.estate || '__NO__')) {
          return { ok: false, drift, glat, glng, reason: '彈出商戶／廣告' };
        }
        if (v.kind === 'street') {
          const ok = Boolean(top.place_id) && (drift === null || drift <= 70);
          return { ok, drift, glat, glng, reason: ok ? '' : '街號座標偏移' };
        }
        if (v.kind === 'block') {
          const isBlockLevel = nameMatchesBlock(topName, rec.blockNo, rec.chineseBlockName);
          const ok = isBlockLevel && (drift === null || drift <= 50);
          return { ok, drift, glat, glng, reason: !isBlockLevel ? '飄移至屋苑中心／彈廣告' : (ok ? '' : `飄移 ${drift}m`) };
        }
        // no_block / building / institution / village
        const maxDrift = 75;
        const ok = Boolean(top.place_id) && (drift === null || drift <= maxDrift);
        return { ok, drift, glat, glng, reason: ok ? '' : `飄移 ${drift}m` };
      }

      async function verifyWithGooglePlacesNew(variants, rec, apiKey) {
        const hasRef = Number.isFinite(rec.lat) && Number.isFinite(rec.lng);
        let anyOkHttp = false;
        const tested = await Promise.all(variants.map(async (v) => {
          if (v.kind === 'generic') {
            return { ...v, status: 'drift', rejectReason: '非唯一泛稱' };
          }
          try {
            const body = {
              textQuery: v.query,
              regionCode: 'HK',
              languageCode: 'zh-HK',
              maxResultCount: 3
            };
            if (hasRef) {
              body.locationBias = { circle: { center: { latitude: rec.lat, longitude: rec.lng }, radius: 450 } };
            }
            const res = await fetch('https://places.googleapis.com/v1/places:searchText', {
              method: 'POST',
              headers: {
                'Content-Type': 'application/json',
                'X-Goog-Api-Key': apiKey,
                'X-Goog-FieldMask': 'places.id,places.displayName,places.formattedAddress,places.location,places.types'
              },
              body: JSON.stringify(body)
            });
            if (!res.ok) return null;
            anyOkHttp = true;
            const data = await res.json();
            const topRaw = data?.places?.[0];
            if (!topRaw) {
              return { ...v, status: 'drift', driftMeters: null, placeId: '', matchedName: '', rejectReason: '搵唔到精確地點' };
            }
            const top = {
              place_id: topRaw.id || '',
              name: topRaw.displayName?.text || '',
              formatted_address: topRaw.formattedAddress || '',
              types: topRaw.types || [],
              geometry: { location: { lat: topRaw.location?.latitude, lng: topRaw.location?.longitude } }
            };
            const ev = evaluateGooglePlaceResult(v, top, rec);
            return {
              ...v,
              status: ev.ok ? 'verified' : 'drift',
              driftMeters: ev.drift,
              placeId: ev.ok ? top.place_id : '',
              matchedName: top.name,
              lat: Number.isFinite(ev.glat) ? ev.glat : null,
              lng: Number.isFinite(ev.glng) ? ev.glng : null,
              rejectReason: ev.reason
            };
          } catch (_) {
            return null;
          }
        }));
        if (!anyOkHttp || tested.some(x => x === null)) return null;
        return tested;
      }

      async function verifyWithGooglePlaces(variants, rec, apiKey) {
        // 1. Prefer Places API (New) REST endpoint (enabled by default on new GCP projects!)
        const newRes = await verifyWithGooglePlacesNew(variants, rec, apiKey);
        if (newRes) return newRes;

        // 2. Fallback to legacy Maps JS PlacesService
        const gmaps = await loadGooglePlacesSDK(apiKey);
        if (!gmaps?.places) return null;
        const div = document.createElement('div');
        const service = new gmaps.places.PlacesService(div);
        const hasRef = Number.isFinite(rec.lat) && Number.isFinite(rec.lng);

        const tested = await Promise.all(variants.map(v => new Promise((resolve) => {
          if (v.kind === 'generic') {
            resolve({ ...v, status: 'drift', rejectReason: '非唯一泛稱' });
            return;
          }
          const req = {
            query: v.query,
            fields: ['place_id', 'name', 'geometry', 'types', 'formatted_address']
          };
          if (hasRef) {
            req.locationBias = { center: { lat: rec.lat, lng: rec.lng }, radius: 450 };
          }
          service.findPlaceFromQuery(req, (results, status) => {
            if (status === gmaps.places.PlacesServiceStatus.OK && results && results.length > 0) {
              const top = results[0];
              const ev = evaluateGooglePlaceResult(v, top, rec);
              resolve({
                ...v,
                status: ev.ok ? 'verified' : 'drift',
                driftMeters: ev.drift,
                placeId: ev.ok ? (top.place_id || '') : '',
                matchedName: top.name || '',
                lat: Number.isFinite(ev.glat) ? ev.glat : null,
                lng: Number.isFinite(ev.glng) ? ev.glng : null,
                rejectReason: ev.reason
              });
            } else {
              resolve({ ...v, status: 'drift', driftMeters: null, placeId: '', matchedName: '', rejectReason: '搵唔到精確地點' });
            }
          });
        })));
        return tested;
      }

      async function verifyWithNominatim(variants, rec) {
        if (!Number.isFinite(rec.lat) || !Number.isFinite(rec.lng)) return null;
        const ctrl = new AbortController();
        const timer = setTimeout(() => ctrl.abort(), 3500);
        try {
          const tested = await Promise.all(variants.map(async (v) => {
            if (v.kind === 'generic') return { ...v, status: 'drift', rejectReason: '非唯一泛稱' };
            const url = `https://nominatim.openstreetmap.org/search?format=jsonv2&countrycodes=hk&limit=3&accept-language=zh-HK&q=${encodeURIComponent(v.query)}`;
            const res = await fetch(url, { signal: ctrl.signal });
            if (!res.ok) return { ...v, status: 'unverified' };
            const arr = await res.json();
            if (!Array.isArray(arr) || arr.length === 0) return { ...v, status: 'drift', driftMeters: null, matchedName: '' };
            let bestHit = null, bestDist = Infinity;
            for (const item of arr) {
              const d = Math.round(haversineMeters(rec.lat, rec.lng, parseFloat(item.lat), parseFloat(item.lon)));
              if (d < bestDist) { bestDist = d; bestHit = item; }
            }
            const mName = bestHit?.name || bestHit?.display_name?.split(',')[0] || '';
            const isBlock = v.kind === 'block' ? nameMatchesBlock(mName, rec.blockNo, rec.chineseBlockName) : true;
            return {
              ...v,
              status: (isBlock && bestDist <= 50) ? 'verified' : (bestDist <= 35 ? 'approx' : 'drift'),
              driftMeters: bestDist,
              matchedName: mName
            };
          }));
          return tested;
        } catch (_) {
          return null;
        } finally {
          clearTimeout(timer);
        }
      }

      function pickWinningVariant(audited, allowStreetFallback) {
        const verifiedAll = audited.filter(v => v.status === 'verified');
        // Prefer verified non-street building/block first unless street is explicitly primary or all buildings failed!
        const nonStreetWinners = verifiedAll.filter(v => v.kind !== 'street');
        const streetWinners = verifiedAll.filter(v => v.kind === 'street');

        let pool = nonStreetWinners.length > 0 ? nonStreetWinners : (allowStreetFallback ? streetWinners : []);
        const fellBackToStreet = nonStreetWinners.length === 0 && streetWinners.length > 0 && audited.some(v => v.kind !== 'street');

        if (pool.length > 1) {
          pool = pool.slice().sort((a, b) => {
            if (Boolean(b.placeId) !== Boolean(a.placeId)) return b.placeId ? 1 : -1;
            const da = a.driftMeters ?? 999, db = b.driftMeters ?? 999;
            return da - db;
          });
        }
        return { chosen: pool[0] || audited[0], fellBackToStreet };
      }

      async function fetchGoogleAutocompletePredictions(query, apiKey) {
        if (!apiKey || !query) return [];
        // 1. Prefer Places API (New) Autocomplete REST endpoint
        try {
          const res = await fetch('https://places.googleapis.com/v1/places:autocomplete', {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              'X-Goog-Api-Key': apiKey
            },
            body: JSON.stringify({
              input: query,
              includedRegionCodes: ['hk'],
              languageCode: 'zh-HK'
            })
          });
          if (res.ok) {
            const data = await res.json();
            const sugs = Array.isArray(data?.suggestions) ? data.suggestions : [];
            const mapped = sugs.map(s => s.placePrediction).filter(Boolean).slice(0, 4).map(p => {
              const types = Array.isArray(p.types) ? p.types : [];
              const hasValid = types.some(t => VALID_PLACE_TYPES.has(t));
              const isShopAd = !hasValid && types.some(t => SHOP_AD_TYPES.has(t));
              return {
                mainText: p.structuredFormat?.mainText?.text || p.text?.text || '',
                secondaryText: p.structuredFormat?.secondaryText?.text || '',
                description: p.text?.text || '',
                placeId: p.placeId || '',
                types,
                isShopAd
              };
            });
            if (mapped.length > 0) return mapped;
          }
        } catch (_) {}

        // 2. Fallback to legacy Maps JS AutocompleteService
        const gmaps = await loadGooglePlacesSDK(apiKey);
        if (!gmaps?.places?.AutocompleteService) return [];
        const ac = new gmaps.places.AutocompleteService();
        return new Promise((resolve) => {
          ac.getPlacePredictions({
            input: query,
            componentRestrictions: { country: 'hk' },
            language: 'zh-HK'
          }, (preds, status) => {
            if (status !== gmaps.places.PlacesServiceStatus.OK || !Array.isArray(preds)) {
              resolve([]);
              return;
            }
            resolve(preds.slice(0, 4).map(p => {
              const types = Array.isArray(p.types) ? p.types : [];
              const hasValid = types.some(t => VALID_PLACE_TYPES.has(t));
              const isShopAd = !hasValid && types.some(t => SHOP_AD_TYPES.has(t));
              return {
                mainText: p.structured_formatting?.main_text || p.description || '',
                secondaryText: p.structured_formatting?.secondary_text || '',
                description: p.description || '',
                placeId: p.place_id || '',
                types,
                isShopAd
              };
            }));
          });
        });
      }

      async function resolvePlaceDetailsById(placeId, apiKey) {
        if (!apiKey || !placeId) return null;
        // 1. Prefer Places API (New) Details REST endpoint
        try {
          const res = await fetch(`https://places.googleapis.com/v1/places/${encodeURIComponent(placeId)}?languageCode=zh-HK`, {
            method: 'GET',
            headers: {
              'X-Goog-Api-Key': apiKey,
              'X-Goog-FieldMask': 'id,displayName,formattedAddress,location,types'
            }
          });
          if (res.ok) {
            const p = await res.json();
            const lat = p?.location?.latitude;
            const lng = p?.location?.longitude;
            return {
              placeId: p?.id || placeId,
              name: p?.displayName?.text || '',
              address: p?.formattedAddress || '',
              lat: Number.isFinite(lat) ? lat : null,
              lng: Number.isFinite(lng) ? lng : null
            };
          }
        } catch (_) {}

        // 2. Fallback to legacy Maps JS PlacesService
        const gmaps = await loadGooglePlacesSDK(apiKey);
        if (!gmaps?.places?.PlacesService) return null;
        const div = document.createElement('div');
        const svc = new gmaps.places.PlacesService(div);
        return new Promise((resolve) => {
          svc.getDetails({
            placeId,
            fields: ['place_id', 'name', 'geometry', 'formatted_address', 'types']
          }, (place, status) => {
            if (status === gmaps.places.PlacesServiceStatus.OK && place) {
              const lat = typeof place.geometry?.location?.lat === 'function' ? place.geometry.location.lat() : place.geometry?.location?.lat;
              const lng = typeof place.geometry?.location?.lng === 'function' ? place.geometry.location.lng() : place.geometry?.location?.lng;
              resolve({
                placeId: place.place_id || placeId,
                name: place.name || '',
                address: place.formatted_address || '',
                lat: Number.isFinite(lat) ? lat : null,
                lng: Number.isFinite(lng) ? lng : null
              });
            } else {
              resolve(null);
            }
          });
        });
      }

      async function verifyBlockVariants(best, parsed) {
        if (!best) return best;
        const variants = generateBlockVariants(best, parsed);
        if (variants.length === 0) return best;

        let audited = null;
        let auditSource = '';
        let auditNote = '';
        let fellBackToStreet = false;
        let gmapsPredictions = [];
        let gmapsVerifiedMain = '';
        let gmapsVerifiedSub = '';
        const ai = parsed?.aiAnalysis || null;

        // 1. Live Google Maps Places + Autocomplete verification if user configured a Google Maps API Key
        const apiKey = getSavedGmapsKey();
        if (apiKey) {
          const [gRes, acPreds] = await Promise.all([
            verifyWithGooglePlaces(variants, best, apiKey),
            fetchGoogleAutocompletePredictions(variants[0]?.query || best.canonical, apiKey)
          ]);
          gmapsPredictions = acPreds || [];
          const cleanAc = gmapsPredictions.filter(p => !p.isShopAd && p.placeId);

          if (gRes && gRes.some(v => v.status === 'verified')) {
            audited = gRes;
            const pick = pickWinningVariant(audited, true);
            fellBackToStreet = pick.fellBackToStreet;
            // If Google Autocomplete returned a cleaner exact Place entry (e.g. 銀湖天峰7座), surface its real title & subtitle!
            const matchingAc = cleanAc.find(p => p.placeId === pick.chosen.placeId) || cleanAc[0] || null;
            if (matchingAc) {
              gmapsVerifiedMain = matchingAc.mainText;
              gmapsVerifiedSub = matchingAc.secondaryText;
            }
            auditSource = ai ? 'Gemini AI＋Google Maps 實時鎖定' : 'Google Maps 實時鎖定';
            auditNote = fellBackToStreet
              ? `大廈名在 Google Maps 無法精準導航或易彈出廣告，已自動改用門牌街號「${pick.chosen.query}」（已鎖定 Place ID）。`
              : `已確認 Google Maps 真實地點「${gmapsVerifiedMain || pick.chosen.query}」（具 Place ID，直開零飄移、無廣告）。${ai?.reason ? ` AI：${ai.reason}` : ''}`;
          } else if (cleanAc.length > 0) {
            // Direct Google Autocomplete fallback (mirrors tapping the top Google Maps dropdown result!)
            const topAc = cleanAc[0];
            const det = await resolvePlaceDetailsById(topAc.placeId, apiKey);
            gmapsVerifiedMain = topAc.mainText;
            gmapsVerifiedSub = topAc.secondaryText;
            audited = [
              {
                style: 'gmaps_autocomplete',
                blockLabel: topAc.mainText,
                query: topAc.mainText,
                kind: 'building',
                status: 'verified',
                driftMeters: null,
                placeId: topAc.placeId,
                matchedName: det?.name || topAc.mainText,
                lat: det?.lat ?? null,
                lng: det?.lng ?? null,
                rejectReason: ''
              },
              ...variants.map(v => ({ ...v, status: v.kind === 'street' ? 'standby' : 'unverified' }))
            ];
            auditSource = 'Google Maps 下拉建議即時鎖定';
            auditNote = `已於 Google Maps 下拉建議鎖定真實地點「${topAc.mainText}」（${topAc.secondaryText || '香港'}），直開零飄移。`;
          }
        }

        // 2. Generic building -> street fallback (works immediately offline too, e.g. 政府宿舍, 樂楓徑6號 -> 樂楓徑6號)
        if (!audited && parsed?.keptStreetAsPrimary && parsed?.streetFallback) {
          audited = variants.map(v => ({
            ...v,
            status: v.kind === 'street' ? 'verified' : 'drift',
            rejectReason: v.kind === 'street' ? '' : '非唯一泛稱'
          }));
          fellBackToStreet = true;
          auditSource = ai ? 'Gemini AI＋街號自動後備' : '非唯一泛稱自動改用街號';
          const genList = (parsed.strippedGenericLabels || []).join('、');
          auditNote = `「${genList || '原建築名'}」屬全港重複泛稱，直接搜尋必飄移或彈廣告；已自動改用唯一門牌街號「${parsed.streetFallback}」。`;
        }

        // 3. Built-in Google Maps verified registry + AI guidance + optional Nominatim cross-check
        const regRule = GMAPS_VERIFIED_BLOCK_STYLE[best.estate] || null;
        const autoNoBlock = !regRule && isCommercialNoBlockBuilding(best.estate);
        if (!audited) {
          const nomRes = await verifyWithNominatim(variants, best);
          const userRawBlk = parsed?.rawBlockToken || '';
          const userStyle = userRawBlk.startsWith('第')
            ? (/\d/.test(userRawBlk) ? 'di_num' : 'di_cn')
            : (/\d/.test(userRawBlk) ? 'num' : (/^[一二三四五六七八九十]+座$/.test(userRawBlk) ? 'cn' : ''));

          const preferredStyle = ai
            ? (variants[0]?.style || 'ai_primary')
            : regRule
              ? regRule.style
              : autoNoBlock
                ? 'no_block'
                : (best.chineseBlockName
                    ? (variants[0]?.style || 'di_num')
                    : (userStyle === 'di_cn' || userStyle === 'di_num' ? userStyle : 'di_num'));

          audited = variants.map((v, idx) => {
            const nom = nomRes ? nomRes[idx] : null;
            if (v.kind === 'street') {
              return { ...v, status: 'standby', driftMeters: nom ? nom.driftMeters : null, matchedName: nom ? nom.matchedName : '' };
            }
            const isPreferred = v.style === preferredStyle;
            const isKnownDrift = regRule
              ? regRule.driftStyles.includes(v.style)
              : autoNoBlock
                ? (v.style !== 'no_block')
                : (v.kind === 'block' && (v.style === 'num' || v.style === 'cn'));
            let status = 'unverified';
            if (isPreferred) status = 'verified';
            else if (nom && nom.status === 'verified' && !isKnownDrift) status = 'verified';
            else if (isKnownDrift) status = 'drift';
            else if (nom && nom.status === 'drift') status = 'drift';
            return {
              ...v,
              status,
              driftMeters: nom ? nom.driftMeters : null,
              matchedName: nom ? nom.matchedName : ''
            };
          });

          if (ai) {
            auditSource = `Gemini AI (${ai.model})`;
            auditNote = `${ai.reason || '已由 AI 智能識別地址'}（設定 Google Maps API Key 可再加即時 Places 實測與自動降級街號）`;
          } else if (regRule) {
            auditSource = nomRes ? 'Google Maps 譯名庫＋即時校驗' : 'Google Maps 譯名庫校驗';
            auditNote = regRule.note + '（開啟 Google Maps 時已預設座標鎖定／Place 直達，杜絕廣告彈窗）';
          } else if (autoNoBlock) {
            auditSource = '商貿／工廈防廣告規則';
            auditNote = `Google Maps 通常僅索引「${best.estate}」主體，加座數易彈出廣告，已自動刪去座數改為「${best.estate}」。`;
          } else if (nomRes && nomRes.some(x => x.status === 'verified')) {
            auditSource = '即時地圖座標校驗';
            auditNote = '已對比各座數譯名與政府座標距離，自動選用不飄移譯名（設定 AI／Google Maps API Key 可啟用全自動實測與街號降級）。';
          } else {
            auditSource = '本機防飄移規則';
            auditNote = '已套用本機防飄移規則；如遇冷門樓盤，點右上角「AI 驗證」填入 Gemini 與 Google Maps API Key 即可自動實測並降級街號。';
          }
        }

        const pick = pickWinningVariant(audited, true);
        const chosen = pick.chosen;
        fellBackToStreet = fellBackToStreet || pick.fellBackToStreet;

        const outLat = Number.isFinite(best.lat) ? best.lat : (Number.isFinite(chosen.lat) ? chosen.lat : null);
        const outLng = Number.isFinite(best.lng) ? best.lng : (Number.isFinite(chosen.lng) ? chosen.lng : null);

        const hasOutCoords = Number.isFinite(outLat) && Number.isFinite(outLng);
        const nextFlags = { ...(best.flags || {}), textOnly: !hasOutCoords };
        return {
          ...best,
          lat: outLat,
          lng: outLng,
          baseLat: Number.isFinite(best.baseLat) ? best.baseLat : outLat,
          baseLng: Number.isFinite(best.baseLng) ? best.baseLng : outLng,
          canonical: gmapsVerifiedMain || chosen.query,
          gmapsPlaceId: chosen.placeId || '',
          gmapsVerifiedMain,
          gmapsVerifiedSub,
          gmapsPredictions,
          fellBackToStreet,
          flags: nextFlags,
          variantAudit: {
            source: auditSource,
            note: auditNote,
            chosenQuery: gmapsVerifiedMain || chosen.query,
            variants: audited
          }
        };
      }

      // ============================================================
      // 4.5 Auto-Learning Rules Engine (100% Ground-Truth User Corrections)
      //     Shared via localStorage across hk-navigator & 領航者 (moses328.github.io)
      // ============================================================
      const LEARNED_RULES_STORAGE = 'hk_nav_learned_rules_v1';

      function loadLearnedRules() {
        try {
          const raw = localStorage.getItem(LEARNED_RULES_STORAGE);
          if (!raw) return { version: 1, exact: {}, estates: {} };
          const parsed = JSON.parse(raw);
          if (parsed && typeof parsed === 'object') {
            return {
              version: 1,
              exact: (parsed.exact && typeof parsed.exact === 'object') ? parsed.exact : {},
              estates: (parsed.estates && typeof parsed.estates === 'object') ? parsed.estates : {}
            };
          }
        } catch (_) {}
        return { version: 1, exact: {}, estates: {} };
      }

      function saveLearnedRules(store) {
        try {
          localStorage.setItem(LEARNED_RULES_STORAGE, JSON.stringify(store));
          return true;
        } catch (_) {
          return false;
        }
      }

      function normalizeRuleToken(str) {
        return toHalfWidth(String(str || ''))
          .toLowerCase()
          .replace(/[\s,，。、;；:：()（）\[\]【】"'·‧・\-_/.]+/g, '')
          .trim();
      }

      function buildExactBuildingKey(rawAddr, parsed) {
        const p = parsed || parseHKAddress(rawAddr);
        if (!p) return normalizeRuleToken(rawAddr);
        const core = p.cleaned || p.coreQuery || rawAddr;
        const base = normalizeRuleToken(core);
        if (base) return base;
        return normalizeRuleToken(rawAddr);
      }

      function extractEstateRuleKeys(rawAddr, parsed) {
        const p = parsed || parseHKAddress(rawAddr);
        const keys = new Set();
        const addKey = (val) => {
          const k = normalizeRuleToken(val);
          if (k && k.length >= 2 && !/^\d+$/.test(k)) keys.add(k);
        };
        if (p) {
          if (p.estateGuess) addKey(p.estateGuess);
          if (p.cleaned) {
            const noBlk = stripBlockToken(p.cleaned).replace(/(?:第?\s*[0-9一二三四五六七八九十A-Za-z]+\s*[期座棟幢]).*$/, '').trim();
            if (noBlk && noBlk.length >= 2) addKey(noBlk);
          }
        }
        // Also extract distinct English/Chinese estate segments from rawAddr (e.g. "AQUA AVENUE", "SIERRA SEA")
        const segs = normalizeAddressDelimiters(String(rawAddr || ''))
          .split(/[,，\n]+/)
          .map(s => s.trim())
          .filter(Boolean);
        for (const seg of segs) {
          // Skip floor/unit, pure block/tower, pure road+number, pure district
          if (/^(?:flat|flt|rm|room|unit|apt|suite|shop|no\.?)\b/i.test(seg)) continue;
          if (/^(?:g\/f|ug\/f|lg\/f|\d+\/f|\d+樓|地下)/i.test(seg)) continue;
          if (/^(?:block|blk|tower|twr|court|crt|phase|ph|house|hse)\s*[a-z0-9\-]+$/i.test(seg)) continue;
          if (/\b(?:road|rd|street|st|avenue|ave|lane|path|drive|dr|way)\b/i.test(seg) && /\d/.test(seg)) continue;
          const cleanedSeg = stripHKRegions(seg).cleaned || seg;
          if (!cleanedSeg || cleanedSeg.length < 3) continue;
          if (/^(?:hong kong|new territories|kowloon|nt|hk)$/i.test(cleanedSeg.trim())) continue;
          // Ignore pure generic labels
          if (isGenericBuildingName(cleanedSeg.trim())) continue;
          addKey(cleanedSeg);
        }
        return Array.from(keys);
      }

      function detectBlockStyleFromCorrection(corrected, rawBlockId) {
        const c = String(corrected || '').trim();
        if (!c) return { targetEstate: '', blockStyle: 'keep' };
        if (!rawBlockId) {
          return { targetEstate: c, blockStyle: 'keep' };
        }
        // Check letter + Chinese block name (e.g. 金獅花園二期D座金寧閣) -> exact block rule only
        const mLetterChi = c.match(/^(.+?)\s*第?([A-Za-z])\s*座([\u4e00-\u9fff]{2,5}(?:閣|樓|軒|台|臺|居|苑|堂|廈))$/);
        if (mLetterChi) {
          return { targetEstate: mLetterChi[1].trim(), blockStyle: 'letter_chi' };
        }
        // Check 第 + Chinese numeral + 座 (e.g. 溱岸8號第一座)
        const mDiCn = c.match(/^(.+?)\s*第([一二三四五六七八九十兩]{1,3})\s*座$/);
        if (mDiCn) {
          return { targetEstate: mDiCn[1].trim(), blockStyle: 'di_cn' };
        }
        // Check 第 + Arabic numeral + 座 (e.g. 名城第1座 / 海日灣 Court B 第2座)
        const mDiNum = c.match(/^(.+?)\s*第(\d{1,3})\s*座$/);
        if (mDiNum) {
          return { targetEstate: mDiNum[1].trim(), blockStyle: 'di_num' };
        }
        // Check Arabic numeral + 座 (e.g. 沙田第一城12座)
        const mNum = c.match(/^(.+?)\s*(\d{1,3})\s*座$/);
        if (mNum) {
          return { targetEstate: mNum[1].trim(), blockStyle: 'num' };
        }
        // Check Chinese numeral + 座 (e.g. 銀湖天峰七座)
        const mCn = c.match(/^(.+?)\s*([一二三四五六七八九十兩]{1,3})\s*座$/);
        if (mCn) {
          return { targetEstate: mCn[1].trim(), blockStyle: 'cn' };
        }
        // Check Letter + 座 (e.g. 德福花園P座)
        const mLetter = c.match(/^(.+?)\s*([A-Za-z])\s*座$/);
        if (mLetter) {
          return { targetEstate: mLetter[1].trim(), blockStyle: 'letter' };
        }
        // Raw had a blockId, but user's 100% correction intentionally dropped the block (e.g. 富豪山峯 / 新貿中心 / GO PARK 2)
        return { targetEstate: c, blockStyle: 'no_block' };
      }

      function formatWithLearnedStyle(targetEstate, blockId, blockStyle) {
        const est = String(targetEstate || '').trim();
        if (!est) return '';
        if (!blockId || blockStyle === 'no_block' || blockStyle === 'keep' || blockStyle === 'letter_chi') {
          return est;
        }
        const num = parseInt(String(blockId), 10);
        const isNum = Number.isFinite(num) && /^\d+$/.test(String(blockId));
        if (blockStyle === 'di_cn' && isNum) return `${est}第${numToChinese(num)}座`;
        if (blockStyle === 'di_num') return `${est}第${blockId}座`;
        if (blockStyle === 'num') return `${est}${blockId}座`;
        if (blockStyle === 'cn' && isNum) return `${est}${numToChinese(num)}座`;
        if (blockStyle === 'letter') return `${est}${String(blockId).toUpperCase()}座`;
        return `${est}${blockId}座`;
      }

      function learnCorrection(rawAddr, correctedTarget, meta = {}) {
        const raw = String(rawAddr || '').trim();
        const target = String(correctedTarget || '').trim();
        if (!raw || !target) return { learned: false };

        const parsed = parseHKAddress(raw);
        const store = loadLearnedRules();
        const nowIso = new Date().toISOString();

        // 1. Always save exact floor/unit-stripped building rule (100% highest priority)
        const exactKey = buildExactBuildingKey(raw, parsed);
        if (exactKey) {
          store.exact[exactKey] = {
            target,
            lat: Number.isFinite(meta.lat) ? meta.lat : null,
            lng: Number.isFinite(meta.lng) ? meta.lng : null,
            place_id: meta.place_id || '',
            rawExample: raw,
            updatedAt: nowIso
          };
        }

        // 2. Generalize into an estate-level rule (so other blocks/floors of the same estate benefit automatically!)
        const styleInfo = detectBlockStyleFromCorrection(target, parsed ? parsed.blockId : '');
        const estateKeys = extractEstateRuleKeys(raw, parsed);
        const savedEstateKeys = [];
        if (styleInfo.targetEstate && styleInfo.blockStyle !== 'letter_chi' && estateKeys.length > 0) {
          // Only save estate rule when it's not a pure street-only generic building
          if (!(parsed && parsed.keptStreetAsPrimary)) {
            for (const ek of estateKeys) {
              // Avoid overly short generic keys
              if (ek.length < 2) continue;
              store.estates[ek] = {
                targetEstate: styleInfo.targetEstate,
                blockStyle: styleInfo.blockStyle,
                rawExample: raw,
                correctedExample: target,
                updatedAt: nowIso
              };
              savedEstateKeys.push(ek);
            }
          }
        }

        saveLearnedRules(store);

        const styleDescMap = {
          no_block: '屋苑主入口（不加座數）',
          di_cn: '中文「第X座」格式',
          di_num: '數字「第X座」格式',
          num: '精簡「X座」格式',
          cn: '中文「X座」格式',
          letter: '英文座數格式',
          letter_chi: '精準座數＋中文名',
          keep: '精準屋苑對應'
        };
        const styleLabel = styleDescMap[styleInfo.blockStyle] || '精準規則';
        const totalRules = Object.keys(store.exact).length + Object.keys(store.estates).length;
        return {
          learned: true,
          exactKey,
          estateKeys: savedEstateKeys,
          targetEstate: styleInfo.targetEstate || target,
          blockStyle: styleInfo.blockStyle,
          styleLabel,
          totalRules,
          summary: `已自動學習「${target}」（${styleLabel}）`
        };
      }

      function forgetCorrection(rawAddr) {
        const raw = String(rawAddr || '').trim();
        if (!raw) return false;
        const parsed = parseHKAddress(raw);
        const store = loadLearnedRules();
        let changed = false;
        const exactKey = buildExactBuildingKey(raw, parsed);
        if (exactKey && store.exact[exactKey]) {
          delete store.exact[exactKey];
          changed = true;
        }
        for (const [ek, rule] of Object.entries(store.estates)) {
          if (rule && rule.rawExample === raw) {
            delete store.estates[ek];
            changed = true;
          }
        }
        if (changed) saveLearnedRules(store);
        return changed;
      }

      function matchLearnedRule(rawAddr, parsed) {
        const raw = String(rawAddr || '').trim();
        if (!raw) return null;
        const store = loadLearnedRules();
        const p = parsed || parseHKAddress(raw);

        // Priority 1: Exact building/block match (ignores floor/unit differences)
        const exactKey = buildExactBuildingKey(raw, p);
        if (exactKey && store.exact[exactKey]) {
          const r = store.exact[exactKey];
          return {
            canonical: r.target,
            query: r.target,
            label: r.target,
            lat: Number.isFinite(r.lat) ? r.lat : null,
            lng: Number.isFinite(r.lng) ? r.lng : null,
            exactCoords: Number.isFinite(r.lat) && Number.isFinite(r.lng),
            place_id: r.place_id || '',
            confidence: 'learned_exact',
            source: '已學習精準規則',
            learnedRule: r
          };
        }

        // Priority 2: Generalized estate + block-style rule (works across other blocks/floors!)
        const estateKeys = extractEstateRuleKeys(raw, p);
        // Prefer longer, more specific estate keys first (e.g. "aquaavenue" before shorter substrings)
        estateKeys.sort((a, b) => b.length - a.length);
        for (const ek of estateKeys) {
          const er = store.estates[ek];
          if (er && er.targetEstate) {
            const formatted = formatWithLearnedStyle(er.targetEstate, p ? p.blockId : '', er.blockStyle);
            if (formatted) {
              return {
                canonical: formatted,
                query: formatted,
                label: formatted,
                lat: null,
                lng: null,
                exactCoords: false,
                place_id: '',
                confidence: 'learned_estate',
                source: '已學習屋苑規則',
                learnedRule: er
              };
            }
          }
        }

        return null;
      }
      

  function pickPreferredStyleQuery(rec, parsed, fallbackName) {
    const estate = (rec && rec.estate) || (parsed && parsed.estateGuess) || '';
    const styleRule = estate && GMAPS_VERIFIED_BLOCK_STYLE[estate];
    if (isCommercialNoBlockBuilding(estate) || (styleRule && styleRule.style === 'no_block')) {
      return estate || fallbackName;
    }
    const variants = generateBlockVariants(rec, parsed);
    if (variants && variants.length > 0) {
      if (styleRule && styleRule.style) {
        const hit = variants.find(v => v.style === styleRule.style);
        if (hit && hit.query) return hit.query;
      }
      if (variants[0] && variants[0].query) return variants[0].query;
    }
    return fallbackName;
  }

  /**
   * Synchronous anti-drift resolver for instant UI / 定位屋苑 extraction.
   * Returns { canonical, query, label, lat, lng, exactCoords, place_id, confidence, parsed } or null.
   */
  function resolveSync(rawInput) {
    const raw = String(rawInput || '').trim();
    if (!raw) return null;
    const parsed = parseHKAddress(raw);
    if (!parsed) return null;

    // 0. User-taught learned rules (100% ground truth, highest priority)
    const learned = matchLearnedRule(raw, parsed);
    if (learned && learned.canonical) {
      return {
        ...learned,
        street: parsed.streetFallback || '',
        parsed
      };
    }

    // 1. Offline ALS-verified exact match (exact canonical + exact WGS84 coords)
    const offlineHits = searchOfflineVerified(parsed);
    if (offlineHits && offlineHits.length > 0 && (offlineHits[0].rankScore || 0) >= 60) {
      const top = offlineHits[0];
      const baseCanonical = top.canonical || formatCanonicalName(top);
      const finalQuery = pickPreferredStyleQuery(top, parsed, baseCanonical);
      return {
        canonical: finalQuery,
        query: finalQuery,
        label: finalQuery,
        lat: Number.isFinite(top.lat) ? top.lat : null,
        lng: Number.isFinite(top.lng) ? top.lng : null,
        exactCoords: Number.isFinite(top.lat) && Number.isFinite(top.lng),
        street: top.street || '',
        place_id: '',
        confidence: top.flags && top.flags.blockExact ? 'exact' : 'estate',
        parsed
      };
    }

    // 2. Pure rule-based anti-drift extraction (English->Chinese, generic->street, village, institution, commercial drop-block)
    let bestName = String(parsed.cleaned || parsed.coreQuery || '').trim();
    if (!bestName) return null;

    const estGuess = parsed.estateGuess || Object.keys(GMAPS_VERIFIED_BLOCK_STYLE).find(k => bestName.startsWith(k)) || '';
    const synthRec = {
      estate: estGuess,
      phaseRaw: parsed.phaseNum ? formatPhaseNice(parsed.phaseNum) : '',
      phaseNum: parsed.phaseNum || '',
      subZone: parsed.subZone || '',
      blockNo: parsed.blockId || '',
      blockDesc: parsed.blockId ? '座' : '',
      building: parsed.chineseBlockName || '',
      chineseBlockName: parsed.chineseBlockName || '',
      canonical: bestName
    };
    bestName = pickPreferredStyleQuery(synthRec, parsed, bestName);
    if (isCommercialNoBlockBuilding(bestName)) {
      bestName = bestName.replace(/(?:第?s*[0-9一二三四五六七八九十A-Za-z]+s*[座棟幢])$/, '').trim() || bestName;
    }

    return {
      canonical: bestName,
      query: bestName,
      label: bestName,
      lat: null,
      lng: null,
      exactCoords: false,
      street: parsed.streetFallback || '',
      place_id: '',
      confidence: parsed.translatedFromEn ? 'translated' : 'parsed',
      parsed
    };
  }

  /**
   * Full async anti-drift resolver:
   * Learned rules -> Local rules -> HK Gov ALS API -> optional Google Maps Places API (New) & AI.
   */
  async function resolveAsync(rawInput, opts) {
    const raw = String(rawInput || '').trim();
    if (!raw) return null;

    // Respect user-taught learned rules as 100% canonical truth (only enrich coords if missing)
    const learned = matchLearnedRule(raw);
    if (learned && learned.canonical) {
      if (learned.exactCoords) return learned;
      try {
        const res = await resolveHKAddress(learned.canonical, opts && opts.onProgress);
        if (res && res.best && Number.isFinite(res.best.lat) && Number.isFinite(res.best.lng)) {
          return {
            ...learned,
            lat: res.best.lat,
            lng: res.best.lng,
            exactCoords: true,
            street: res.best.street || ''
          };
        }
      } catch (_) {}
      return learned;
    }

    const result = await resolveHKAddress(raw, opts && opts.onProgress);
    if (!result || !result.best) return resolveSync(raw);

    let best = result.best;
    const parsed = result.parsed;
    let chosenQuery = best.canonical || formatCanonicalName(best);
    let placeId = '';

    // Run Google Maps Places (New) / rule variant verification if available
    try {
      const verified = await verifyBlockVariants(best, parsed);
      if (verified) {
        best = verified;
        if (verified.variantAudit && verified.variantAudit.chosenQuery) {
          chosenQuery = verified.variantAudit.chosenQuery;
        } else if (verified.canonical) {
          chosenQuery = verified.canonical;
        }
        if (verified.gmapsVerified && verified.gmapsVerified.placeId) {
          placeId = verified.gmapsVerified.placeId;
        }
      }
    } catch (_) {}

    return {
      canonical: chosenQuery,
      query: chosenQuery,
      label: chosenQuery,
      lat: Number.isFinite(best.lat) ? best.lat : null,
      lng: Number.isFinite(best.lng) ? best.lng : null,
      exactCoords: Number.isFinite(best.lat) && Number.isFinite(best.lng),
      street: best.street || '',
      place_id: placeId,
      source: best.source || result.source || 'HKNavEngine',
      confidence: best.flags && best.flags.blockExact ? 'exact' : 'verified',
      parsed,
      rawResult: result
    };
  }

  global.HKNavEngine = {
    version: "v1.2.0",
    parseHKAddress,
    resolveSync,
    resolveAsync,
    learnCorrection,
    forgetCorrection,
    matchLearnedRule,
    loadLearnedRules,
    saveLearnedRules,
    resolveHKAddress,
    verifyBlockVariants,
    searchOfflineVerified,
    formatCanonicalName,
    generateBlockVariants,
    VERIFIED_BUILDINGS,
    HK_EN_TO_ZH,
    GMAPS_VERIFIED_BLOCK_STYLE
  };
})(typeof window !== 'undefined' ? window : globalThis);
