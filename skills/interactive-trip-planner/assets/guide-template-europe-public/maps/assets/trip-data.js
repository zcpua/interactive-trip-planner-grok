// Generated from data/pois.json and data/itinerary.json.
window.TRIP_DATA = {
  "slug": "trip-planner-public-paris-barcelona-2026",
  "dataRevision": "2026-07-17-d",
  "title": "巴黎到巴塞罗那的秋日十天",
  "eyebrow": "公开旅行地图母版 · 秋季艺术与在地传统",
  "summary": "从巴黎秋季艺术周和巧克力开幕日出发，转入巴塞罗那的现代主义建筑、老城步行与 Castanyada。地图用于浏览、取舍和重新编排行程。",
  "map": {
    "center": [
      45.2,
      2.2
    ],
    "zoom": 5
  },
  "cities": {
    "Paris": "巴黎",
    "Barcelona": "巴塞罗那",
    "Transit": "跨城移动"
  },
  "categories": {
    "hotel": "住宿片区",
    "event": "节庆/活动",
    "art": "艺术",
    "architecture": "建筑",
    "sight": "景点",
    "history": "历史",
    "local": "街区生活",
    "market": "市场",
    "food": "餐厅",
    "sweet": "甜点",
    "nightlife": "夜生活"
  },
  "priorities": {
    "must": "必须去",
    "preferred": "优先去",
    "nearby": "顺路可去",
    "archive": "暂不安排",
    "pending": "待复核",
    "booked": "已预约"
  },
  "pois": [
    {
      "id": "paris-lodging-area",
      "name": "Saint-Germain / Odeon lodging area",
      "name_zh": "巴黎住宿片区示例",
      "city": "Paris",
      "area": "Saint-Germain / Odeon",
      "category": "hotel",
      "priority": "preferred",
      "recurring": true,
      "coords": [
        48.8529,
        2.3387
      ],
      "note": "左岸住宿片区便于连接奥赛、卢浮宫、圣日耳曼和多条地铁，晚间回程也相对集中。",
      "plan": "作为巴黎段的出发与回程锚点，不代表已经选定酒店。",
      "tip": "正式订房时再复核房型、电梯、夜间噪音、行李寄存和取消政策。",
      "source": "paris-tourism",
      "officialUrl": "https://parisjetaime.com/eng/",
      "mapUrl": "https://www.google.com/maps/search/?api=1&query=Saint-Germain+Odeon+Paris",
      "imageQuery": "Saint Germain des Pres Paris streets"
    },
    {
      "id": "paris-art-basel",
      "name": "Art Basel Paris at Grand Palais",
      "name_zh": "Art Basel Paris",
      "city": "Paris",
      "area": "Grand Palais",
      "category": "event",
      "priority": "must",
      "fixedTime": true,
      "recurring": true,
      "coords": [
        48.8661,
        2.3125
      ],
      "note": "2026 年巴黎秋季艺术周的硬时间锚点，可以集中看到国际画廊，也能顺带理解大皇宫在城市展览史中的位置。",
      "plan": "10 月 23 日抵达后先短看，10 月 24 日保留完整参观时段；两天不重复追求看完。",
      "tip": "官方公布日期为 10 月 23 至 25 日，票种、入场时段和现场项目仍需购票前复核。",
      "source": "art-basel-paris-2026",
      "officialUrl": "https://www.artbasel.com/Paris?lang=en",
      "mapUrl": "https://www.google.com/maps/search/?api=1&query=Grand+Palais+Paris",
      "imageQuery": "Grand Palais Paris architecture exterior"
    },
    {
      "id": "paris-petit-palais",
      "name": "Petit Palais",
      "name_zh": "小皇宫",
      "city": "Paris",
      "area": "Champs-Elysees",
      "category": "art",
      "priority": "nearby",
      "coords": [
        48.866,
        2.3146
      ],
      "note": "和大皇宫隔街相望，建筑与常设收藏能作为大型艺博会之后更安静的补充。",
      "plan": "D1 或 D2 根据抵达时间和体力加入，不把它设成必须完成的长参观。",
      "tip": "临展可能收费，开放日和闭馆安排出发前以官网为准。",
      "source": "petit-palais-official",
      "officialUrl": "https://www.petitpalais.paris.fr/",
      "mapUrl": "https://www.google.com/maps/search/?api=1&query=Petit+Palais+Paris",
      "imageQuery": "Petit Palais Paris interior"
    },
    {
      "id": "paris-alexandre-iii",
      "name": "Pont Alexandre III",
      "name_zh": "亚历山大三世桥",
      "city": "Paris",
      "area": "Invalides",
      "category": "sight",
      "priority": "nearby",
      "coords": [
        48.8639,
        2.3136
      ],
      "note": "连接大皇宫与荣军院方向，是艺博会日最自然的塞纳河短散步。",
      "plan": "放在大皇宫离场后，不需要单独横穿城市。",
      "tip": "天气不好时直接取消，不影响当天主线。",
      "source": "paris-tourism",
      "officialUrl": "https://parisjetaime.com/eng/",
      "mapUrl": "https://www.google.com/maps/search/?api=1&query=Pont+Alexandre+III+Paris",
      "imageQuery": "Pont Alexandre III Paris autumn"
    },
    {
      "id": "paris-palais-tokyo",
      "name": "Palais de Tokyo",
      "name_zh": "东京宫",
      "city": "Paris",
      "area": "Trocadero",
      "category": "art",
      "priority": "preferred",
      "coords": [
        48.8642,
        2.297
      ],
      "note": "用更实验、更当代的展览语言补足艺博会的商业画廊视角。",
      "plan": "D2 下午安排，和巴黎现代艺术博物馆共享同一建筑群，择一深看。",
      "tip": "临展强度和开放到晚间的日期会变化，需要按当期节目调整。",
      "source": "palais-tokyo-official",
      "officialUrl": "https://palaisdetokyo.com/",
      "mapUrl": "https://www.google.com/maps/search/?api=1&query=Palais+de+Tokyo+Paris",
      "imageQuery": "Palais de Tokyo Paris exhibition"
    },
    {
      "id": "paris-mam",
      "name": "Musee d'Art Moderne de Paris",
      "name_zh": "巴黎现代艺术博物馆",
      "city": "Paris",
      "area": "Trocadero",
      "category": "art",
      "priority": "nearby",
      "coords": [
        48.864,
        2.2977
      ],
      "note": "常设收藏和建筑视野适合作为东京宫的低压力替换。",
      "plan": "D2 与东京宫二选一深看，另一个只在体力充足时短看。",
      "tip": "临展和常设展入口可能不同，现场按标识确认。",
      "source": "mam-paris-official",
      "officialUrl": "https://www.mam.paris.fr/",
      "mapUrl": "https://www.google.com/maps/search/?api=1&query=Musee+d%27Art+Moderne+de+Paris",
      "imageQuery": "Musee Art Moderne Paris facade"
    },
    {
      "id": "paris-bourse-commerce",
      "name": "Bourse de Commerce - Pinault Collection",
      "name_zh": "巴黎商业交易所",
      "city": "Paris",
      "area": "Les Halles",
      "category": "art",
      "priority": "must",
      "coords": [
        48.8629,
        2.3423
      ],
      "note": "圆形历史建筑与当代收藏形成强烈对照，是巴黎当代艺术主线中最有空间辨识度的一站。",
      "plan": "D3 上午作为主锚点，之后向东进入 Marais，不走回头路。",
      "tip": "建议预留预约时段，临展内容和入口规则出发前复核。",
      "source": "bourse-commerce-official",
      "officialUrl": "https://www.pinaultcollection.com/en/boursedecommerce",
      "mapUrl": "https://www.google.com/maps/search/?api=1&query=Bourse+de+Commerce+Paris",
      "imageQuery": "Bourse de Commerce Pinault Collection interior"
    },
    {
      "id": "paris-marais",
      "name": "Le Marais",
      "name_zh": "玛黑街区散步",
      "city": "Paris",
      "area": "Le Marais",
      "category": "local",
      "priority": "preferred",
      "coords": [
        48.8588,
        2.3622
      ],
      "note": "把美术馆、犹太街区、小店、庭院和周末城市生活串成一个步行簇。",
      "plan": "D3 午后从西向东散步，候选点按排队和体力取舍。",
      "tip": "周末人流密集，不需要为了热门店排长队。",
      "source": "paris-tourism",
      "officialUrl": "https://parisjetaime.com/eng/",
      "mapUrl": "https://www.google.com/maps/search/?api=1&query=Le+Marais+Paris",
      "imageQuery": "Le Marais Paris autumn streets"
    },
    {
      "id": "paris-enfants-rouges",
      "name": "Marche des Enfants Rouges",
      "name_zh": "红孩儿市场",
      "city": "Paris",
      "area": "Haut Marais",
      "category": "market",
      "priority": "nearby",
      "coords": [
        48.863,
        2.3611
      ],
      "note": "紧凑的老市场适合用一顿午餐观察街区日常，不必把市场当作全天景点。",
      "plan": "D3 午餐候选，若排队过长就换同街区小馆。",
      "tip": "摊位营业时间不完全一致，周一常见休息，出发前复核。",
      "source": "paris-city-market",
      "officialUrl": "https://www.paris.fr/lieux/marche-couvert-des-enfants-rouges-5461",
      "mapUrl": "https://www.google.com/maps/search/?api=1&query=Marche+des+Enfants+Rouges+Paris",
      "imageQuery": "Marche des Enfants Rouges food stalls"
    },
    {
      "id": "paris-picasso",
      "name": "Musee Picasso Paris",
      "name_zh": "巴黎毕加索博物馆",
      "city": "Paris",
      "area": "Le Marais",
      "category": "art",
      "priority": "nearby",
      "coords": [
        48.8599,
        2.3623
      ],
      "note": "馆舍尺度适中，适合作为 Marais 线路中的专题馆，而不是另起一条跨城路线。",
      "plan": "D3 与 Carnavalet 二选一，按当期展览决定。",
      "tip": "出发前比较当期临展，不需要仅因知名度硬排。",
      "source": "picasso-paris-official",
      "officialUrl": "https://www.museepicassoparis.fr/",
      "mapUrl": "https://www.google.com/maps/search/?api=1&query=Musee+Picasso+Paris",
      "imageQuery": "Musee Picasso Paris Hotel Sale"
    },
    {
      "id": "paris-carnavalet",
      "name": "Musee Carnavalet",
      "name_zh": "卡纳瓦雷博物馆",
      "city": "Paris",
      "area": "Le Marais",
      "category": "history",
      "priority": "nearby",
      "coords": [
        48.8576,
        2.3625
      ],
      "note": "从城市历史和室内空间理解巴黎，能平衡连续多天的现代与当代艺术。",
      "plan": "D3 作为毕加索博物馆的替换项。",
      "tip": "常设展内容较多，建议只选感兴趣的城市史段落。",
      "source": "carnavalet-official",
      "officialUrl": "https://www.carnavalet.paris.fr/",
      "mapUrl": "https://www.google.com/maps/search/?api=1&query=Musee+Carnavalet+Paris",
      "imageQuery": "Musee Carnavalet Paris courtyard"
    },
    {
      "id": "paris-louvre",
      "name": "Musee du Louvre",
      "name_zh": "卢浮宫",
      "city": "Paris",
      "area": "1er arrondissement",
      "category": "art",
      "priority": "must",
      "fixedTime": true,
      "coords": [
        48.8606,
        2.3376
      ],
      "note": "作为巴黎古典收藏的核心，需要预先选定主题和展区，而不是追求一次看完。",
      "plan": "D4 上午按预约进入，午后自然接杜乐丽和橘园。",
      "tip": "示例把它作为固定时段；实际使用时必须先确认开放日、入口和门票。",
      "source": "louvre-official",
      "officialUrl": "https://www.louvre.fr/en",
      "mapUrl": "https://www.google.com/maps/search/?api=1&query=Louvre+Museum+Paris",
      "imageQuery": "Louvre Museum Cour Napoleon autumn"
    },
    {
      "id": "paris-tuileries",
      "name": "Jardin des Tuileries",
      "name_zh": "杜乐丽花园",
      "city": "Paris",
      "area": "1er arrondissement",
      "category": "sight",
      "priority": "preferred",
      "coords": [
        48.8635,
        2.3275
      ],
      "note": "把高密度博物馆日过渡到户外，也为天气和休息留出弹性。",
      "plan": "D4 从卢浮宫向西步行，不另加交通。",
      "tip": "雨天缩短停留，把时间留给橘园或咖啡休息。",
      "source": "louvre-tuileries",
      "officialUrl": "https://www.louvre.fr/en/explore/the-palace/tuileries-garden",
      "mapUrl": "https://www.google.com/maps/search/?api=1&query=Jardin+des+Tuileries+Paris",
      "imageQuery": "Tuileries Garden Paris autumn"
    },
    {
      "id": "paris-orangerie",
      "name": "Musee de l'Orangerie",
      "name_zh": "橘园美术馆",
      "city": "Paris",
      "area": "Tuileries",
      "category": "art",
      "priority": "preferred",
      "coords": [
        48.8638,
        2.3226
      ],
      "note": "莫奈睡莲展厅提供与卢浮宫完全不同的观看节奏，且动线就在花园西端。",
      "plan": "D4 下午控制在较短时段，不再叠加第三个大馆。",
      "tip": "热门时段需要预约；如果卢浮宫超时就顺延或取消。",
      "source": "orangerie-official",
      "officialUrl": "https://www.musee-orangerie.fr/en",
      "mapUrl": "https://www.google.com/maps/search/?api=1&query=Musee+de+l%27Orangerie+Paris",
      "imageQuery": "Musee Orangerie Water Lilies room"
    },
    {
      "id": "paris-orsay",
      "name": "Musee d'Orsay",
      "name_zh": "奥赛博物馆",
      "city": "Paris",
      "area": "Left Bank",
      "category": "art",
      "priority": "must",
      "fixedTime": true,
      "coords": [
        48.86,
        2.3266
      ],
      "note": "从车站改造空间进入十九世纪艺术，是左岸艺术线最完整的主锚点。",
      "plan": "D5 上午安排，下午沿左岸向罗丹和圣日耳曼移动。",
      "tip": "建议提前选好重点楼层，开放时间和临展以官网为准。",
      "source": "orsay-official",
      "officialUrl": "https://www.musee-orsay.fr/en",
      "mapUrl": "https://www.google.com/maps/search/?api=1&query=Musee+d%27Orsay+Paris",
      "imageQuery": "Musee Orsay clock interior"
    },
    {
      "id": "paris-rodin",
      "name": "Musee Rodin",
      "name_zh": "罗丹美术馆",
      "city": "Paris",
      "area": "Invalides",
      "category": "art",
      "priority": "preferred",
      "coords": [
        48.8553,
        2.3158
      ],
      "note": "宅邸、雕塑与花园组合紧凑，让室内博物馆日自然转向户外。",
      "plan": "D5 午后接在奥赛之后，体力不足时只看花园。",
      "tip": "花园和室内展厅可能有不同开放安排。",
      "source": "rodin-official",
      "officialUrl": "https://www.musee-rodin.fr/en",
      "mapUrl": "https://www.google.com/maps/search/?api=1&query=Musee+Rodin+Paris",
      "imageQuery": "Musee Rodin garden autumn"
    },
    {
      "id": "paris-saint-germain-walk",
      "name": "Saint-Germain-des-Pres walk",
      "name_zh": "圣日耳曼街区散步",
      "city": "Paris",
      "area": "Saint-Germain",
      "category": "local",
      "priority": "preferred",
      "coords": [
        48.8541,
        2.3332
      ],
      "note": "书店、教堂、咖啡馆与左岸街巷适合成为博物馆日的轻量收尾。",
      "plan": "D5 傍晚向住宿方向步行，不再增加远距离夜间换区。",
      "tip": "经典咖啡馆可能排队，优先把街区本身当体验。",
      "source": "paris-tourism",
      "officialUrl": "https://parisjetaime.com/eng/",
      "mapUrl": "https://www.google.com/maps/search/?api=1&query=Saint-Germain-des-Pres+Paris",
      "imageQuery": "Saint Germain des Pres Paris cafe street"
    },
    {
      "id": "paris-salon-chocolat",
      "name": "Salon du Chocolat Paris",
      "name_zh": "巴黎巧克力沙龙",
      "city": "Paris",
      "area": "Porte de Versailles",
      "category": "event",
      "priority": "must",
      "fixedTime": true,
      "coords": [
        48.8322,
        2.2882
      ],
      "note": "2026 年 10 月 28 日开幕，能把甜点、巧克力工艺和行业展示集中成半天主题。",
      "plan": "D6 上午至午后安排，之后回左岸休息，不再强塞远距离大馆。",
      "tip": "官方日期为 10 月 28 日至 11 月 1 日；门票、场馆入口和节目表需临近复核。",
      "source": "salon-chocolat-2026",
      "officialUrl": "https://www.salon-du-chocolat.com/fr-FR/paris/",
      "mapUrl": "https://www.google.com/maps/search/?api=1&query=Paris+Expo+Porte+de+Versailles",
      "imageQuery": "Salon du Chocolat Paris"
    },
    {
      "id": "paris-luxembourg",
      "name": "Jardin du Luxembourg",
      "name_zh": "卢森堡公园",
      "city": "Paris",
      "area": "6e arrondissement",
      "category": "sight",
      "priority": "nearby",
      "coords": [
        48.8462,
        2.3372
      ],
      "note": "适合在高密度展会后恢复节奏，也连接住宿方向和甜点候选。",
      "plan": "D6 下午按天气加入，雨天直接取消。",
      "tip": "十月底天黑较早，注意闭园时间。",
      "source": "senat-luxembourg",
      "officialUrl": "https://jardin.senat.fr/",
      "mapUrl": "https://www.google.com/maps/search/?api=1&query=Jardin+du+Luxembourg+Paris",
      "imageQuery": "Luxembourg Garden Paris autumn"
    },
    {
      "id": "paris-pierre-herme",
      "name": "Pierre Herme Bonaparte",
      "name_zh": "Pierre Herme 甜点候选",
      "city": "Paris",
      "area": "Saint-Germain",
      "category": "sweet",
      "priority": "nearby",
      "coords": [
        48.8527,
        2.3326
      ],
      "note": "用一间有代表性的巴黎甜点店承接巧克力主题，但不把购物当成单独跨区任务。",
      "plan": "D6 回住宿方向顺路购买，排队过长就跳过。",
      "tip": "产品、营业时间和门店状态出发前复核。",
      "source": "pierre-herme-official",
      "officialUrl": "https://www.pierreherme.com/",
      "mapUrl": "https://www.google.com/maps/search/?api=1&query=Pierre+Herme+72+Rue+Bonaparte+Paris",
      "imageQuery": "Pierre Herme macarons Paris"
    },
    {
      "id": "paris-bouillon-racine",
      "name": "Bouillon Racine",
      "name_zh": "布永拉辛餐厅",
      "city": "Paris",
      "area": "Latin Quarter",
      "category": "food",
      "priority": "nearby",
      "coords": [
        48.8496,
        2.3422
      ],
      "note": "空间具有新艺术风格辨识度，适合作为左岸晚餐候选。",
      "plan": "放在 D5 或 D6 回程，不为了吃饭横穿城市。",
      "tip": "正式使用前复核菜单、订位和营业日期。",
      "source": "bouillon-racine-official",
      "officialUrl": "https://bouillonracine.fr/",
      "mapUrl": "https://www.google.com/maps/search/?api=1&query=Bouillon+Racine+Paris",
      "imageQuery": "Bouillon Racine Paris interior"
    },
    {
      "id": "barcelona-lodging-area",
      "name": "Eixample / Passeig de Gracia lodging area",
      "name_zh": "巴塞罗那住宿片区示例",
      "city": "Barcelona",
      "area": "Eixample",
      "category": "hotel",
      "priority": "preferred",
      "recurring": true,
      "coords": [
        41.3918,
        2.1649
      ],
      "note": "Eixample 交通稳定，能步行连接高迪建筑，也方便从老城和 Gracia 回程。",
      "plan": "作为巴塞罗那段出发与回程锚点，不代表已经选定酒店。",
      "tip": "正式订房时再比较临街噪音、电梯、早餐、地铁距离和取消政策。",
      "source": "barcelona-tourism",
      "officialUrl": "https://www.barcelonaturisme.com/wv3/en/",
      "mapUrl": "https://www.google.com/maps/search/?api=1&query=Eixample+Passeig+de+Gracia+Barcelona",
      "imageQuery": "Eixample Barcelona streets"
    },
    {
      "id": "barcelona-sagrada",
      "name": "Sagrada Familia",
      "name_zh": "圣家堂",
      "city": "Barcelona",
      "area": "Eixample",
      "category": "architecture",
      "priority": "must",
      "fixedTime": true,
      "coords": [
        41.4036,
        2.1744
      ],
      "note": "高迪的空间、结构和光线是巴塞罗那建筑主线不可替代的核心。",
      "plan": "D8 上午按预约进入，之后沿 Avinguda de Gaudi 步行去 Sant Pau。",
      "tip": "必须提前选择入场时间和塔楼选项，出发前复核施工与开放信息。",
      "source": "sagrada-official",
      "officialUrl": "https://sagradafamilia.org/en/",
      "mapUrl": "https://www.google.com/maps/search/?api=1&query=Sagrada+Familia+Barcelona",
      "imageQuery": "Sagrada Familia interior light"
    },
    {
      "id": "barcelona-sant-pau",
      "name": "Recinte Modernista de Sant Pau",
      "name_zh": "圣十字圣保罗医院建筑群",
      "city": "Barcelona",
      "area": "Eixample",
      "category": "architecture",
      "priority": "preferred",
      "coords": [
        41.4127,
        2.1744
      ],
      "note": "多栋现代主义建筑与花园组成完整园区，能把高迪放回更广阔的加泰罗尼亚现代主义语境。",
      "plan": "D8 中午接在圣家堂之后，步行动线直接。",
      "tip": "参观时间会受临展和活动影响，出发前复核。",
      "source": "sant-pau-official",
      "officialUrl": "https://santpaubarcelona.org/en",
      "mapUrl": "https://www.google.com/maps/search/?api=1&query=Recinte+Modernista+Sant+Pau+Barcelona",
      "imageQuery": "Hospital Sant Pau Barcelona modernisme"
    },
    {
      "id": "barcelona-gracia",
      "name": "Gracia neighborhood walk",
      "name_zh": "Gracia 街区散步",
      "city": "Barcelona",
      "area": "Gracia",
      "category": "local",
      "priority": "preferred",
      "coords": [
        41.4026,
        2.1567
      ],
      "note": "小广场、社区店铺和晚餐选择能把建筑日落回当地生活。",
      "plan": "D8 傍晚安排，控制在靠近住宿的短半径内。",
      "tip": "夜间回程优先地铁或短程出租，不安排偏僻长距离步行。",
      "source": "barcelona-tourism",
      "officialUrl": "https://www.barcelonaturisme.com/wv3/en/",
      "mapUrl": "https://www.google.com/maps/search/?api=1&query=Gracia+Barcelona",
      "imageQuery": "Gracia Barcelona plazas evening"
    },
    {
      "id": "barcelona-casa-batllo",
      "name": "Casa Batllo",
      "name_zh": "巴特罗之家",
      "city": "Barcelona",
      "area": "Passeig de Gracia",
      "category": "architecture",
      "priority": "must",
      "fixedTime": true,
      "coords": [
        41.3916,
        2.1649
      ],
      "note": "立面、采光和室内细节最能体现高迪把住宅转成完整世界观的能力。",
      "plan": "D9 上午按预约进入，之后步行到 La Pedrera。",
      "tip": "票种很多，选择基础参观或夜间体验前先明确预算和人流容忍度。",
      "source": "casa-batllo-official",
      "officialUrl": "https://www.casabatllo.es/en/",
      "mapUrl": "https://www.google.com/maps/search/?api=1&query=Casa+Batllo+Barcelona",
      "imageQuery": "Casa Batllo facade details"
    },
    {
      "id": "barcelona-pedrera",
      "name": "La Pedrera - Casa Mila",
      "name_zh": "米拉之家",
      "city": "Barcelona",
      "area": "Passeig de Gracia",
      "category": "architecture",
      "priority": "preferred",
      "coords": [
        41.3954,
        2.1619
      ],
      "note": "屋顶、天井和结构逻辑与巴特罗之家形成互补，不只是另一栋高迪住宅。",
      "plan": "D9 午前接在巴特罗之家后，若建筑信息过载可只留一处室内参观。",
      "tip": "屋顶可能受天气影响，开放安排以官网为准。",
      "source": "pedrera-official",
      "officialUrl": "https://www.lapedrera.com/en",
      "mapUrl": "https://www.google.com/maps/search/?api=1&query=La+Pedrera+Barcelona",
      "imageQuery": "La Pedrera rooftop Barcelona"
    },
    {
      "id": "barcelona-park-guell",
      "name": "Park Guell",
      "name_zh": "桂尔公园",
      "city": "Barcelona",
      "area": "Gracia hills",
      "category": "architecture",
      "priority": "preferred",
      "fixedTime": true,
      "coords": [
        41.4145,
        2.1527
      ],
      "note": "把高迪的建筑语言放进地形、花园和城市视野中，是住宅建筑线的空间扩展。",
      "plan": "D9 下午安排，用公交或出租上山，结束后不再折返老城。",
      "tip": "核心区需要预约；坡度和天气会影响体力，行动不便时可降级。",
      "source": "park-guell-official",
      "officialUrl": "https://parkguell.barcelona/en",
      "mapUrl": "https://www.google.com/maps/search/?api=1&query=Park+Guell+Barcelona",
      "imageQuery": "Park Guell Barcelona panoramic"
    },
    {
      "id": "barcelona-gothic",
      "name": "Gothic Quarter",
      "name_zh": "哥特区步行线",
      "city": "Barcelona",
      "area": "Ciutat Vella",
      "category": "history",
      "priority": "preferred",
      "coords": [
        41.3839,
        2.1763
      ],
      "note": "狭窄街巷、历史层次和节日前夕的城市氛围适合组成半日步行线。",
      "plan": "D9 从 Santa Caterina 向南进入老城，再向 El Born 收尾，全程保持步行簇。",
      "tip": "避免只跟拍照点走；夜间留在照明和人流稳定的主街。",
      "source": "barcelona-tourism",
      "officialUrl": "https://www.barcelonaturisme.com/wv3/en/",
      "mapUrl": "https://www.google.com/maps/search/?api=1&query=Gothic+Quarter+Barcelona",
      "imageQuery": "Gothic Quarter Barcelona streets"
    },
    {
      "id": "barcelona-santa-caterina",
      "name": "Mercat de Santa Caterina",
      "name_zh": "圣卡特琳娜市场",
      "city": "Barcelona",
      "area": "El Born",
      "category": "market",
      "priority": "preferred",
      "coords": [
        41.3863,
        2.1771
      ],
      "note": "彩色屋顶和本地食品市场适合做老城日的早餐与观察点，比把整天塞满餐厅更灵活。",
      "plan": "D9 上午开场，随后步行进入 Gothic Quarter 和 El Born。",
      "tip": "市场摊位营业时间不同，节日前后需复核。",
      "source": "barcelona-markets",
      "officialUrl": "https://www.mercatdesantacaterina.com/",
      "mapUrl": "https://www.google.com/maps/search/?api=1&query=Mercat+de+Santa+Caterina+Barcelona",
      "imageQuery": "Mercat Santa Caterina Barcelona roof"
    },
    {
      "id": "barcelona-born",
      "name": "El Born walk",
      "name_zh": "El Born 街区散步",
      "city": "Barcelona",
      "area": "El Born",
      "category": "local",
      "priority": "preferred",
      "coords": [
        41.3852,
        2.1832
      ],
      "note": "中世纪街巷、设计小店和文化空间适合承接市场与节日甜点线。",
      "plan": "D9 午后保持步行簇，体力不足时缩短。",
      "tip": "热门街区注意随身物品，不在拥挤处长时间使用手机。",
      "source": "barcelona-tourism",
      "officialUrl": "https://www.barcelonaturisme.com/wv3/en/",
      "mapUrl": "https://www.google.com/maps/search/?api=1&query=El+Born+Barcelona",
      "imageQuery": "El Born Barcelona streets"
    },
    {
      "id": "barcelona-picasso",
      "name": "Museu Picasso Barcelona",
      "name_zh": "巴塞罗那毕加索博物馆",
      "city": "Barcelona",
      "area": "El Born",
      "category": "art",
      "priority": "nearby",
      "coords": [
        41.3853,
        2.1809
      ],
      "note": "馆舍与早期作品适合补充巴塞罗那的艺术史，但不应挤占 Castanyada 傍晚体验。",
      "plan": "D9 只在提前预约且天气不佳时加入。",
      "tip": "入场时段和临展需复核；不预约就把它保留为外观与街区节点。",
      "source": "picasso-barcelona-official",
      "officialUrl": "https://museupicassobcn.cat/en",
      "mapUrl": "https://www.google.com/maps/search/?api=1&query=Museu+Picasso+Barcelona",
      "imageQuery": "Museu Picasso Barcelona courtyard"
    },
    {
      "id": "barcelona-castanyada",
      "name": "La Castanyada",
      "name_zh": "Castanyada 秋日传统",
      "city": "Barcelona",
      "area": "Ciutat Vella",
      "category": "event",
      "priority": "must",
      "fixedTime": true,
      "coords": [
        41.3847,
        2.1747
      ],
      "note": "10 月 31 日用烤栗子、烤红薯和 panellets 进入加泰罗尼亚秋季传统，比套用普通万圣节派对更有在地语境。",
      "plan": "D9 傍晚在老城主线里体验；具体街区节目等官方发布后再决定。",
      "tip": "传统日期明确，但 2026 年具体摊位和节目尚需临近复核，不预设不存在的活动。",
      "source": "barcelona-castanyada-official",
      "officialUrl": "https://www.barcelonaturisme.com/wv3/ca/page/5343/descobriu-el-captivador-encant-tardorenc-de-barcelona.html",
      "mapUrl": "https://www.google.com/maps/search/?api=1&query=Ciutat+Vella+Barcelona",
      "imageQuery": "Castanyada Barcelona chestnuts panellets"
    },
    {
      "id": "barcelona-la-colmena",
      "name": "La Colmena",
      "name_zh": "La Colmena 甜点候选",
      "city": "Barcelona",
      "area": "Gothic Quarter",
      "category": "sweet",
      "priority": "nearby",
      "coords": [
        41.3846,
        2.1746
      ],
      "note": "老城传统甜点店可用于寻找 panellets，让节日主题落到具体味道。",
      "plan": "D9 顺路购买，不把它设成必须排队的唯一店。",
      "tip": "产品和营业时间会变化，节日前后出发前复核。",
      "source": "la-colmena-official",
      "officialUrl": "https://pastisserialacolmena.com/",
      "mapUrl": "https://www.google.com/maps/search/?api=1&query=Pastisseria+La+Colmena+Barcelona",
      "imageQuery": "La Colmena Barcelona panellets"
    },
    {
      "id": "barcelona-montjuic",
      "name": "Montjuic",
      "name_zh": "Montjuic 山线",
      "city": "Barcelona",
      "area": "Montjuic",
      "category": "sight",
      "priority": "preferred",
      "coords": [
        41.3634,
        2.1585
      ],
      "note": "花园、城市视野和文化设施适合为旅程收尾，也避免继续堆叠老城人流。",
      "plan": "D10 上午上山，按天气在花园和室内馆之间切换。",
      "tip": "注意坡度、缆车维护和节日开放时间。",
      "source": "barcelona-tourism",
      "officialUrl": "https://www.barcelonaturisme.com/wv3/en/",
      "mapUrl": "https://www.google.com/maps/search/?api=1&query=Montjuic+Barcelona",
      "imageQuery": "Montjuic Barcelona gardens view"
    },
    {
      "id": "barcelona-mnac",
      "name": "Museu Nacional d'Art de Catalunya",
      "name_zh": "加泰罗尼亚国家艺术博物馆",
      "city": "Barcelona",
      "area": "Montjuic",
      "category": "art",
      "priority": "preferred",
      "coords": [
        41.3684,
        2.1536
      ],
      "note": "罗曼式壁画与山上的城市视野为旅程提供一段更深的加泰罗尼亚艺术史。",
      "plan": "D10 作为室内主锚点，与 Montjuic 花园共享半日。",
      "tip": "11 月 1 日开放安排必须临近以官网确认。",
      "source": "mnac-official",
      "officialUrl": "https://www.museunacional.cat/en",
      "mapUrl": "https://www.google.com/maps/search/?api=1&query=MNAC+Barcelona",
      "imageQuery": "MNAC Barcelona panorama"
    },
    {
      "id": "barcelona-all-saints",
      "name": "All Saints in Barcelona",
      "name_zh": "巴塞罗那诸圣节语境",
      "city": "Barcelona",
      "area": "Montjuic",
      "category": "event",
      "priority": "nearby",
      "fixedTime": true,
      "coords": [
        41.3544,
        2.1537
      ],
      "note": "11 月 1 日是诸圣节，可从墓园祭扫、花市和家庭传统理解节日的另一面，而不是把它当成额外打卡。",
      "plan": "D10 只作为文化背景和可选观察，不强制进入墓园；以尊重当地祭扫为前提。",
      "tip": "若选择参观 Montjuic Cemetery，先复核开放与交通，并保持安静、不拍摄私人祭扫。",
      "source": "catalonia-all-saints",
      "officialUrl": "https://patrimonifestiu.cultura.gencat.cat/Tots-Sants-Barcelona-la-Castanyada",
      "mapUrl": "https://www.google.com/maps/search/?api=1&query=Montjuic+Cemetery+Barcelona",
      "imageQuery": "Montjuic Cemetery Barcelona architecture"
    },
    {
      "id": "barcelona-barceloneta",
      "name": "Barceloneta seafront",
      "name_zh": "Barceloneta 海边收尾",
      "city": "Barcelona",
      "area": "Barceloneta",
      "category": "sight",
      "priority": "nearby",
      "coords": [
        41.3784,
        2.1925
      ],
      "note": "天气晴朗时用海边散步结束旅程，和前几天的密集建筑参观形成反差。",
      "plan": "D10 下午按天气和离开时间加入，不与 Montjuic 两头赶。",
      "tip": "海风和日落时间影响体验，注意随身物品。",
      "source": "barcelona-tourism",
      "officialUrl": "https://www.barcelonaturisme.com/wv3/en/",
      "mapUrl": "https://www.google.com/maps/search/?api=1&query=Barceloneta+Barcelona",
      "imageQuery": "Barceloneta beach Barcelona autumn"
    },
    {
      "id": "barcelona-paradiso",
      "name": "Paradiso",
      "name_zh": "Paradiso 鸡尾酒吧候选",
      "city": "Barcelona",
      "area": "El Born",
      "category": "nightlife",
      "priority": "nearby",
      "coords": [
        41.3855,
        2.1837
      ],
      "note": "用一间概念鲜明的目的地酒吧补充巴塞罗那的当代夜生活表达。",
      "plan": "只放在 D9 El Born 同街区晚间，排队过长就放弃，不跨区追酒吧。",
      "tip": "营业、排队与入场政策变化快，临近当晚再确认，饮酒后直接回住宿片区。",
      "source": "paradiso-official",
      "officialUrl": "https://paradiso.cat/",
      "mapUrl": "https://www.google.com/maps/search/?api=1&query=Paradiso+Barcelona",
      "imageQuery": "Paradiso Barcelona bar interior"
    }
  ],
  "days": [
    {
      "id": "day-1",
      "date": "2026-10-23",
      "title": "抵达巴黎，先进入秋季艺术周",
      "city": "Paris",
      "summary": "抵达后只安排大皇宫与塞纳河短线，用 Art Basel 建立旅行开场，不在第一天追求看完。",
      "capacity": 3,
      "anchors": [
        "paris-art-basel"
      ],
      "routeStops": [
        {
          "poiId": "paris-lodging-area",
          "order": 0,
          "time": "14:00",
          "role": "放下行李"
        },
        {
          "poiId": "paris-art-basel",
          "order": 1,
          "time": "16:00",
          "role": "艺术周开场"
        },
        {
          "poiId": "paris-alexandre-iii",
          "order": 2,
          "time": "19:00",
          "role": "塞纳河短散步"
        }
      ],
      "candidates": [
        "paris-petit-palais"
      ],
      "routeGeometry": [
        [
          2.3387,
          48.8529
        ],
        [
          2.325,
          48.858
        ],
        [
          2.3125,
          48.8661
        ],
        [
          2.3136,
          48.8639
        ]
      ],
      "routeGeometrySource": "公开母版规划级示意线",
      "routeGeometryReviewedAt": "2026-07-17"
    },
    {
      "id": "day-2",
      "date": "2026-10-24",
      "title": "Art Basel 深看与当代艺术西线",
      "city": "Paris",
      "summary": "上午完整看艺博会，下午沿塞纳河向东京宫移动，在实验展览与现代艺术馆中择一深看。",
      "capacity": 3,
      "anchors": [
        "paris-art-basel",
        "paris-palais-tokyo"
      ],
      "routeStops": [
        {
          "poiId": "paris-lodging-area",
          "order": 0,
          "time": "09:30",
          "role": "住宿出发"
        },
        {
          "poiId": "paris-art-basel",
          "order": 1,
          "time": "11:00",
          "role": "艺博会主锚点"
        },
        {
          "poiId": "paris-palais-tokyo",
          "order": 2,
          "time": "16:30",
          "role": "当代艺术主锚点"
        }
      ],
      "candidates": [
        "paris-mam",
        "paris-petit-palais"
      ],
      "routeGeometry": [
        [
          2.3387,
          48.8529
        ],
        [
          2.3125,
          48.8661
        ],
        [
          2.297,
          48.8642
        ]
      ],
      "routeGeometrySource": "公开母版规划级示意线",
      "routeGeometryReviewedAt": "2026-07-17"
    },
    {
      "id": "day-3",
      "date": "2026-10-25",
      "title": "从圆形展厅走进 Marais",
      "city": "Paris",
      "summary": "先看商业交易所的建筑与当代收藏，再向东进入 Marais，把市场、专题馆和街区生活放在同一步行簇。",
      "capacity": 3,
      "anchors": [
        "paris-bourse-commerce",
        "paris-marais"
      ],
      "routeStops": [
        {
          "poiId": "paris-lodging-area",
          "order": 0,
          "time": "09:30",
          "role": "住宿出发"
        },
        {
          "poiId": "paris-bourse-commerce",
          "order": 1,
          "time": "10:30",
          "role": "当代艺术主锚点"
        },
        {
          "poiId": "paris-marais",
          "order": 2,
          "time": "14:30",
          "role": "街区主线"
        }
      ],
      "candidates": [
        "paris-enfants-rouges",
        "paris-picasso",
        "paris-carnavalet"
      ],
      "routeGeometry": [
        [
          2.3387,
          48.8529
        ],
        [
          2.3423,
          48.8629
        ],
        [
          2.3505,
          48.861
        ],
        [
          2.3622,
          48.8588
        ]
      ],
      "routeGeometrySource": "公开母版规划级示意线",
      "routeGeometryReviewedAt": "2026-07-17"
    },
    {
      "id": "day-4",
      "date": "2026-10-26",
      "title": "卢浮宫与花园留白",
      "city": "Paris",
      "summary": "上午只专注卢浮宫选定展区，下午沿杜乐丽向西走，用橘园和花园控制博物馆总量。",
      "capacity": 3,
      "anchors": [
        "paris-louvre",
        "paris-tuileries",
        "paris-orangerie"
      ],
      "routeStops": [
        {
          "poiId": "paris-lodging-area",
          "order": 0,
          "time": "09:00",
          "role": "住宿出发"
        },
        {
          "poiId": "paris-louvre",
          "order": 1,
          "time": "10:00",
          "role": "古典收藏主锚点"
        },
        {
          "poiId": "paris-tuileries",
          "order": 2,
          "time": "15:00",
          "role": "户外休息"
        },
        {
          "poiId": "paris-orangerie",
          "order": 3,
          "time": "16:00",
          "role": "印象派收尾"
        }
      ],
      "candidates": [],
      "routeGeometry": [
        [
          2.3387,
          48.8529
        ],
        [
          2.3376,
          48.8606
        ],
        [
          2.3275,
          48.8635
        ],
        [
          2.3226,
          48.8638
        ]
      ],
      "routeGeometrySource": "公开母版规划级示意线",
      "routeGeometryReviewedAt": "2026-07-17"
    },
    {
      "id": "day-5",
      "date": "2026-10-27",
      "title": "左岸艺术、花园与街区晚餐",
      "city": "Paris",
      "summary": "从奥赛进入十九世纪艺术，下午用罗丹花园降低强度，傍晚向住宿方向回到圣日耳曼。",
      "capacity": 3,
      "anchors": [
        "paris-orsay",
        "paris-rodin",
        "paris-saint-germain-walk"
      ],
      "routeStops": [
        {
          "poiId": "paris-lodging-area",
          "order": 0,
          "time": "09:15",
          "role": "住宿出发"
        },
        {
          "poiId": "paris-orsay",
          "order": 1,
          "time": "10:00",
          "role": "左岸艺术主锚点"
        },
        {
          "poiId": "paris-rodin",
          "order": 2,
          "time": "14:30",
          "role": "花园与雕塑"
        },
        {
          "poiId": "paris-saint-germain-walk",
          "order": 3,
          "time": "17:30",
          "role": "街区收尾"
        }
      ],
      "candidates": [
        "paris-bouillon-racine"
      ],
      "routeGeometry": [
        [
          2.3387,
          48.8529
        ],
        [
          2.3266,
          48.86
        ],
        [
          2.3158,
          48.8553
        ],
        [
          2.3332,
          48.8541
        ]
      ],
      "routeGeometrySource": "公开母版规划级示意线",
      "routeGeometryReviewedAt": "2026-07-17"
    },
    {
      "id": "day-6",
      "date": "2026-10-28",
      "title": "巧克力开幕日后转场巴塞罗那",
      "city": "Transit",
      "summary": "上午去 Salon du Chocolat，把甜点工艺作为巴黎收尾；傍晚跨城，抵达后只入住和休息。",
      "capacity": 2,
      "anchors": [
        "paris-salon-chocolat"
      ],
      "routeStops": [
        {
          "poiId": "paris-lodging-area",
          "order": 0,
          "time": "08:30",
          "role": "退房与出发"
        },
        {
          "poiId": "paris-salon-chocolat",
          "order": 1,
          "time": "10:00",
          "role": "甜点主题主锚点"
        },
        {
          "poiId": "barcelona-lodging-area",
          "order": 2,
          "time": "21:00",
          "role": "抵达与入住"
        }
      ],
      "candidates": [
        "paris-pierre-herme"
      ],
      "routeGeometry": [
        [
          2.3387,
          48.8529
        ],
        [
          2.2882,
          48.8322
        ],
        [
          2.1649,
          41.3918
        ]
      ],
      "routeGeometrySource": "跨城方向示意，不代表实际交通轨迹",
      "routeGeometryReviewedAt": "2026-07-17",
      "transitSegments": [
        {
          "fromPoiId": "paris-salon-chocolat",
          "toPoiId": "barcelona-lodging-area",
          "mode": "航班或铁路",
          "minutes": 420,
          "label": "傍晚跨城，具体方式按预订结果复核"
        }
      ]
    },
    {
      "id": "day-7",
      "date": "2026-10-29",
      "title": "高迪之外的现代主义城市",
      "city": "Barcelona",
      "summary": "上午从圣家堂的结构与光线开始，步行接 Sant Pau，傍晚落到 Gracia 的社区广场和晚餐。",
      "capacity": 3,
      "anchors": [
        "barcelona-sagrada",
        "barcelona-sant-pau",
        "barcelona-gracia"
      ],
      "routeStops": [
        {
          "poiId": "barcelona-lodging-area",
          "order": 0,
          "time": "09:00",
          "role": "住宿出发"
        },
        {
          "poiId": "barcelona-sagrada",
          "order": 1,
          "time": "10:00",
          "role": "高迪主锚点"
        },
        {
          "poiId": "barcelona-sant-pau",
          "order": 2,
          "time": "13:30",
          "role": "现代主义建筑群"
        },
        {
          "poiId": "barcelona-gracia",
          "order": 3,
          "time": "17:30",
          "role": "当地生活收尾"
        }
      ],
      "candidates": [],
      "routeGeometry": [
        [
          2.1649,
          41.3918
        ],
        [
          2.1744,
          41.4036
        ],
        [
          2.1744,
          41.4127
        ],
        [
          2.1567,
          41.4026
        ]
      ],
      "routeGeometrySource": "公开母版规划级示意线",
      "routeGeometryReviewedAt": "2026-07-17"
    },
    {
      "id": "day-8",
      "date": "2026-10-30",
      "title": "高迪住宅与山城花园",
      "city": "Barcelona",
      "summary": "上午沿 Passeig de Gracia 连看两栋住宅，下午上桂尔公园；如果建筑信息过载，米拉之家可以只看外观。",
      "capacity": 3,
      "anchors": [
        "barcelona-casa-batllo",
        "barcelona-pedrera",
        "barcelona-park-guell"
      ],
      "routeStops": [
        {
          "poiId": "barcelona-lodging-area",
          "order": 0,
          "time": "09:00",
          "role": "住宿出发"
        },
        {
          "poiId": "barcelona-casa-batllo",
          "order": 1,
          "time": "10:00",
          "role": "住宅建筑主锚点"
        },
        {
          "poiId": "barcelona-pedrera",
          "order": 2,
          "time": "12:30",
          "role": "结构与屋顶"
        },
        {
          "poiId": "barcelona-park-guell",
          "order": 3,
          "time": "16:00",
          "role": "地形与花园"
        }
      ],
      "candidates": [],
      "routeGeometry": [
        [
          2.1649,
          41.3918
        ],
        [
          2.1619,
          41.3954
        ],
        [
          2.1527,
          41.4145
        ]
      ],
      "routeGeometrySource": "公开母版规划级示意线",
      "routeGeometryReviewedAt": "2026-07-17"
    },
    {
      "id": "day-9",
      "date": "2026-10-31",
      "title": "老城步行与 Castanyada 秋日夜晚",
      "city": "Barcelona",
      "summary": "上午从市场进入老城，午后在 Gothic Quarter 与 El Born 之间慢走，傍晚用栗子、红薯和 panellets 进入 Castanyada。",
      "capacity": 3,
      "anchors": [
        "barcelona-santa-caterina",
        "barcelona-gothic",
        "barcelona-castanyada"
      ],
      "routeStops": [
        {
          "poiId": "barcelona-lodging-area",
          "order": 0,
          "time": "09:00",
          "role": "住宿出发"
        },
        {
          "poiId": "barcelona-santa-caterina",
          "order": 1,
          "time": "10:00",
          "role": "市场开场"
        },
        {
          "poiId": "barcelona-gothic",
          "order": 2,
          "time": "12:00",
          "role": "历史街区步行"
        },
        {
          "poiId": "barcelona-castanyada",
          "order": 3,
          "time": "18:00",
          "role": "秋日传统"
        }
      ],
      "candidates": [
        "barcelona-born",
        "barcelona-picasso",
        "barcelona-la-colmena",
        "barcelona-paradiso"
      ],
      "routeGeometry": [
        [
          2.1649,
          41.3918
        ],
        [
          2.1771,
          41.3863
        ],
        [
          2.1763,
          41.3839
        ],
        [
          2.1747,
          41.3847
        ]
      ],
      "routeGeometrySource": "公开母版规划级示意线",
      "routeGeometryReviewedAt": "2026-07-17"
    },
    {
      "id": "day-10",
      "date": "2026-11-01",
      "title": "Montjuic 艺术与诸圣节语境",
      "city": "Barcelona",
      "summary": "上午上 Montjuic 看加泰罗尼亚艺术与城市视野，下午按天气和离开时间在海边收尾；诸圣节只作为尊重当地生活的文化背景。",
      "capacity": 3,
      "anchors": [
        "barcelona-montjuic",
        "barcelona-mnac"
      ],
      "routeStops": [
        {
          "poiId": "barcelona-lodging-area",
          "order": 0,
          "time": "09:00",
          "role": "住宿出发"
        },
        {
          "poiId": "barcelona-montjuic",
          "order": 1,
          "time": "10:00",
          "role": "山线与花园"
        },
        {
          "poiId": "barcelona-mnac",
          "order": 2,
          "time": "12:00",
          "role": "加泰罗尼亚艺术主锚点"
        }
      ],
      "candidates": [
        "barcelona-all-saints",
        "barcelona-barceloneta"
      ],
      "routeGeometry": [
        [
          2.1649,
          41.3918
        ],
        [
          2.1585,
          41.3634
        ],
        [
          2.1536,
          41.3684
        ]
      ],
      "routeGeometrySource": "公开母版规划级示意线",
      "routeGeometryReviewedAt": "2026-07-17"
    }
  ]
};
