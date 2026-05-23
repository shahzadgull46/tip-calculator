# Frontend Assessment — Tip Calculator & Bill Splitter

A responsive single-screen Tip Calculator and Bill Splitter built as part of a frontend assessment.

The application allows users to enter a bill amount, select a preset or custom tip percentage, specify the number of people, and instantly view calculated results as they type without requiring a separate calculate action.

---

## Running the Project Locally

### Requirements

Install the following before running the project:

- Node.js
- npm

---

### Step 1: Clone the repository

```bash
git clone git https://github.com/shahzadgull46/tip-calculator.git
```

---

### Step 2: Install dependencies

```bash
npm install
```

---

### Step 3: Start development server

```bash
npm run dev
```

---

### Step 4: Open in browser

Open the URL shown in the terminal.

Typically:

```txt
http://localhost:5173
```

---

## Live Deployment
A live version of the Tip Calculator is deployed and available here:

 https://tip-calculator-gamma-azure.vercel.app
---

## Features

- Real-time calculation updates
- Preset tip percentage buttons
- Custom tip percentage input
- Active selected state for presets
- Total tip calculation
- Per-person amount calculation
- Inline validation messages
- Reset functionality
- Responsive design
- Keyboard-friendly interaction

---

## Validation Rules

- Bill amount must be greater than 0
- Tip percentage cannot be negative
- Number of people must be at least 1
- Errors appear inline
- Invalid input is handled gracefully
