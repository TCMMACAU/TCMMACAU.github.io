/**
 * 節氣短文：以形神（身心）角度為主，附少量節氣文化。
 * key 用 jieqi.ts 嘅繁體名（han）。未有文章嘅節氣，頁面會顯示「整理中」。
 * room：連去相關房間（安神 /anshen、解鬱 /jieyu、安寐 /anmei）。
 */
export type Room = "/anshen" | "/jieyu" | "/anmei";

export type FoodNote = {
  name: string;
  quote: string;
  explain: string;
  /** 共用植株縮圖（public/foods/{id}.jpg），對齊四時調攝圖庫 */
  img?: string;
};

export type Recipe = {
  title: string;
  ingredients: string[];
  steps: string[];
};

export type SeasonFood = {
  kicker: string;
  intro: string;
  foods: FoodNote[];
  recipe: Recipe;
  note: string;
  source: string;
};

/** 每個節氣嘅時令飲食（只引用已核對嘅《隨息居飲食譜》原文）。 */
/** 時令飲食文末連去四時調攝當季／當令飲食頁；只喺該節氣短文顯示時出現。粵語文案按已確認定稿。 */
export type DietRelated = {
  lead: { yue: string; cmn: string; en: string };
  links: { href: string; yue: string; cmn: string; en: string }[];
};

export const JIEQI_FOOD: Record<string, { yue: SeasonFood; cmn: SeasonFood; en: SeasonFood; urls: string[]; relatedDiet?: DietRelated }> = {
  寒露: {
    urls: ["https://ctext.org/wiki.pl?chapter=903886&if=gb"],
    relatedDiet: {
      lead: {
        yue: "如果想再睇呢個秋天其他時令食材嘅性味同煮法，可以去「四時調攝」嘅秋季食單了解多啲。",
        cmn: "如果想再看這個秋天其他時令食材的性味與做法，可以到「四時調攝」的秋季食單了解更多。",
        en: "If you would like to see other autumn seasonal ingredients and how they are prepared, you can learn more on the autumn food list at “Four Seasons Attunement”.",
      },
      links: [
        { href: "https://tcmmacau.github.io/yangsheng/suixi/?season=autumn", yue: "秋季食單", cmn: "秋季食單", en: "Autumn food list" },
      ],
    },
    yue: {
      kicker: "時令飲食 · 隨息居",
      intro: "清代王士雄嘅《隨息居飲食譜》，記錄咗好多日常食材嘅性味。秋天梨同百合當造，以下係書中原文，同一個屋企做得到嘅食法。",
      foods: [
        {
          name: "梨",
          img: "/foods/pear.jpg",
          quote: "「梨甘涼。潤肺，清胃，涼心，滌熱息風，化痰已嗽，養陰濡燥……中虛寒瀉、乳婦、金瘡忌之。新產及病後，須蒸熟食之。」",
          explain: "書中話梨味甘、性涼，屬滋潤一類嘅水果；亦提醒腸胃虛寒、易肚瀉嘅人唔宜，產後同病後要蒸熟先食。",
        },
        {
          name: "百合",
          img: "/foods/lily.jpg",
          quote: "「百合甘平。潤肺，補胃，清心，定魄，息驚，澤膚……或蒸或煮，而淡食之……風寒痰嗽、中寒便滑者勿食。」",
          explain: "書中話百合味甘、性平，建議蒸或者煮，淡淡哋食；傷風咳、腸胃寒、大便稀嘅時候就唔好食。",
        },
      ],
      recipe: {
        title: "百合蒸雪梨",
        ingredients: ["雪梨 1 個", "鮮百合 半個（約 20 克；乾百合要先浸軟）", "清水 少量", "冰糖 少許（可以唔放）"],
        steps: [
          "雪梨洗淨，切去頂部當蓋，用匙羹挖走梨心。",
          "鮮百合剝瓣洗淨，放入梨中間，加少量清水同冰糖。",
          "蓋返梨蓋，放碗入面，隔水中火蒸約 30 至 40 分鐘，至梨身軟身。",
          "攤暖先食，連汁一齊飲。",
        ],
      },
      note: "以上係傳統飲食文化介紹，唔係食療處方，亦唔保證有任何效果。飲食因人而異，有病情或者食緊藥，請先問醫師。",
      source: "原文出處：王士雄《隨息居飲食譜》果食類「梨」「百合」。",
    },
    cmn: {
      kicker: "時令飲食 · 隨息居",
      intro: "清代王士雄的《隨息居飲食譜》，記錄了許多日常食材的性味。秋天正是梨與百合的時節，以下是書中原文，和一個在家做得到的食法。",
      foods: [
        {
          name: "梨",
          img: "/foods/pear.jpg",
          quote: "「梨甘涼。潤肺，清胃，涼心，滌熱息風，化痰已嗽，養陰濡燥……中虛寒瀉、乳婦、金瘡忌之。新產及病後，須蒸熟食之。」",
          explain: "書中說梨味甘、性涼，屬滋潤一類的水果；也提醒腸胃虛寒、容易腹瀉的人不宜，產後與病後要蒸熟再吃。",
        },
        {
          name: "百合",
          img: "/foods/lily.jpg",
          quote: "「百合甘平。潤肺，補胃，清心，定魄，息驚，澤膚……或蒸或煮，而淡食之……風寒痰嗽、中寒便滑者勿食。」",
          explain: "書中說百合味甘、性平，建議蒸或煮，清淡地吃；傷風咳嗽、腸胃寒、大便稀的時候就不要吃。",
        },
      ],
      recipe: {
        title: "百合蒸雪梨",
        ingredients: ["雪梨 1 個", "鮮百合 半個（約 20 克；乾百合要先泡軟）", "清水 少量", "冰糖 少許（可不放）"],
        steps: [
          "雪梨洗淨，切下頂部當蓋，用小匙挖去梨心。",
          "鮮百合剝瓣洗淨，放進梨中間，加少量清水與冰糖。",
          "蓋回梨蓋，放入碗中，隔水中火蒸約 30 至 40 分鐘，至梨身變軟。",
          "放至溫熱再吃，連汁一起喝。",
        ],
      },
      note: "以上是傳統飲食文化介紹，不是食療處方，也不保證任何效果。飲食因人而異，有病情或正在服藥，請先問醫師。",
      source: "原文出處：王士雄《隨息居飲食譜》果食類「梨」「百合」。",
    },
    en: {
      kicker: "Seasonal food · Suixiju",
      intro: "The Qing-dynasty doctor Wang Shixiong's Suixiju Yinshipu (隨息居飲食譜) records the nature and flavour of many everyday foods. Pear and lily bulb are in season in autumn; below are the book's original words, and one way of preparing them that can be done at home.",
      foods: [
        {
          name: "Pear",
          img: "/foods/pear.jpg",
          quote: "「梨甘涼。潤肺，清胃，涼心，滌熱息風，化痰已嗽，養陰濡燥……中虛寒瀉、乳婦、金瘡忌之。新產及病後，須蒸熟食之。」",
          explain: "The book says pear is sweet in flavour and cool in nature, a moistening kind of fruit; it also warns that people with a weak, cold stomach who are prone to loose stools should avoid it, and that after childbirth or illness it should be steamed before eating.",
        },
        {
          name: "Lily bulb",
          img: "/foods/lily.jpg",
          quote: "「百合甘平。潤肺，補胃，清心，定魄，息驚，澤膚……或蒸或煮，而淡食之……風寒痰嗽、中寒便滑者勿食。」",
          explain: "The book says lily bulb is sweet and neutral in nature, and suggests steaming or boiling it and eating it plainly; it should not be eaten during a wind-cold cough, a cold stomach or loose stools.",
        },
      ],
      recipe: {
        title: "Steamed Snow Pear with Lily Bulb",
        ingredients: ["1 snow pear", "Half a fresh lily bulb (about 20 g; soak dried lily bulb until soft first)", "A little water", "A little rock sugar (optional)"],
        steps: [
          "Wash the snow pear, cut off the top to use as a lid, and scoop out the core with a small spoon.",
          "Separate and wash the fresh lily bulb petals, place them inside the pear, and add a little water and rock sugar.",
          "Put the lid back on, place the pear in a bowl, and steam over water on medium heat for about 30 to 40 minutes, until the pear is soft.",
          "Let it cool until warm before eating, and drink the juice with it.",
        ],
      },
      note: "The above introduces traditional food culture. It is not a dietary-therapy prescription and does not guarantee any effect. Food affects people differently; if you have a medical condition or are taking medication, please ask a doctor first.",
      source: "Source: Wang Shixiong, Suixiju Yinshipu (隨息居飲食譜), fruit section, \u201cPear\u201d and \u201cLily bulb\u201d.",
    },
  },
  霜降: {
    urls: ["https://ctext.org/wiki.pl?chapter=903886&if=gb", "http://www.wenxue100.com/book_ZhongYi/670_136.thtml"],
    relatedDiet: {
      lead: {
        yue: "如果想再睇呢個秋天其他時令食材嘅性味同煮法，可以去「四時調攝」嘅秋季食單了解多啲。",
        cmn: "如果想再看這個秋天其他時令食材的性味與做法，可以到「四時調攝」的秋季食單了解更多。",
        en: "If you would like to see other autumn seasonal ingredients and how they are prepared, you can learn more on the autumn food list at “Four Seasons Attunement”.",
      },
      links: [
        { href: "https://tcmmacau.github.io/yangsheng/suixi/?season=autumn", yue: "秋季食單", cmn: "秋季食單", en: "Autumn food list" },
      ],
    },
    yue: {
      kicker: "時令飲食 · 隨息居",
      intro: "清代王士雄嘅《隨息居飲食譜》，記錄咗好多日常食材嘅性味。霜降前後柿當造，鮮柿同柿餅喺書中分開記載，以下係原文，同一個屋企做得到嘅食法。",
      foods: [
        {
          name: "鮮柿",
          img: "/foods/persimmon.jpg",
          quote: "「鮮柿甘寒。養肺胃之陰，宜於火燥津枯之體。以大而無核，熟透不澀者良……凡中氣虛寒，痰濕內盛，外感風寒，胸腹痞悶，產後，病後，瀉痢……皆忌之。不可與蟹同食。」",
          explain: "書中話鮮柿味甘、性寒，要揀大、無核、熟透唔澀嘅；亦提醒腸胃虛寒、傷風、產後同病後嘅人唔宜，同埋唔好同蟹一齊食。",
        },
        {
          name: "柿餅",
          img: "/foods/dried-persimmon.jpg",
          quote: "「乾柿甘平。健脾補胃，潤肺澀腸……老稚咸宜，果中聖品……柿餅、柿花功用相似，體堅耐久。」",
          explain: "書中話曬乾嘅柿味甘、性平，比鮮柿溫和，老人細路都啱；柿餅耐放，秋冬食好方便。",
        },
      ],
      recipe: {
        title: "飯面蒸柿餅",
        ingredients: ["柿餅 1 至 2 個", "煮緊嘅白飯 一煲（或者用碗隔水蒸）"],
        steps: [
          "柿餅用清水沖一沖，抹乾表面白霜外嘅灰塵（白霜可以保留）。",
          "飯煮到收水、面上見氣孔時，將柿餅放喺飯面，蓋返煲蓋。",
          "跟飯一齊焗熟，約 10 至 15 分鐘；冇煮飯嘅話，可以放碗隔水蒸 10 分鐘。",
          "攤暖先食，慢慢咀嚼。",
        ],
      },
      note: "以上係傳統飲食文化介紹，唔係食療處方，亦唔保證有任何效果。飲食因人而異，有病情或者食緊藥，請先問醫師。",
      source: "原文出處：王士雄《隨息居飲食譜》果食類「柿」。",
    },
    cmn: {
      kicker: "時令飲食 · 隨息居",
      intro: "清代王士雄的《隨息居飲食譜》，記錄了許多日常食材的性味。霜降前後正是柿子的時節，鮮柿與柿餅在書中分開記載，以下是原文，和一個在家做得到的食法。",
      foods: [
        {
          name: "鮮柿",
          img: "/foods/persimmon.jpg",
          quote: "「鮮柿甘寒。養肺胃之陰，宜於火燥津枯之體。以大而無核，熟透不澀者良……凡中氣虛寒，痰濕內盛，外感風寒，胸腹痞悶，產後，病後，瀉痢……皆忌之。不可與蟹同食。」",
          explain: "書中說鮮柿味甘、性寒，要挑大、無核、熟透不澀的；也提醒腸胃虛寒、感冒、產後與病後的人不宜，並且不要與螃蟹同吃。",
        },
        {
          name: "柿餅",
          img: "/foods/dried-persimmon.jpg",
          quote: "「乾柿甘平。健脾補胃，潤肺澀腸……老稚咸宜，果中聖品……柿餅、柿花功用相似，體堅耐久。」",
          explain: "書中說曬乾的柿味甘、性平，比鮮柿溫和，老人小孩都適合；柿餅耐放，秋冬吃起來很方便。",
        },
      ],
      recipe: {
        title: "飯上蒸柿餅",
        ingredients: ["柿餅 1 至 2 個", "正在煮的白飯 一鍋（或用碗隔水蒸）"],
        steps: [
          "柿餅用清水略沖，擦去表面白霜以外的灰塵（白霜可保留）。",
          "飯煮到收水、表面出現氣孔時，把柿餅放在飯上，蓋回鍋蓋。",
          "隨飯一起燜熟，約 10 至 15 分鐘；沒有煮飯的話，可放碗中隔水蒸 10 分鐘。",
          "放至溫熱再吃，慢慢咀嚼。",
        ],
      },
      note: "以上是傳統飲食文化介紹，不是食療處方，也不保證任何效果。飲食因人而異，有病情或正在服藥，請先問醫師。",
      source: "原文出處：王士雄《隨息居飲食譜》果食類「柿」。",
    },
    en: {
      kicker: "Seasonal food · Suixiju",
      intro: "The Qing-dynasty doctor Wang Shixiong's Suixiju Yinshipu (隨息居飲食譜) records the nature and flavour of many everyday foods. Persimmons are in season around Frost's Descent, and fresh persimmon and dried persimmon are recorded separately in the book; below are the original words, and one way of preparing them that can be done at home.",
      foods: [
        {
          name: "Fresh persimmon",
          img: "/foods/persimmon.jpg",
          quote: "「鮮柿甘寒。養肺胃之陰，宜於火燥津枯之體。以大而無核，熟透不澀者良……凡中氣虛寒，痰濕內盛，外感風寒，胸腹痞悶，產後，病後，瀉痢……皆忌之。不可與蟹同食。」",
          explain: "The book says fresh persimmon is sweet and cold in nature, and to choose large, seedless fruit that is fully ripe and not astringent; it also warns that people with a weak, cold stomach, those with a cold, and those after childbirth or illness should avoid it, and that it should not be eaten together with crab.",
        },
        {
          name: "Dried persimmon",
          img: "/foods/dried-persimmon.jpg",
          quote: "「乾柿甘平。健脾補胃，潤肺澀腸……老稚咸宜，果中聖品……柿餅、柿花功用相似，體堅耐久。」",
          explain: "The book says dried persimmon is sweet and neutral in nature, gentler than fresh persimmon, and suitable for old and young alike; dried persimmons keep well, which makes them convenient to eat in autumn and winter.",
        },
      ],
      recipe: {
        title: "Dried Persimmon Steamed on Rice",
        ingredients: ["1 to 2 dried persimmons", "A pot of white rice that is cooking (or steam in a bowl over water)"],
        steps: [
          "Rinse the dried persimmons briefly in clean water and wipe off any dust beyond the white bloom on the surface (the bloom can be kept).",
          "When the rice has absorbed its water and small steam holes appear on the surface, lay the persimmons on top of the rice and put the lid back on.",
          "Let them cook with the rice for about 10 to 15 minutes; if you are not cooking rice, steam them in a bowl over water for 10 minutes.",
          "Let them cool until warm before eating, and chew slowly.",
        ],
      },
      note: "The above introduces traditional food culture. It is not a dietary-therapy prescription and does not guarantee any effect. Food affects people differently; if you have a medical condition or are taking medication, please ask a doctor first.",
      source: "Source: Wang Shixiong, Suixiju Yinshipu (隨息居飲食譜), fruit section, \u201cPersimmon\u201d.",
    },
  },
  立冬: {
    urls: ["https://ctext.org/wiki.pl?chapter=903886&if=gb", "https://jicheng.tw/tcm/book/%E9%9A%A8%E6%81%AF%E5%B1%85%E9%A3%B2%E9%A3%9F%E8%AD%9C/index.html"],
    relatedDiet: {
      lead: {
        yue: "如果想再睇呢個冬天其他時令食材嘅性味同煮法，可以去「四時調攝」嘅冬季食單了解多啲。",
        cmn: "如果想再看這個冬天其他時令食材的性味與做法，可以到「四時調攝」的冬季食單了解更多。",
        en: "If you would like to see other winter seasonal ingredients and how they are prepared, you can learn more on the winter food list at “Four Seasons Attunement”.",
      },
      links: [
        { href: "https://tcmmacau.github.io/yangsheng/suixi/?season=winter", yue: "冬季食單", cmn: "冬季食單", en: "Winter food list" },
      ],
    },
    yue: {
      kicker: "時令飲食 · 隨息居",
      intro: "清代王士雄嘅《隨息居飲食譜》，記錄咗好多日常食材嘅性味。立冬前後天氣轉寒，栗同乾棗係書中常見嘅秋冬果食，以下係原文，同一個屋企做得到嘅食法。",
      foods: [
        {
          name: "栗",
          img: "/foods/chestnut.jpg",
          quote: "「栗甘平。補腎，益氣，厚腸，止瀉，耐飢，最利腰腳，解羊肉毒。……凡食均須細嚼，連液吞咽，則有益。若頓食至飽，反壅氣傷脾。……以生極難化，熟最滯氣也。」",
          explain: "書中話栗味甘、性平，要慢慢咀嚼連汁吞；亦提醒唔好一次食飽，外感未清、產後同病後嘅人唔宜。生栗難消化，熟栗又容易滯氣。",
        },
        {
          name: "乾棗",
          img: "/foods/jujube.jpg",
          quote: "「乾者甘溫。補脾養胃，滋營充液，潤肺安神。食之耐飢，亦可浸酒。……多食皆能生蟲、助熱、損齒、生痰。凡小兒、產後，及溫熱、暑濕諸病前後、黃疸、腫脹、疳積、痰滯，並忌之。」",
          explain: "書中話乾棗味甘、性溫，比鮮棗溫和；亦提醒小兒、產後同埋濕熱病前後唔宜多食。",
        },
      ],
      recipe: {
        title: "紅棗煨栗",
        ingredients: ["板栗 約 150 克（約 12 至 15 粒）", "紅棗 6 至 8 粒（去核更好）", "清水 適量", "冰糖 少許（可以唔放）"],
        steps: [
          "板栗殼劃一刀，放入滾水煮約 3 至 5 分鐘，撈起剝殼同衣。",
          "紅棗洗淨；想淡啲可以去核。",
          "鍋入栗肉、紅棗同清水，水蓋過面約一指，大火滾起轉中細火煨約 25 至 30 分鐘，至栗身軟身。",
          "可加少許冰糖再煨數分鐘；攤暖先食，連汁一齊飲。",
        ],
      },
      note: "以上係傳統飲食文化介紹，唔係食療處方，亦唔保證有任何效果。飲食因人而異，有病情或者食緊藥，請先問醫師。",
      source: "原文出處：王士雄《隨息居飲食譜》果食類「栗」「棗」。",
    },
    cmn: {
      kicker: "時令飲食 · 隨息居",
      intro: "清代王士雄的《隨息居飲食譜》，記錄了許多日常食材的性味。立冬前後天氣轉寒，栗與乾棗是書中常見的秋冬果食，以下是原文，和一個在家做得到的食法。",
      foods: [
        {
          name: "栗",
          img: "/foods/chestnut.jpg",
          quote: "「栗甘平。補腎，益氣，厚腸，止瀉，耐飢，最利腰腳，解羊肉毒。……凡食均須細嚼，連液吞咽，則有益。若頓食至飽，反壅氣傷脾。……以生極難化，熟最滯氣也。」",
          explain: "書中說栗味甘、性平，要細細咀嚼連汁吞下；也提醒不要一次吃太飽，外感未清、產後與病後的人不宜。生栗難消化，熟栗又容易滯氣。",
        },
        {
          name: "乾棗",
          img: "/foods/jujube.jpg",
          quote: "「乾者甘溫。補脾養胃，滋營充液，潤肺安神。食之耐飢，亦可浸酒。……多食皆能生蟲、助熱、損齒、生痰。凡小兒、產後，及溫熱、暑濕諸病前後、黃疸、腫脹、疳積、痰滯，並忌之。」",
          explain: "書中說乾棗味甘、性溫，比鮮棗溫和；也提醒小兒、產後以及濕熱病前後不宜多吃。",
        },
      ],
      recipe: {
        title: "紅棗煨栗",
        ingredients: ["板栗 約 150 克（約 12 至 15 粒）", "紅棗 6 至 8 粒（去核更好）", "清水 適量", "冰糖 少許（可不放）"],
        steps: [
          "板栗殼上劃一刀，放入沸水煮約 3 至 5 分鐘，撈起剝去殼與衣。",
          "紅棗洗淨；想淡一些可以去核。",
          "鍋中放入栗肉、紅棗與清水，水蓋過面約一指，大火煮開後轉中小火煨約 25 至 30 分鐘，至栗身變軟。",
          "可加少許冰糖再煨數分鐘；放至溫熱再吃，連汁一起喝。",
        ],
      },
      note: "以上是傳統飲食文化介紹，不是食療處方，也不保證任何效果。飲食因人而異，有病情或正在服藥，請先問醫師。",
      source: "原文出處：王士雄《隨息居飲食譜》果食類「栗」「棗」。",
    },
    en: {
      kicker: "Seasonal food · Suixiju",
      intro: "The Qing-dynasty doctor Wang Shixiong's Suixiju Yinshipu (隨息居飲食譜) records the nature and flavour of many everyday foods. Around the Start of Winter, chestnut and dried jujube are common autumn–winter fruits in the book; below are the original words, and one way of preparing them that can be done at home.",
      foods: [
        {
          name: "Chestnut",
          img: "/foods/chestnut.jpg",
          quote: "「栗甘平。補腎，益氣，厚腸，止瀉，耐飢，最利腰腳，解羊肉毒。……凡食均須細嚼，連液吞咽，則有益。若頓食至飽，反壅氣傷脾。……以生極難化，熟最滯氣也。」",
          explain: "The book says chestnut is sweet and neutral in nature, and should be chewed finely and swallowed with its juice; it also warns against eating until full in one sitting, and that people still clearing an external cold, after childbirth or illness should avoid it. Raw chestnut is hard to digest; cooked chestnut tends to stagnate qi.",
        },
        {
          name: "Dried jujube",
          img: "/foods/jujube.jpg",
          quote: "「乾者甘溫。補脾養胃，滋營充液，潤肺安神。食之耐飢，亦可浸酒。……多食皆能生蟲、助熱、損齒、生痰。凡小兒、產後，及溫熱、暑濕諸病前後、黃疸、腫脹、疳積、痰滯，並忌之。」",
          explain: "The book says dried jujube is sweet and warm in nature, milder than fresh dates; it also warns that children, those after childbirth, and those around damp-heat illnesses should not eat much of it.",
        },
      ],
      recipe: {
        title: "Chestnuts Simmered with Red Dates",
        ingredients: ["About 150 g chestnuts (about 12 to 15)", "6 to 8 red dates (better pitted)", "Water as needed", "A little rock sugar (optional)"],
        steps: [
          "Score each chestnut shell, boil in water for about 3 to 5 minutes, then peel off the shell and inner skin.",
          "Wash the red dates; pit them if you want a milder taste.",
          "Put the chestnut meat, dates and water in a pot, covering by about a finger's width; bring to a boil, then simmer on medium-low for about 25 to 30 minutes, until the chestnuts are soft.",
          "Add a little rock sugar and simmer a few more minutes if you like; let cool until warm before eating, and drink the broth with it.",
        ],
      },
      note: "The above introduces traditional food culture. It is not a dietary-therapy prescription and does not guarantee any effect. Food affects people differently; if you have a medical condition or are taking medication, please ask a doctor first.",
      source: "Source: Wang Shixiong, Suixiju Yinshipu (隨息居飲食譜), fruit section, \u201cChestnut\u201d and \u201cJujube\u201d.",
    },
  },

  小雪: {
    urls: ["https://ctext.org/wiki.pl?chapter=903886&if=gb", "https://jicheng.tw/tcm/book/%E9%9A%A8%E6%81%AF%E5%B1%85%E9%A3%B2%E9%A3%9F%E8%AD%9C/index.html"],
    relatedDiet: {
      lead: {
        yue: "如果想再睇呢個冬天其他時令食材嘅性味同煮法，或者小雪嘅家常湯水同茶飲，可以去「四時調攝」了解多啲。",
        cmn: "如果想再看這個冬天其他時令食材的性味與做法，或者小雪的家常湯水和茶飲，可以到「四時調攝」了解更多。",
        en: "If you would like to see other winter seasonal ingredients and how they are prepared, or simple Minor Snow soups and teas, you can learn more at “Four Seasons Attunement”.",
      },
      links: [
        { href: "https://tcmmacau.github.io/yangsheng/suixi/?season=winter", yue: "冬季食單", cmn: "冬季食單", en: "Winter food list" },
        { href: "https://tcmmacau.github.io/yangsheng/shiling/#xiaoxue", yue: "小雪食譜同茶飲", cmn: "小雪食譜與茶飲", en: "Minor Snow recipes and teas" },
      ],
    },
    yue: {
      kicker: "時令飲食 · 隨息居",
      intro: "清代王士雄嘅《隨息居飲食譜》，記錄咗好多日常食材嘅性味。小雪前後天氣再涼，胡桃同生薑係書中常見、澳門屋企又易買到嘅暖食材料，以下係書中原文，同一個屋企做得到嘅食法。",
      foods: [
        {
          name: "胡桃",
          img: "/foods/walnut.jpg",
          quote: "「胡桃（一名核桃）甘溫。潤肺，益腎，利腸……以殼薄、肉厚、味甜者良。……惟助火生痰，非虛寒者，勿多食也。」",
          explain: "書中話胡桃味甘、性溫，要揀殼薄、肉厚、味甜嘅；亦提醒佢會助火生痰，唔係虛寒體質就唔好食太多。",
        },
        {
          name: "生薑",
          img: "/foods/ginger.jpg",
          quote: "「姜辛熱。散風寒，溫中，去痰濕……可醬漬，可糖醃。多食、久食，耗液傷營。……均忌之。」",
          explain: "書中話姜味辛、性熱；可以醬或者糖醃。亦提醒多食、久食會耗液；內熱、目疾、喉患、血證、瘡瘍同病後等人唔宜。",
        },
      ],
      recipe: {
        title: "薑煮胡桃",
        ingredients: ["胡桃肉 4 至 6 粒", "生薑 2 至 3 片（約拇指厚）", "清水 約 300 毫升", "紅糖或冰糖 少許（可以唔放）"],
        steps: [
          "胡桃肉略掰細；生薑洗淨切片。",
          "小鍋入清水同薑片，大火滾起後轉細火煮約 5 分鐘。",
          "放入胡桃肉，再煮約 3 至 5 分鐘；想甜可以落少許糖。",
          "趁暖慢慢飲同食；一次唔好食太多胡桃。",
        ],
      },
      note: "以上係傳統飲食文化介紹，唔係食療處方，亦唔保證有任何效果。飲食因人而異，有病情或者食緊藥，請先問醫師。",
      source: "原文出處：王士雄《隨息居飲食譜》果食類「胡桃」、蔬食類「姜」。",
    },
    cmn: {
      kicker: "時令飲食 · 隨息居",
      intro: "清代王士雄的《隨息居飲食譜》，記錄了許多日常食材的性味。小雪前後天氣再涼，胡桃與生薑是書中常見、澳門家裏又容易買到的暖食材料，以下是書中原文，和一個在家做得到的食法。",
      foods: [
        {
          name: "胡桃",
          img: "/foods/walnut.jpg",
          quote: "「胡桃（一名核桃）甘溫。潤肺，益腎，利腸……以殼薄、肉厚、味甜者良。……惟助火生痰，非虛寒者，勿多食也。」",
          explain: "書中說胡桃味甘、性溫，要挑殼薄、肉厚、味甜的；也提醒它會助火生痰，不是虛寒體質就不要多吃。",
        },
        {
          name: "生薑",
          img: "/foods/ginger.jpg",
          quote: "「姜辛熱。散風寒，溫中，去痰濕……可醬漬，可糖醃。多食、久食，耗液傷營。……均忌之。」",
          explain: "書中說姜味辛、性熱；可以醬或糖醃。也提醒多食、久食會耗液；內熱、目疾、喉患、血證、瘡瘍與病後等人不宜。",
        },
      ],
      recipe: {
        title: "薑煮胡桃",
        ingredients: ["胡桃肉 4 至 6 粒", "生薑 2 至 3 片（約拇指厚）", "清水 約 300 毫升", "紅糖或冰糖 少許（可不放）"],
        steps: [
          "胡桃肉略掰碎；生薑洗淨切片。",
          "小鍋放入清水與薑片，大火煮開後轉小火煮約 5 分鐘。",
          "放入胡桃肉，再煮約 3 至 5 分鐘；想甜可加少許糖。",
          "趁暖慢慢飲用並食用；一次不要吃太多胡桃。",
        ],
      },
      note: "以上是傳統飲食文化介紹，不是食療處方，也不保證任何效果。飲食因人而異，有病情或正在服藥，請先問醫師。",
      source: "原文出處：王士雄《隨息居飲食譜》果食類「胡桃」、蔬食類「姜」。",
    },
    en: {
      kicker: "Seasonal food · Suixiju",
      intro: "The Qing-dynasty doctor Wang Shixiong's Suixiju Yinshipu (隨息居飲食譜) records the nature and flavour of many everyday foods. Around Minor Snow the weather cools further; walnut and fresh ginger are common warming ingredients in the book and easy to find in a Macau kitchen. Below are the book's original words, and one way of preparing them that can be done at home.",
      foods: [
        {
          name: "Walnut",
          img: "/foods/walnut.jpg",
          quote: "「胡桃（一名核桃）甘溫。潤肺，益腎，利腸……以殼薄、肉厚、味甜者良。……惟助火生痰，非虛寒者，勿多食也。」",
          explain: "The book says walnut is sweet and warm in nature, and to choose ones with thin shells, thick kernels and a sweet taste; it also warns that it can assist fire and generate phlegm, and that those who are not of a deficient-cold constitution should not eat much of it.",
        },
        {
          name: "Fresh ginger",
          img: "/foods/ginger.jpg",
          quote: "「姜辛熱。散風寒，溫中，去痰濕……可醬漬，可糖醃。多食、久食，耗液傷營。……均忌之。」",
          explain: "The book says ginger is acrid and hot in nature, and may be pickled with sauce or sugar. It also warns that eating much of it, or for a long time, consumes fluids; people with internal heat, eye or throat conditions, bleeding disorders, sores, and those after illness should avoid it.",
        },
      ],
      recipe: {
        title: "Ginger-boiled Walnuts",
        ingredients: ["4 to 6 walnut kernels", "2 to 3 slices of fresh ginger (about as thick as a thumb)", "About 300 ml water", "A little brown sugar or rock sugar (optional)"],
        steps: [
          "Break the walnut kernels into slightly smaller pieces; wash and slice the ginger.",
          "Put the water and ginger slices in a small pot, bring to a boil, then simmer on low heat for about 5 minutes.",
          "Add the walnut kernels and cook for another 3 to 5 minutes; add a little sugar if you like it sweet.",
          "Drink and eat slowly while warm; do not eat too many walnuts at one sitting.",
        ],
      },
      note: "The above introduces traditional food culture. It is not a dietary-therapy prescription and does not guarantee any effect. Food affects people differently; if you have a medical condition or are taking medication, please ask a doctor first.",
      source: "Source: Wang Shixiong, Suixiju Yinshipu (隨息居飲食譜), fruit section, \u201cWalnut\u201d and vegetable section, \u201cGinger\u201d.",
    },
  },

  大雪: {
    urls: ["https://ctext.org/wiki.pl?chapter=903886&if=gb", "https://jicheng.tw/tcm/book/%E9%9A%A8%E6%81%AF%E5%B1%85%E9%A3%B2%E9%A3%9F%E8%AD%9C/index.html"],
    relatedDiet: {
      lead: {
        yue: "如果想再睇呢個冬天其他時令食材嘅性味同煮法，或者大雪嘅家常湯水，可以去「四時調攝」了解多啲。",
        cmn: "如果想再看這個冬天其他時令食材的性味與做法，或者大雪的家常湯水，可以到「四時調攝」了解更多。",
        en: "If you would like to see other winter seasonal ingredients and how they are prepared, or simple Major Snow soups, you can learn more at “Four Seasons Attunement”.",
      },
      links: [
        { href: "https://tcmmacau.github.io/yangsheng/suixi/?season=winter", yue: "冬季食單", cmn: "冬季食單", en: "Winter food list" },
        { href: "https://tcmmacau.github.io/yangsheng/shiling/#daxue", yue: "大雪家常湯水", cmn: "大雪家常湯水", en: "Major Snow soups" },
      ],
    },
    yue: {
      kicker: "時令飲食 · 隨息居",
      intro: "清代王士雄嘅《隨息居飲食譜》，記錄咗好多日常食材嘅性味。大雪前後夜再長、天氣再寒，藕同蓮子係書中常見、澳門屋企又易買到嘅材料，以下係書中原文，同一個屋企做得到嘅食法。",
      foods: [
        {
          name: "藕",
          img: "/foods/lotus-root.jpg",
          quote: "「藕甘平。生食生津，行瘀止渴，除煩開胃，消食析酲……熟食補虛，養心生血，開胃舒郁，止瀉充飢……以肥白純甘者良。生食宜鮮嫩，煮食宜壯老……市中熟藕多雜穢物，故易糜爛，最不宜食，諸病皆忌。」",
          explain: "書中話藕味甘、性平；生食偏清、熟食偏補。要揀肥白、味純甘嘅，煮食宜用較老嘅藕；亦提醒唔好買街外已經煮熟嗰啲，最好自家買鮮藕返嚟煮。",
        },
        {
          name: "蓮子",
          quote: "「藕實（即蓮子）鮮者甘平，清心養胃。……乾者甘溫，可生可熟，安神補氣，鎮逆止嘔……但性澀滯氣，生食須細嚼，熟食須開水泡，剝衣挑心煨極爛。凡外感前後、瘧疸疳痔、氣鬱痞脹、溺赤便秘、食不運化及新產後皆忌之。」",
          explain: "書中話乾蓮子味甘、性溫，可以安神；熟食要先用開水浸，剝衣、挑心，再煨至軟爛。亦提醒外感前後、氣滯腹脹、消化唔好同產後初期嘅人唔宜。",
        },
      ],
      recipe: {
        title: "蓮子煨藕",
        ingredients: ["鮮藕 1 節（約 200 克）", "乾蓮子 15 至 20 粒", "清水 適量", "冰糖 少許（可以唔放）"],
        steps: [
          "乾蓮子先用溫水浸約 1 小時，剝去外衣，挑走蓮心。",
          "鮮藕洗淨，削皮，切厚片。",
          "鍋入清水、蓮子同藕片，水蓋過面約一指，大火滾起轉中細火煨約 30 至 40 分鐘，至蓮子同藕都軟身。",
          "想甜可以落少許冰糖再煨數分鐘；攤暖先食，連汁一齊飲。",
        ],
      },
      note: "以上係傳統飲食文化介紹，唔係食療處方，亦唔保證有任何效果。飲食因人而異，有病情或者食緊藥，請先問醫師。",
      source: "原文出處：王士雄《隨息居飲食譜》果食類「藕」「藕實」。",
    },
    cmn: {
      kicker: "時令飲食 · 隨息居",
      intro: "清代王士雄的《隨息居飲食譜》，記錄了許多日常食材的性味。大雪前後夜更長、天氣更寒，藕與蓮子是書中常見、澳門家裏又容易買到的材料，以下是書中原文，和一個在家做得到的食法。",
      foods: [
        {
          name: "藕",
          img: "/foods/lotus-root.jpg",
          quote: "「藕甘平。生食生津，行瘀止渴，除煩開胃，消食析酲……熟食補虛，養心生血，開胃舒郁，止瀉充飢……以肥白純甘者良。生食宜鮮嫩，煮食宜壯老……市中熟藕多雜穢物，故易糜爛，最不宜食，諸病皆忌。」",
          explain: "書中說藕味甘、性平；生食偏清、熟食偏補。要挑肥白、味純甘的，煮食宜用較老的藕；也提醒不要買街上已經煮熟的，最好自己買鮮藕回家煮。",
        },
        {
          name: "蓮子",
          quote: "「藕實（即蓮子）鮮者甘平，清心養胃。……乾者甘溫，可生可熟，安神補氣，鎮逆止嘔……但性澀滯氣，生食須細嚼，熟食須開水泡，剝衣挑心煨極爛。凡外感前後、瘧疸疳痔、氣鬱痞脹、溺赤便秘、食不運化及新產後皆忌之。」",
          explain: "書中說乾蓮子味甘、性溫，可以安神；熟食要先用開水浸泡，剝衣、挑心，再煨至軟爛。也提醒外感前後、氣滯腹脹、消化不好和產後初期的人不宜。",
        },
      ],
      recipe: {
        title: "蓮子煨藕",
        ingredients: ["鮮藕 1 節（約 200 克）", "乾蓮子 15 至 20 粒", "清水 適量", "冰糖 少許（可不放）"],
        steps: [
          "乾蓮子先用溫水浸泡約 1 小時，剝去外衣，挑去蓮心。",
          "鮮藕洗淨，削皮，切成厚片。",
          "鍋中放入清水、蓮子與藕片，水蓋過面約一指，大火煮開後轉中小火煨約 30 至 40 分鐘，至蓮子與藕都變軟。",
          "想甜可加少許冰糖再煨數分鐘；放至溫熱再吃，連汁一起喝。",
        ],
      },
      note: "以上是傳統飲食文化介紹，不是食療處方，也不保證任何效果。飲食因人而異，有病情或正在服藥，請先問醫師。",
      source: "原文出處：王士雄《隨息居飲食譜》果食類「藕」「藕實」。",
    },
    en: {
      kicker: "Seasonal food · Suixiju",
      intro: "The Qing-dynasty doctor Wang Shixiong's Suixiju Yinshipu (隨息居飲食譜) records the nature and flavour of many everyday foods. Around Major Snow the nights grow longer and the weather colder; lotus root and lotus seed are common ingredients in the book and easy to find in a Macau kitchen. Below are the book's original words, and one way of preparing them that can be done at home.",
      foods: [
        {
          name: "Lotus root",
          img: "/foods/lotus-root.jpg",
          quote: "「藕甘平。生食生津，行瘀止渴，除煩開胃，消食析酲……熟食補虛，養心生血，開胃舒郁，止瀉充飢……以肥白純甘者良。生食宜鮮嫩，煮食宜壯老……市中熟藕多雜穢物，故易糜爛，最不宜食，諸病皆忌。」",
          explain: "The book says lotus root is sweet and neutral in nature; eaten raw it is more clearing, cooked it is more tonic. Choose ones that are plump, white and purely sweet; older, sturdier roots are better for cooking. It also warns against buying ready-cooked lotus root from the street, and recommends buying fresh root and cooking it at home.",
        },
        {
          name: "Lotus seed",
          quote: "「藕實（即蓮子）鮮者甘平，清心養胃。……乾者甘溫，可生可熟，安神補氣，鎮逆止嘔……但性澀滯氣，生食須細嚼，熟食須開水泡，剝衣挑心煨極爛。凡外感前後、瘧疸疳痔、氣鬱痞脹、溺赤便秘、食不運化及新產後皆忌之。」",
          explain: "The book says dried lotus seed is sweet and warm in nature, and may calm the spirit; for cooking it should first be soaked in boiled water, then the skin peeled and the core removed, and simmered until very soft. It also warns that people around an external illness, with qi stagnation and abdominal fullness, poor digestion, or in the early period after childbirth should avoid it.",
        },
      ],
      recipe: {
        title: "Lotus Root Simmered with Lotus Seeds",
        ingredients: ["1 section of fresh lotus root (about 200 g)", "15 to 20 dried lotus seeds", "Water as needed", "A little rock sugar (optional)"],
        steps: [
          "Soak the dried lotus seeds in warm water for about 1 hour, peel off the outer skin, and remove the core.",
          "Wash the fresh lotus root, peel it, and cut it into thick slices.",
          "Put the water, lotus seeds and lotus-root slices in a pot, covering by about a finger's width; bring to a boil, then simmer on medium-low for about 30 to 40 minutes, until both the seeds and the root are soft.",
          "Add a little rock sugar and simmer a few more minutes if you like; let cool until warm before eating, and drink the broth with it.",
        ],
      },
      note: "The above introduces traditional food culture. It is not a dietary-therapy prescription and does not guarantee any effect. Food affects people differently; if you have a medical condition or are taking medication, please ask a doctor first.",
      source: "Source: Wang Shixiong, Suixiju Yinshipu (隨息居飲食譜), fruit section, \u201cLotus root\u201d and \u201cLotus seed\u201d (藕實).",
    },
  },

};

export type JieqiArticle = {
  room: Room;
  /** Optional share card base path (no extension). Needs public<card>.webp + .jpg. */
  card?: string;
  yue: { title: string; paras: string[]; roomLine: string; source: string };
  cmn: { title: string; paras: string[]; roomLine: string; source: string };
  en: { title: string; paras: string[]; roomLine: string; source: string };
};

export const JIEQI_ARTICLES: Record<string, JieqiArticle> = {
  寒露: {
    room: "/anmei",
    card: "/jieqi/hanlu",
    yue: {
      title: "寒露：露水轉涼，心都想早啲收",
      paras: [
        "寒露係秋天第五個節氣。《月令七十二候集解》講：「九月節，露氣寒冷，將凝結也。」由白露到寒露，露水由清涼變成帶寒意，日短咗，夜長咗。",
        "呢個時候，有啲人會發覺自己傍晚特別容易靜落嚟，亦有人覺得心事多咗、夜晚翻來覆去。天色早暗、氣溫一轉，身體同心情跟著調節，係常見嘅事，唔一定代表有問題。",
        "《素問·四氣調神大論》講秋三月要「早臥早起，與雞俱興，使志安寧」，又講「收斂神氣」。放喺今日，可以係早少少熄燈、夜晚少啲追問自己「今日做得夠唔夠」，等個心跟住季節一齊收。",
        "如果近排主要係瞓唔著、易醒，可以慢慢行入安寐，睇下作息同放鬆嘅做法。呢度係教育內容，唔係診斷；持續影響生活嘅話，請搵醫師面診。",
      ],
      roomLine: "進入安寐 →",
      source: "引文：《月令七十二候集解》；《黃帝內經素問·四氣調神大論》。",
    },
    cmn: {
      title: "寒露：露水轉涼，心也想早些收",
      paras: [
        "寒露是秋天第五個節氣。《月令七十二候集解》說：「九月節，露氣寒冷，將凝結也。」從白露到寒露，露水由清涼轉為帶寒意，白天短了，夜晚長了。",
        "這個時候，有些人會發覺自己傍晚特別容易靜下來，也有人覺得心事多了、夜裏翻來覆去。天色早暗、氣溫一轉，身體和心情跟著調節，是常見的事，不一定代表有問題。",
        "《素問·四氣調神大論》說秋三月要「早臥早起，與雞俱興，使志安寧」，又說「收斂神氣」。放在今天，可以是早一點熄燈、夜裏少追問自己「今天做得夠不夠」，讓心與天時一起收。",
        "如果近來主要是睡不著、易醒，可以慢慢走進安寐，看看作息與放鬆的做法。這裏是教育內容，不是診斷；持續影響生活的話，請找醫師面診。",
      ],
      roomLine: "進入安寐 →",
      source: "引文：《月令七十二候集解》；《黃帝內經素問·四氣調神大論》。",
    },
    en: {
      title: "Cold Dew: the dew turns cold, and the heart wants to gather in earlier",
      paras: [
        "Cold Dew is the fifth solar term of autumn. The Yueling Qishier Hou Jijie (月令七十二候集解) says: \u201cIn the ninth-month term, the dew's qi is cold and about to congeal.\u201d From White Dew to Cold Dew, the dew changes from clear and cool to carrying a chill; the days grow shorter and the nights longer.",
        "At this time of year, some people notice that they settle down especially easily in the evening, while others find their worries multiply and they toss and turn at night. As the light fades earlier and the temperature turns, body and mood adjust along with it. This is common and does not necessarily mean anything is wrong.",
        "The Suwen's Sishi Tiaoshen Dalun (《素問·四氣調神大論》) says that in the three months of autumn one should \u201csleep early and rise early, rising with the chickens, and keep the will calm\u201d, and speaks of \u201cgathering in the spirit-qi\u201d. In today's terms, that might mean turning the lights off a little earlier, and at night asking yourself a little less often whether you did enough today — letting the heart gather in together with the season.",
        "If lately the main thing is being unable to fall asleep or waking easily, you can walk slowly into Restful Sleep and look at routines and ways of relaxing. This is educational content, not a diagnosis; if it keeps affecting your life, please see a doctor in person.",
      ],
      roomLine: "Enter Restful Sleep →",
      source: "Quotations: Yueling Qishier Hou Jijie; Huangdi Neijing Suwen, Sishi Tiaoshen Dalun.",
    },
  },
  霜降: {
    room: "/jieyu",
    card: "/jieqi/shuangjiang",
    yue: {
      title: "霜降：草木黃落，心事都可以落地",
      paras: [
        "霜降係秋天最後一個節氣。《月令七十二候集解》講：「霜降，九月中。氣肅而凝，露結為霜矣。」又記霜降三候之一係「草木黃落」，葉轉黃，慢慢落地。",
        "呢個時候，有啲人望住落葉會覺得失落，或者無端端提唔起勁；亦有人覺得年尾就嚟，心頭壓力多咗。季節轉冷、日照變短，情緒跟住低少少，係常見嘅事，唔一定代表有問題。",
        "《素問·四氣調神大論》講秋三月要「收斂神氣，使秋氣平，無外其志」。放喺今日，可以係少啲同人比較、將注意力收返嚟身邊嘅小事，好似落葉咁，等吊住嘅心事慢慢放低。",
        "如果近排主要係心情鬱悶、提唔起勁，可以慢慢行入解鬱，睇下調節情緒嘅做法。呢度係教育內容，唔係診斷；持續影響生活嘅話，請搵醫師面診。",
      ],
      roomLine: "進入解鬱 →",
      source: "引文：《月令七十二候集解》；《黃帝內經素問·四氣調神大論》。",
    },
    cmn: {
      title: "霜降：草木黃落，心事也可以落地",
      paras: [
        "霜降是秋天最後一個節氣。《月令七十二候集解》說：「霜降，九月中。氣肅而凝，露結為霜矣。」又記霜降三候之一是「草木黃落」，葉子轉黃，慢慢落地。",
        "這個時候，有些人看著落葉會覺得失落，或者無緣無故提不起勁；也有人覺得年末將至，心頭壓力多了。季節轉冷、日照變短，情緒隨之低一些，是常見的事，不一定代表有問題。",
        "《素問·四氣調神大論》說秋三月要「收斂神氣，使秋氣平，無外其志」。放在今天，可以是少和別人比較、把注意力收回身邊的小事，像落葉一樣，讓懸著的心事慢慢落地。",
        "如果近來主要是心情鬱悶、提不起勁，可以慢慢走進解鬱，看看調節情緒的做法。這裏是教育內容，不是診斷；持續影響生活的話，請找醫師面診。",
      ],
      roomLine: "進入解鬱 →",
      source: "引文：《月令七十二候集解》；《黃帝內經素問·四氣調神大論》。",
    },
    en: {
      title: "Frost's Descent: plants yellow and fall, and worries can land too",
      paras: [
        "Frost's Descent is the last solar term of autumn. The Yueling Qishier Hou Jijie (月令七十二候集解) says: \u201cFrost's Descent, in the middle of the ninth month: the qi is stern and congeals, and dew freezes into frost.\u201d It also records one of the term's three pentads as \u201cplants yellow and fall\u201d — leaves turn yellow and slowly come down.",
        "At this time of year, some people feel a sense of loss watching the leaves fall, or find their energy low for no clear reason; others feel the year-end approaching and the pressure on their heart growing. As the season turns cold and daylight shortens, mood dipping a little along with it is common and does not necessarily mean anything is wrong.",
        "The Suwen's Sishi Tiaoshen Dalun (《素問·四氣調神大論》) says that in the three months of autumn one should \u201cgather in the spirit-qi, keep the autumn qi calm, and not let the will turn outward\u201d. In today's terms, that might mean comparing yourself with others a little less, and drawing your attention back to the small things beside you — like falling leaves, letting suspended worries slowly land.",
        "If lately the main thing is a low, stuck mood and little energy to move, you can walk slowly into Ease the Heart and look at ways of adjusting your mood. This is educational content, not a diagnosis; if it keeps affecting your life, please see a doctor in person.",
      ],
      roomLine: "Enter Ease the Heart →",
      source: "Quotations: Yueling Qishier Hou Jijie; Huangdi Neijing Suwen, Sishi Tiaoshen Dalun.",
    },
  },
  立冬: {
    room: "/anshen",
    card: "/jieqi/lidong",
    yue: {
      title: "立冬：萬物收藏，心也可以藏一藏",
      paras: [
        "立冬係冬天第一個節氣。《月令七十二候集解》講：「立冬，十月節。……冬，終也，萬物收藏也。」又記立冬三候之一係「水始冰」，水面開始結薄冰，未到堅硬。",
        "呢個時候，有啲人會覺得日短夜長，夜晚想早啲收工；亦有人因為天氣轉凍、行程密，個心收唔到，夜晚仍然掛住日頭未做完嘅事。季節入藏、日照變短，想靜、想收，係常見嘅事，唔一定代表有問題。",
        "《素問·四氣調神大論》講冬三月「此謂閉藏」，又講「早臥晚起，必待日光」「使志若伏若匿」。放喺今日，可以係早少少熄燈、朝早唔使爭住第一個起身，等個志意好似冬天咁，伏低、藏起，留返啲氣力畀自己。",
        "如果近排主要係心神散、靜唔落嚟，可以慢慢行入安神，睇下收神同放鬆嘅做法。呢度係教育內容，唔係診斷；持續影響生活嘅話，請搵醫師面診。",
      ],
      roomLine: "進入安神 →",
      source: "引文：《月令七十二候集解》；《黃帝內經素問·四氣調神大論》。",
    },
    cmn: {
      title: "立冬：萬物收藏，心也可以藏一藏",
      paras: [
        "立冬是冬天第一個節氣。《月令七十二候集解》說：「立冬，十月節。……冬，終也，萬物收藏也。」又記立冬三候之一是「水始冰」，水面開始結薄冰，還未到堅硬。",
        "這個時候，有些人會覺得日短夜長，晚上想早些收工；也有人因為天氣轉冷、行程密，心收不住，夜裏仍然掛著白天未做完的事。季節入藏、日照變短，想靜、想收，是常見的事，不一定代表有問題。",
        "《素問·四氣調神大論》說冬三月「此謂閉藏」，又說「早臥晚起，必待日光」「使志若伏若匿」。放在今天，可以是早一點熄燈、早晨不必爭著第一個起身，讓志意像冬天一樣，伏低、藏起，留一點氣力給自己。",
        "如果近來主要是心神散、靜不下來，可以慢慢走進安神，看看收神與放鬆的做法。這裏是教育內容，不是診斷；持續影響生活的話，請找醫師面診。",
      ],
      roomLine: "進入安神 →",
      source: "引文：《月令七十二候集解》；《黃帝內經素問·四氣調神大論》。",
    },
    en: {
      title: "Start of Winter: all things store away, and the heart can store a little too",
      paras: [
        "Start of Winter is the first solar term of winter. The Yueling Qishier Hou Jijie (月令七十二候集解) says: \u201cStart of Winter, the tenth-month term. \u2026 Winter means ending; all things store and gather in.\u201d It also records one of the term's three pentads as \u201cwater begins to freeze\u201d — a thin ice forms on the surface, not yet hard.",
        "At this time of year, some people notice the days shortening and want to finish earlier in the evening; others, with the cold and a packed schedule, cannot gather the heart in, and at night still hang onto what was left unfinished by day. As the season turns to storage and daylight shortens, wanting quiet and wanting to gather in is common and does not necessarily mean anything is wrong.",
        "The Suwen's Sishi Tiaoshen Dalun (《素問·四氣調神大論》) calls the three months of winter \u201cclosed storage\u201d, and says one should \u201csleep early and rise late, waiting for the sunlight\u201d and \u201cmake the will as if hiding, as if concealed\u201d. In today's terms, that might mean turning the lights off a little earlier, and not racing to be first out of bed — letting the will, like winter, crouch and store, keeping a little strength for yourself.",
        "If lately the main thing is a scattered spirit that will not settle, you can walk slowly into Calm the Mind and look at ways of gathering the mind and relaxing. This is educational content, not a diagnosis; if it keeps affecting your life, please see a doctor in person.",
      ],
      roomLine: "Enter Calm the Mind →",
      source: "Quotations: Yueling Qishier Hou Jijie; Huangdi Neijing Suwen, Sishi Tiaoshen Dalun.",
    },
  },

  小雪: {
    room: "/anshen",
    card: "/jieqi/xiaoxue",
    yue: {
      title: "小雪：雪未盛，心情可以再放開啲",
      paras: [
        "小雪係冬天第二個節氣。《月令七十二候集解》講：「小雪，十月中。雨下而為寒氣所薄，故凝而為雪。小者，未盛之辭。」又記三候：虹藏不見、天氣上升、地氣下降，終歸「閉塞而成冬」。雨遇寒氣凝成雪，但「小」係話未到盛大；虹伏、天地之氣唔交，季節再收一層。",
        "喺澳門未必見雪，但日再短、風再涼，身同心情都會想收細啲。有人會覺得件事好多、一步都行唔開；亦有人只係想食暖啲、行程放慢少少。想收、想細，係常見嘅事，唔一定代表有問題。",
        "《素問·四氣調神大論》講冬三月「此謂閉藏……使志若伏若匿」。放喺今日，可以係唔硬撐一次做晒：食暖啲，要做嘅事再切細啲，等個心好似虹氣下伏咁，慢慢收、慢慢行。",
        "如果近排主要係心神散、靜唔落嚟，或者一諗到成堆事就繃緊，可以慢慢行入安神，睇下收神同放鬆嘅做法。呢度係教育內容，唔係診斷；持續影響生活嘅話，請搵醫師面診。",
      ],
      roomLine: "進入安神 →",
      source: "引文：《月令七十二候集解》；《黃帝內經素問·四氣調神大論》。",
    },
    cmn: {
      title: "小雪：雪未盛，心情可以再放開一點",
      paras: [
        "小雪是冬天第二個節氣。《月令七十二候集解》說：「小雪，十月中。雨下而為寒氣所薄，故凝而為雪。小者，未盛之辭。」又記三候：虹藏不見、天氣上升、地氣下降，終歸「閉塞而成冬」。雨遇寒氣凝成雪，但「小」是說尚未盛大；虹伏、天地之氣不相交，季節再收一層。",
        "在澳門未必見到雪，但日再短、風再涼，身體和心情都會想收細一點。有人會覺得事情很多、一步都邁不開；也有人只是想吃得暖些、行程放慢一點。想收、想細，是常見的事，不一定代表有問題。",
        "《素問·四氣調神大論》說冬三月「此謂閉藏……使志若伏若匿」。放在今天，可以是不硬撐一次做完：吃得暖些，要做的事再切細一點，讓心像虹氣下伏一樣，慢慢收、慢慢行。",
        "如果近來主要是心神散、靜不下來，或者一想到成堆事就繃緊，可以慢慢走進安神，看看收神與放鬆的做法。這裏是教育內容，不是診斷；持續影響生活的話，請找醫師面診。",
      ],
      roomLine: "進入安神 →",
      source: "引文：《月令七十二候集解》；《黃帝內經素問·四氣調神大論》。",
    },
    en: {
      title: "Minor Snow: the snow is not yet full, and the heart can ease a little more",
      paras: [
        "Minor Snow is the second solar term of winter. The Yueling Qishier Hou Jijie (月令七十二候集解) says: \u201cMinor Snow, the mid-tenth-month term. Rain falls and is pressed by cold qi, so it congeals as snow. \u2018Minor\u2019 means not yet abundant.\u201d It also records three pentads: the rainbow is hidden and unseen; heaven's qi rises; earth's qi descends \u2014 ending in \u201cclosed and blocked, and thus winter is formed.\u201d Rain meets cold and becomes snow, yet \u201cminor\u201d means it is not yet full; the rainbow withdraws, heaven and earth's qi do not meet, and the season draws in another layer.",
        "In Macau there may be no snow, yet the days grow shorter and the wind cooler \u2014 body and mood often want to draw in a little finer. Some people feel there is too much to do and cannot take a first step; others simply want to eat a little warmer and slow the schedule. Wanting to gather in and go finer is common and does not necessarily mean anything is wrong.",
        "The Suwen's Sishi Tiaoshen Dalun (《素問·四氣調神大論》) says that in the three months of winter \u201cthis is called closing and storing\u2026. keep the will as if hidden and concealed.\u201d In today's terms, that might mean not forcing everything at once: eat a little warmer, cut what must be done into smaller pieces, and let the heart, like the rainbow's qi sinking out of sight, gather slowly and walk slowly.",
        "If lately the main thing is a scattered spirit that will not settle, or tensing up at the thought of a pile of tasks, you can walk slowly into Calm the Mind and look at ways of gathering the mind and relaxing. This is educational content, not a diagnosis; if it keeps affecting your life, please see a doctor in person.",
      ],
      roomLine: "Enter Calm the Mind →",
      source: "Quotations: Yueling Qishier Hou Jijie; Huangdi Neijing Suwen, Sishi Tiaoshen Dalun.",
    },
  },


  大雪: {
    room: "/anmei",
    card: "/jieqi/daxue",
    yue: {
      title: "大雪：雪已盛，可以再靜一靜",
      paras: [
        "大雪係冬天第三個節氣。《月令七十二候集解》講：「大雪，十一月節。大者，盛也。至此而雪盛矣。」又記三候：鶡鴠不鳴、虎始交、荔挺出。小雪仲話雪未盛大，到呢個節氣就話盛咗；其中一候「鶡鴠不鳴」，係話呢種鳥感應到陰氣盛極，收聲唔叫。",
        "喺澳門依然未必見大雪，但夜再長、天再黑得早，人更容易捧住部電話睇到夜深，或者不覺意同人比較自己過得點。想靜一靜、想收一收，係常見嘅事，唔一定代表有問題。",
        "《素問·四氣調神大論》講冬三月要「無擾乎陽」，又話「使志若伏若匿，若有私意，若已有得」。放喺今日，可以係少啲比較、少啲睇螢幕，等個心好似已經夠咁，唔使再向外搵；陰氣先有地方返。",
        "如果近排主要係夜晚難以放下、眠淺或者越睇越精神，可以慢慢行入安寐，睇下安頓睡眠嘅做法。呢度係教育內容，唔係診斷；持續影響生活嘅話，請搵醫師面診。",
      ],
      roomLine: "進入安寐 →",
      source: "引文：《月令七十二候集解》；《黃帝內經素問·四氣調神大論》。",
    },
    cmn: {
      title: "大雪：雪已盛，可以再靜一靜",
      paras: [
        "大雪是冬天第三個節氣。《月令七十二候集解》說：「大雪，十一月節。大者，盛也。至此而雪盛矣。」又記三候：鶡鴠不鳴、虎始交、荔挺出。小雪還說雪未盛大，到這個節氣就說盛了；其中一候「鶡鴠不鳴」，是說這種鳥感應到陰氣盛極，收聲不叫。",
        "在澳門依然未必見到大雪，但夜更長、天黑得更早，人更容易捧著電話看到夜深，或者不自覺跟別人比較自己過得怎樣。想靜一靜、想收一收，是常見的事，不一定代表有問題。",
        "《素問·四氣調神大論》說冬三月要「無擾乎陽」，又說「使志若伏若匿，若有私意，若已有得」。放在今天，可以是少一點比較、少一點看螢幕，讓心像已經夠了那樣，不必再向外找；陰氣才有地方返回。",
        "如果近來主要是夜晚難以放下、眠淺或者越看越精神，可以慢慢走進安寐，看看安頓睡眠的做法。這裏是教育內容，不是診斷；持續影響生活的話，請找醫師面診。",
      ],
      roomLine: "進入安寐 →",
      source: "引文：《月令七十二候集解》；《黃帝內經素問·四氣調神大論》。",
    },
    en: {
      title: "Major Snow: the snow is at its height, and it is all right to be a little quieter",
      paras: [
        "Major Snow is the third solar term of winter. The Yueling Qishier Hou Jijie (月令七十二候集解) says: \u201cMajor Snow, the eleventh-month term. \u2018Major\u2019 means abundant. By this point the snow is at its height.\u201d It also records three pentads: the he-dan bird no longer calls; tigers begin to pair; li-ting (a small iris-like plant) puts out shoots. Minor Snow still called the snow \u201cnot yet abundant\u201d; this term says it has become so. One pentad, \u201cthe he-dan no longer calls,\u201d means this bird, sensing yin at its peak, falls silent.",
        "In Macau there may still be no heavy snow, yet the nights grow longer and dusk comes earlier. It becomes easier to keep looking at a phone late into the evening, or to catch oneself measuring a life against someone else's. Wanting to be quieter, and to draw in a little, is common and does not necessarily mean anything is wrong.",
        "The Suwen's Sishi Tiaoshen Dalun (《素問·四氣調神大論》) says that in the three months of winter one should \u201cnot disturb yang,\u201d and also \u201ckeep the will as if hidden and concealed, as if holding a private thought, as if already having enough.\u201d In today's terms, that might mean less comparing and less screen time, so the heart can feel that it already has enough and need not keep searching outward; only then does yin have somewhere to return.",
        "If lately the main thing is that evenings are hard to put down, sleep is thin, or looking at a screen leaves you more wakeful, you can walk slowly into Restful Sleep and look at ways of settling the night. This is educational content, not a diagnosis; if it keeps affecting your life, please see a doctor in person.",
      ],
      roomLine: "Enter Restful Sleep →",
      source: "Quotations: Yueling Qishier Hou Jijie; Huangdi Neijing Suwen, Sishi Tiaoshen Dalun.",
    },
  },
};
