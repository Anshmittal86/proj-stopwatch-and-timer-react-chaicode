# Stopwatch and Timer App

# Project Overview

A modern animated Stopwatch and Timer application built with React, Tailwind CSS, and Framer Motion.

This project features a fully interactive time tracking experience with stopwatch controls, custom timer input, timer presets, responsive design, smooth animations, clean state management, reusable component architecture, and production-grade frontend structure following DRY and Separation of Concerns principles.

The application includes timer and stopwatch modes, start, pause, reset controls, animated circular ring indicators, paused-state theme transitions, reusable UI components, custom React hooks, utility-based time formatting, and scalable frontend engineering practices.

---

# Screenshot

![Timer Initial](public/timer-initial.png)

![Timer Running](public/timer-running.png)

![Timer Paused](public/timer-paused.png)

![Stopwatch Initial](public/stopwatch-initial.png)

![Stopwatch Running](public/stopwatch-running.png)

![Stopwatch Paused](public/stowatch-paused.png)

---

# Features

- Interactive Stopwatch Mode
- Interactive Timer Mode
- Custom Timer Minute and Second Input
- Timer Preset Buttons
- Start Functionality
- Pause Functionality
- Reset Functionality
- Clear Time Display
- Circular Ring Indicator
- Stopwatch Ring Marker Animation
- 4-Second Stopwatch Ring Cycle
- Timer Progress Ring
- Static Stopwatch Ring Background
- Paused State Warm Theme
- Smooth Mode Switching Animations
- Framer Motion Button Interactions
- Animated Ring Marker Entry
- Responsive Mobile and Desktop Design
- Compact Maximum Width Layout
- Reusable React Components
- Custom React Hooks Architecture
- Utility-Based Time Formatting
- Production Grade Folder Structure
- DRY Architecture
- Separation of Concerns
- Tailwind CSS UI Styling
- Clean Modern UI Design

---

# Tech Stack

Frontend

- React.js
- Tailwind CSS
- Framer Motion
- JavaScript (ES6+)
- Vite

Architecture

- Component Based Architecture
- Custom Hooks
- Utility Functions
- Constants Based Configuration
- Feature Based Views
- Scalable Folder Structure

---

# Folder Structure

```txt
src
|
+-- components
|   |
|   +-- clock
|   |   +-- ClockFace.jsx
|   |   +-- Controls.jsx
|   |
|   +-- icons
|   |   +-- Icons.jsx
|   |
|   +-- layout
|   |   +-- AppHeader.jsx
|   |   +-- ModeButton.jsx
|   |
|   +-- timer
|   |   +-- TimerInput.jsx
|   |   +-- TimerPresets.jsx
|   |
|   +-- ui
|       +-- IconButton.jsx
|
+-- constants
|   +-- time.js
|
+-- features
|   |
|   +-- stopwatch
|   |   +-- StopwatchView.jsx
|   |
|   +-- timer
|       +-- TimerView.jsx
|
+-- hooks
|   +-- useStopwatch.js
|   +-- useTimer.js
|
+-- utils
|   +-- time.js
|
+-- App.jsx
+-- main.jsx
+-- index.css
```

---

# Installation Steps

Clone the repository:

```bash
git clone https://github.com/Anshmittal86/proj-stopwatch-and-timer-react-chaicode.git
```

Move into project folder:

```bash
cd proj-stopwatch-and-timer-react-chaicode
```

Install dependencies:

```bash
pnpm install
```

Start development server:

```bash
pnpm run dev
```

Create production build:

```bash
pnpm run build
```

---

# Author

Ansh

- GitHub: https://github.com/Anshmittal86
- LinkedIn: https://www.linkedin.com/in/Anshmittal86
