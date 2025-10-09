# 🧮 Calculator App

A modern and responsive **Calculator App** built with **HTML**, **SCSS**, and **JavaScript**.  
Supports keyboard input, live calculations, error handling, and smooth UI interactions.

---

## 🚀 Live Demo
👉 [Click here to try the app](https://amirmohammad017.github.io/calculator-app/)

---

## ✨ Features

- ➕ **Basic operations**: add, subtract, multiply, divide  
- ⌨️ **Keyboard support** for digits, operators, Enter, Backspace, and Escape  
- 🧠 **Chained operations** without pressing `=` after each one  
- 💬 Clear error handling (e.g., division by zero shows “Format Error”)  
- ⌫ **Delete** last digit & **Clear All** with dedicated buttons  
- 🧾 Real-time display of both current and previous operands  
- 📱 **Responsive design** with clean and minimal UI  
- 🎨 **Button animations** on keyboard press for better UX

---

## 🧩 Tech Stack

- **HTML5** — semantic structure  
- **SCSS (modular)** — reusable mixins, variables, and clean styling  
- **JavaScript (ES6+)** — logic, keyboard input, UI updates

---

## 📂 Project Structure

```
calculator-app/
│── index.html              # Markup and button layout
│── script.js               # Calculation logic and event handling
│── scss/
│   ├── _config.scss        # Configurations
│   ├── _mixins.scss        # SCSS mixins
│   ├── _variables.scss     # SCSS variables
│   └── style.scss          # Main styling file
│── css/
│   └── style.css           # Compiled CSS
│── README.md               # Project documentation
```

---

## ⌨️ Keyboard Shortcuts

| Key               | Action                |
|--------------------|-------------------------|
| `0–9`              | Type digits             |
| `.`                | Decimal point           |
| `+ - * /`          | Operators               |
| `Enter` / `=`      | Calculate result        |
| `Backspace`        | Delete last digit       |
| `Escape` or `C`    | Clear All               |

---

## 🧠 Logic Overview

- The app keeps track of:
  - `str_current_number` → current input  
  - `str_previous_number` → stored operand  
  - `str_operation` → selected operator
- Each operator press:
  1. Calculates if there’s a previous operation  
  2. Stores the result and waits for the next number
- Pressing `=` finalizes the calculation and shows the result at the top.

### Error Handling
- Division by zero triggers a **“Format Error”** message.  
- Input length is limited to prevent UI overflow.

---

## 🛠 How to Run Locally

1. Clone this repository:
   ```bash
   git clone https://github.com/amirmohammad017/calculator-app.git
   ```
2. Open the project folder.
3. Run `index.html` in your browser.

> 💡 Tip: If using VS Code, you can run it with the **Live Server** extension.

---

## 🧭 Roadmap / Future Enhancements

- (%) Percentage and (+/−) toggle  
- Scientific functions (√, x², 1/x, sin, cos, tan)  
- Improved history panel  
- Theme switcher (dark / light mode)  
- Better floating-point precision formatting

---

## 🤝 Contributing

1. Fork the repository  
2. Create a new branch:
   ```bash
   git checkout -b feat/your-feature
   ```
3. Commit with [Conventional Commits](https://www.conventionalcommits.org/):
   ```bash
   git commit -m "feat(ui): add animation to buttons"
   ```
4. Push and open a Pull Request 🚀

---

## 📜 License

MIT License — feel free to use and modify.

---

Made by **[Amirmohammad017](https://github.com/amirmohammad017)**
