// write a common share function
// console.log("This is a common share function");
// function getInputFieldValueById() {
//   console.log("Function to get input field value by ID");
//   const addMoney = document.getElementById("add-money").value;
//   return parseFloat(addMoney);
// }

function getInputFieldValueById(id) {
  const inputValue = document.getElementById(id).value;
  const inputValueFloat = parseFloat(inputValue);
  // console.log("Input value from function:", id, inputValue, inputValueFloat);
  return inputValueFloat;
}

function getTextElementValueById(id) {
  const textElement = document.getElementById(id).innerText;
  const textElementFloat = parseFloat(textElement);
  return textElementFloat;
}

function showSectionById(id) {
  // hide all section
  document.getElementById("addMoney-form").classList.add("hidden");
  document.getElementById("cashout-form").classList.add("hidden");
  document.getElementById("transaction-form").classList.add("hidden");
  // show the selected section
  document.getElementById(id).classList.remove("hidden");
}
