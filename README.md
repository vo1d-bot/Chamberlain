# Chamberlain 📋

A lightweight, modern, and responsive **Kanban Board Web Application** built with vanilla JavaScript, HTML5, CSS3, and Tailwind CSS v4. **Chamberlain** provides an intuitive drag-and-drop task management interface stored entirely in your browser's local storage.

---
## 🔗Live Link - [Chamberlain](https://chamberlain-jade.vercel.app/)

## ✨ Features

- 🏗️ **Custom Columns**: Easily create, rename, and delete custom task columns/lists.
- 📌 **Task Management**: Create, inline-edit title & description, check off, or delete tasks.
- 🖐️ **Drag & Drop Reordering**: Drag tasks seamlessly between columns or reorder them within the same column.
- 💾 **Local Persistence**: Full `localStorage` integration — your board state automatically saves and persists across browser sessions.
- 🎨 **Modern Design**: Designed with Tailwind CSS v4 and custom typography (Ubuntu font).
- 🌓 **Theme Support**: Includes base CSS variables configured for both light and dark mode toggles.
- 📱 **Responsive Layout**: Designed for seamless usage on desktop, tablet, and mobile devices.
- ⚡ **Zero Framework Overhead**: Built using standard Web APIs, standard HTML `<template>` tags, and modern JavaScript modules.

---

## 🛠️ Built With

- **HTML5 & Web Components**: Using native `<template>` tags and HTML Popover API for efficient modal menus.
- **JavaScript (ES6 Modules)**: Clean functional architecture separating state management, DOM manipulation, and drag-and-drop event handling.
- **Tailwind CSS v4**: Utility-first CSS styling configured with custom themes and utility classes.
- **Google Fonts**: [Ubuntu](https://fonts.google.com/specimen/Ubuntu) typography integration.

---

## 📂 Project Structure

```text
├── index.html          # Main HTML entry point containing UI structure and HTML templates
├── src/
│   ├── main.js         # DOM manipulation, UI render loop, event delegation, & drag-and-drop
│   ├── data.js         # LocalStorage persistence layer and CRUD operations logic
│   ├── style.css       # Custom styles, Tailwind imports, dynamic themes, & custom utilities
│   └── assets/         # Project images and SVG assets
└── package.json        # Project metadata and development dependencies
```

---

## 🚀 Getting Started

### Prerequisites

To view or build this project locally, ensure you have:
- A modern web browser (Chrome, Firefox, Edge, Safari) supporting modern JavaScript and Web APIs.
- [Node.js](https://nodejs.org/) & `npm` (if using Tailwind CSS build tooling or live server scripts).

### Quick Start (Local Development)

1. **Clone the repository:**
   ```bash
   git clone https://github.com/vo1d-bot/Chamberlain.git
   cd chamberlain
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Run the development server:**
   ```bash
   npm run dev
   # or simply serve index.html using Live Server / any local web server
   ```

4. Open your browser and navigate to `http://localhost:5173` (or the address specified by your dev server).

---

## 📖 Usage Guide

1. **Adding Columns**: Click the **"Add column"** button at the end of the board, type a column name, and press `Enter`.
2. **Adding Tasks**: Click **"+ Add a task"** inside any column header to spawn a new task card.
3. **Editing Tasks / Columns**: Click directly on the title or details textarea/input field to edit text. Changes are saved automatically on blur.
4. **Reordering Tasks**: Click and hold a task card, then drag it into any position or column across the board.
5. **Column & Task Options**: Click the three-dot menu button on any column or task card to trigger popover menus for renaming or deleting items.

---

## 🤝 Contributing

Contributions, issues, and feature requests are welcome!  
Feel free to check out the [issues page](https://github.com/vo1d-bot/Chamberlain/issues) if you have suggestions or want to report bugs.

1. Fork the Project
2. Create your Feature Branch (`git checkout -b feature/AmazingFeature`)
3. Commit your Changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the Branch (`git checkout -b feature/AmazingFeature`)
5. Open a Pull Request

---

## 📜 License

Distributed under the MIT License. See `LICENSE` for more information.