# Portfolio Website — Ahmad Rifai

Immersive neumorphic personal portfolio built with **Vanilla JavaScript** — no framework, no bundler, buka langsung di browser atau deploy ke Netlify.

## Folder Structure

```
portfolio/
│
├── index.html              ← Entry point utama
│
├── css/
│   ├── style.css           ← Design tokens, base styles, neumorphic system
│   ├── nav.css             ← Navbar desktop + mobile
│   ├── sections.css        ← Hero, Projects, Skills, Contact
│   └── animations.css      ← Keyframes + reduced-motion support
│
├── js/
│   ├── data.js             ← ⭐ EDIT INI untuk update konten portfolio lo
│   ├── main.js             ← Render data ke DOM
│   ├── bg-scene.js         ← Three.js animated background
│   ├── nav.js              ← Mobile menu + active section highlight
│   └── animations.js       ← GSAP + ScrollTrigger animations
│
├── assets/
│   ├── images/             ← Foto project lo (project-1.jpg, dst.)
│   │   └── placeholder.jpg
│   ├── icons/
│   │   └── favicon.ico
│   └── cv.pdf              ← CV lo (ganti file ini)
│
└── README.md
```

## Cara Edit Konten

Semua teks, project, dan skill ada di **`js/data.js`** — edit sana aja, nggak perlu nyentuh HTML.

```js
// Contoh ganti nama:
name: 'Ahmad Rifai',

// Ganti project:
projects: [
  { tag: 'Budget', title: 'Judul Project', desc: '...', image: 'assets/images/p1.jpg', link: '#' },
]
```

## Cara Buka di VSCode

1. Buka folder `portfolio/` di VSCode
2. Install ekstensi **Live Server** (ritwickdey)
3. Klik kanan `index.html` → **Open with Live Server**
4. Browser auto-reload tiap save

## Deploy ke Netlify

```bash
# Opsi 1: drag & drop folder portfolio ke app.netlify.com
# Opsi 2: push ke GitHub repo, connect ke Netlify (auto-deploy)
```

## Dependencies (CDN — no install needed)

| Library       | Version | Purpose                    |
|---------------|---------|----------------------------|
| Three.js      | r128    | 3D background scene        |
| GSAP          | 3.12.5  | Scroll animations          |
| ScrollTrigger | 3.12.5  | Trigger animations on scroll|
| Google Fonts  | —       | Syne (display) + Inter (body)|
| Material Symbols | —    | Icons                      |

## Browser Support

Chrome / Edge / Firefox / Safari — semua modern browser. IE tidak didukung.
