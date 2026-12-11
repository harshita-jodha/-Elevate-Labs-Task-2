# TaskFlow - Smart To-Do List

A simple and modern To-Do List web app built for **Task 2** of the Elevate Labs Web Development Internship, using only HTML, CSS and vanilla JavaScript (no frameworks).

## Screenshots

**Desktop**

![Desktop view](screenshots/desktop.png)

| Mobile | Empty state | Validation message |
|---|---|---|
| ![Mobile view](screenshots/mobile.png) | ![Empty state](screenshots/empty-state.png) | ![Validation error](screenshots/validation-error.png) |

The original design mockup is in `assets/taskflow-design-preview.png` (a visual reference, not a screenshot of the running app).

## Features
- Add new tasks (button or Enter key)
- Inline validation message when the input is empty
- Mark tasks as completed / pending
- Delete individual tasks
- Filter tasks: All, Pending, Completed
- Live statistics: total, pending and completed counts
- Clear all completed tasks (button disables when there is nothing to clear)
- Filter-aware empty-state messages
- Tasks saved in browser Local Storage, so they survive a refresh
- Responsive layout for desktop, tablet and mobile
- Accessible: labelled input, descriptive button labels, visible keyboard focus, `aria-pressed` on filters

## Technologies Used
- HTML5
- CSS3 (Flexbox, Grid, media queries)
- Vanilla JavaScript (ES6)
- Browser Local Storage

## Project Structure
```
TaskFlow/
├── index.html      - Application structure
├── style.css       - Styling and responsive layout
├── script.js       - Application functionality
├── screenshots/    - Screenshots of the running app
├── assets/         - Design mockup
└── README.md       - Project documentation
```

## How It Works
- **State:** tasks are stored in an array of `{ id, text, completed }` objects. Each action (add, toggle, delete, clear) updates the array, saves it to Local Storage and calls `renderTasks()` to redraw the list.
- **DOM:** list items are built with `createElement` and `textContent`, so user input is never interpreted as HTML.
- **Events:** the form uses `submit` with `preventDefault()`. Completing and deleting tasks use **event delegation**: one `change` listener and one `click` listener on the `<ul>` handle every task, including ones added later.
- **Safe storage:** saved data is validated on load, and saving is wrapped in `try/catch` in case storage is blocked.

## How to Run
1. Download or clone this repository.
2. Open the project folder in Visual Studio Code.
3. Start `index.html` with the **Live Server** extension, or open it directly in a modern browser.
4. Start managing your tasks!

## Internship
Elevate Labs - Web Development Internship  
Task 2: Build a To-Do List Web App (Front-end only, using Vanilla JavaScript).
