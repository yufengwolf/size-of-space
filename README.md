<div align="center">

<a href="https://size-of-space.pages.dev"><img src="docs/banner.jpg" alt="Size of Space" width="100%" /></a>

<br />
<br />

**An interactive journey through 206 objects and 45 orders of magnitude —<br />from quarks and viruses to the observable universe, in real time in your browser.**

<br />

<a href="https://size-of-space.pages.dev"><img src="https://img.shields.io/badge/Launch_the_journey-8a7aff?style=for-the-badge&logo=rocket&logoColor=white" alt="Launch the journey" /></a>

<br />
<br />

[![License: MIT](https://img.shields.io/badge/license-MIT-ffcf8a?style=flat-square)](LICENSE)
[![Three.js](https://img.shields.io/badge/three.js-WebGL-000?style=flat-square&logo=threedotjs&logoColor=white)](https://threejs.org)
[![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=flat-square&logo=typescript&logoColor=white)](https://www.typescriptlang.org)
[![Vite](https://img.shields.io/badge/Vite-646CFF?style=flat-square&logo=vite&logoColor=white)](https://vite.dev)

[English](README.md) · [Русский](README.ru.md)

</div>

<br />

## <img src="docs/icons/orbit.svg" width="26" height="26" align="top" /> What is this?

**Size of Space** shows how big things really are, one step at a time.
Each object sits next to the one before it, so you always see its size against something you just saw.
Start at the smallest building blocks of matter — quarks, protons, atoms, molecules, viruses and cells — then climb through ants, humans and skyscrapers into asteroids, moons, planets, stars, black holes and galaxies, and finally the whole observable universe. The soundtrack swells with the scale.

Inspired by [neal.fun/size-of-life](https://neal.fun/size-of-life/), covering both the microscopic and cosmic ends of the size ladder.

<div align="center">
<a href="https://size-of-space.pages.dev/#mercury"><img src="docs/journey.gif" alt="A tour of the Solar System followed by three size comparisons" width="100%" /></a>
<p><sub><b>THE JOURNEY</b> · a slow tour of the Solar System, then Earth vs the Sun, the Sun vs Betelgeuse and the Sun vs the observable universe</sub></p>
</div>

<table>
  <tr>
    <td width="50%"><a href="https://size-of-space.pages.dev/#compare=earth,sun"><img src="docs/screenshots/compare.jpg" alt="Compare mode: Earth next to the Sun" /></a></td>
    <td width="50%"><a href="https://size-of-space.pages.dev/#compare=sun,milkyway"><img src="docs/screenshots/compare2.jpg" alt="Compare mode: the Sun next to the Milky Way" /></a></td>
  </tr>
  <tr>
    <td align="center"><sub><b>COMPARE MODE</b> · Earth next to the Sun at true scale</sub></td>
    <td align="center"><sub><b>COMPARE MODE</b> · the Sun shrinks to a point next to the Milky Way</sub></td>
  </tr>
</table>

<table>
  <tr>
    <td width="50%"><a href="https://size-of-space.pages.dev/#earth"><img src="docs/screenshots/earth.jpg" alt="Earth" /></a></td>
    <td width="50%"><a href="https://size-of-space.pages.dev/#saturn"><img src="docs/screenshots/saturn.jpg" alt="Saturn" /></a></td>
  </tr>
  <tr>
    <td align="center"><sub><b>EARTH</b> · clouds with shadows, ocean glint and city lights</sub></td>
    <td align="center"><sub><b>SATURN</b> · ray-traced rings that cast shadows</sub></td>
  </tr>
  <tr>
    <td width="50%"><a href="https://size-of-space.pages.dev/#moon"><img src="docs/screenshots/moon.jpg" alt="The Moon" /></a></td>
    <td width="50%"><a href="https://size-of-space.pages.dev/#sgra"><img src="docs/screenshots/sgra.jpg" alt="Sagittarius A*" /></a></td>
  </tr>
  <tr>
    <td align="center"><sub><b>THE MOON</b> · real lunar maps with regolith lighting</sub></td>
    <td align="center"><sub><b>SAGITTARIUS A*</b> · an accretion disk with Doppler beaming</sub></td>
  </tr>
  <tr>
    <td width="50%"><a href="https://size-of-space.pages.dev/#pillars"><img src="docs/screenshots/pillars.jpg" alt="Pillars of Creation" /></a></td>
    <td width="50%"><a href="https://size-of-space.pages.dev/#milkyway"><img src="docs/screenshots/milkyway.jpg" alt="Milky Way" /></a></td>
  </tr>
  <tr>
    <td align="center"><sub><b>PILLARS OF CREATION</b> · a stellar nursery</sub></td>
    <td align="center"><sub><b>MILKY WAY</b> · our home among 100+ billion stars</sub></td>
  </tr>
  <tr>
    <td width="50%"><a href="https://size-of-space.pages.dev/#betelgeuse"><img src="docs/screenshots/betelgeuse.jpg" alt="Betelgeuse" /></a></td>
    <td width="50%" valign="middle">
      <b>BETELGEUSE</b> · a red supergiant 764 times wider than the Sun.<br /><br />
      <sub>Unfamiliar units explain themselves: sizes in astronomical units come with a kilometre conversion, and hovering <code>AU</code> or <code>light-years</code> shows what the unit means.</sub>
    </td>
  </tr>
</table>

## <img src="docs/icons/sparkles.svg" width="26" height="26" align="top" /> Features

- **206 objects, 45 orders of magnitude**: from a quark (10⁻¹⁸ m) to the observable universe (93 billion light-years). Two scopes — **cosmos** (169 objects, 24 orders, from asteroid Bennu) and **full scale** (206 objects, 45 orders, from quarks), plus Simple / Detailed catalogue modes.
- **Microscopic scale**: quarks, protons, electrons, α particles, γ/X-ray wavelengths, hydrogen, water, glucose, DNA, ribosomes, poliovirus, SARS-CoV-2, T4 phage, E. coli, yeast, red blood cells, pollen, amoeba, and everyday objects such as an ant, butterfly, human, city bus and Burj Khalifa — each drawn as a detailed scientific illustration on transparent background.
- **Real surfaces.** Planets and moons use actual spacecraft maps (NASA, JPL, USGS, Solar System Scope) on 3D spheres with relief, atmospheres and physically based lighting.
- **Ray-traced and ray-marched details**: Saturn's rings cast shadows on the planet and the planet on its rings; asteroids and comets are true 3D bodies with self-shadowing.
- **Real telescope plates + procedural deep space**: 36 nebulae, galaxies, star clusters, the Milky Way concept and the Planck CMB all-sky map use NASA/ESA imagery (Hubble, JWST, Spitzer, WISE, GALEX, Chandra, Planck), softly feathered into the starfield; stars, black holes, large-scale structures and the cosmic web remain live custom GLSL shaders.
- **Compare mode**: pick any two objects, from a quark to the whole universe, and see them side by side at true scale, with diameter and volume ratios. When one is too small to see, it collapses to a point and a magnifier shows it up close. Every comparison has its own link, e.g. [`#compare=earth,sun`](https://size-of-space.pages.dev/#compare=earth,sun).
- **Units explained**: astronomical units come with a kilometre conversion, and hovering a unit shows what it means.
- **A soundtrack that grows with scale**: generative music built with the Web Audio API. It starts as a quiet pad and gains a sub-bass, arpeggios, a choir, strings, timpani and bells as you travel outward.
- **Real data**: diameters, distances and facts for every object, with links to Wikipedia.
- **Smooth navigation** with the wheel, trackpad, swipes, keyboard or timeline. Every object has its own shareable URL, e.g. [`#betelgeuse`](https://size-of-space.pages.dev/#betelgeuse).
- **English, Russian and Chinese**, picked automatically from your browser (or forced with the `?lang=` URL parameter and the language button).
- **Light**: a static site with one runtime dependency (three.js) that works offline once cloned.

## <img src="docs/icons/route.svg" width="26" height="26" align="top" /> The journey

| Scale | Objects |
| --- | --- |
| **Quantum & radiation** | Quark · Proton · α particle · Electron · γ ray · X ray |
| **Atoms & molecules** | Hydrogen · Water (H₂O) · Glucose · DNA · Ribosome |
| **Viruses & microbes** | Poliovirus · SARS-CoV-2 · T4 phage · E. coli · Yeast · Red blood cell · Pollen · Sand grain · Amoeba |
| **Everyday & human scale** | Ant · Ladybug · Honeybee · Coin · Butterfly · Mouse · Hand · Human · City bus · Blue whale · Boeing 747 · Stadium · Great Pyramid · Eiffel Tower · Empire State Building · Shanghai Tower · Burj Khalifa |
| **Small bodies** | Bennu · Ryugu · Comet 67P · Halley's Comet · Deimos · a neutron star · Phobos · Mathilde · Hyperion |
| **Moons and dwarf planets** | Enceladus · Vesta · Ceres · Charon · Pluto · Europa · the Moon · Io · Titan · Ganymede |
| **Planets** | Mercury · Mars · Venus · Earth · Neptune · Uranus · Saturn · Jupiter |
| **Stars** | Sirius B · TRAPPIST-1 · Proxima Centauri · the Sun · Sirius · Vega · Pollux · Arcturus · Aldebaran · Rigel · Deneb · Antares · Betelgeuse · UY Scuti · VY Canis Majoris · Stephenson 2-18 |
| **Black holes** | Sagittarius A* · M87* · TON 618 |
| **Orbits and the Solar System** | Orbit of the Moon · Mercury · Earth · Jupiter · the Solar System · Heliosphere · Oort Cloud |
| **Nebulae and clusters** | Cat's Eye · Barnard 68 · Ring Nebula · Pillars of Creation · Crab · Orion · Eagle · Omega Centauri · Tarantula |
| **Galaxies** | Gould Belt · Radcliffe Wave · Magellanic Clouds · Milky Way · Andromeda · Malin 1 · IC 1101 · Alcyoneus |
| **Largest structures** | Local Group · Virgo Cluster · Virgo Supercluster · Boötes Void · Laniakea · Sloan Great Wall · Hercules–Corona Borealis Great Wall · **the Observable Universe** |

## <img src="docs/icons/controls.svg" width="26" height="26" align="top" /> Controls

| Action | Mouse / trackpad | Keyboard | Touch |
| --- | --- | --- | --- |
| Travel | Scroll or drag | `←` `→` / `Space` | Swipe |
| Object details | Click the object | `Enter` / `I` | Tap |
| Jump to the start or end | Timeline | `Home` / `End` | Timeline |
| Compare two objects | **Compare** button | `Esc` to leave | **Compare** button |
| Toggle microscopic / cosmos start | **+ From quarks** button | | **+ From quarks** button |
| Simple / Detailed catalogue | **+ Detailed** button | | **+ Detailed** button |
| Music on/off | Speaker button | | Speaker button |

The music starts with your first click or key press, because browsers don't allow autoplay.

## <img src="docs/icons/terminal.svg" width="26" height="26" align="top" /> Run it locally

```bash
# 1. 克隆并安装依赖（本仓库仅有 three.js 一个运行时依赖）
git clone https://github.com/yufengwolf/size-of-space.git
cd size-of-space
npm install

# 2. 开发预览（带热更新），默认地址 http://localhost:5173
npm run dev

# 3. 生产构建，纯静态产物输出到 dist/（可直接托管到任意静态服务器）
npm run build

# 4. 预览生产构建（静态服务），默认地址 http://localhost:4173
npm run preview
```

> **端口说明**：若默认端口（5173 / 4173）被占用，Vite 会自动顺延到 5174、4174……；也可手动指定，例如 `npm run preview -- --port 8080`。
> **离线可用**：`npm run build` 后 `dist/` 完全静态、可离线运行，丢到 Cloudflare Pages / Netlify / 任意静态服务器均可。

### Deploy to Cloudflare Pages

This site is a pure Vite static build — no backend, no environment variables. The recommended way is to connect your GitHub repo directly in the Cloudflare dashboard; every push to `main` then triggers an automatic build and deploy.

**Step 1 — Push this repo to GitHub** (skip if already done):

```bash
cd size-of-space
git init
git add .
git commit -m "init"
git branch -M main
git remote add origin https://github.com/yufengwolf/size-of-space.git
git push -u origin main
```

**Step 2 — Create the Pages project**:

1. Go to [dash.cloudflare.com](https://dash.cloudflare.com) → **Workers & Pages** → **Create** → **Pages** → **Connect to Git**.
2. Authorize Cloudflare to access GitHub and pick the `yufengwolf/size-of-space` repository.
3. Fill in the build settings exactly as below:

| Setting | Value |
| --- | --- |
| **Project name** | `size-of-space` (this becomes `size-of-space.pages.dev`) |
| **Production branch** | `main` |
| **Framework preset** | `None` |
| **Build command** | `npm run build` |
| **Build output directory** | `dist` |
| **Environment variables** | none needed |

4. Click **Save and Deploy**. Wait ~1 minute for the first build to finish; you'll get a live URL at `https://size-of-space.pages.dev`.

**Step 3 — Done.** From now on, every `git push` to `main` automatically rebuilds and republishes. `vite.config.ts` already sets `base: './'`, so the same `dist/` works on the `*.pages.dev` domain or on any custom domain you later bind in **Pages → Custom domains** without changing a single line of code.

> **Optional — manual deploy with Wrangler** (instead of Git integration):
> ```bash
> npm run build
> npx wrangler pages deploy dist --project-name=size-of-space
> ```

### 语言切换

- 右上角按钮循环切换 **EN → RU → 中**，按钮上显示「即将切到的语言」。
- URL 参数强制指定：`?lang=zh`（可选 `en` / `ru` / `zh`）。
- 选择会写入浏览器 `localStorage`，刷新后保持；浏览器语言为中文时默认进中文界面。

## <img src="docs/icons/plus.svg" width="26" height="26" align="top" /> Add your own object

Every object is one entry in [`src/data/objects.ts`](src/data/objects.ts), [`src/data/objects-extra.ts`](src/data/objects-extra.ts) (detailed catalogue) or [`src/data/objects-micro.ts`](src/data/objects-micro.ts) (microscopic & everyday scale):

```ts
{
  id: 'mars', d: 6779 * KM, kind: 'textured', cat: 'planet', dist: 1.5 * AU, wiki: 'Mars',
  look: { c: ['#ffffff', '#e8a878', '#ffffff'], p: [0.8, 0.4, 0.5, 0], tex: ['mars'] },
  name: { en: 'Mars', ru: 'Марс', zh: '火星' },
  fact: { en: '…', ru: '…', zh: '…' },
}
```

Pick a `kind` (`textured`, `asteroid`, `star`, `blackhole`, `nebula`, `galaxy`, `web`, `silhouette`, …), drop a map into `public/textures/` if you have one, and insert the entry in size order (both lists are sorted at runtime). Names and facts need English, Russian and Chinese. See [CONTRIBUTING.md](CONTRIBUTING.md) for details.

## <img src="docs/icons/layers.svg" width="26" height="26" align="top" /> How it works

```
src/
├── data/objects.ts      # base cosmic catalogue + merged exports
├── data/objects-extra.ts# detailed-catalogue additions (星野天体数据库)
├── data/objects-micro.ts# quarks → skyscrapers (microscopic & everyday scale)
├── render/scene.ts      # layout, camera (log-space zoom) and texture streaming
├── render/realistic.ts  # textured planets, ray-traced rings, ray-marched asteroids, stars
├── render/shaders.ts    # procedural shaders for nebulae, galaxies, black holes, cosmic web
├── audio.ts             # generative soundtrack
├── main.ts              # input, labels, timeline, info panel
└── i18n.ts · format.ts  # translations and unit formatting
```

Objects are placed side by side in real metres. The camera zooms between neighbours in **logarithmic space** along a weighted progress axis, so steps of similar size fly by while dramatic jumps get screen time. Positions are computed in 64-bit numbers relative to the camera and handed to the GPU in screen pixels, which avoids floating-point problems across 45 orders of magnitude.

## <img src="docs/icons/ruler.svg" width="26" height="26" align="top" /> A note on accuracy

Sizes come from published values, mostly via Wikipedia and NASA. Some are uncertain (the largest stars, IC 1101, the Hercules–Corona Borealis Great Wall), and estimates for them vary widely. Black holes are sized by their event horizon. Planet, moon and deep-sky surfaces are real spacecraft/telescope maps; conceptual large-scale structures are procedural interpretations, and microscopic / everyday objects use AI-generated scientific illustrations checked for structural accuracy (e.g. H₂O has two hydrogen atoms, glucose forms a six-membered ring).

## <img src="docs/icons/camera.svg" width="26" height="26" align="top" /> Credits

- Planet, Sun and Moon textures: [Solar System Scope](https://www.solarsystemscope.com/textures/), licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
- Maps of Pluto, Charon, Europa, Io, Enceladus and Vesta: NASA / JPL / USGS (New Horizons, Galileo, Voyager, Cassini and Dawn missions), public domain, via Wikimedia Commons.
- Additional catalogue entries and deep-sky telescope plates sourced from the [星野天体数据库](https://github.com/yufengwolf/astro-blog) (NASA-verified values; per-object credits shown in the info panel).
- Microscopic and everyday-scale illustrations: AI-generated scientific renders, post-processed to transparent PNGs.
- Rendering by [three.js](https://threejs.org). Inspired by Neal Agarwal's [Size of Life](https://neal.fun/size-of-life/); this project is not affiliated with neal.fun.

## <img src="docs/icons/heart.svg" width="26" height="26" align="top" /> Contributing

Contributions are welcome: new objects, better shaders, translations or fixes for the facts. See [CONTRIBUTING.md](CONTRIBUTING.md).

<div align="center">
<br />
<img src="docs/icons/star.svg" width="30" height="30" />
<br />
<b>If you enjoyed the trip, a star helps other people find it.</b>
<br />
<br />
<sub><a href="LICENSE">MIT License</a> · originally by <a href="https://github.com/LegendaCR/size-of-space">LegendaCR</a>, this is a fork maintained by you</sub>
</div>
