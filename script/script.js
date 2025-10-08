// ui tag
const ui_prev_number = document.querySelector("#prev");
const ui_current_number = document.querySelector("#curr");

//  user input & operations & actions
const input_numbers = document.querySelectorAll(".input-numbers");
const data_operations = document.querySelectorAll("button[data-operation]");
const data_actions = document.querySelectorAll("button[data-action]");

// Calculations
let str_current_number = '123.';
let str_previous_number = '0';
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
  current_number = '0';
  previous_number = null;
  operation = null;
  updateDisplay_previousNumber(previous_number, operation);
  updateDisplay_currentNumber(current_number);
};
