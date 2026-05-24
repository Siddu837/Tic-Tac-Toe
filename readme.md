# ❌⭕ Tic-Tac-Toe

A two-player Tic-Tac-Toe game built with vanilla HTML, CSS, and JavaScript. No frameworks, no libraries — just clean browser fundamentals.

![HTML](https://img.shields.io/badge/HTML-22.9%25-E34F26?style=flat-square&logo=html5&logoColor=white)
![CSS](https://img.shields.io/badge/CSS-26.7%25-1572B6?style=flat-square&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-50.4%25-F7DF1E?style=flat-square&logo=javascript&logoColor=black)

---

## 🎮 Demo

Open `tic.html` directly in any browser — no setup or server required.

---

## 📁 Project Structure

```
Tic-Tac-Toe/
├── tic.html       # Game UI — 3×3 grid, winner overlay, reset button
├── tic.css        # Styling for the board, boxes, and winner message
├── tic.js         # Game logic — turn handling, win detection, reset
└── .vscode/       # VS Code workspace settings
```

---

## ✨ Features

- **Two-player mode** — Player X and Player O take turns on the same device
- **Win detection** — automatically checks all 8 winning combinations after every move
- **Winner overlay** — displays the winner's name with a "New Game" button
- **Reset button** — clears the board and restarts without a page reload
- **Zero dependencies** — pure vanilla JS, works in any modern browser

---

## 🚀 Getting Started

**Clone the repo**
```bash
git clone https://github.com/Siddu837/Tic-Tac-Toe.git
cd Tic-Tac-Toe
```

**Open in browser**
```bash
# Just double-click tic.html, or use a terminal:
open tic.html        # macOS
start tic.html       # Windows
xdg-open tic.html   # Linux
```

No build step, no `npm install` needed.

---

## 🧠 How It Works

1. The board is a 3×3 grid of `<button>` elements
2. Players alternate clicking empty boxes — X always goes first
3. After each move, `tic.js` checks all winning combinations (rows, columns, diagonals)
4. If a winner is found, the winner overlay appears with a **New Game** option
5. **Reset Game** clears all boxes and restarts the turn order

---

## 🛠️ Built With

- **HTML5** — semantic layout, button-based grid
- **CSS3** — board styling, winner overlay, responsive layout
- **Vanilla JavaScript** — turn management, win logic, DOM updates

---

## 🙋‍♂️ Author

**Siddu Keerthi**  
[GitHub](https://github.com/Siddu837) · [Gumroad](https://siddukeerthi.gumroad.com)

---

## 📄 License

This project is open source and available under the [MIT License](LICENSE).