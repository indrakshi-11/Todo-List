# Interactive To-Do List

A dynamic task manager built with **HTML, CSS and vanilla JavaScript**. Tasks are saved in the browser's **LocalStorage**, so they stay after the page is refreshed or closed.

## Features

- Add tasks with the **Add** button or the **Enter** key
- Mark tasks as complete or undo them with a click
- Edit a task by double-clicking it (Enter to save, Escape to cancel)
- Delete individual tasks
- Filter tasks: **All / Active / Completed**
- Live counter showing how many tasks are left
- **Clear completed** button
- Empty tasks are blocked
- Data persists using LocalStorage
- Responsive, modern design

## Concepts Covered

- **DOM manipulation:** `createElement`, `appendChild`, `classList`, `dataset`
- **Event handling:** `click`, `keydown`, `dblclick`, and event delegation
- **State management:** a single `tasks` array as the source of truth
- **Browser storage:** `localStorage` with `JSON.stringify` and `JSON.parse`

## Technologies Used

- HTML5
- CSS3 (Flexbox, CSS variables, transitions)
- JavaScript (ES6)

## Project Structure

```
todo-app/
├── index.html
├── style.css
├── script.js
└── README.md
```

## How to Run

1. Download or clone this repository
2. Open `index.html` in any web browser

No installation or dependencies needed.

## How It Works

Every action follows the same pattern: update the `tasks` array → save to LocalStorage → re-render the list on the page.

## Author

**Indrakshi**
B.E. Computer Science and Engineering, KPR Institute of Engineering and Technology