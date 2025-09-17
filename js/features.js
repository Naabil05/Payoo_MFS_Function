document
  .getElementById("btn-show-addMoney")
  .addEventListener("click", function () {
    showSectionById("addMoney-form");
  });

document
  .getElementById("btn-show-cashout")
  .addEventListener("click", function () {
    showSectionById("cashout-form");
  });
document
  .getElementById("btn-show-transfer")
  .addEventListener("click", function () {
    showSectionById("transaction-form");
  });
