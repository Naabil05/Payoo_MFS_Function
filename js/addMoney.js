// console.log("This is add money js file");

document
  .getElementById("btn-add-money")
  .addEventListener("click", function (event) {
    event.preventDefault();
    // const addAmountField = document.getElementById("add-money");
    // const addAmountString = addAmountField.value;
    // const addAmount = parseFloat(addAmountString);
    // console.log("add money button clicked");
    // getInputFieldValueById();
    // const addMoney = getInputFieldValueById();
    // console.log(addMoney);

    const addMoney = getInputFieldValueById("add-money");
    const pinNumber = getInputFieldValueById("pin-number");
    // console.log("pin number:", pinNumber);
    // console.log("add money with parameter:", addMoney);

    if (isNaN(addMoney) || addMoney <= 0) {
      alert("Please enter a valid amount to add money");
      return;
    }

    if (pinNumber === 1234) {
      const balance = getTextElementValueById("current-balance");
      const newBalance = balance + addMoney;
      document.getElementById("current-balance").innerText = newBalance;

      // add to transaction history
      const p = document.createElement("p");
      p.classList.add("text-green-600");
      p.innerText = `Add Money: + ${addMoney} Taka. New Balance: ${newBalance} Taka`;
      console.log(p);

      // should be a common function to append transaction history
      document.getElementById("Transfer-container").appendChild(p);
    } else {
      alert("Please enter a valid pin number");
    }
  });
