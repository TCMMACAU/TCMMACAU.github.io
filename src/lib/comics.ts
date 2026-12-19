import type { Lang } from "@/i18n/copy";

/**
 * 首頁四格漫畫（2026-10）：放喺首頁，四主題輪住逢周六更新，
 * 每周只換一張，唔再喺四間房各放一格。
 * 加新漫畫：喺 COMICS 陣列頂部（或任意位置）加一筆，published 用 ISO 日期，
 * currentComic() 會揀最新嗰張。
 */
export type ComicTheme = "anshen" | "jieyu" | "anmei" | "yali";

export type ComicText = { yue: string; cmn: string; en: string };

export type ComicEntry = {
  id: string;
  theme: ComicTheme;
  /** Public path, may include ?v= cache buster. */
  image: string;
  /** ISO date (YYYY-MM-DD); newest wins as the featured comic. */
  published: string;
  title: ComicText;
  alt: ComicText;
};

/** Rotation order for planning future weeks: 安神 → 解鬱 → 安寐 → 舒壓. */
export const COMIC_THEME_ORDER: readonly ComicTheme[] = [
  "anshen",
  "jieyu",
  "anmei",
  "yali",
] as const;

export const COMIC_THEME_ROOM: Record<ComicTheme, "/anshen" | "/jieyu" | "/anmei" | "/yali"> = {
  anshen: "/anshen",
  jieyu: "/jieyu",
  anmei: "/anmei",
  yali: "/yali",
};

/**
 * Catalog. Current featured: 解鬱「放下」; prior 安神「學識放下，孑然一身」, 舒壓「打工仔，放鬆啲」.
 * Next weeks can add anmei / yali / anshen entries without touching the rooms.
 */
export const COMICS: readonly ComicEntry[] = [
  {
    id: "ten-windows-open",
    theme: "anshen",
    image: "/comics/ten-windows-open.jpg?v=1",
    published: "2026-12-19",
    title: {
      yue: "個腦開咗十個窗 · 阿力同豆豆",
      cmn: "腦子開了十個窗 · 阿力與豆豆",
      en: "Ten windows open in my head · Alex & Dodo",
    },
    alt: {
      yue: "四格漫畫：夜晚睡房，阿力坐喺床上，頭頂飄住好多細窗，話咁多嘢煩㗎！豆豆喺床邊抬頭望住啲窗，話個腦……開咗十個窗？阿力喺紙上寫低，話寫低，放低，摺埋，唔好諗......最後阿力挨住枕頭，摺好嘅紙放喺床頭櫃，話……聽朝先再睇。",
      cmn: "四格漫畫：夜晚睡房，阿力坐在床上，頭頂飄著好多細窗，說這麼多事好煩啊！豆豆在床邊抬頭望著那些窗，說腦子……開了十個窗？阿力在紙上寫下，說寫下來，放下，摺起來，別再想......最後阿力靠著枕頭，摺好的紙放在床頭櫃，說……明早再看。",
      en: "Four-panel comic: At night in the bedroom, Alex sits up in bed with many small windows floating above, saying so many things are bothering him. Dodo, at the bedside, looks up at the windows and asks if his head has opened ten windows. Alex writes the worries down, saying write it down, put it down, fold it up, and don’t think. Finally Alex leans on the pillow, the folded paper on the bedside table, and says he will look again in the morning.",
    },
  },
  {
    id: "family-time-after-work",
    theme: "yali",
    image: "/comics/family-time-after-work.jpg?v=1",
    published: "2026-11-28",
    title: {
      yue: "放工，將時間留比家人 · 阿力同豆豆",
      cmn: "放工，將時間留給家人 · 阿力與豆豆",
      en: "After work, leave time for family · Alex & Dodo",
    },
    alt: {
      yue: "四格漫畫：傍晚阿力裇衫皺、面色好攰，返到門口剛除低鞋，話終於返到；飯枱上面一邊食一邊睇住部手提電腦，筷子停咗半空；豆豆坐喺隔離望住個螢幕，叫佢放低先得唔得、陪下我啦；最後兩個人坐喺沙發前面打機，豆豆好投入，阿力仲有少少倦但已經喺笑，話再一鋪。",
      cmn: "四格漫畫：傍晚阿力衬衫有点皱、面色很累，回到门口刚脱了鞋，说终于回到了；饭桌上边吃边看着手提电脑，筷子停在半空；豆豆坐在旁边望着屏幕，问他先放下行不行、陪陪我吧；最后两个人坐在沙发前面打游戏，豆豆很投入，阿力还有一点倦但已经在笑，说再来一局。",
      en: "Four-panel comic: At dusk Alex comes home in a wrinkled work shirt, looking exhausted, and has just taken off his shoes, saying he is finally back. At the dinner table he eats while looking at a laptop, chopsticks paused in mid-air. Dodo sits beside him, looking at the screen, and asks whether he can put it down and keep Dodo company. Finally the two sit on the sofa playing a game; Dodo is fully into it, and Alex is still a little tired but already smiling: one more round.",
    },
  },
  {
    id: "breath-for-sleep",
    theme: "anmei",
    image: "/comics/breath-for-sleep.jpg?v=4",
    published: "2026-11-21",
    title: {
      yue: "用呼吸調節睡眠 · 阿力同豆豆",
      cmn: "用呼吸調節睡眠 · 阿力與豆豆",
      en: "Using breath to settle sleep · Alex & Dodo",
    },
    alt: {
      yue: "四格漫畫：夜間睡房，阿力瞓喺床上，話瞓唔著、個腦一直喺度轉；豆豆喺床邊叫佢唔好急，試下四六式呼吸法；阿力放鬆呼吸；最後阿力話個腦入面放空咗，豆豆話睡意自然會嚟。",
      cmn: "四格漫畫：夜間睡房，阿力躺在床上，说睡不着、脑子一直在转；豆豆在床边叫他不要急，试试四六式呼吸法；阿力放松呼吸；最后阿力说脑子里面放空了，豆豆说睡意自然会来。",
      en: "Four-panel comic: In a bedroom at night, Alex lies awake, saying he can't sleep and his mind keeps turning. Dodo, at the bedside, tells him not to rush and to try four-six breathing. Alex breathes and relaxes. Alex says his mind has gone quiet; Dodo says sleep will come naturally.",
    },
  },
  {
    id: "fangxia-let-go",
    theme: "jieyu",
    image: "/comics/fangxia-let-go.jpg?v=1",
    published: "2026-11-07",
    title: {
      yue: "放下 · 阿力同豆豆",
      cmn: "放下 · 阿力與豆豆",
      en: "Let go · Alex & Dodo",
    },
    alt: {
      yue: "四格漫畫：阿力喺林中話好亂呀；被繩綁住，豆豆喺旁邊望住；閉眼雙手張開，繩自己散開；豆豆話學會放開，路自然來。",
      cmn: "四格漫畫：阿力在林中說好亂呀；被繩綁住，豆豆在旁邊看著；閉眼雙手張開，繩自己散開；豆豆說學會放開，路自然來。",
      en: "Four-panel comic: Alex in a forest says it’s such a mess; ropes bind him while Dodo watches; eyes closed, hands open, the ropes fall away; Dodo says learn to let go, and the path comes on its own.",
    },
  },
  {
    id: "cloud-no-rush",
    theme: "anshen",
    image: "/comics/cloud-no-rush.jpg?v=1",
    published: "2026-11-01",
    title: {
      yue: "學識放下，孑然一身 · 阿力同豆豆",
      cmn: "學識放下，孑然一身 · 阿力與豆豆",
      en: "Clouds don’t rush · Alex & Dodo",
    },
    alt: {
      yue: "四格漫畫：阿力坐喺霧山邊，話心跳嚟跳去停唔到；豆豆叫佢唔使趕，坐一陣睇下雲；阿力問係咪只係睇，豆豆應嗯；最後阿力話靜咗少少，豆豆話慢慢嚟就得。",
      cmn: "四格漫畫：阿力坐在霧山邊，說心跳來跳去停不了；豆豆叫他不用趕，坐一会儿看看云；阿力问是不是只是看，豆豆应嗯；最后阿力说静了一点点，豆豆说慢慢来就行。",
      en: "Four-panel comic: Alex sits by misty mountains; his heart won’t settle. Dodo says no rush—sit and watch the clouds. Alex asks if it’s just looking; Dodo says mm. Alex notices a little quiet; Dodo says slow is enough.",
    },
  },
  {
    id: "office-kids-loosen-up",
    theme: "yali",
    image: "/comics/office-kids-loosen-up.jpg?v=2",
    published: "2026-10-25",
    title: {
      yue: "打工仔，放鬆啲 · 阿力同豆豆",
      cmn: "打工仔，放鬆啲 · 阿力與豆豆",
      en: "Office kids, loosen up · Alex & Dodo",
    },
    alt: {
      yue: "四格漫畫：阿力同豆豆喺寫字樓後樓梯。阿力話膊頭硬到好似石屎；豆豆話佢係凍親嘅蛋撻，叫佢試下放鬆下個膊頭；阿力試住放低；豆豆話打工仔放鬆啲——工作唔會因為你鬆咗就完唔到。",
      cmn: "四格漫畫：阿力與豆豆在寫字樓後樓梯。阿力說肩膀硬得像混凝土；豆豆說他是涼了的蛋撻，叫他試著放鬆一下肩膀；阿力試著放下；豆豆說打工仔，放鬆啲——工作不會因為你鬆了就做不完。",
      en: "Four-panel comic: Alex and Dodo on an office back stair. Alex says his shoulders are as hard as concrete; Dodo says he is a chilled egg tart and tells him to try easing his shoulders; Alex tries; Dodo says office kids, loosen up—the work will not fail just because you eased up.",
    },
  },
];

/** Calendar date in Asia/Macau (UTC+8, no DST), as YYYY-MM-DD. */
export function macauToday(now: Date = new Date()): string {
  return new Date(now.getTime() + 8 * 3600 * 1000).toISOString().slice(0, 10);
}

/** Already-live comics, newest first. Entries dated after `now` stay hidden. */
export function publishedComics(
  list: readonly ComicEntry[] = COMICS,
  now: Date | string = new Date(),
): ComicEntry[] {
  const today = typeof now === "string" ? now : macauToday(now);
  return [...list]
    .filter((c) => c.published <= today)
    .sort((a, b) => {
      const byDate = b.published.localeCompare(a.published);
      return byDate !== 0 ? byDate : b.id.localeCompare(a.id);
    });
}

/** Latest already-live comic (stable tie-break by id). */
export function currentComic(
  list: readonly ComicEntry[] = COMICS,
  now: Date | string = new Date(),
): ComicEntry {
  const pub = publishedComics(list, now);
  if (pub.length === 0) {
    throw new Error("COMICS is empty");
  }
  return pub[0]!;
}

export function formatComicDate(iso: string): string {
  const [y, m, d] = iso.split("-");
  if (!y || !m || !d) return iso;
  return `${y}年${Number(m)}月${Number(d)}日`;
}

export function comicText(text: ComicText, lang: Lang): string {
  return text[lang];
}

/** Suggest the next theme in the weekly rotation after the given one. */
export function nextComicTheme(theme: ComicTheme): ComicTheme {
  const i = COMIC_THEME_ORDER.indexOf(theme);
  return COMIC_THEME_ORDER[(i < 0 ? 0 : i + 1) % COMIC_THEME_ORDER.length]!;
}
