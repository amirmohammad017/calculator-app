// ui tag
const ui_prev_number = document.querySelector("#prev");
const ui_current_number = document.querySelector("#curr");

//  user input & operations & actions
const input_numbers = document.querySelectorAll(".input-numbers");
const data_operations = document.querySelectorAll("button[data-operation]");
const clearBtn = document.querySelector('button[data-action="clear"]');
const deleteBtn = document.querySelector('button[data-action="delete"]');
const dotBtn = document.querySelector('button[data-action="dot"]');
const equalBtn = document.querySelector("button.equals");
const plusBtn = document.querySelector('button[data-operation="+"]');
const minusBtn = document.querySelector('button[data-operation="-"]');
const multipleBtn = document.querySelector('button[data-operation="×"]');
const devideBtn = document.querySelector('button[data-operation="÷"]');

// display
let str_current_number = "0";
let str_previous_number = null;
let str_operation = null;

// **** Helper functions
// mobile responsive ** button:active
document.querySelectorAll("button").forEach((btn) => {
  btn.addEventListener("touchstart", () => {
    btn.classList.add("pressed");
  });

  btn.addEventListener("touchend", () => {
    btn.classList.remove("pressed");
  });

  btn.addEventListener("touchcancel", () => {
    btn.classList.remove("pressed");
  });
});

// update display UI
const updateDisplay_previousNumber = (str_previous_number, str_operation) => {
  let operation;
  switch (str_operation) {
    case null:
      operation = null;
      break;
    case "plus":
      operation = "+";
      break;
    case "minus":
      operation = "-";
      break;
    case "multiple":
      operation = "×";
      break;
    case "devide":
      operation = "÷";
      break;
    default:
      break;
  }
  ui_prev_number.innerText =
    (str_previous_number != null ? str_previous_number : "") +
    (operation ? " " + operation : "");
};
const updateDisplay_currentNumber = (str_current_number) => {
  ui_current_number.innerText = str_current_number;
};
// **** actions
// clear action
const clear_action = () => {
  str_current_number = "0";
  str_previous_number = null;
  str_operation = null;
  updateDisplay_previousNumber(str_previous_number, str_operation);
  updateDisplay_currentNumber(str_current_number);
};
// Delete action
const delete_action = () => {
  if (str_current_number != "0") {
    str_current_number = str_current_number.slice(0, -1);
    if (str_current_number == "") {
      str_current_number = "0";
    }
    updateDisplay_currentNumber(str_current_number);
  }
};
// Show Error
const showError = () => {
  clear_action();
  ui_prev_number.innerText = "Format Error";
};
// Add numbers
const addNewCharacter = (str_input) => {
  if (str_input.length + str_current_number.length < 16) {
    if (str_current_number == "0") {
      str_current_number = str_input;
    } else {
      str_current_number += str_input;
    }
    updateDisplay_currentNumber(str_current_number);
  }
};
// Calculations
const calculation = (
  str_previous_number,
  str_current_number,
  str_operation
) => {
  const prev_number =
    str_previous_number == null ? null : Number(str_previous_number);
  const curr_number = Number(str_current_number);

  let res = null;
  if (typeof curr_number != "number") {
    res = null;
  } else if (prev_number === null) {
    res = curr_number;
  } else {
    switch (str_operation) {
      case null:
        res = curr_number;
        break;
      case "plus":
        res = prev_number + curr_number;
        break;
      case "minus":
        res = prev_number - curr_number;
        break;
      case "multiple":
        res = prev_number * curr_number;
        break;
      case "devide":
        res = curr_number == 0 ? null : prev_number / curr_number;
        break;

      default:
        break;
    }
  }

  return res;
};
// Events
input_numbers.forEach((item) => {
  item.addEventListener("click", () => {
    const str_new_char = item.innerText;
    addNewCharacter(str_new_char);
  });
});
clearBtn.addEventListener("click", () => {
  clear_action();
});
deleteBtn.addEventListener("click", () => {
  delete_action();
});
dotBtn.addEventListener("click", () => {
  if (str_current_number.indexOf(".") == -1) {
    str_current_number += ".";
    updateDisplay_currentNumber(str_current_number);
  }
});
equalBtn.addEventListener("click", () => {
  if (str_current_number != "-") {
    if (!(str_current_number == "0" && str_previous_number == "0")) {
      const result = calculation(
        str_previous_number,
        str_current_number,
        str_operation
      );
      if (typeof result == "number") {
        clear_action();
        str_current_number = "0";
        str_previous_number = "0";
        ui_prev_number.innerText = `= ${result}`;
        ui_current_number.innerText = "0";
      } else {
        showError();
      }
    }
  }
});
plusBtn.addEventListener("click", () => {
  if (str_current_number != "-") {
    const result = calculation(
      str_previous_number,
      str_current_number,
      str_operation
    );
    str_operation = "plus";
    str_current_number = "0";
    if (typeof result == "number") {
      str_previous_number = result.toString();
      updateDisplay_currentNumber(str_current_number);
      updateDisplay_previousNumber(str_previous_number, str_operation);
    } else {
      showError();
    }
  }
});
minusBtn.addEventListener("click", () => {
  if (str_current_number != "-") {
    if (str_current_number == "0") {
      addNewCharacter("-");
    } else {
      const result = calculation(
        str_previous_number,
        str_current_number,
        str_operation
      );

      str_operation = "minus";
      str_current_number = "0";
      if (typeof result == "number") {
        str_previous_number = result.toString();
        updateDisplay_currentNumber(str_current_number);
        updateDisplay_previousNumber(str_previous_number, str_operation);
      } else {
        showError();
      }
    }
  }
});
multipleBtn.addEventListener("click", () => {
  if (str_current_number != "-") {
    const result = calculation(
      str_previous_number,
      str_current_number,
      str_operation
    );
    str_operation = "multiple";
    str_current_number = "0";
    if (typeof result == "number") {
      str_previous_number = result.toString();
      updateDisplay_currentNumber(str_current_number);
      updateDisplay_previousNumber(str_previous_number, str_operation);
    } else {
      showError();
    }
  }
});
devideBtn.addEventListener("click", () => {
  if (str_current_number != "-") {
    const result = calculation(
      str_previous_number,
      str_current_number,
      str_operation
    );
    str_operation = "devide";
    str_current_number = "0";
    if (typeof result == "number") {
      str_previous_number = result.toString();
      updateDisplay_currentNumber(str_current_number);
      updateDisplay_previousNumber(str_previous_number, str_operation);
    } else {
      showError();
    }
  }
});
window.addEventListener("keydown", (e) => {
  e.preventDefault();
  const key = e.key;
  let btn = null;
  switch (key) {
    case "0":
    case "1":
    case "2":
    case "3":
    case "4":
    case "5":
    case "6":
    case "7":
    case "8":
    case "9":
      btn = document.querySelector(`button[data-value="${key}"]`);
      break;

    case ".":
      btn = document.querySelector(`button[data-action="dot"]`);
      break;

    case "+":
      btn = document.querySelector(`button[data-operation="+"]`);
      break;
    case "-":
      btn = document.querySelector(`button[data-operation="-"]`);
      break;
    case "*":
      btn = document.querySelector(`button[data-operation="×"]`);
      break;
    case "/":
      btn = document.querySelector(`button[data-operation="÷"]`);
      break;

    case "Enter":
    case "=":
      btn = document.querySelector(`button[data-action="equals"]`);
      break;

    case "Backspace":
      btn = document.querySelector(`button[data-action="delete"]`);
      break;

    case "Escape":
    case "c":
      btn = document.querySelector(`button[data-action="clear"]`);
      break;
  }

  if (btn) {
    btn.click();

    btn.classList.add("pressed");
    setTimeout(() => btn.classList.remove("pressed"), 150);
  }
});
// Start Up
updateDisplay_currentNumber(str_current_number);
