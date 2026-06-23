# ⚛️ Quantum Stopwatch

A premium, futuristic stopwatch web application featuring a cyber-tech aesthetic inspired by modern AI dashboards, Tesla UI, and next-generation operating systems. Built with pure HTML, CSS, and JavaScript — no frameworks.

![Quantum Stopwatch Banner](screenshots/banner.png)

---

## ✨ Features

### Core Functionality
- **Precision Timer** — Hours, minutes, seconds, and centiseconds with `performance.now()` accuracy
- **Start / Pause / Resume / Reset** — Full lifecycle control
- **Lap Recording** — Unlimited laps with animated insertion
- **Fastest & Slowest Lap** — Auto-highlighted with indicators (⚡ / 🐢)

### Premium UI
- **Quantum Aurora Theme** — Deep space palette with electric violet, quantum magenta, aurora cyan, and neon mint
- **Glassmorphism Cards** — Frosted glass panels with layered depth
- **Animated Particle Background** — Canvas-driven floating particles with connection lines
- **Aurora Gradient Rotation** — Smooth conic gradient backdrop
- **Floating Orbs** — Blurred neon orbs with idle animations
- **SVG Timer Ring** — Animated color-cycling progress ring
- **Running Pulse Effect** — Visual heartbeat while timer is active
- **Paused Blink Animation** — Clear visual feedback in paused state

### Interactive Effects
- **Ripple Click Animations** — Material-style ripple on every button
- **Hover Glow Effects** — Dynamic glow and lift on hover
- **Smooth Scaling** — Active press feedback with spring easing
- **Status Badge** — Live indicator showing Ready / Running / Paused

### Advanced Features
- 🌗 **Dark / Light Theme Toggle** — Persisted via `localStorage`
- 🔊 **Sound Effects** — Synthesized via Web Audio API (toggle on/off)
- 📺 **Fullscreen Mode** — Immersive distraction-free timer
- 📊 **Session Statistics** — Elapsed time, lap count, fastest, slowest, and average lap
- ⌨️ **Keyboard Shortcuts** — Space (start/pause), L (lap), R (reset)

---

## 🛠 Technologies Used

| Technology | Purpose |
|---|---|
| **HTML5** | Semantic structure |
| **CSS3** | Glassmorphism, animations, responsive grid |
| **JavaScript (ES6)** | Timer logic, Web Audio, Canvas particles |
| **Google Fonts** | Space Grotesk + Outfit |
| **Font Awesome 6** | UI icons |

---

## 📁 Folder Structure

```
SCT_WD_T2/
├── index.html       # Main HTML document
├── style.css        # Full stylesheet (Quantum Aurora theme)
├── script.js        # Stopwatch engine & interactions
├── README.md        # Project documentation
└── screenshots/     # Screenshot assets (add your own)
    └── banner.png
```

---

## 🚀 Installation

No build tools or package managers required.

```bash
# Clone the repository
git clone https://github.com/your-username/quantum-stopwatch.git

# Open the project
cd quantum-stopwatch

# Launch in browser
# Simply open index.html in any modern browser
# or use a local dev server:
npx serve .
```

---

## 📖 Usage

| Action | Button | Keyboard |
|---|---|---|
| Start timer | ▶ Start | `Space` |
| Pause timer | ⏸ Pause | `Space` |
| Resume timer | ▶ Resume | `Space` |
| Record lap | 🚩 Lap | `L` |
| Reset | ↺ Reset | `R` |
| Toggle theme | 🌙 / ☀️ icon | — |
| Toggle sound | 🔊 icon | — |
| Fullscreen | ⛶ icon | — |

---

## 📸 Screenshots

> Add your screenshots to the `screenshots/` folder.

| Dark Theme | Light Theme |
|---|---|
| ![Dark](screenshots/dark.png) | ![Light](screenshots/light.png) |

---

## 🔮 Future Enhancements

- [ ] Export lap data as CSV / JSON
- [ ] Multiple stopwatch instances
- [ ] Countdown timer mode
- [ ] Custom color themes
- [ ] PWA support with offline mode
- [ ] Lap time chart visualization
- [ ] Time zone display
- [ ] Share session via URL

---

## 👤 Author

**Srihith Mangalawar**

- GitHub: [@your-username](https://github.com/your-username)
- LinkedIn: [your-linkedin](https://linkedin.com/in/your-linkedin)

---

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

---

<p align="center">
  Built with ❤️ and quantum precision
</p>
