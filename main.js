import { generateReturnsArray } from "./src/investimentGoals.js";

const form = document.getElementById("investment-form");
const calculateButton = document.getElementById("calculate-results");

function renderProgression(event) {
  event.preventDefault();
  // const startingAmount = parseFloat(form["starting-amount"].value);
  const startingAmount = parseFloat(
    document.getElementById("starting-amount").value,
  );
  const additionalContribution = parseFloat(
    document.getElementById("additional-contribution").value,
  );
  const timeAmount = parseFloat(document.getElementById("time-amount").value);
  const timeAmountPeriod = document.getElementById("time-amount-period").value;
  const returnRate = parseFloat(document.getElementById("return-rate").value);
  const returnRatePeriod = document.getElementById("evaluation-period").value;
  const taxRate = parseFloat(document.getElementById("tax-rate").value);

  const returnsArray = generateReturnsArray(
    startingAmount,
    timeAmount,
    timeAmountPeriod,
    additionalContribution,
    returnRate,
    returnRatePeriod,
  );
}

form.addEventListener("submit", renderProgression);
// calculateButton.addEventListener("click", renderProgression);
