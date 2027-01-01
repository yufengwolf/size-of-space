// The microscopic half of the full scale journey: from quarks (10^-18 m)
// up to human-made megastructures, handing off to the 490 m asteroid Bennu.
// `d` is the characteristic length (diameter, or length/height for irregular
// objects). All visuals are procedural GLSL forms or locally generated
// alpha-mask silhouettes — no external 3D models required.

import type { SpaceObject } from './objects';

const UM = 1e-6;
const MM = 1e-3;
const NM = 1e-9;

export const MICRO: SpaceObject[] = [
  {
    id: 'quark', d: 1e-18, kind: 'silhouette', cat: 'quantum', dist: null, wiki: 'Quark',
    look: { c: ['#3a1e7a', '#b95cff', '#ffe0ff'], p: [0.4, 0.2, 0.3, 0], ext: 1.1, tex: ['shape_quark.png'], seed: 1 },
    name: { en: 'Quark', ru: 'Кварк', zh: '夸克' },
    fact: {
      en: 'The smallest known building blocks of matter — no smaller than 10⁻¹⁸ metres as far as experiments can tell. They are never found alone: confinement locks them inside protons and neutrons.',
      ru: 'Мельчайшие известные кирпичики материи: по данным экспериментов не меньше 10⁻¹⁸ метра. В одиночку они не встречаются — конфайнмент запирает их внутри протонов и нейтронов.',
      zh: '已知最小的物质基本单元，实验上限小于 10⁻¹⁸ 米。它们从不单独存在——「色禁闭」把它们永久锁在质子和中子内部。',
    },
  },
  {
    id: 'proton', d: 1.68e-15, kind: 'silhouette', cat: 'quantum', dist: null, wiki: 'Proton',
    look: { c: ['#2b1b6e', '#8c7bff', '#ffd2a8'], p: [0.4, 0.2, 0.3, 0], ext: 1.1, tex: ['shape_proton.png'], seed: 3 },
    name: { en: 'Proton', ru: 'Протон', zh: '质子' },
    fact: {
      en: 'Three quarks bound by gluons, just 1.7 femtometres across — yet it carries almost all the mass of an atom. Almost all of that mass is the energy of the gluon field, not the quarks themselves.',
      ru: 'Три кварка, связанных глюонами, размером всего 1,7 фемтометра — но именно в нём почти вся масса атома. И эта масса — энергия поля глюонов, а не самих кварков.',
      zh: '三个夸克被胶子束缚成直径约 1.7 飞米的粒子，却承载了原子几乎全部质量——而这份质量主要来自胶子场的能量，不是夸克本身。',
    },
  },
  {
    id: 'electron', d: 5.64e-15, kind: 'silhouette', cat: 'quantum', dist: null, wiki: 'Electron',
    look: { c: ['#10304a', '#4fc3ff', '#d8f6ff'], p: [0.4, 0.2, 0.35, 0], ext: 1.1, tex: ['shape_electron.png'], seed: 5 },
    name: { en: 'Electron', ru: 'Электрон', zh: '电子' },
    fact: {
      en: 'Shown here at its classical radius (2.8 fm). In quantum mechanics it has no hard surface at all — it is a spread-out probability cloud, and experiments find it point-like below 10⁻¹⁹ m.',
      ru: 'Здесь показан его классический радиус (2,8 фм). В квантовой механике у электрона вообще нет твёрдой поверхности: это облако вероятности, а опыты не находят в нём структуры до 10⁻¹⁹ м.',
      zh: '图中取经典电子半径（2.8 飞米）。量子力学里它根本没有硬表面，而是一团概率云；实验至今未发现小于 10⁻¹⁹ 米的内部结构。',
    },
  },
  {
    id: 'hydrogen', d: 1.06e-10, kind: 'silhouette', cat: 'atom', dist: null, wiki: 'Hydrogen_atom',
    look: { c: ['#21406e', '#7cc2ff', '#fff0c4'], p: [0.4, 0.2, 0.3, 0], ext: 1.1, tex: ['shape_hydrogen.png'], seed: 7 },
    name: { en: 'Hydrogen atom', ru: 'Атом водорода', zh: '氢原子' },
    fact: {
      en: 'One proton and one electron, about 0.1 nanometres across — the simplest atom and 75% of all ordinary matter in the universe. The empty space inside it is almost perfect vacuum.',
      ru: 'Один протон и один электрон, около 0,1 нанометра: простейший атом, на который приходится 75% обычного вещества Вселенной. Почти всё внутри — пустота.',
      zh: '一个质子加一个电子，直径约 0.1 纳米——最简单的原子，占宇宙普通物质的 75%。它内部几乎是纯粹的虚空。',
    },
  },
  {
    id: 'water-molecule', d: 2.8e-10, kind: 'silhouette', cat: 'molecule', dist: null, wiki: 'Water',
    look: { c: ['#3b72c4', '#a8d8ff', '#e8f6ff'], p: [0.4, 0.2, 0.3, 0], ext: 1.1, tex: ['shape_water-molecule.png'], seed: 9 },
    name: { en: 'Water molecule', ru: 'Молекула воды', zh: '水分子' },
    fact: {
      en: 'Two hydrogens and one oxygen bent at 104.5°, about a quarter of a nanometre wide. That tiny bend makes water polar — and gives it surface tension, ice that floats, and life itself.',
      ru: 'Два водорода и один кислород под углом 104,5°, шириной около четверти нанометра. Этот изгиб делает воду полярной: отсюда поверхностное натяжение, плавающий лёд и сама жизнь.',
      zh: '两个氢与一个氧呈 104.5° 弯折，宽约四分之一纳米。正是这个小角度让水有了极性，进而带来表面张力、浮在水上的冰，以及生命。',
    },
  },
  {
    id: 'glucose', d: 1e-9, kind: 'silhouette', cat: 'molecule', dist: null, wiki: 'Glucose',
    look: { c: ['#b88a52', '#f0d8a8', '#fff2d6'], p: [0.4, 0.2, 0.3, 0], ext: 1.1, tex: ['shape_glucose.png'], seed: 11 },
    name: { en: 'Glucose', ru: 'Глюкоза', zh: '葡萄糖' },
    fact: {
      en: 'A six-carbon ring roughly one nanometre across — the fuel every cell in your body burns. A single human cell consumes millions of these molecules every second.',
      ru: 'Кольцо из шести атомов углерода размером около нанометра — топливо, которое сжигает каждая клетка вашего тела. Одна клетка поглощает миллионы таких молекул каждую секунду.',
      zh: '一个约 1 纳米宽的六碳环，是全身每个细胞燃烧的燃料。单个细胞每秒要消耗掉数百万个葡萄糖分子。',
    },
  },
  {
    id: 'dna', d: 2e-9, kind: 'silhouette', cat: 'molecule', dist: null, wiki: 'DNA',
    look: { c: ['#4d8ce8', '#e87aa8', '#d8e8ff'], p: [0.4, 0.2, 0.3, 0], ext: 1.1, tex: ['shape_dna.png'], seed: 13 },
    name: { en: 'DNA double helix', ru: 'Двойная спираль ДНК', zh: 'DNA 双螺旋' },
    fact: {
      en: 'Two nanometres wide, yet it stores the entire instruction book for an organism. Unwound, the DNA in one human cell would stretch about two metres long.',
      ru: 'Всего два нанометра в ширину, но в нём записана вся инструкция организма. Если расправить ДНК одной клетки человека, получится около двух метров.',
      zh: '直径仅 2 纳米，却写着一整个生物体的说明书。把一个人体细胞里的 DNA 拉直，长度约有两米。',
    },
  },
  {
    id: 'ribosome', d: 2.5e-8, kind: 'silhouette', cat: 'molecule', dist: null, wiki: 'Ribosome',
    look: { c: ['#78605c', '#c9a89c', '#f4e2cf'], p: [0.4, 0.2, 0.3, 0], ext: 1.1, tex: ['shape_ribosome.png'], seed: 17 },
    name: { en: 'Ribosome', ru: 'Рибосома', zh: '核糖体' },
    fact: {
      en: 'A 25-nanometre molecular machine made of RNA and protein. It reads DNA transcripts and stitches amino acids into proteins — millions of these factories run inside every cell.',
      ru: 'Молекулярная машина размером 25 нанометров из РНК и белка. Она читает копии ДНК и сшивает аминокислоты в белки; в каждой клетке работают миллионы таких фабрик.',
      zh: '25 纳米的 RNA-蛋白质分子机器，读取 DNA 转录本并把氨基酸缝成蛋白质。每个细胞里都有数百万座这样的工厂在运转。',
    },
  },
  {
    id: 'poliovirus', d: 3e-8, kind: 'silhouette', cat: 'virus', dist: null, wiki: 'Poliovirus',
    look: { c: ['#5a7d9c', '#adc8dc', '#eef6ff'], p: [0.4, 0.2, 0.3, 0], ext: 1.1, tex: ['shape_poliovirus.png'], seed: 19 },
    name: { en: 'Poliovirus', ru: 'Вирус полиомиелита', zh: '脊髓灰质炎病毒' },
    fact: {
      en: 'One of the smallest viruses known: a 30-nanometre protein shell protecting a single strand of RNA. Under an electron microscope it looks like a tiny geometric jewel.',
      ru: 'Один из мельчайших вирусов: белковая оболочка 30 нанометров, хранящая одну нить РНК. В электронный микроскоп он похож на крошечный геометрический самоцвет.',
      zh: '已知最小的病毒之一：30 纳米的蛋白质外壳包着一条 RNA 链。在电子显微镜下像一颗极小的几何宝石。',
    },
  },
  {
    id: 'influenza', d: 1e-7, kind: 'silhouette', cat: 'virus', dist: null, wiki: 'Influenza_A_virus',
    look: { c: ['#7a4258', '#d48aa0', '#ffe0e8'], p: [0.4, 0.2, 0.3, 0], ext: 1.1, tex: ['shape_influenza.png'], seed: 23 },
    name: { en: 'Influenza virus', ru: 'Вирус гриппа', zh: '流感病毒' },
    fact: {
      en: 'About 100 nanometres across, wrapped in a fatty envelope studded with haemagglutinin spikes. Those spikes change so often that a new flu vaccine is needed every year.',
      ru: 'Около 100 нанометров, окружённый жировой оболочкой с шипами гемагглютинина. Эти шипы меняются так часто, что вакцину от гриппа обновляют каждый год.',
      zh: '直径约 100 纳米，外套一层脂质膜，表面布满血凝素刺突。刺突变得太快，所以流感疫苗每年都要重做。',
    },
  },
  {
    id: 'sars-cov-1', d: 1.1e-7, kind: 'silhouette', cat: 'virus', dist: null, wiki: 'SARS-CoV-1',
    look: { c: ['#7a5a18', '#d4a832', '#ffe8b8'], p: [0.4, 0.2, 0.3, 0], ext: 1.1, tex: ['shape_sars-cov-1.png'], seed: 28 },
    name: { en: 'SARS virus', ru: 'Вирус SARS', zh: 'SARS 病毒' },
    fact: {
      en: 'The coronavirus behind the 2003 SARS outbreak, about 110 nanometres wide. Its jump from bats to humans killed nearly one in ten infected people — until isolation stopped it within eight months.',
      ru: 'Коронавирус вспышки атипичной пневмонии 2003 года, около 110 нанометров. Его переход от летучих мышей к людям убивал почти каждого десятого — пока изоляция не остановила его за восемь месяцев.',
      zh: '2003 年「非典」疫情的元凶，直径约 110 纳米。它从蝙蝠跳到人类，感染者约十分之一死亡——靠隔离在八个月内被彻底阻断。',
    },
  },
  {
    id: 'sars-cov-2', d: 1.2e-7, kind: 'silhouette', cat: 'virus', dist: null, wiki: 'SARS-CoV-2',
    look: { c: ['#6b3546', '#d47282', '#ffd4c2'], p: [0.4, 0.2, 0.3, 0], ext: 1.1, tex: ['shape_sars-cov-2.png'], seed: 29 },
    name: { en: 'SARS-CoV-2', ru: 'SARS-CoV-2', zh: '新冠病毒' },
    fact: {
      en: 'Roughly 120 nanometres wide, its crown of spike proteins gave coronaviruses their name. Its RNA genome is about 30,000 letters long.',
      ru: 'Шириной около 120 нанометров; корона шиповидных белков и дала коронавирусам название. Его РНК-геном содержит около 30 000 «букв».',
      zh: '直径约 120 纳米，表面一圈刺突蛋白正是「冠状病毒」名字的由来。它的 RNA 基因组约有三万个碱基。',
    },
  },
  {
    id: 'hiv', d: 1.3e-7, kind: 'silhouette', cat: 'virus', dist: null, wiki: 'HIV',
    look: { c: ['#4a5a2c', '#9cba58', '#e8f4c4'], p: [0.4, 0.2, 0.3, 0], ext: 1.1, tex: ['shape_hiv.png'], seed: 30 },
    name: { en: 'HIV', ru: 'ВИЧ', zh: '艾滋病毒' },
    fact: {
      en: 'A retrovirus about 120 nanometres wide that attacks the immune cells meant to defend you. Its cone-shaped core carries an enzyme that rewrites RNA into DNA — the trick that lets it hide in your genome for life.',
      ru: 'Ретровирус шириной около 120 нанометров, атакующий клетки иммунитета. В его конусном сердечнике фермент, переписывающий РНК в ДНК, — трюк, позволяющий ему пожизненно прятаться в геноме.',
      zh: '直径约 120 纳米的逆转录病毒，专门攻击本该保卫你的免疫细胞。锥形核心里装着一种把 RNA 改写成 DNA 的酶——正是这招让它能在你的基因组里潜伏一生。',
    },
  },
  {
    id: 't4-phage', d: 2.2e-7, kind: 'silhouette', cat: 'virus', dist: null, wiki: 'Bacteriophage_T4',
    look: { c: ['#4a6b72', '#9fc4c2', '#d8fff4'], p: [0.5, 0.3, 0.4, 0], ext: 1.1, tex: ['shape_t4phage.png'], seed: 31 },
    name: { en: 'T4 bacteriophage', ru: 'Бактериофаг T4', zh: 'T4 噬菌体' },
    fact: {
      en: 'A virus that hunts bacteria: a hexagonal head full of DNA, a spring-loaded tail and six landing legs. It looks like a lunar lander only 200 nanometres tall.',
      ru: 'Вирус-охотник на бактерий: шестиугольная голова с ДНК, пружинный хвост и шесть опор. Выглядит как лунный модуль ростом всего 200 нанометров.',
      zh: '捕食细菌的病毒：六边形头部装满 DNA，带弹簧尾鞘和六条着陆足。活像个只有 200 纳米高的登月舱。',
    },
  },
  {
    id: 'tmv', d: 3e-7, kind: 'silhouette', cat: 'virus', dist: null, wiki: 'Tobacco_mosaic_virus',
    look: { c: ['#6e5a20', '#c4a040', '#ffefc0'], p: [0.4, 0.2, 0.3, 0], ext: 1.1, tex: ['shape_tmv.png'], seed: 32 },
    name: { en: 'Tobacco mosaic virus', ru: 'Вирус табачной мозаики', zh: '烟草花叶病毒' },
    fact: {
      en: 'The first virus ever discovered (1898): a rigid 300-nanometre rod of 2,130 identical protein spirals around an RNA coil. It crippled tobacco crops and launched the whole science of virology.',
      ru: 'Первый открытый вирус (1898): жёсткий стержень 300 нанометров из 2130 одинаковых белков, спиралями обвитых вокруг РНК. Он губил табачные поля и дал начало всей вирусологии.',
      zh: '人类发现的第一个病毒（1898 年）：300 纳米的刚性杆，由 2130 个相同蛋白螺旋盘绕一条 RNA 组成。它曾重创烟草种植业，也开创了整个病毒学。',
    },
  },
  {
    id: 'ebola', d: 9.7e-7, kind: 'silhouette', cat: 'virus', dist: null, wiki: 'Ebola',
    look: { c: ['#3c5868', '#7ea8b8', '#dcf2ff'], p: [0.4, 0.2, 0.3, 0], ext: 1.1, tex: ['shape_ebola.png'], seed: 34 },
    name: { en: 'Ebola virus', ru: 'Вирус Эбола', zh: '埃博拉病毒' },
    fact: {
      en: 'A filovirus: a thread about a micron long, often curled like a shepherd’s crook. Outbreaks since 1976 have killed 25–90% of those infected, making it one of the deadliest viruses known.',
      ru: 'Филовирус: нить длиной около микрона, часто изогнутая крюком. Вспышки с 1976 года убивали от 25 до 90 процентов заражённых — один из самых смертельных известных вирусов.',
      zh: '丝状病毒：长约 1 微米的细丝，末端常弯成牧羊人手杖的钩状。1976 年以来的历次疫情致死率在 25%–90% 之间，是已知最致命的病毒之一。',
    },
  },
  {
    id: 'ecoli', d: 2 * UM, kind: 'silhouette', cat: 'cell', dist: null, wiki: 'Escherichia_coli',
    look: { c: ['#5c8a58', '#b3d69a', '#e8ffd0'], p: [0.4, 0.2, 0.3, 0], ext: 1.1, tex: ['shape_ecoli.png'], seed: 37 },
    name: { en: 'E. coli', ru: 'Кишечная палочка', zh: '大肠杆菌' },
    fact: {
      en: 'A two-micrometre rod that propels itself with spinning helical flagella. It divides every 20 minutes in ideal conditions — one cell could fill the Earth in two days.',
      ru: 'Двухмикрометровая палочка, движущаяся вращающимися спиральными жгутиками. В идеальных условиях делится каждые 20 минут — одна клетка за два дня заполнила бы Землю.',
      zh: '2 微米长的杆状菌，靠旋转的螺旋鞭毛推进。理想条件下每 20 分钟分裂一次，一个细胞两天就能铺满地球。',
    },
  },
  {
    id: 'yeast', d: 5 * UM, kind: 'silhouette', cat: 'cell', dist: null, wiki: 'Yeast',
    look: { c: ['#9a8152', '#e0c896', '#fff0cc'], p: [0.4, 0.2, 0.3, 0], ext: 1.1, tex: ['shape_yeast.png'], seed: 41 },
    name: { en: 'Yeast cell', ru: 'Клетка дрожжей', zh: '酵母细胞' },
    fact: {
      en: 'Five micrometres across — a single-celled fungus that turns sugar into carbon dioxide and alcohol. Humans have used it to bake bread and brew for thousands of years.',
      ru: 'Пять микрометров: одноклеточный грибок, превращающий сахар в углекислый газ и спирт. Люди используют его для хлеба и пива уже тысячи лет.',
      zh: '5 微米大，单细胞真菌，能把糖变成二氧化碳和酒精。人类用它烤面包、酿酒已有数千年。',
    },
  },
  {
    id: 'red-blood-cell', d: 7.5 * UM, kind: 'silhouette', cat: 'cell', dist: null, wiki: 'Red_blood_cell',
    look: { c: ['#8f1e26', '#d94b52', '#ffb3a8'], p: [0.4, 0.2, 0.3, 0], ext: 1.1, tex: ['shape_red-blood-cell.png'], seed: 43 },
    name: { en: 'Red blood cell', ru: 'Эритроцит', zh: '红细胞' },
    fact: {
      en: 'A 7.5-micrometre biconcave disc with no nucleus, packed with haemoglobin. There are about 25 trillion of them in your body, circling every blood vessel in a couple of minutes.',
      ru: 'Двояковогнутый диск 7,5 микрометра без ядра, набитый гемоглобином. В вашем теле около 25 триллионов таких клеток, и полный круг они делают за пару минут.',
      zh: '7.5 微米双凹圆盘，没有细胞核，塞满血红蛋白。你体内约有 25 万亿个，几分钟就绕全身血管一圈。',
    },
  },
  {
    id: 'pollen', d: 30 * UM, kind: 'silhouette', cat: 'cell', dist: null, wiki: 'Pollen',
    look: { c: ['#b98c2a', '#f0cb5c', '#fff0aa'], p: [0.4, 0.2, 0.3, 0], ext: 1.1, tex: ['shape_pollen.png'], seed: 47 },
    name: { en: 'Pollen grain', ru: 'Пыльца', zh: '花粉粒' },
    fact: {
      en: 'Thirty micrometres across, wrapped in an extraordinarily tough sporopollenin shell that survives fossilisation for hundreds of millions of years. Some travel thousands of kilometres on the wind.',
      ru: 'Тридцать микрометров, в невероятно прочной оболочке из спорополленина, переживающей окаменение сотни миллионов лет. Некоторые переносятся ветром на тысячи километров.',
      zh: '30 微米，外层是极耐腐的孢粉素壳，能熬过数亿年成岩作用。有些花粉能随风飘行数千公里。',
    },
  },
  {
    id: 'sand-grain', d: 250 * UM, kind: 'rocky', cat: 'grain', dist: null, wiki: 'Sand',
    look: { c: ['#a68a5e', '#d8c299', '#f4e6c8'], p: [0.35, 3.5, 0, 0], ext: 1.2, seed: 53 },
    name: { en: 'Grain of sand', ru: 'Песчинка', zh: '一粒沙子' },
    fact: {
      en: 'A quarter of a millimetre — a worn fragment of rock, often quartz that survived billions of years of erosion. A single handful holds tens of thousands of them.',
      ru: 'Четверть миллиметра — стёртый обломок породы, часто кварц, переживший миллиарды лет эрозии. В одной горсти их десятки тысяч.',
      zh: '四分之一毫米，一块被磨圆的岩石碎屑，常是熬过数十亿年风化的石英。一把沙里就有好几万粒。',
    },
  },
  {
    id: 'amoeba', d: 0.5 * MM, kind: 'silhouette', cat: 'cell', dist: null, wiki: 'Amoeba',
    look: { c: ['#4c7c92', '#9cc8d6', '#e4f8ff'], p: [0.4, 0.2, 0.3, 0], ext: 1.1, tex: ['shape_amoeba.png'], seed: 59 },
    name: { en: 'Amoeba', ru: 'Амёба', zh: '变形虫' },
    fact: {
      en: 'Half a millimetre of shapeless jelly that flows by extending pseudopods. It has no fixed form at all — it literally pours itself around its food.',
      ru: 'Полмиллиметра бесформенного студеня, ползущего за счёт псевдоподий. У него нет постоянной формы: он буквально обтекает свою добычу.',
      zh: '半毫米大的一团无固定形状的胶质，靠伸出伪足流动。它索性连轮廓都不固定，直接把自己「浇」到食物上。',
    },
  },
  {
    id: 'ant', d: 5 * MM, kind: 'silhouette', cat: 'organism', dist: null, wiki: 'Ant',
    look: { c: ['#5c3524', '#a66542', '#e8c199'], p: [0.4, 0.2, 0.3, 0], ext: 1.1, tex: ['shape_ant.png'], seed: 61 },
    name: { en: 'Ant', ru: 'Муравей', zh: '蚂蚁' },
    fact: {
      en: 'Five millimetres long, yet ants collectively outweigh all wild birds and mammals combined. They farm fungi, keep aphids as livestock and navigate by the Milky Way.',
      ru: 'Длина пять миллиметров, но суммарная масса муравьёв больше всех диких птиц и млекопитающих вместе взятых. Они выращивают грибы, держат тлей и ориентируются по Млечному Пути.',
      zh: '身长 5 毫米，但全球蚂蚁总重量超过所有野生鸟类和哺乳动物之和。它们会种真菌、放牧蚜虫，甚至靠银河导航。',
    },
  },
  {
    id: 'ladybug', d: 8 * MM, kind: 'silhouette', cat: 'organism', dist: null, wiki: 'Coccinellidae',
    look: { c: ['#9e1b1b', '#e64536', '#ffe3b8'], p: [0.4, 0.2, 0.3, 0], ext: 1.1, tex: ['shape_ladybug.png'], seed: 67 },
    name: { en: 'Ladybug', ru: 'Божья коровка', zh: '瓢虫' },
    fact: {
      en: 'Eight millimetres of bright warning colour: its spots tell predators it tastes awful. A single ladybug can eat dozens of aphids in a day.',
      ru: 'Восемь миллиметров яркой предупреждающей окраски: пятна говорят хищникам, что она невкусная. Одна божья коровка съедает десятки тлей в день.',
      zh: '8 毫米的醒目警戒色，黑斑在告诉捕食者「我很难吃」。一只瓢虫一天能吞掉几十只蚜虫。',
    },
  },
  {
    id: 'honeybee', d: 15 * MM, kind: 'silhouette', cat: 'organism', dist: null, wiki: 'Honey_bee',
    look: { c: ['#8a5a18', '#e6b23c', '#fff0c4'], p: [0.4, 0.2, 0.35, 0], ext: 1.1, tex: ['shape_honeybee.png'], seed: 71 },
    name: { en: 'Honey bee', ru: 'Медоносная пчела', zh: '蜜蜂' },
    fact: {
      en: 'About 15 millimetres long. Its waggle dance encodes the direction and distance of flowers in the language of gravity and sunlight.',
      ru: 'Около 15 миллиметров. Танец-восьмёрка кодирует направление и расстояние до цветов на языке гравитации и солнечного света.',
      zh: '体长约 15 毫米。它的「摇摆舞」用重力和阳光作坐标，把花蜜的方向与距离编成舞蹈传给同伴。',
    },
  },
  {
    id: 'coin', d: 25 * MM, kind: 'silhouette', cat: 'artifact', dist: null, wiki: 'Coin',
    look: { c: ['#7a6b4a', '#d4bc7a', '#fff0c0'], p: [0.3, 0.1, 0.3, 0], ext: 1.1, tex: ['shape_coin.png'], seed: 73 },
    name: { en: 'Coin', ru: 'Монета', zh: '一枚硬币' },
    fact: {
      en: 'A 25-millimetre disc of metal — the first standardised unit of value, invented ~2,700 years ago in Lydia. Small enough to vanish into a pocket, big enough to buy bread.',
      ru: 'Металлический диск 25 миллиметров — первая стандартизованная единица стоимости, придуманная около 2700 лет назад в Лидии. Умещается в кармане, но хватает на хлеб.',
      zh: '25 毫米的金属圆片，约 2700 年前在吕底亚诞生的第一种标准化货币。小到能塞进衣袋，大到能买一块面包。',
    },
  },
  {
    id: 'butterfly', d: 60 * MM, kind: 'silhouette', cat: 'organism', dist: null, wiki: 'Butterfly',
    look: { c: ['#4b3a86', '#b47ce8', '#ffe0a8'], p: [0.3, 0.15, 0.3, 0], ext: 1.1, tex: ['shape_butterfly.png'], seed: 79 },
    name: { en: 'Butterfly', ru: 'Бабочка', zh: '蝴蝶' },
    fact: {
      en: 'Six centimetres wingtip to wingtip. Its colours come mostly from microscopic scales that bend light, not pigment — and monarchs migrate thousands of kilometres using a sun compass in their brains.',
      ru: 'Шесть сантиметров от кончика крыла до кончика. Цвет дают главным образом микроскопические чешуйки, преломляющие свет, а не пигмент; монархи летят тысячи километров по солнечному компасу.',
      zh: '展翅约 6 厘米。色彩主要不是色素，而是翅膀上折射光的微米级鳞片；帝王蝶还靠脑中的「太阳罗盘」迁徙数千公里。',
    },
  },
  {
    id: 'mouse', d: 90 * MM, kind: 'silhouette', cat: 'organism', dist: null, wiki: 'House_mouse',
    look: { c: ['#6b625e', '#b8aca4', '#f0e6dc'], p: [0.4, 0.2, 0.25, 0], ext: 1.1, tex: ['shape_mouse.png'], seed: 83 },
    name: { en: 'House mouse', ru: 'Домовая мышь', zh: '小家鼠' },
    fact: {
      en: 'Nine centimetres from nose to tail base. It shares ~85% of our protein-coding genes and has accompanied humans into every corner of the planet.',
      ru: 'Девять сантиметров от носа до хвоста. Около 85% генов, кодирующих белки, у неё совпадает с человеческими, и она последовала за нами во все уголки планеты.',
      zh: '从鼻尖到尾根约 9 厘米。它与人类共享约 85% 的蛋白编码基因，并跟着人类搬遍了地球每个角落。',
    },
  },
  {
    id: 'hand', d: 0.19, kind: 'silhouette', cat: 'human', dist: null, wiki: 'Hand',
    look: { c: ['#8b5e47', '#d6a688', '#ffe3cc'], p: [0.4, 0.2, 0.25, 0], ext: 1.1, tex: ['shape_hand.png'], seed: 89 },
    name: { en: 'Human hand', ru: 'Кисть руки', zh: '一只人手' },
    fact: {
      en: 'Nineteen centimetres, 27 bones and at least 20 degrees of freedom — the tool that built every tool, from a stone flake to a telescope.',
      ru: 'Девятнадцать сантиметров, 27 костей и не менее 20 степеней свободы — инструмент, создавший все остальные инструменты, от кремнёвого скола до телескопа.',
      zh: '19 厘米、27 块骨头、至少 20 个自由度——这双手造出了从打制石器到望远镜的一切工具。',
    },
  },
  {
    id: 'human', d: 1.7, kind: 'silhouette', cat: 'human', dist: null, wiki: 'Human',
    look: { c: ['#6d5b58', '#c8a89a', '#ffe6d2'], p: [0.4, 0.2, 0.3, 0], ext: 1.1, tex: ['shape_human.png'], seed: 97 },
    name: { en: 'Human', ru: 'Человек', zh: '人类' },
    fact: {
      en: 'About 1.7 metres tall — right in the middle of this entire journey. Made of ~7 octillion atoms, and the only known place where the universe looks back at itself.',
      ru: 'Рост около 1,7 метра — ровно в середине всего этого пути. Состоит из ~7 октиллионов атомов и единственное известное место, где Вселенная смотрит на саму себя.',
      zh: '身高约 1.7 米，恰好站在这场尺度旅程的中点。由约 7 亿亿亿个原子组成，也是已知唯一会回望自身的宇宙角落。',
    },
  },
  {
    id: 'bus', d: 12, kind: 'silhouette', cat: 'artifact', dist: null, wiki: 'Bus',
    look: { c: ['#2b6b8a', '#6cc0d8', '#e8fbff'], p: [0.4, 0.2, 0.3, 0], ext: 1.1, tex: ['shape_bus.png'], seed: 101 },
    name: { en: 'City bus', ru: 'Городской автобус', zh: '公交车' },
    fact: {
      en: 'Twelve metres long — roughly seven humans laid end to end. One of the most efficient ways to move dozens of people through a city at once.',
      ru: 'Двенадцать метров — примерно семь человек, положенных друг за другом. Один из самых эффективных способов перевозить десятки людей по городу сразу.',
      zh: '12 米长，约等于七个成年人首尾相接。一次把几十个人运过城市，最高效的方式之一。',
    },
  },
  {
    id: 'blue-whale', d: 30, kind: 'silhouette', cat: 'organism', dist: null, wiki: 'Blue_whale',
    look: { c: ['#1f4b70', '#68a4c8', '#d9f0ff'], p: [0.4, 0.2, 0.35, 0], ext: 1.1, tex: ['shape_whale.png'], seed: 103 },
    name: { en: 'Blue whale', ru: 'Синий кит', zh: '蓝鲸' },
    fact: {
      en: 'Thirty metres and up to 180 tonnes — the largest animal ever to live on Earth, bigger than any known dinosaur. Its heart alone weighs as much as a small car.',
      ru: 'Тридцать метров и до 180 тонн — крупнейшее животное в истории Земли, больше любого известного динозавра. Одно только сердце весит как небольшой автомобиль.',
      zh: '30 米、最重 180 吨，地球史上最大的动物，比任何已知恐龙都大。单是它的心脏就有一辆小轿车那么重。',
    },
  },
  {
    id: 'boeing747', d: 70.7, kind: 'silhouette', cat: 'artifact', dist: null, wiki: 'Boeing_747',
    look: { c: ['#7b8899', '#d2dce8', '#ffffff'], p: [0.3, 0.15, 0.3, 0], ext: 1.1, tex: ['shape_boeing747.png'], seed: 107 },
    name: { en: 'Boeing 747', ru: 'Boeing 747', zh: '波音 747' },
    fact: {
      en: 'Seventy metres from nose to tail, with a wingspan of 64 metres. The first wide-body "jumbo jet" made flight affordable for ordinary people.',
      ru: 'Семьдесят метров от носа до хвоста, размах крыльев 64 метра. Первый широкофюзеляжный «джамбо-джет» сделал авиаперелёты доступными обычным людям.',
      zh: '机长 70.7 米、翼展 64 米。第一款宽体「巨型客机」，让普通人也坐得起跨洋航班。',
    },
  },
  {
    id: 'stadium', d: 105, kind: 'silhouette', cat: 'artifact', dist: null, wiki: 'Football_pitch',
    look: { c: ['#2e6a3e', '#67ad6d', '#e8fff0'], p: [0.3, 0.15, 0.25, 0], ext: 1.1, tex: ['shape_stadium.png'], seed: 109 },
    name: { en: 'Football stadium', ru: 'Футбольный стадион', zh: '足球场' },
    fact: {
      en: 'A 105-metre pitch surrounded by stands for tens of thousands of people. At this scale, a whole city block is still only a speck on a map of the Earth.',
      ru: 'Поле 105 метров, окружённое трибунами на десятки тысяч зрителей. В этом масштабе целый городской квартал — всё ещё точка на карте Земли.',
      zh: '105 米长的球场，看台能坐下数万人。可在这个尺度上，整个街区放到地球地图里仍只是一个点。',
    },
  },
  {
    id: 'great-pyramid', d: 138.5, kind: 'silhouette', cat: 'artifact', dist: null, wiki: 'Great_Pyramid_of_Giza',
    look: { c: ['#8a7454', '#d6bd94', '#fff0d0'], p: [0.35, 0.2, 0.3, 0], ext: 1.1, tex: ['shape_pyramid.png'], seed: 113 },
    name: { en: 'Great Pyramid of Giza', ru: 'Пирамида Хеопса', zh: '吉萨大金字塔' },
    fact: {
      en: 'Originally 146.6 metres tall, built around 2560 BCE from ~2.3 million stone blocks. It was the tallest human structure for over 3,800 years.',
      ru: 'Первоначально 146,6 метра в высоту, построена около 2560 года до н. э. из ~2,3 млн каменных блоков. Более 3800 лет это было высочайшее сооружение человечества.',
      zh: '原高 146.6 米，约公元前 2560 年用约 230 万块石料砌成。此后 3800 多年里一直是人类最高的建筑。',
    },
  },
  {
    id: 'eiffel', d: 330, kind: 'silhouette', cat: 'artifact', dist: null, wiki: 'Eiffel_Tower',
    look: { c: ['#5d574f', '#a89c8c', '#f0dfc0'], p: [0.35, 0.2, 0.35, 0], ext: 1.1, tex: ['shape_eiffel.png'], seed: 127 },
    name: { en: 'Eiffel Tower', ru: 'Эйфелева башня', zh: '埃菲尔铁塔' },
    fact: {
      en: '330 metres to the tip, built for the 1889 World’s Fair and meant to be dismantled after 20 years. Its wrought-iron lattice expands by ~15 cm on a hot day.',
      ru: '330 метров до шпиля, построена для Всемирной выставки 1889 года и должна была быть разобрана через 20 лет. В жару кованая решётка расширяется примерно на 15 см.',
      zh: '含天线高 330 米，为 1889 年世博会而建，原本只打算保留 20 年。炎热天气里，铁格构架会热胀约 15 厘米。',
    },
  },
  {
    id: 'empire-state', d: 443.2, kind: 'silhouette', cat: 'artifact', dist: null, wiki: 'Empire_State_Building',
    look: { c: ['#6b7278', '#bcc6cb', '#f0f6ff'], p: [0.35, 0.2, 0.3, 0], ext: 1.1, tex: ['shape_empire.png'], seed: 131 },
    name: { en: 'Empire State Building', ru: 'Эмпайр-стейт-билдинг', zh: '帝国大厦' },
    fact: {
      en: '443 metres to the antenna, erected in just 410 days in 1930–31. It held the title of tallest building for nearly 40 years.',
      ru: '443 метра до антенны, возведён всего за 410 дней в 1930–31 годах. Почти 40 лет оставался самым высоким зданием мира.',
      zh: '含天线 443 米，1930–31 年仅用 410 天建成，近 40 年稳居世界第一高楼。',
    },
  },
  {
    id: 'shanghai-tower', d: 632, kind: 'silhouette', cat: 'artifact', dist: null, wiki: 'Shanghai_Tower',
    look: { c: ['#3d637d', '#9ac8e0', '#e8f8ff'], p: [0.35, 0.2, 0.35, 0], ext: 1.1, tex: ['shape_shanghai.png'], seed: 137 },
    name: { en: 'Shanghai Tower', ru: 'Шанхайская башня', zh: '上海中心大厦' },
    fact: {
      en: '632 metres tall, twisting 120 degrees from base to crown. The rotation cuts wind loads by about a quarter — and it has the world’s fastest elevators.',
      ru: '632 метра, поворачиваясь на 120 градусов от основания до вершины. Это снижает ветровую нагрузку примерно на четверть; внутри — самые быстрые лифты мира.',
      zh: '高 632 米，从底到顶扭转 120 度，让风荷载降低约四分之一，楼内还有世界最快的电梯。',
    },
  },
  {
    id: 'burj-khalifa', d: 828, kind: 'silhouette', cat: 'artifact', dist: null, wiki: 'Burj_Khalifa',
    look: { c: ['#6a7a90', '#c5d6e8', '#ffffff'], p: [0.35, 0.2, 0.4, 0], ext: 1.1, tex: ['shape_burj.png'], seed: 139 },
    name: { en: 'Burj Khalifa', ru: 'Бурдж-Халифа', zh: '哈利法塔' },
    fact: {
      en: '828 metres — the tallest structure ever built, with 163 floors and a spiral setback design that keeps vortices from forming in the desert wind.',
      ru: '828 метров — самое высокое сооружение в истории: 163 этажа и спиральные уступы, срывающие вихри в пустынном ветре.',
      zh: '828 米，人类建过的最高建筑，共 163 层；螺旋退台设计打散了沙漠风形成的涡旋。',
    },
  },
];
