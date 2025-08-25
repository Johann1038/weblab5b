function calculateEMI() {
  // Get values
  let P = parseFloat(document.getElementById("loanAmount").value);
  let annualRate = parseFloat(document.getElementById("interestRate").value);
  let years = parseInt(document.getElementById("loanTenure").value);

  if (isNaN(P) || isNaN(annualRate) || isNaN(years) || P <= 0 || annualRate <= 0 || years <= 0) {
    document.getElementById("emiOutput").innerText = "Please enter valid inputs!";
    return;
  }

  // Convert annual rate to monthly rate
  let R = annualRate / 12 / 100;
  let N = years * 12;

  // EMI Formula
  let EMI = (P * R * Math.pow(1 + R, N)) / (Math.pow(1 + R, N) - 1);

  // Show result
  document.getElementById("emiOutput").innerText =
    "Your Monthly EMI is: ₹ " + EMI.toFixed(2);
}
