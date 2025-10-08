// ui tag
const ui_prev_number = document.querySelector("#prev");
const ui_current_number = document.querySelector("#curr");

//  user input & operations & actions
const input_numbers = document.querySelectorAll(".input-numbers");
const data_operations = document.querySelectorAll("button[data-operation]");
const clearBtn = document.querySelector('button[data-action="clear"');
const deleteBtn = document.querySelector('button[data-action="delete"');
const dotBtn = document.querySelector('button[data-action="dot"');

// Calculations
let str_current_number = "0";
let str_previous_number = "0";
let str_operation = null;

// **** Helper functions
// update display UI
const updateDisplay_previousNumber = (str_previous_number, operation) => {
  ui_prev_number.innerText =
    (str_previous_number != null ? str_previous_number : "") +
    (operation ? operation : "");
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
// Add numbers
const addNewCharacter = (str_input) => {
  if (str_current_number == "0") {
    str_current_number = str_input;
  } else {
    str_current_number += str_input;
  }
  updateDisplay_currentNumber(str_current_number);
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
