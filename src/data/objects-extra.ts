// Detail-mode catalogue additions sourced from the 星野天体数据库
// (astro-blog, NASA-verified values). All entries carry `detail: true`
// except the four flagship exoplanets that also appear in core mode.
// Merged with the base catalogue and sorted by diameter at runtime.

import type { SpaceObject } from './objects';

const KM = 1e3;
const AU = 1.496e11;
const LY = 9.4607e15;

export const EXTRA: SpaceObject[] = [
  // ---------- small bodies ----------
  {
    id: 'juno', d: 2.466e5, kind: 'asteroid', cat: 'asteroid', dist: 2.67 * AU, wiki: '3_Juno', detail: true,
    look: { c: ['#8a8078', '#b0a89c', '#d8d0c4'], p: [0.2, 0.7, 0, 0], seed: 44 },
    name: { en: 'Juno', ru: 'Юнона', zh: '婚神星' },
    fact: {
      en: 'The third asteroid ever discovered and one of the largest stony ones. It even has a huge crater opposite its south pole.',
      ru: 'Третий из открытых астероидов и один из крупнейших каменных. На нём есть огромный кратер напротив южного полюса.',
      zh: '第 3 号小行星，也是最大的石质小行星之一。它的南极对面还有一个巨大陨石坑。',
    },
  },
  {
    id: 'chiron', d: 1.66e5, kind: 'asteroid', cat: 'asteroid', dist: 13.7 * AU, wiki: '2060_Chiron', detail: true,
    look: { c: ['#3a3835', '#66625c', '#8d887f'], p: [0.22, 0.9, 0, 0], seed: 65 },
    name: { en: 'Chiron', ru: 'Хирон', zh: '凯龙星' },
    fact: {
      en: 'A centaur that lives between Saturn and Uranus — and occasionally grows a comet-like tail. Part asteroid, part comet.',
      ru: 'Кентавр между Сатурном и Ураном, который время от времени отращивает кометный хвост. Отчасти астероид, отчасти комета.',
      zh: '游走在土星和天王星之间的半人马型小天体，时不时会长出彗星般的尾巴——一半是小行星，一半是彗星。',
    },
  },
  {
    id: 'v404cyg', d: 5.316e4, kind: 'blackhole', cat: 'blackhole', dist: 7800 * LY, wiki: 'V404_Cygni', detail: true,
    look: { c: ['#4a9aff', '#cfe4ff', '#ff5a1a'], p: [0.28, 0.9, 0, 0.5], ext: 3.2 },
    name: { en: 'V404 Cygni', ru: 'V404 Лебедя', zh: 'V404天鹅座' },
    fact: {
      en: 'A black hole that wakes up every few decades to devour gas from its companion. Its 2015 outburst made headlines worldwide.',
      ru: 'Чёрная дыра, которая просыпается раз в несколько десятилетий, чтобы поглотить газ звезды-компаньона. Её вспышка 2015 года обошла все заголовки.',
      zh: '每隔几十年就苏醒一次、吞食伴星气体的黑洞。2015 年的那次爆发登上了全球新闻。',
    },
  },
  {
    id: 'hygiea', d: 4.071e5, kind: 'asteroid', cat: 'asteroid', dist: 3.14 * AU, wiki: '10_Hygiea', detail: true,
    look: { c: ['#3a3633', '#6b645c', '#8d857a'], p: [0.18, 1.4, 0, 0], seed: 52 },
    name: { en: 'Hygiea', ru: 'Гигея', zh: '健神星' },
    fact: {
      en: 'The fourth-largest asteroid, so round that it was briefly considered the smallest dwarf planet candidate.',
      ru: 'Четвёртый по величине астероид, настолько круглый, что его ненадолго сочли кандидатом в самые маленькие карликовые планеты.',
      zh: '第四大小行星，圆得出奇，一度被认为是最小矮行星的候选者。',
    },
  },
  {
    id: 'pallas', d: 5.12e5, kind: 'asteroid', cat: 'asteroid', dist: 2.77 * AU, wiki: '2_Pallas', detail: true,
    look: { c: ['#4a4642', '#78726a', '#a09a90'], p: [0.22, 1.5, 0, 0], seed: 77 },
    name: { en: 'Pallas', ru: 'Паллада', zh: '智神星' },
    fact: {
      en: 'The second-largest asteroid belt body, lumpy like a slingshot marble and tilted 35° out of the orbital plane.',
      ru: 'Второе по величине тело пояса астероидов — бесформенное, как шарик для рогатки, и наклонено на 35° к плоскости орбиты.',
      zh: '小行星带第二大天体，坑洼得像颗弹弓弹珠，轨道还倾斜了 35 度。',
    },
  },
  {
    id: 'orcus', d: 9.1e5, kind: 'rocky', cat: 'dwarf', dist: 39.4 * AU, wiki: '90482_Orcus', detail: true,
    look: { c: ['#a8a8a4', '#ccc8c4', '#e8e6e2'], p: [0.5, 1.5, 0, 0] },
    name: { en: 'Orcus', ru: 'Орк', zh: '亡神星' },
    fact: {
      en: 'The "anti-Pluto": it shares Pluto\'s orbit pattern but on the opposite side, and has its own large moon, Vanth.',
      ru: '«Анти-Плутон»: делит с Плутоном тип орбиты, но с противоположной стороны, и имеет собственный крупный спутник Вант.',
      zh: '“反向冥王星”：轨道模式与冥王星相同，却总在其对面，还带着自己的大卫星Vanthis。',
    },
  },
  {
    id: 'quaoar', d: 1.11e6, kind: 'rocky', cat: 'dwarf', dist: 43.7 * AU, wiki: '50000_Quaoar', detail: true,
    look: { c: ['#8a5a4a', '#b88a72', '#d8b090'], p: [0.55, 1.4, 0, 0] },
    name: { en: 'Quaoar', ru: 'Квавар', zh: '创神星' },
    fact: {
      en: 'A Kuiper Belt world with a ring that defies the rules: it orbits where gravity should have clumped it into a moon.',
      ru: 'Мир пояса Койпера с кольцом, нарушающим правила: оно там, где гравитация должна была собрать его в спутник.',
      zh: '一颗柯伊伯带天体，却拥有违反理论规则的行星环——按理那个位置的环物质早该聚成卫星了。',
    },
  },
  {
    id: 'gonggong', d: 1.23e6, kind: 'rocky', cat: 'dwarf', dist: 67.5 * AU, wiki: '225088_Gonggong', detail: true,
    look: { c: ['#8a4a3a', '#b8705a', '#d89880'], p: [0.55, 1.5, 0, 0] },
    name: { en: 'Gonggong', ru: 'Гунгун', zh: '共工星' },
    fact: {
      en: 'A deep-red scattered-disc dwarf named after the Chinese water god. One orbit around the Sun takes 554 years.',
      ru: 'Тёмно-красная карликовая планета рассеянного диска, названная в честь китайского бога воды. Оборот вокруг Солнца — 554 года.',
      zh: '一颗深红色的离散盘矮行星，以中国水神共工命名。绕太阳一圈要 554 年。',
    },
  },
  {
    id: 'sedna', d: 1.99e6, kind: 'rocky', cat: 'dwarf', dist: 506 * AU, wiki: '90377_Sedna', detail: true,
    look: { c: ['#8a3a2a', '#c06a4a', '#e8a080'], p: [0.55, 1.6, 0, 0] },
    name: { en: 'Sedna', ru: 'Седна', zh: '赛德娜' },
    fact: {
      en: 'Named after an Inuit sea goddess. Its stretched orbit swings from 76 to 937 astronomical units — a fossil of the early Solar System.',
      ru: 'Названа в честь эскимосской богини моря. Её вытянутая орбита бегает от 76 до 937 а. е. — окаменелость ранней Солнечной системы.',
      zh: '以因纽特海洋女神命名。它的扁长轨道在 76 到 937 个天文单位之间摆动——太阳系早期的活化石。',
    },
  },
  // ---------- exoplanets (core, no detail flag) ----------
  {
    id: 'trappist1e', d: 1.172e7, kind: 'rocky', cat: 'planet', dist: 40.7 * LY, wiki: 'TRAPPIST-1e',
    look: { c: ['#2a6a8a', '#5a9ab0', '#a8c8d0'], p: [0.45, 1.3, 0.2, 0.25] },
    name: { en: 'TRAPPIST-1 e', ru: 'TRAPPIST-1 e', zh: 'TRAPPIST-1 e' },
    fact: {
      en: 'A rocky planet in the habitable zone of a red dwarf, about 40 light-years away. All seven of its sibling worlds could fit inside Mercury\'s orbit.',
      ru: 'Каменная планета в обитаемой зоне красного карлика в 40 световых годах от нас. Все семь её сестёр уместились бы внутри орбиты Меркурия.',
      zh: '一颗位于红矮星宜居带的岩质行星，离我们约 40 光年。它的七个兄弟姐妹全都塞得进水星轨道。',
    },
  },
  {
    id: 'kepler452b', d: 2.077e7, kind: 'rocky', cat: 'planet', dist: 1402 * LY, wiki: 'Kepler-452b',
    look: { c: ['#2a6a5a', '#5aa888', '#c8d8c0'], p: [0.45, 1.2, 0.2, 0.3] },
    name: { en: 'Kepler-452b', ru: 'Кеплер-452b', zh: '开普勒452b' },
    fact: {
      en: 'Nicknamed "Earth\'s cousin": a super-Earth orbiting a Sun-like star in the habitable zone, with a 385-day year.',
      ru: 'Прозванная «кузиной Земли»: суперземля у солнцеподобной звезды в обитаемой зоне, год длится 385 дней.',
      zh: '绰号“地球表哥”：一颗绕类太阳恒星运行、位于宜居带的超级地球，一年有 385 天。',
    },
  },
  {
    id: 'kepler22b', d: 2.676e7, kind: 'gas', cat: 'planet', dist: 620 * LY, wiki: 'Kepler-22b',
    look: { c: ['#3a8a9a', '#68b0b8', '#28708a', '#a8d8d8'], p: [3, 0.15, 0, 0], q: [0.6, 0, 0, 0], ext: 1.12 },
    name: { en: 'Kepler-22b', ru: 'Кеплер-22b', zh: '开普勒22b' },
    fact: {
      en: 'The first planet confirmed by Kepler in its star\'s habitable zone. It may be an ocean world rather than rocky ground.',
      ru: 'Первая планета, подтверждённая «Кеплером» в обитаемой зоне своей звезды. Возможно, это океанический мир, а не каменный.',
      zh: '开普勒望远镜确认的第一颗位于宜居带的行星。它可能是海洋世界，而非岩质地表。',
    },
  },
  {
    id: 'k2-18b', d: 3.02e7, kind: 'gas', cat: 'planet', dist: 124 * LY, wiki: 'K2-18b',
    look: { c: ['#3a6a9a', '#6a9ac0', '#2a5a8a', '#a8c8e0'], p: [3, 0.15, 0, 0], q: [0.6, 0, 0, 0], ext: 1.12 },
    name: { en: 'K2-18 b', ru: 'K2-18 b', zh: 'K2-18 b' },
    fact: {
      en: 'A "hycean" candidate: an ocean under a hydrogen sky. Telescopes have teased hints of chemistry that could hint at life.',
      ru: 'Кандидат в «гайсианы»: океан под водородным небом. Телескопы уловили намёки на химию, которая могла бы указывать на жизнь.',
      zh: '一颗“氢海行星”候选者：氢气天空下的大海。望远镜在其大气中捕捉到了可能暗示生命迹象的分子线索。',
    },
  },
  // ---------- exoplanets (detail) ----------
  {
    id: '55cancrie', d: 2.392e7, kind: 'rocky', cat: 'planet', dist: 40 * LY, wiki: '55_Cancri_e', detail: true,
    look: { c: ['#6a2a1a', '#b85a2a', '#ffb070'], p: [0.5, 1.4, 0.3, 0.2] },
    name: { en: '55 Cancri e', ru: '55 Рака e', zh: '巨蟹座55e' },
    fact: {
      en: 'A "diamond planet": a super-Earth so hot that its carbon interior may have crystallised, with a lava ocean on the day side.',
      ru: '«Алмазная планета»: суперземля, настолько горячая, что её углеродные недра могли кристаллизоваться, а на дневной стороне — океан лавы.',
      zh: '一颗“钻石行星”：超级地球热到内部碳元素可能已结晶，昼半球还铺着岩浆海。',
    },
  },
  {
    id: 'lhs1140b', d: 2.207e7, kind: 'rocky', cat: 'planet', dist: 48.8 * LY, wiki: 'LHS_1140_b', detail: true,
    look: { c: ['#2a5a7a', '#5a8aa0', '#b8ccd0'], p: [0.45, 1.2, 0.2, 0.3] },
    name: { en: 'LHS 1140 b', ru: 'LHS 1140 b', zh: 'LHS 1140 b' },
    fact: {
      en: 'A dense rocky super-Earth in the habitable zone of a quiet red dwarf — one of the best places to look for an atmosphere.',
      ru: 'Плотная каменная суперземля в обитаемой зоне тихого красного карлика — одно из лучших мест для поиска атмосферы.',
      zh: '一颗位于安静红矮星宜居带的致密岩质超级地球——搜寻大气层的最佳目标之一。',
    },
  },
  {
    id: 'kepler16b', d: 1.078e8, kind: 'gas', cat: 'planet', dist: 245 * LY, wiki: 'Kepler-16b', detail: true,
    look: { c: ['#c8a86a', '#e0c890', '#a8884a', '#e8d8a8'], p: [3, 0.15, 0, 0], q: [0.6, 0, 0, 0], ext: 1.12 },
    name: { en: 'Kepler-16b', ru: 'Кеплер-16b', zh: '开普勒16b' },
    fact: {
      en: 'A real-life "Tatooine": it circles two suns at once, casting double shadows at every sunset.',
      ru: 'Настоящая «Татуин»: обращается сразу вокруг двух солнц, отбрасывая двойные тени на каждом закате.',
      zh: '现实版“塔图因”：同时绕着两颗太阳运行，每次日落都有双重影子。',
    },
  },
  {
    id: 'wasp107b', d: 1.335e8, kind: 'gas', cat: 'planet', dist: 200 * LY, wiki: 'WASP-107b', detail: true,
    look: { c: ['#8a6a9a', '#b898c0', '#6a4a8a', '#d8c8e8'], p: [3, 0.1, 0, 0], q: [0.6, 0, 0, 0], ext: 1.12 },
    name: { en: 'WASP-107 b', ru: 'WASP-107 b', zh: 'WASP-107 b' },
    fact: {
      en: 'A puffy "super-puff" world: about Neptune\'s mass but nearly Jupiter\'s size, its atmosphere is being blown away by starlight.',
      ru: 'Пухлый «супер-пафф»: с массой Нептуна, но почти с размер Юпитера. Его атмосферу сдувает звёздный свет.',
      zh: '一颗蓬松的“超级泡泡”：质量只有海王星大小，个头却接近木星，大气正在被星光一点点吹散。',
    },
  },
  {
    id: 'hd189733b', d: 1.616e8, kind: 'gas', cat: 'planet', dist: 64.5 * LY, wiki: 'HD_189733_b', detail: true,
    look: { c: ['#2a4a9a', '#4a7ac0', '#1a3a7a', '#6a9ad8'], p: [3, 0.15, 0, 0], q: [0.6, 0, 0, 0], ext: 1.12 },
    name: { en: 'HD 189733 b', ru: 'HD 189733 b', zh: 'HD 189733 b' },
    fact: {
      en: 'A cobalt-blue hot Jupiter where it rains molten glass — sideways, in 8,700 km/h winds.',
      ru: 'Кобальтово-синий горячий юпитер, где идёт дождь из расплавленного стекла — боковой, при ветре 8700 км/ч.',
      zh: '一颗钴蓝色热木星，那里下的是熔融玻璃雨——还被 8700 公里/小时的风横着吹。',
    },
  },
  {
    id: 'wasp12b', d: 2.81e8, kind: 'gas', cat: 'planet', dist: 1410 * LY, wiki: 'WASP-12b', detail: true,
    look: { c: ['#3a2a1a', '#7a5a3a', '#b88a5a', '#5a3a2a'], p: [3, 0.15, 0, 0], q: [0.6, 0, 0, 0], ext: 1.12 },
    name: { en: 'WASP-12 b', ru: 'WASP-12 b', zh: 'WASP-12 b' },
    fact: {
      en: 'A hot Jupiter so close to its star that the star\'s gravity is peeling it apart — it trails a bridge of stripped gas.',
      ru: 'Горячий юпитер, подошедший к звезде так близко, что её гравитация разрывает его — позади тянется мост из сорванного газа.',
      zh: '一颗离母星近到被引力撕扯的热木星——身后拖着一道被剥离气体的“桥”。',
    },
  },
  // ---------- stars (detail) ----------
  {
    id: 'kepler22', d: 1.209e9, kind: 'star', cat: 'star', dist: 644 * LY, wiki: 'Kepler-22', detail: true,
    look: { c: ['#fff2c8', '#ffe8a0', '#ffcf5a'], p: [1, 0.5, 0, 0], ext: 1.8, tex: ['sun'] },
    name: { en: 'Kepler-22', ru: 'Кеплер-22', zh: '开普勒22' },
    fact: {
      en: 'A slightly cooler cousin of the Sun, and the first star found to host a planet in its habitable zone.',
      ru: 'Чуть более холодный родственник Солнца и первая звезда, у которой нашли планету в обитаемой зоне.',
      zh: '一颗比太阳稍凉的“表亲”，也是第一颗被发现在宜居带拥有行星的恒星。',
    },
  },
  {
    id: 'kepler452', d: 1.544e9, kind: 'star', cat: 'star', dist: 1402 * LY, wiki: 'Kepler-452', detail: true,
    look: { c: ['#fff2c8', '#ffe8a0', '#ffcf5a'], p: [1, 0.5, 0, 0], ext: 1.8, tex: ['sun'] },
    name: { en: 'Kepler-452', ru: 'Кеплер-452', zh: '开普勒452' },
    fact: {
      en: 'A G2 Sun-twin 6 billion years old — 1.5 billion years older than our Sun. Its planet is the famous "Earth\'s cousin".',
      ru: 'Двойник Солнца класса G2 возрастом 6 млрд лет — на 1,5 млрд старше нашего. Его планета — знаменитая «кузина Земли».',
      zh: '一颗 G2 型太阳孪生星，已 60 亿岁——比我们的太阳老 15 亿年。它那颗行星就是著名的“地球表哥”。',
    },
  },
  {
    id: 'pegasi51', d: 1.711e9, kind: 'star', cat: 'star', dist: 47.9 * LY, wiki: '51_Pegasi', detail: true,
    look: { c: ['#fff2c8', '#ffe8a0', '#ffcf5a'], p: [1, 0.5, 0, 0], ext: 1.8, tex: ['sun'] },
    name: { en: '51 Pegasi', ru: '51 Пегаса', zh: '飞马座51' },
    fact: {
      en: 'The first normal star found to have a planet beyond the Solar System (1995). The discovery won the 2019 Nobel Prize in Physics.',
      ru: 'Первая обычная звезда, у которой нашли планету за пределами Солнечной системы (1995). За это открытие дали Нобелевскую премию по физике 2019 года.',
      zh: '第一颗被证实拥有系外行星的普通恒星（1995 年）。这一发现获得了 2019 年诺贝尔物理学奖。',
    },
  },
  {
    id: 'capellaaa', d: 1.667e10, kind: 'star', cat: 'star', dist: 42.9 * LY, wiki: 'Capella', detail: true,
    look: { c: ['#ffe8b0', '#ffd88a', '#ff9a3a'], p: [1.8, 0.6, 0, 0], ext: 1.8, tex: ['sun'] },
    name: { en: 'Capella Aa', ru: 'Капелла Aa', zh: '五车二Aa' },
    fact: {
      en: 'The bright primary of Capella: a yellow giant already 10 times wider than the Sun, burning helium in its core.',
      ru: 'Яркий главный компонент Капеллы: жёлтый гигант уже в 10 раз шире Солнца, сжигающий гелий в ядре.',
      zh: '五车二系统的明亮主星：一颗黄色巨星，直径已达太阳的 10 倍，核心正在烧氦。',
    },
  },
  {
    id: 'r136a1', d: 5.941e10, kind: 'star', cat: 'star', dist: 163000 * LY, wiki: 'R136a1', detail: true,
    look: { c: ['#bcd4ff', '#ffffff', '#6a9aff'], p: [2.4, 0.3, 0, 0], ext: 2, tex: ['sun'] },
    name: { en: 'R136a1', ru: 'R136a1', zh: 'R136a1' },
    fact: {
      en: 'The most massive star known: about 200 Suns\' worth of gas squeezed into one ball, shining like 5 million Suns.',
      ru: 'Самая массивная из известных звёзд: около 200 масс Солнца, сжатых в один шар, и светимость как у 5 млн Солнц.',
      zh: '已知质量最大的恒星：约 200 个太阳的气体挤成一个球，亮度抵得上 500 万个太阳。',
    },
  },
  {
    id: 'etacar', d: 8.348e10, kind: 'star', cat: 'star', dist: 7500 * LY, wiki: 'Eta_Carinae', detail: true,
    look: { c: ['#cfe0ff', '#ffffff', '#8ab4ff'], p: [2, 0.35, 0, 0], ext: 2.2, tex: ['sun'] },
    name: { en: 'Eta Carinae', ru: 'Эта Карины', zh: '海山二' },
    fact: {
      en: 'A volatile double star that nearly destroyed itself in 1843, briefly becoming the sky\'s second-brightest star. It is a prime supernova candidate.',
      ru: 'Неуравновешенная двойная звезда, которая чуть не уничтожила себя в 1843 году, на миг став второй по яркости на небе. Главный кандидат в сверхновые.',
      zh: '一颗喜怒无常的双星，1843 年差点把自己炸散，一度成为全天第二亮星。它是超新星的头号候选者。',
    },
  },
  {
    id: 'mirfak', d: 9.462e10, kind: 'star', cat: 'star', dist: 510 * LY, wiki: 'Mirfak', detail: true,
    look: { c: ['#fff4d8', '#ffffff', '#ffd88a'], p: [1.6, 0.35, 0, 0], ext: 1.9, tex: ['sun'] },
    name: { en: 'Mirfak', ru: 'Мирфак', zh: '天船三' },
    fact: {
      en: 'The brightest star of Perseus and the anchor of the Alpha Persei Cluster — a group of young stars drifting together.',
      ru: 'Ярчайшая звезда Персея и опора скопления Альфы Персея — группы молодых звёзд, дрейфующих вместе.',
      zh: '英仙座最亮的星，也是“英仙座α星团”的核心——一群正结伴漂流的年轻恒星。',
    },
  },
  {
    id: 'canopus', d: 9.879e10, kind: 'star', cat: 'star', dist: 310 * LY, wiki: 'Canopus', detail: true,
    look: { c: ['#e8f0ff', '#ffffff', '#c8dcff'], p: [1.6, 0.4, 0, 0], ext: 1.9, tex: ['sun'] },
    name: { en: 'Canopus', ru: 'Канопус', zh: '老人星' },
    fact: {
      en: 'The second-brightest star in the night sky — 71 Suns wide. Spacecraft use it as a navigational beacon.',
      ru: 'Вторая по яркости звезда ночного неба — шириной в 71 Солнце. Космические аппараты используют её как навигационный маяк.',
      zh: '全天第二亮星——直径 71 个太阳。许多航天器都拿它当导航信标。',
    },
  },
  {
    id: 'wezen', d: 2.616e11, kind: 'star', cat: 'star', dist: 1600 * LY, wiki: 'Wezen', detail: true,
    look: { c: ['#fff0c0', '#ffe8a0', '#ffbf5a'], p: [2, 0.4, 0, 0], ext: 1.9, tex: ['sun'] },
    name: { en: 'Wezen', ru: 'Везен', zh: '弧矢一' },
    fact: {
      en: 'A yellow-white supergiant in Canis Major, 188 Suns across. Its core is already fusing heavier elements toward a supernova.',
      ru: 'Жёлто-белый сверхгигант в Большом Псе, поперечником в 188 Солнц. Его ядро уже синтезирует всё более тяжёлые элементы — путь к сверхновой.',
      zh: '大犬座中的黄白超巨星，直径 188 个太阳。它的核心已经在聚变更重的元素，正走向超新星爆发。',
    },
  },
  {
    id: 'pistol', d: 4.286e11, kind: 'star', cat: 'star', dist: 25000 * LY, wiki: 'Pistol_Star', detail: true,
    look: { c: ['#cfe0ff', '#ffffff', '#8ab4ff'], p: [2.2, 0.3, 0, 0], ext: 2.2, tex: ['sun'] },
    name: { en: 'Pistol Star', ru: 'Звезда Пистолет', zh: '手枪星' },
    fact: {
      en: 'A blue hypergiant near the galactic centre that fired off its namesake nebula in a blast 10 million times the Sun\'s energy.',
      ru: 'Голубой гипергигант у центра Галактики, который одним выбросом энергии в 10 млн солнечных породил туманность-«пистолет».',
      zh: '银河系中心附近的蓝色特超巨星，曾以相当于太阳 1000 万倍的能量爆发，抛出了同名“手枪星云”。',
    },
  },
  {
    id: 'mira', d: 5.106e11, kind: 'star', cat: 'star', dist: 300 * LY, wiki: 'Mira', detail: true,
    look: { c: ['#ff5a2a', '#ffb070', '#c01a00'], p: [3, 1, 0, 0], ext: 1.8, tex: ['sun'] },
    name: { en: 'Mira', ru: 'Мира', zh: '蒭藁增二' },
    fact: {
      en: 'The first variable star ever discovered: it swells and fades on a 332-day rhythm, vanishing from view and returning again.',
      ru: 'Первая открытая переменная звезда: она раздувается и гаснет с ритмом в 332 дня, исчезая из виду и возвращаясь вновь.',
      zh: '人类发现的第一颗变星：以 332 天为周期膨胀又黯淡，从视野中消失又归来。',
    },
  },
  {
    id: 'mucephei', d: 1.753e12, kind: 'star', cat: 'star', dist: 2840 * LY, wiki: 'Mu_Cephei', detail: true,
    look: { c: ['#ff4a1a', '#ff9a5a', '#c01a00'], p: [3.5, 1, 0, 0], ext: 1.7, tex: ['sun'] },
    name: { en: 'Mu Cephei', ru: 'Мю Цефея', zh: '造父四' },
    fact: {
      en: 'The "Garnet Star": a blood-red hypergiant so huge that, placed at the Sun, it would swallow Saturn\'s orbit.',
      ru: '«Гранатовая звезда»: кроваво-красный гипергигант, который на месте Солнца поглотил бы орбиту Сатурна.',
      zh: '“石榴石星”：一颗血红色特超巨星，若放在太阳的位置，连土星轨道都会被它吞没。',
    },
  },
  // ---------- black holes (detail) ----------
  {
    id: 'oj287', d: 1.084e14, kind: 'blackhole', cat: 'blackhole', dist: 3.5e9 * LY, wiki: 'OJ_287', detail: true,
    look: { c: ['#ff8a2a', '#ffe0a0', '#ff4a10'], p: [0.14, 1, 0, 0.6], ext: 3.2 },
    name: { en: 'OJ 287', ru: 'OJ 287', zh: 'OJ 287' },
    fact: {
      en: 'A blazar powered by a pair of supermassive black holes locked in a 12-year orbital dance — one is 18 billion Suns heavy.',
      ru: 'Блазар, питаемый парой сверхмассивных чёрных дыр в 12-летнем орбитальном танце — одна тянет на 18 млрд Солнц.',
      zh: '一个由一对超大质量双黑洞驱动的耀变体，彼此以 12 年为周期共舞——其中之一重达 180 亿个太阳。',
    },
  },
  {
    id: 'j2157', d: 2.008e14, kind: 'blackhole', cat: 'blackhole', dist: 1.24e10 * LY, wiki: 'J2157-3602', detail: true,
    look: { c: ['#7ab0ff', '#ffffff', '#ff7a3a'], p: [0.2, 1.4, 1, 1], ext: 3.6 },
    name: { en: 'J2157-3602', ru: 'J2157-3602', zh: 'J2157-3602' },
    fact: {
      en: 'The fastest-growing black hole known: it swallows the mass of the Sun every day and shines like 100 trillion suns.',
      ru: 'Самая быстрорастущая из известных чёрных дыр: каждый день она поглощает массу Солнца и светит как 100 трлн солнц.',
      zh: '已知生长最快的黑洞：每天吞下一个太阳的质量，亮如 100 万亿颗太阳。',
    },
  },
  {
    id: 'ic1101bh', d: 2.953e14, kind: 'blackhole', cat: 'blackhole', dist: 1.045e9 * LY, wiki: 'IC_1101', detail: true,
    look: { c: ['#8ab4ff', '#dfe9ff', '#ff5a1a'], p: [0.16, 1.2, 0.8, 0.8], ext: 3.2 },
    name: { en: 'IC 1101 black hole', ru: 'Чёрная дыра IC 1101', zh: 'IC 1101中心黑洞' },
    fact: {
      en: 'The central monster of the largest known galaxy. Its mass estimates vary so wildly that astronomers still argue about it.',
      ru: 'Центральный монстр крупнейшей известной галактики. Оценки его массы расходятся так сильно, что астрономы спорят до сих пор.',
      zh: '最大已知星系中心的巨兽。它的质量估算差异极大，天文学家至今仍在争论。',
    },
  },
  {
    id: 'phoenixa', d: 5.908e14, kind: 'blackhole', cat: 'blackhole', dist: 5.7e9 * LY, wiki: 'Phoenix_Cluster', detail: true,
    look: { c: ['#7ab0ff', '#ffffff', '#ff7a3a'], p: [0.2, 1.8, 1, 1], ext: 3.6 },
    name: { en: 'Phoenix A', ru: 'Феникс A', zh: '凤凰座A' },
    fact: {
      en: 'A contender for the most massive black hole ever found — perhaps 100 billion Suns, sitting at the heart of a galaxy cluster.',
      ru: 'Один из претендентов на звание самой массивной чёрной дыры — возможно, 100 млрд Солнц в сердце скопления галактик.',
      zh: '迄今发现的最大质量黑洞的竞争者——可能有 1000 亿个太阳，坐在一个星系团的中心。',
    },
  },
  // ---------- nebulae (detail) ----------
  {
    id: 'm27', d: 2.365e16, kind: 'deepsky', cat: 'nebula', dist: 1227 * LY, wiki: 'Dumbbell_Nebula', detail: true,
    look: { c: ['#4ad6c0', '#ff5a8a', '#8a6aff', '#ffffff'], p: [1, 0, 0, 0], q: [0.5, 0, 0, 0], seed: 8, tex: ['deepsky_m27.webp'] },
    name: { en: 'Dumbbell Nebula', ru: 'Туманность Гантель', zh: '哑铃星云' },
    fact: {
      en: 'The first planetary nebula ever discovered (1764): the bloated dying breath of a Sun-like star, shaped like a dumbbell.',
      ru: 'Первая открытая планетарная туманность (1764): предсмертный выдох звезды солнечного типа, по форме — как гантель.',
      zh: '人类发现的第一个行星状星云（1764 年）：一颗类太阳恒星膨胀的临终叹息，形似哑铃。',
    },
  },
  {
    id: 'horsehead', d: 3.311e16, kind: 'deepsky', cat: 'nebula', dist: 1375 * LY, wiki: 'Horsehead_Nebula', detail: true,
    look: { c: ['#1a0f0a', '#4a2a1a', '#c08a50', '#ffffff'], p: [0.5, 0, 0, 0], q: [0.2, 0, 0, 0], seed: 12, tex: ['deepsky_horsehead.webp'] },
    name: { en: 'Horsehead Nebula', ru: 'Туманность Конская Голова', zh: '马头星云' },
    fact: {
      en: 'A dark cloud silhouetted against glowing gas behind it — one of the most recognizable shapes in the sky.',
      ru: 'Тёмное облако силуэтом на фоне светящегося газа — одна из самых узнаваемых фигур на небе.',
      zh: '一块衬在身后发光气体上的暗尘埃剪影——夜空中最容易被认出的形状之一。',
    },
  },
  {
    id: 'ngc7293', d: 5.43e16, kind: 'deepsky', cat: 'nebula', dist: 680 * LY, wiki: 'Helix_Nebula', detail: true,
    look: { c: ['#4ad6c0', '#ff5a8a', '#3a8aff', '#ffffff'], p: [1, 0, 0, 0], q: [0.55, 0, 0, 0], seed: 9, tex: ['deepsky_ngc7293.webp'] },
    name: { en: 'Helix Nebula', ru: 'Туманность Улитка', zh: '螺旋星云' },
    fact: {
      en: 'The "Eye of God": the closest planetary nebula to Earth. A dying star\'s shells, photographed here in stunning detail.',
      ru: '«Глаз Бога»: ближайшая к Земле планетарная туманность. Оболочки умирающей звезды, снятые с поразительной детализацией.',
      zh: '“上帝之眼”：离地球最近的行星状星云。一颗垂死恒星抛出的壳层，被望远镜拍出了惊人的细节。',
    },
  },
  {
    id: 'm20', d: 3.784e17, kind: 'deepsky', cat: 'nebula', dist: 5200 * LY, wiki: 'Trifid_Nebula', detail: true,
    look: { c: ['#ff5a8a', '#3a8aff', '#4ad6c0', '#ffffff'], p: [0, 0, 0, 0], q: [0.7, 0, 0, 0], seed: 23, tex: ['deepsky_m20.webp'] },
    name: { en: 'Trifid Nebula', ru: 'Тройственная туманность', zh: '三叶星云' },
    fact: {
      en: 'A cosmic palette knife: emission, reflection and dark dust bands split it into three lobes in the heart of Sagittarius.',
      ru: 'Космическая палитра: эмиссионная, отражательная и тёмные пылевые полосы делят её на три части в сердце Стрельца.',
      zh: '人马座中心的调色盘：发射、反射与暗尘埃带把它切成三瓣。',
    },
  },
  {
    id: 'm17', d: 3.784e17, kind: 'deepsky', cat: 'nebula', dist: 5500 * LY, wiki: 'Omega_Nebula', detail: true,
    look: { c: ['#ff5a8a', '#4a9aff', '#ffe0b0', '#ffffff'], p: [0, 0, 0, 0], q: [0.75, 0, 0, 0], seed: 27, tex: ['deepsky_m17.webp'] },
    name: { en: 'Omega Nebula', ru: 'Туманность Омега', zh: '天鹅星云' },
    fact: {
      en: 'One of the brightest star nurseries in the galaxy, shaped like a swan with outstretched wings.',
      ru: 'Одна из ярчайших звёздных колыбелей Галактики, по форме напоминает лебедя с расправленными крыльями.',
      zh: '银河系最亮的恒星育婴室之一，形似一只展翅的天鹅。',
    },
  },
  {
    id: 'm8', d: 8.515e17, kind: 'deepsky', cat: 'nebula', dist: 4100 * LY, wiki: 'Lagoon_Nebula', detail: true,
    look: { c: ['#ff6a9a', '#4a9aff', '#ffc070', '#ffffff'], p: [0, 0, 0, 0], q: [0.8, 0, 0, 0], seed: 31, tex: ['deepsky_m8.webp'] },
    name: { en: 'Lagoon Nebula', ru: 'Туманность Лагуна', zh: '礁湖星云' },
    fact: {
      en: 'A vast glowing lagoon of gas in Sagittarius, just visible to the naked eye as a misty patch in the Milky Way.',
      ru: 'Огромная светящаяся лагуна из газа в Стрельце, едва видимая невооружённым глазом как туманное пятно Млечного Пути.',
      zh: '人马座里一片巨大的发光气体“礁湖”，肉眼刚好能看见银河中那团朦胧的光斑。',
    },
  },
  {
    id: 'ngc7000', d: 8.515e17, kind: 'deepsky', cat: 'nebula', dist: 2590 * LY, wiki: 'North_America_Nebula', detail: true,
    look: { c: ['#ff5a7a', '#3a8aff', '#ffe0b0', '#ffffff'], p: [0, 0, 0, 0], q: [0.65, 0, 0, 0], seed: 36, tex: ['deepsky_ngc7000.webp'] },
    name: { en: 'North America Nebula', ru: 'Туманность Северная Америка', zh: '北美洲星云' },
    fact: {
      en: 'Its glowing outline really does look like the continent of North America — "Mexico" included.',
      ru: 'Её светящийся контур действительно напоминает континент Северной Америки — вместе с «Мексикой».',
      zh: '它的发光轮廓真的很像北美洲大陆的形状——连“墨西哥”都有。',
    },
  },
  {
    id: 'rosette', d: 1.23e18, kind: 'deepsky', cat: 'nebula', dist: 5000 * LY, wiki: 'Rosette_Nebula', detail: true,
    look: { c: ['#ff5a8a', '#4a9aff', '#ffd0b0', '#ffffff'], p: [0, 0, 0, 0], q: [0.85, 0, 0, 0], seed: 39, tex: ['deepsky_rosette.webp'] },
    name: { en: 'Rosette Nebula', ru: 'Туманность Розетка', zh: '玫瑰星云' },
    fact: {
      en: 'A cosmic rose over 100 light-years wide, blooming in Monoceros. Its central cluster has carved a hollow in its petals.',
      ru: 'Космическая роза шириной более 100 световых лет, распустившаяся в Единороге. Её центральное скопление выдолбило пустоту в лепестках.',
      zh: '一朵盛开在麒麟座的宇宙玫瑰，直径超过 100 光年。中央星团在“花瓣”里挖出了一个空洞。',
    },
  },
  {
    id: 'barnardsloop', d: 2.838e18, kind: 'nebula', cat: 'nebula', dist: 1600 * LY, wiki: 'Barnard%27s_Loop', detail: true,
    look: { c: ['#ff5a3a', '#c03a1a', '#4a2a1a', '#ffffff'], p: [4, 0, 0, 0], q: [0.3, 0, 0, 0], seed: 42 },
    name: { en: 'Barnard\'s Loop', ru: 'Петля Барнарда', zh: '巴纳德环' },
    fact: {
      en: 'A giant glowing arc spanning most of Orion — possibly the blast wave of supernovae that exploded millions of years ago.',
      ru: 'Гигантская светящаяся дуга через большую часть Ориона — возможно, ударная волна сверхновых, вспыхнувших миллионы лет назад.',
      zh: '一道横跨猎户座大半边的巨大发光圆弧——可能是数百万年前超新星爆发的冲击波。',
    },
  },
  {
    id: 'ngc3372', d: 4.352e18, kind: 'deepsky', cat: 'nebula', dist: 7500 * LY, wiki: 'Carina_Nebula', detail: true,
    look: { c: ['#ffb070', '#3a8aff', '#ff5a8a', '#ffffff'], p: [2, 0, 0, 0], q: [0.9, 0, 0, 0], seed: 47, tex: ['deepsky_ngc3372.webp'] },
    name: { en: 'Carina Nebula', ru: 'Туманность Киль', zh: '船底座星云' },
    fact: {
      en: 'One of the largest and brightest nebulae in the sky, home to Eta Carinae — the most violent star we know of.',
      ru: 'Одна из крупнейших и ярчайших туманностей неба, дом Эта Карины — самой неистовой из известных нам звёзд.',
      zh: '全天最大最亮的星云之一，海山二的家——我们所知最狂暴的恒星就住在这里。',
    },
  },
  // ---------- clusters (detail) ----------
  {
    id: 'r136', d: 9.461e16, kind: 'deepsky', cat: 'cluster', dist: 163000 * LY, wiki: 'R136', detail: true,
    look: { c: ['#bcd4ff', '#ffffff', '#8ab4ff'], p: [1, 0, 0, 0], ext: 1.2, tex: ['deepsky_r136.webp'] },
    name: { en: 'R136', ru: 'R136', zh: 'R136星团' },
    fact: {
      en: 'A super star cluster in the Tarantula Nebula, home to R136a1 — the most massive star known. Dozens of titans packed into a few light-years.',
      ru: 'Сверхскопление в Тарантуле, дом R136a1 — самой массивной звезды. Десятки титанов упакованы в несколько световых лет.',
      zh: '蜘蛛星云中的超级星团，R136a1 的故乡——几十颗巨星挤在几光年的空间里。',
    },
  },
  {
    id: 'm45', d: 1.343e17, kind: 'deepsky', cat: 'cluster', dist: 444 * LY, wiki: 'Pleiades', detail: true,
    look: { c: ['#bcd4ff', '#ffffff', '#8ab4ff'], p: [1, 0, 0, 0], ext: 1.2, tex: ['deepsky_m45.webp'] },
    name: { en: 'Pleiades (M45)', ru: 'Плеяды (M45)', zh: '昴星团' },
    fact: {
      en: 'The Seven Sisters: the easiest cluster to spot in the winter sky, wrapped in wispy blue reflection nebulosity.',
      ru: 'Семь Сестёр: самое заметное скопление зимнего неба, окутанное голубыми отражательными нитями.',
      zh: '“七姐妹”：冬夜最容易辨认的星团，裹着一缕缕蓝色反射星云。',
    },
  },
  {
    id: 'hyades', d: 1.391e17, kind: 'cluster', cat: 'cluster', dist: 153 * LY, wiki: 'Hyades_(star_cluster)', detail: true,
    look: { c: ['#ffe0b0', '#fff4e0', '#ffb070'], p: [1, 0, 0, 0], ext: 1.2 },
    name: { en: 'Hyades', ru: 'Гиады', zh: '毕星团' },
    fact: {
      en: 'The V-shaped face of Taurus and the nearest open cluster — close enough that its members spread across the whole constellation.',
      ru: 'V-образное лицо Тельца и ближайшее рассеянное скопление — настолько близкое, что его звёзды раскинулись по всему созвездию.',
      zh: '金牛座那张 V 形“脸”，也是最近的疏散星团——近到它的成员散布了整个星座。',
    },
  },
  {
    id: 'm44', d: 1.514e17, kind: 'deepsky', cat: 'cluster', dist: 577 * LY, wiki: 'Beehive_Cluster', detail: true,
    look: { c: ['#ffe8c0', '#fff8e8', '#ffc070'], p: [1, 0, 0, 0], ext: 1.2, tex: ['deepsky_m44.webp'] },
    name: { en: 'Beehive Cluster (M44)', ru: 'Ясли (M44)', zh: '蜂巢星团' },
    fact: {
      en: 'A swarm of stars in the dim constellation Cancer. Ancient stargazers saw it as a manger between two donkeys.',
      ru: 'Роёк звёзд в тусклом созвездии Рака. Древние наблюдатели видели в нём ясли между двумя ослами.',
      zh: '暗淡的巨蟹座里的一群“蜜蜂”。古代观星者把它看作两头驴之间的马槽。',
    },
  },
  {
    id: 'ngc4755', d: 1.76e17, kind: 'cluster', cat: 'cluster', dist: 6437 * LY, wiki: 'Jewel_Box_Cluster', detail: true,
    look: { c: ['#bcd4ff', '#ffffff', '#ffb070'], p: [1, 0, 0, 0], ext: 1.2 },
    name: { en: 'Jewel Box Cluster', ru: 'Шкатулка Драгоценностей', zh: '珠宝盒星团' },
    fact: {
      en: 'Blue supergiants and a red giant sparkle side by side — John Herschel thought it looked like a piece of multicoloured jewellery.',
      ru: 'Голубые сверхгиганты и красный гигант сверкают рядом — Джон Гершель счёл его похожим на разноцветное украшение.',
      zh: '蓝超巨星和红巨星挤在一起争辉——约翰·赫歇尔觉得它像一匣彩色宝石。',
    },
  },
  {
    id: 'm67', d: 1.892e17, kind: 'cluster', cat: 'cluster', dist: 2700 * LY, wiki: 'Messier_67', detail: true,
    look: { c: ['#ffe0b0', '#fff4e0', '#ffb070'], p: [1, 0, 0, 0], ext: 1.2 },
    name: { en: 'Messier 67', ru: 'Мессье 67', zh: '梅西耶67' },
    fact: {
      en: 'One of the oldest open clusters known — about 4 billion years. Some suspect our own Sun was born in a similar one.',
      ru: 'Одно из самых старых рассеянных скоплений — около 4 млрд лет. Есть подозрение, что наше Солнце родилось в таком же.',
      zh: '已知最古老的疏散星团之一——约 40 亿岁。有人怀疑我们的太阳就诞生在类似的地方。',
    },
  },
  {
    id: 'm7', d: 2.176e17, kind: 'cluster', cat: 'cluster', dist: 980 * LY, wiki: 'Messier_7', detail: true,
    look: { c: ['#ffe8c0', '#fff8e8', '#ffc070'], p: [1, 0, 0, 0], ext: 1.2 },
    name: { en: 'Ptolemy Cluster (M7)', ru: 'Скопление Птолемея (M7)', zh: '托勒密星团' },
    fact: {
      en: 'Catalogued by Ptolemy in AD 130 — the first recorded star cluster, visible to the naked eye in Scorpius.',
      ru: 'Занесено в каталог Птолемеем в 130 году — первое записанное звёздное скопление, видимое невооружённым глазом в Скорпионе.',
      zh: '公元 130 年就被托勒密记入星表——最早的星团记录，在天蝎座肉眼可见。',
    },
  },
  {
    id: 'm11', d: 4.73e17, kind: 'deepsky', cat: 'cluster', dist: 6200 * LY, wiki: 'Messier_11', detail: true,
    look: { c: ['#cfe0ff', '#ffffff', '#8ab4ff'], p: [1, 0, 0, 0], ext: 1.2, tex: ['deepsky_m11.webp'] },
    name: { en: 'Wild Duck Cluster (M11)', ru: 'Дикие Утки (M11)', zh: '野鸭星团' },
    fact: {
      en: 'Thousands of stars squeezed into a triangular wedge, like a flock of wild ducks in flight — hence the name.',
      ru: 'Тысячи звёзд, сжатые в треугольный клин, как стая диких уток в полёте — отсюда и название.',
      zh: '数千颗恒星挤成楔形三角阵，宛如一群列队飞翔的野鸭——名字由此而来。',
    },
  },
  {
    id: 'm22', d: 9.461e17, kind: 'cluster', cat: 'cluster', dist: 10600 * LY, wiki: 'Messier_22', detail: true,
    look: { c: ['#ffe0b0', '#fff4e0', '#ffb070'], p: [1, 0, 0, 0], ext: 1.2 },
    name: { en: 'Messier 22', ru: 'Мессье 22', zh: '梅西耶22' },
    fact: {
      en: 'A bright globular in Sagittarius, one of the few visible to the naked eye — an ancient city of 70,000 stars.',
      ru: 'Яркое шаровое скопление в Стрельце, одно из немногих видимых невооружённым глазом — древний город из 70 000 звёзд.',
      zh: '人马座里明亮的球状星团，少数肉眼可见之一——一座 7 万颗恒星的古老之城。',
    },
  },
  {
    id: 'm13', d: 1.372e18, kind: 'cluster', cat: 'cluster', dist: 22200 * LY, wiki: 'Messier_13', detail: true,
    look: { c: ['#ffe0b0', '#fff4e0', '#ffb070'], p: [1, 0, 0, 0], ext: 1.2 },
    name: { en: 'Messier 13', ru: 'Мессье 13', zh: '武仙座星团' },
    fact: {
      en: 'The great globular of Hercules: 300,000 stars in a ball. The 1974 Arecibo message, humanity\'s first broadcast to aliens, was aimed at it.',
      ru: 'Великое шаровое скопление Геркулеса: 300 000 звёзд в шаре. Именно на него в 1974 году было направлено послание Аресибо — первый сигнал человечества инопланетянам.',
      zh: '武仙座大球状星团：30 万颗恒星聚成一球。1974 年人类发给外星人的第一封“阿雷西博信息”就是冲它发的。',
    },
  },
  // ---------- galaxies (detail) ----------
  {
    id: 'm82', d: 3.5e20, kind: 'deepsky', cat: 'galaxy', dist: 12e6 * LY, wiki: 'Messier_82', detail: true,
    look: { c: ['#ffe0c0', '#ff8a5a', '#c03a1a'], p: [1, 0.2, 0.9, 0.35], q: [0.7, 0.2, 0, 0], seed: 61, ext: 1.1, tex: ['deepsky_m82.webp'] },
    name: { en: 'Cigar Galaxy (M82)', ru: 'Сигара (M82)', zh: '雪茄星系' },
    fact: {
      en: 'A starburst galaxy making stars ten times faster than the Milky Way, blowing a fountain of hot gas out of its middle.',
      ru: 'Звёздный взрыв: звёзды рождаются в 10 раз быстрее, чем в Млечном Пути, а из середины бьёт фонтан горячего газа.',
      zh: '一个星暴星系，造星速度是银河系的十倍，中部还喷涌出一股炽热气体喷泉。',
    },
  },
  {
    id: 'm104', d: 4.73e20, kind: 'deepsky', cat: 'galaxy', dist: 31e6 * LY, wiki: 'Sombrero_Galaxy', detail: true,
    look: { c: ['#ffe8c0', '#cfe0ff', '#3a2a1a'], p: [1.2, 0.5, 0.7, 0.3], q: [0.9, 0.6, 0, 0], seed: 63, ext: 1.1, tex: ['deepsky_m104.webp'] },
    name: { en: 'Sombrero Galaxy (M104)', ru: 'Сомбреро (M104)', zh: '草帽星系' },
    fact: {
      en: 'A spiral seen edge-on: a huge glowing bulge rimmed by a dark dust ring gives it the shape of a Mexican hat.',
      ru: 'Спираль с ребра: огромное светящееся ядро в ободке из тёмной пыли придаёт ей форму мексиканской шляпы.',
      zh: '一个侧对我们的旋涡星系：巨大的发光核球镶着一条暗尘埃环，活像一顶墨西哥草帽。',
    },
  },
  {
    id: 'm64', d: 5.109e20, kind: 'deepsky', cat: 'galaxy', dist: 24e6 * LY, wiki: 'Black_Eye_Galaxy', detail: true,
    look: { c: ['#cfe0ff', '#ffe8c0', '#1a1210'], p: [1, 1, 0.8, 0.4], q: [0.8, 0.5, 0, 0], seed: 66, ext: 1.1, tex: ['deepsky_m64.webp'] },
    name: { en: 'Black Eye Galaxy (M64)', ru: 'Чёрный Глаз (M64)', zh: '黑眼星系' },
    fact: {
      en: 'A dark band of dust crosses its bright core like a black eye — the scar of a galaxy merger long ago.',
      ru: 'Тёмная полоса пыли пересекает её яркое ядро, как чёрный глаз — шрам давнего слияния галактик.',
      zh: '一条暗尘埃带横过明亮的核心，像只乌黑的眼睛——那是远古星系并合留下的伤疤。',
    },
  },
  {
    id: 'm83', d: 5.203e20, kind: 'deepsky', cat: 'galaxy', dist: 15e6 * LY, wiki: 'Messier_83', detail: true,
    look: { c: ['#cfe0ff', '#ffe8c0', '#ff6a9a'], p: [2, 1.6, 0, 0.7], q: [0.8, 0.3, 0, 0], seed: 69, ext: 1.1, tex: ['deepsky_m83.webp'] },
    name: { en: 'Southern Pinwheel (M83)', ru: 'Южная Вертушка (M83)', zh: '南风车星系' },
    fact: {
      en: 'One of the brightest southern spirals, dotted with supernova blasts — six have flared here in a century.',
      ru: 'Одна из ярчайших южных спиралей, усыпанная вспышками сверхновых — за век здесь их было шесть.',
      zh: '南天最亮的旋涡星系之一，超新星此起彼伏——一个世纪里就爆了六颗。',
    },
  },
  {
    id: 'ngc5128', d: 5.676e20, kind: 'deepsky', cat: 'galaxy', dist: 13e6 * LY, wiki: 'Centaurus_A', detail: true,
    look: { c: ['#ffe0c0', '#cfe0ff', '#1a1210'], p: [1.5, 0.6, 0.9, 0.5], q: [0.9, 0.7, 0, 0], seed: 72, ext: 1.1, tex: ['deepsky_ngc5128.webp'] },
    name: { en: 'Centaurus A', ru: 'Центавр A', zh: '半人马A' },
    fact: {
      en: 'The wreck of two merged galaxies, sliced across by a thick dust lane and launching radio jets millions of light-years long.',
      ru: 'Обломок двух слившихся галактик, перерезанный толстой пылевой полосой и выбрасывающий радио-джеты длиной в миллионы световых лет.',
      zh: '两个星系并合后的残骸，被一条厚尘埃带拦腰切开，还在向两端喷出数百万光年长的射电喷流。',
    },
  },
  {
    id: 'm33', d: 5.782e20, kind: 'deepsky', cat: 'galaxy', dist: 2.88e6 * LY, wiki: 'Triangulum_Galaxy', detail: true,
    look: { c: ['#cfe0ff', '#ffe8c0', '#ff6a9a'], p: [2, 0.4, 0, 0.45], q: [0.6, 0.5, 0, 0], seed: 74, ext: 1.1, tex: ['deepsky_m33.webp'] },
    name: { en: 'Triangulum Galaxy (M33)', ru: 'Галактика Треугольника (M33)', zh: '三角座星系' },
    fact: {
      en: 'The third-largest member of our Local Group, a loose spiral right at the edge of naked-eye visibility.',
      ru: 'Третий по величине член Местной группы — рыхлая спираль на самой грани видимости невооружённым глазом.',
      zh: '本星系群第三大成员，一个松散的旋涡星系，刚好卡在肉眼可见的极限上。',
    },
  },
  {
    id: 'm51', d: 7.275e20, kind: 'deepsky', cat: 'galaxy', dist: 28e6 * LY, wiki: 'Whirlpool_Galaxy', detail: true,
    look: { c: ['#cfe0ff', '#ffe8c0', '#ff6a9a'], p: [2, 2, 0, 0.8], q: [0.8, -0.2, 0, 0], seed: 76, ext: 1.1, tex: ['deepsky_m51.webp'] },
    name: { en: 'Whirlpool Galaxy (M51)', ru: 'Водоворот (M51)', zh: '涡状星系' },
    fact: {
      en: 'The first galaxy where a spiral was seen (1845). Its small companion is tugging the arms into a perfect whirlpool.',
      ru: 'Первая галактика, у которой разглядела спираль (1845). Её маленький спутник вытягивает рукава в идеальный водоворот.',
      zh: '人类第一次看清旋涡结构的星系（1845 年）。它的小伴星系正把旋臂拽成一个完美的漩涡。',
    },
  },
  {
    id: 'm81', d: 8.893e20, kind: 'deepsky', cat: 'galaxy', dist: 12e6 * LY, wiki: 'Messier_81', detail: true,
    look: { c: ['#cfe0ff', '#ffe8c0', '#ff6a9a'], p: [2, 1.4, 0, 0.75], q: [0.85, -0.3, 0, 0], seed: 78, ext: 1.1, tex: ['deepsky_m81.webp'] },
    name: { en: 'Bode\'s Galaxy (M81)', ru: 'Галактика Боде (M81)', zh: '波德星系' },
    fact: {
      en: 'A near-perfect spiral near the Big Dipper, locked in a gravitational tango with the Cigar Galaxy.',
      ru: 'Почти идеальная спираль возле Большой Медведицы, в гравитационном танце с галактикой Сигара.',
      zh: '北斗七星旁一个近乎完美的旋涡星系，正与雪茄星系上演引力双人舞。',
    },
  },
  {
    id: 'ngc1300', d: 1.041e21, kind: 'deepsky', cat: 'galaxy', dist: 61e6 * LY, wiki: 'NGC_1300', detail: true,
    look: { c: ['#cfe0ff', '#ffe8c0', '#ff6a9a'], p: [1, 1.8, 0, 0.8], q: [0.9, -0.4, 0, 0], seed: 80, ext: 1.1, tex: ['deepsky_ngc1300.webp'] },
    name: { en: 'NGC 1300', ru: 'NGC 1300', zh: 'NGC 1300' },
    fact: {
      en: 'The textbook barred spiral: its arms spring from a bright rod through the core instead of the centre itself.',
      ru: 'Учебник спиралей с перемычкой: рукава растут из яркого стержня сквозь ядро, а не из самого центра.',
      zh: '棒旋星系的教科书标本：旋臂不是从中心长出，而是从贯穿核心的明亮“棒”上伸出。',
    },
  },
  {
    id: 'm101', d: 1.608e21, kind: 'deepsky', cat: 'galaxy', dist: 21e6 * LY, wiki: 'Pinwheel_Galaxy', detail: true,
    look: { c: ['#cfe0ff', '#ffe8c0', '#ff6a9a'], p: [2, 2.4, 0, 0.85], q: [0.9, 0.2, 0, 0], seed: 82, ext: 1.1, tex: ['deepsky_m101.webp'] },
    name: { en: 'Pinwheel Galaxy (M101)', ru: 'Вертушка (M101)', zh: '风车星系' },
    fact: {
      en: 'A grand-design spiral 70% wider than the Milky Way, its arms studded with pink star-forming regions.',
      ru: 'Спираль с выраженными рукавами на 70% шире Млечного Пути; рукава усыпаны розовыми областями звездообразования.',
      zh: '一个比银河系还宽 70% 的宏伟旋涡星系，旋臂上缀满粉色的恒星育婴室。',
    },
  },
  {
    id: 'ngc4038', d: 4.73e21, kind: 'deepsky', cat: 'galaxy', dist: 62e6 * LY, wiki: 'Antennae_Galaxies', detail: true,
    look: { c: ['#ffd0a0', '#ff8a5a', '#cfe0ff'], p: [3, 1, 0.6, 0.4], q: [0.6, 0.8, 0, 0], seed: 85, ext: 1.15, tex: ['deepsky_ngc4038.webp'] },
    name: { en: 'Antennae Galaxies', ru: 'Антенны', zh: '天线星系' },
    fact: {
      en: 'Two spiral galaxies tearing each other apart, flinging out two long tidal tails like insect antennae — a preview of our own Milky Way\'s fate.',
      ru: 'Две спиральные галактики рвут друг друга, выбрасывая два длинных приливных хвоста, как усики насекомых, — предвестие судьбы нашего Млечного Пути.',
      zh: '两个正在互相撕扯合并的旋涡星系，甩出两条像昆虫触角的长潮汐尾——这也是银河系未来的命运预演。',
    },
  },
];
