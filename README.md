# OTP Tracker - Machine Coding Round Interview Project

A simple and elegant OTP (One-Time Password) input tracker built with React and Vite. This project is designed for machine coding round interviews, demonstrating React hooks, component design, and CSS styling skills.

![OTP Tracker Screenshot](./public/ss.png)

## 🚀 Features

- **5-Digit OTP Input**: Five separate input fields for entering OTP
- **Auto-Focus Management**: 
  - Automatically focuses on the first input field on component mount
  - Moves focus to the next input automatically when a digit is entered
  - Moves focus back to the previous input when backspace is pressed on empty field
- **Input Validation**: Only numeric values are accepted (alphabets are filtered out)
- **Single Character Limit**: Each input field accepts only one character
- **Responsive Design**: Clean and centered layout that works on different screen sizes
- **Visual Feedback**: Focus states with blue border and shadow effect

## 🛠️ Tech Stack

- **React** (v19.2.0) - UI Library
- **Vite** (v7.3.1) - Build Tool
- **ESLint** - Code Linting
- **CSS** - Styling

## 📁 Project Structure

```
Otp Tracker/
├── public/
│   └── vite.svg
├── src/
│   ├── assets/
│   │   └── react.svg
│   ├── components/
│   │   ├── Otptracker.jsx    # Main OTP Tracker Component
│   │   └── otp.css           # Component Styles
│   ├── App.css
│   ├── App.jsx               # Root Component
│   ├── index.css
│   └── main.jsx              # Entry Point
├── index.html
├── package.json
├── vite.config.js
├── eslint.config.js
└── README.md
```

## 🏃‍♂️ Getting Started

### Prerequisites

- Node.js (v18 or higher)
- npm or yarn

### Installation

1. Clone the repository:
```
bash
git clone <repository-url>
cd Otp Tracker
```

2. Install dependencies:
```
bash
npm install
```

3. Start the development server:
```
bash
npm run dev
```

4. Open your browser and navigate to:
```
http://localhost:5173
```

### Build for Production

```
bash
npm run build
```

The production build will be generated in the `dist` folder.

### Preview Production Build

```
bash
npm run preview
```

## 📸 Screenshot


## 💡 Implementation Details

### Key React Concepts Demonstrated

1. **useState Hook**: Managing OTP digit array state
2. **useRef Hook**: Referencing DOM input elements for focus management
3. **useEffect Hook**: Auto-focus on first input when component mounts
4. **Conditional Rendering**: Rendering input fields dynamically based on OTP length

### Component Logic

- `otp_digit = 5`: Configurable OTP length
- **handleChange**: Updates OTP state, filters non-numeric values, moves focus to next input
- **handleBack**: Handles backspace key to move focus to previous empty input
- **useEffect**: Sets initial focus on first input field on component mount

## 🎯 Interview Highlights

This project demonstrates:

- ✅ React functional components with hooks
- ✅ State management with useState
- ✅ DOM manipulation with useRef
- ✅ Side effects with useEffect
- ✅ Event handling (onChange, onKeyDown)
- ✅ CSS styling and visual feedback
- ✅ Input validation and sanitization
- ✅ Clean code organization

## 📝 License

This project is for educational and interview purposes.

## 👤 Author

Created as a machine coding round interview project.
