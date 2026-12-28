# CODE QUEST

**An interactive platform for learning Programming, Data Structures & Algorithms, and Core Computer Science concepts.**

CODE QUEST helps beginners understand how code works through visual explanations, guided execution, practice problems, and quizzes.

Instead of focusing only on syntax or memorizing solutions, the platform encourages learners to explore program logic, inspect data, and understand every step of a solution.

![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![CSS](https://img.shields.io/badge/CSS-1572B6?style=for-the-badge&logo=css&logoColor=white)

---

## Key Features

- **Interactive Code Visualization** — Understand program execution through step-by-step visualization, clickable array elements, memory blocks, variable tracking, and program output.

- **Programming Fundamentals** — Learn C++, Java, and Python through structured, beginner-friendly lessons.

- **Data Structures and Algorithms** — Explore 23 DSA modules and 105 worked problems with solutions in both C++ and Java.

- **Guided Problem Solving** — Navigate numbered questions individually with solution explanations, execution traces, and time and space complexity analysis.

- **Quizzes and Assessments** — Reinforce programming concepts through topic-based quizzes and immediate feedback.

- **Core Computer Science Subjects** — Explore OOP, DBMS, Operating Systems, and Computer Networks.

- **Progress Tracking** — Preserve supported learning progress using browser localStorage.

- **Striver A2Z Integration** — Direct access to the official Striver A2Z DSA Sheet.

- **Custom User Interface** — A dark-themed learning environment with interactive components and structured navigation.

---

## Learning Modules

| Category | Available Content |
|---|---|
| C++ | Programming fundamentals and interactive visualizations |
| Java | 11 structured lessons |
| Python | 17 structured lessons |
| Data Structures & Algorithms | 23 modules and 105 practice problems |
| Object-Oriented Programming | 10 lessons |
| Database Management Systems | 12 lessons |
| Operating Systems | 10 lessons |
| Computer Networks | 11 lessons |

## Data Structures & Algorithms

The DSA section provides learning tracks in both C++ and Java, following the same question sequence.

Topics include:

- DSA Fundamentals
- Pattern Programming
- Mathematics
- Recursion
- Sorting Algorithms
- Arrays
- Binary Search
- Strings
- Linked Lists
- Stacks and Queues
- Bit Manipulation
- Backtracking
- Heaps
- Greedy Algorithms
- Binary Trees
- Binary Search Trees
- Graphs
- Dynamic Programming
- Tries
- Advanced String Algorithms

The practice collection includes 32 array problems and 22 pattern exercises.

### Practice Features

- Numbered practice questions
- Previous and next question navigation
- Easy-to-hard difficulty progression
- C++ and Java solutions
- Interactive execution visualizers
- Sample inputs and expected outputs
- Time and space complexity explanations

---

## Technology Stack

| Technology | Purpose |
|---|---|
| React.js | Component-based frontend development |
| JavaScript | Application logic and interactive visualizations |
| JSX | Application structure |
| CSS | Custom styling and user interface |
| Vite | Development server and build tooling |
| LocalStorage | Browser-based learning progress tracking |
| ESLint | Static code analysis |
| Git & GitHub | Version control and source code management |

---

## Getting Started

### Prerequisites

- Node.js 22.12 or a newer compatible release
- npm
- Git

### Installation

Clone the repository:

```bash
git clone https://github.com/suryaprabhathreddy/CODE-QUEST.git
```

Navigate to the project directory:

```bash
cd CODE-QUEST
```

Install the required dependencies:

```bash
npm ci
```

Start the development server:

```bash
npm run dev
```

Open the localhost URL displayed in the terminal:

```text
http://localhost:5173/
```

### Available Commands

| Command | Description |
|---|---|
| npm run dev | Start the development server |
| npm run build | Generate a production build |
| npm run lint | Check code quality |
| npm run preview | Preview the production build |

An offline application snapshot is also available in `preview/index.html`. This snapshot does not automatically reflect subsequent source-code changes.

### GitHub Pages

[Open CODE QUEST](https://suryaprabhathreddy.github.io/CODE-QUEST/)

Keep **Settings → Pages → Build and deployment → Source** set to **GitHub Actions**.
Each push to `main` runs the [deployment workflow](.github/workflows/pages.yml), which builds the app with Vite and publishes only `dist/`. The repository's root `index.html` requires Vite to compile the JSX.

Run `npm run build` followed by `npm run preview` to test the production site locally at `http://localhost:4173/CODE-QUEST/`.

---

## Project Structure

```text
CODE-QUEST/
│
├── public/
├── preview/
├── src/
│   ├── assets/
│   ├── App.jsx
│   ├── App.css
│   ├── JavaFundamentals.jsx
│   ├── JavaFundamentals.css
│   ├── DSAdashboard.jsx
│   ├── DSAdashboard.css
│   ├── StudyCourse.jsx
│   ├── StudyCourse.css
│   ├── courseData.js
│   ├── dsaData.js
│   ├── index.css
│   └── main.jsx
│
├── .gitignore
├── eslint.config.js
├── index.html
├── package.json
├── package-lock.json
├── vite.config.js
└── README.md
```

---

## Project Objective

The primary objective of CODE QUEST is to make programming education more interactive, accessible, and beginner-friendly.

By combining theoretical explanations with interactive visualizations and practical exercises, the platform aims to bridge the gap between understanding programming concepts and applying them to problem solving.

---

## Current Scope

CODE QUEST is a frontend-based educational application under active development.

The interactive visualizers simulate predefined code execution examples rather than compile arbitrary programs. Learning progress is stored locally in the browser.

The built-in DSA problem collection is separate from the complete Striver A2Z DSA Sheet.

---

## Future Enhancements

- Expanded DSA problem collection
- Advanced algorithm visualizations
- Integrated online code compiler
- Interactive coding challenges and automated test cases
- User authentication
- Database-backed progress tracking
- AI-powered programming assistant
- Personalized learning roadmaps
- Interview preparation modules
- Coding contests and leaderboards

---

## Developer

**Surya**

Computer Science and Engineering Student

Passionate about Software Development, Data Structures & Algorithms, and Problem Solving.

[![GitHub](https://img.shields.io/badge/GitHub-181717?style=for-the-badge&logo=github&logoColor=white)](https://github.com/suryaprabhathreddy)

---

<p align="center">
  <b>Learn. Visualize. Practice. Master.</b>
</p>

<p align="center">
  CODE QUEST — Making Programming Easier to Understand.
</p>
