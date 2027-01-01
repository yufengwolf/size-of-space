# Changelog

## v1.1.0: microscopic scale, expanded catalogue and bilingual scopes

An interactive journey through **206 objects and 45 orders of magnitude**, from a quark (10⁻¹⁸ m) to the observable universe (93 billion light-years).

### Highlights

- **Microscopic & everyday scale**: 37 new entries from quarks, protons, electrons, γ/X-ray wavelengths, hydrogen, water, glucose, DNA and ribosomes through poliovirus, SARS-CoV-2, T4 phage, E. coli, yeast, red blood cells, pollen and amoeba, up to ants, butterflies, humans, a city bus and the Burj Khalifa. Toggle with **+ From quarks** (`?scope=all`).
- **Simplified / Detailed catalogue**: `Simple` (144 objects) and `+ Detailed` (206 objects) modes, remembered locally and auto-upgraded for deep links (`?mode=detail`).
- **Scientific illustrations** for all 37 microscopic/everyday objects, rendered on transparent backgrounds and checked for structural accuracy (H₂O = 2 H + 1 O, glucose = pyranose ring, etc.).
- **Expanded cosmic catalogue**: 66 additional objects from the 星野天体数据库 (exoplanets, stars, nebulae, galaxies, black holes, large-scale structures), plus real NASA/USGS surface maps for 14 moons.
- **Weighted progress axis** so dramatic scale jumps get screen time instead of equal-sized objects being crammed together.
- **Real NASA/ESA deep-sky plates**: 36 nebulae, galaxies, star clusters, the Milky Way concept and the Planck CMB all-sky map (Hubble, JWST, Spitzer, WISE, GALEX, Chandra, Planck) replace procedural shaders, feathered into the starfield with per-object credits; large-scale structures stay procedural.
- **Chinese UI** added alongside English and Russian; glassmorphic layout, new nebula starfield background and the shared Yufeng sidebar.

## v1.0.0: first release

An interactive journey through the scale of the cosmos: scroll from a 490-metre asteroid to the edge of the observable universe.

**Live demo:** https://size-of-space.pages.dev

### Highlights

- **79 objects across 24 orders of magnitude**: asteroids, comets, moons, planets, stars, black holes, nebulae, star clusters, galaxies and the largest structures in the universe.
- **Real surfaces**: planets and moons use spacecraft maps (NASA, JPL, USGS, Solar System Scope) on 3D spheres with relief, atmospheres and physically based lighting. Earth has moving clouds with shadows, ocean glint and city lights.
- **Ray-traced rings** for Saturn and Uranus with mutual shadows, and **ray-marched 3D asteroids and comets** with self-shadowing.
- **Procedural deep space**: stars, black holes with accretion disks, nebulae, galaxies and the cosmic web, all rendered by custom GLSL shaders.
- **Compare mode**: put any two objects side by side at true scale, with diameter and volume ratios, a magnifier for tiny objects and shareable links like `#compare=earth,sun`.
- **A generative soundtrack** that grows with the scale: pad, bass, arpeggio, choir, strings, timpani and bells.
- **Info cards** with sizes, distances and facts for every object, with unit explanations for astronomical units and light-years.
- **English and Russian**, keyboard, mouse, trackpad and touch navigation, and a link for every object.

### Run locally

```bash
git clone https://github.com/yufengwolf/size-of-space.git
cd size-of-space
npm install
npm run dev
```
