# 🎮 Hangman — The Word Game

A complete, production-grade Hangman game built with **vanilla HTML, CSS, and JavaScript** — no frameworks, no dependencies. Upload directly to GitHub and play instantly via GitHub Pages.

![Hangman Game](https://img.shields.io/badge/Game-Hangman-e8c547?style=flat-square) ![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white) ![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logo=css3) ![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=black)

---

## ✨ Features

### Player System
- **Register & Login** — persistent player accounts via localStorage
- **Guest Mode** — play instantly without registering
- **Score tracking** — scores saved across sessions

### Gameplay
- **6 Word Categories** — Animals, Countries, Movies, Sports, Technology, Food
- **3 Difficulty Levels** — Easy (8 lives), Medium (6 lives), Hard (4 lives)
- **Hint System** — reveal a hint at the cost of 20 points
- **On-screen + physical keyboard** — type letters or click keys
- **Animated hangman** — SVG gallows with smooth reveal animation

### Scoring
| Action        | Points |
|---------------|--------|
| Correct Guess | +10    |
| Wrong Guess   | −5     |
| Win Game      | +50    |
| Use Hint      | −20    |

### Stats & Social
- **Leaderboard** — top 20 players ranked by total score
- **Personal Stats** — games played, wins, losses, win rate, accuracy
- **Game History** — last 15 games with word, category, result, score

### UX & Design
- **Dark industrial aesthetic** — Bebas Neue + Space Mono typography
- **Responsive** — works on desktop, tablet, and mobile
- **Confetti animation** on win
- **Toast notifications** for game events
- **Smooth animations** throughout

---

## 📁 Project Structure

```
hangman-game/
├── index.html          # Main HTML — all screens
├── css/
│   └── style.css       # Complete stylesheet (dark theme, responsive)
├── js/
│   ├── words.js        # Word bank with 100+ words, hints, difficulty
│   ├── storage.js      # localStorage persistence layer
│   ├── game.js         # Core game logic engine
│   ├── ui.js           # UI rendering and screen management
│   └── main.js         # Application controller (wires everything)
└── README.md
```

---

## 🚀 How to Run

### Option 1 — Open directly
Just double-click `index.html` — it runs in any modern browser with no server needed.

### Option 2 — GitHub Pages (recommended)
1. Fork or clone this repository
2. Go to **Settings → Pages**
3. Set source to `main` branch, root `/`
4. Visit `https://yourusername.github.io/hangman-game`

### Option 3 — Local dev server
```bash
# Using Python
python -m http.server 8080

# Using Node.js
npx serve .

# Using VS Code
# Install Live Server extension → right-click index.html → Open with Live Server
```

---

## 🎮 How to Play

1. **Register** a username or play as **Guest**
2. Choose a **Category** (Animals, Countries, Movies…)
3. Choose a **Difficulty** (Easy / Medium / Hard)
4. **Guess letters** by clicking on-screen keys or typing on your keyboard
5. You have limited **lives** — each wrong guess draws part of the hangman
6. Use the **💡 Hint** button if you're stuck (costs 20 points)
7. **Win** by guessing all letters before running out of lives!

---

## 🛠️ Technical Details

- **No build tools** — plain HTML/CSS/JS, zero npm, zero webpack
- **No backend** — all data stored in `localStorage`
- **Fonts** — loaded from Google Fonts (Bebas Neue, Space Mono, Crimson Pro)
- **Browser support** — all modern browsers (Chrome, Firefox, Safari, Edge)

---

## 📊 Word Bank

| Category   | Words | Easy | Medium | Hard |
|------------|-------|------|--------|------|
| Animals    | 25    | 9    | 9      | 7    |
| Countries  | 19    | 5    | 9      | 5    |
| Movies     | 11    | 2    | 5      | 4    |
| Sports     | 12    | 2    | 7      | 3    |
| Technology | 13    | 2    | 6      | 5    |
| Food       | 12    | 4    | 4      | 4    |

---

## 🧩 Architecture

```
main.js (Application Controller)
├── Storage (localStorage CRUD)
├── Game   (pure logic — no DOM)
│   └── words.js (WORD_BANK + getRandomWord)
└── UI     (all DOM rendering)
    └── CSS custom properties for theming
```

The game logic in `game.js` is completely decoupled from the DOM — easy to test or adapt for a backend/multiplayer version.

---

## 📄 License

MIT — free to use, modify, and distribute.

---

*Built as a complete college project demonstrating: modular JavaScript architecture, localStorage persistence, responsive CSS, game state management, and clean UI/UX design.*
