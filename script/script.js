// ui tag
const ui_prev_number = document.querySelector("#prev");
const ui_current_number = document.querySelector("#curr");

//  user input & operations & actions
const input_numbers = document.querySelectorAll(".input-numbers");
const data_operations = document.querySelectorAll("button[data-operation]");
const data_actions = document.querySelectorAll("button[data-action]");

// Calculations
let current_number = 123.;
let previous_number = 0;
let operation = null;

// **** Helper functions
// update display UI
const updateDisplay_previousNumber = (previous_number, operation) => {
  ui_prev_number.innerText =
    (previous_number != null ? previous_number : "") +
    (operation ? operation : "");
};
const updateDisplay_currentNumber = (addedNumber) => {
  ui_current_number.innerText = addedNumber;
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
