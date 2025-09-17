document
  .getElementById("btn-cashout-money")
  .addEventListener("click", function (event) {
    event.preventDefault();
    const cashOutMoney = getInputFieldValueById("cashout-money");
    const pinNumber = getInputFieldValueById("pin");

    if (isNaN(cashOutMoney) || cashOutMoney <= 0) {
      alert("Please enter a valid amount to cash out");
      return;
    }

    if (pinNumber === 1234) {
      const balance = getTextElementValueById("current-balance");
      if (cashOutMoney > balance) {
        alert("Insufficient balance");
        return;
      }
      const newBalance = balance - cashOutMoney;
      document.getElementById("current-balance").innerText = newBalance;

      // add to transaction history
      const div = document.createElement("div");
      div.classList.add("text-red-600");
      div.innerText = `Cash Out: - ${cashOutMoney} Taka. New Balance: ${newBalance} Taka`;
      document.getElementById("Transfer-container").appendChild(div);
    } else {
      alert("Please enter a valid pin number");
    }
  });
