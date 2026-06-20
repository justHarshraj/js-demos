# JavaScript Mini Apps Collection

A collection of three interactive, modern web applications built entirely with HTML5, CSS3, and Vanilla JavaScript (ES6+). This project demonstrates clean UI/UX design principles, DOM manipulation, state management, and modern JavaScript features without relying on external frameworks or backend services.

## 📂 Project Structure

```text
js-demos/
│
├── calculator/
│   ├── index.html
│   ├── style.css
│   └── script.js
│
├── todo/
│   ├── index.html
│   ├── style.css
│   └── script.js
│
├── quiz/
│   ├── index.html
│   ├── style.css
│   └── script.js
│
└── README.md
```

## 🚀 Apps Overview

### 1. Modern Calculator
A fully functional calculator featuring a sleek, glassmorphic dark-mode design.
- **Features:** Basic arithmetic operations, decimal support, clear/delete functions, and keyboard input support (numpad and standard keys).
- **Tech Highlights:** Edge case handling (e.g., dividing by zero), CSS Grid layout, error state animations.
- **Screenshot:** *[Placeholder for Calculator Screenshot]*

### 2. Task Manager (To-Do List)
A comprehensive task management application with a clean, card-style interface.
- **Features:** Add, edit, delete, and mark tasks as complete. Includes due date support, priority labels (Low/Medium/High), filtering (All/Active/Completed), and a dynamic task counter.
- **Tech Highlights:** LocalStorage API for data persistence, DOM manipulation for dynamic rendering, CSS animations.
- **Screenshot:** *[Placeholder for To-Do List Screenshot]*

### 3. Trivia Master (Quiz App)
An interactive 10-question multiple-choice trivia quiz.
- **Features:** Randomized question order, animated circular timer (15s per question), real-time progress bar, distinct highlighting for correct/wrong answers, and a final score summary screen.
- **Tech Highlights:** State management, `setInterval` for timers, dynamic HTML injection, array shuffling (Fisher-Yates algorithm).
- **Screenshot:** *[Placeholder for Quiz App Screenshot]*

## 🛠️ Technologies Used
- **HTML5:** Semantic markup.
- **CSS3:** Flexbox, CSS Grid, custom properties (variables), transitions, animations, and responsive design media queries.
- **JavaScript (ES6):** Arrow functions, destructuring, classes, array methods (`map`, `filter`, `forEach`), LocalStorage, and DOM API.
- **Fonts & Icons:** Google Fonts (Inter, Outfit, Poppins) and FontAwesome (for To-Do list icons).

## 💻 How to Run Locally

Since these are pure front-end static applications, no build steps or servers are required.

1. Clone this repository or download the source code.
2. Navigate to the `js-demos` folder.
3. Open any of the `index.html` files directly in your preferred web browser:
   - For Calculator: Double-click `calculator/index.html`
   - For To-Do List: Double-click `todo/index.html`
   - For Quiz App: Double-click `quiz/index.html`
4. *Optional:* Use a local development server like VS Code's "Live Server" extension for a better development experience.

## 🔮 Future Improvements
- **Calculator:** Add advanced scientific operations (sin, cos, log) and a history log of previous calculations.
- **To-Do List:** Implement drag-and-drop task reordering and categorization by customizable tags.
- **Quiz App:** Fetch questions dynamically from an external trivia API (e.g., OpenTDB) and add difficulty levels.
