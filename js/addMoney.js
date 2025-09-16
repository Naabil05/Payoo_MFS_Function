document
  .getElementById("btn-add-money")
  .addEventListener("click", function (event) {
    event.preventDefault();
    const addAmountField = document.getElementById("add-money");
    const addAmountString = addAmountField.value;
    const addAmount = parseFloat(addAmountString);
  });
