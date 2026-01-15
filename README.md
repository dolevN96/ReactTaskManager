# 📝 Modern Task Manager - React 19

A clean, professional, and user-friendly Task Management application built with React 19 and Vite. This project focuses on high-quality UI/UX and efficient state management.

![App Screenshot](./screenshot.png)

## 🚀 Features

- **Full CRUD**: Add, edit, toggle, and delete tasks seamlessly.
- **Persistent Storage**: Tasks are saved to `localStorage`, so your data survives page refreshes.
- **Smart Filtering**: Filter tasks by All, Active, or Completed status with semantic color coding.
- **Task Counter**: Real-time display of active tasks remaining.
- **Batch Actions**: "Clear Completed" button to quickly tidy up your list.
- **Responsive Design**: Optimized for both desktop and mobile devices.

## 🧠 Design Psychology

The application uses a "Calm UI" approach to reduce cognitive load:

- **Visual Hierarchy**: Semantic colors (Green for Success, Blue for Focus) guide the user naturally.
- **Mental Completion**: Muted opacity and line-through styles for completed tasks provide a sense of reward and closure.
- **Breathing Room**: Generous spacing and soft shadows to prevent information overload.

## 🏗️ Architecture & Components

The project is built with modularity in mind:

| Component     | Responsibility                                               |
| :------------ | :----------------------------------------------------------- |
| `TaskInput`   | Handles new task creation, input validation, and auto-focus. |
| `TaskList`    | Manages the display, mapping, and filtering of task items.   |
| `TaskItem`    | Individual task logic, editing mode, and status toggling.    |
| `TaskFilters` | Application state control for filtering and batch cleanup.   |

## 📁 Project Structure

```text
src/
 ├── components/       # UI Components (JSX + CSS)
 ├── App.jsx           # Main logic and State management
 ├── App.css           # Global layout and theme
 └── main.jsx          # React entry point
```

## 📈 Development Roadmap

The project was developed following a structured version control workflow to ensure logical progression:

- **Step 1**: Initial project setup using React 19 and Vite.
- **Step 2**: Implementation of core state management and CRUD functionality.
- **Step 3**: Decomposing the UI into modular, reusable components.
- **Step 4**: Implementing data persistence using the `localStorage` API.
- **Step 4.5+**: UI/UX enhancements including semantic coloring and design psychology.
- **Step 5**: **Final polish, comprehensive documentation (README), and project submission preparation**.

## ⚠️ Known Limitations & Potential Bugs

- **Data Refresh**: Since we use `localStorage`, the data is specific to the browser and device used. It does not sync across different computers.
- **Input Validation**: The app prevents empty tasks, but does not limit the maximum length of a task description.
- **No Known Bugs**: The application has been tested for all core CRUD operations and filtering logic.

## 🛠️ Technical Stack

- **Framework**: React 19 (Functional Components & Hooks).
- **Build Tool**: Vite.
- **Styling**: Plain CSS (Separate modules per component).
- **Persistence**: `localStorage` with `JSON` serialization and Lazy Initializers.

## 💻 Installation & Setup

1. **Clone the repository**.
2. **Install dependencies**:
   ```bash
   npm install
   ```
3. **Run the development server**:
   ```bash
   npm run dev
   ```
