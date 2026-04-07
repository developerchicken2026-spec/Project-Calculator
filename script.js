const containerMain = document.querySelector(".container");
const buttons = document.querySelectorAll("button");
console.log(buttons);
const inputs = document.querySelector(".input");
console.log(inputs);

buttons.forEach((button) => {
  button.addEventListener("click", () => {
    let buttonValue = button.textContent;
    if (buttonValue === "C") {
      inputs.value = "";
    } else if (buttonValue === "=") {
      try {
        inputs.value = eval(inputs.value);
      } catch (error) {
        inputs.value = "syntax wrong";
      }
    } else if (inputs.value === "syntax wrong") {
      inputs.value = "";
      inputs.value += buttonValue;
    } else {
      inputs.value += buttonValue;
    }
  });
});
