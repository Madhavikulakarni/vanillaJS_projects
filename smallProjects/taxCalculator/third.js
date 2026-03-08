const form = document.querySelector("form");
form.addEventListener("submit", (e) => {
  e.preventDefault();

  const input = document.querySelector("input");
  const amount = parseInt(input.value);
  let tax = 0;

  if (amount <= 400000) tax = 0;
  else if (amount > 400001 && amount <= 800000) {
    tax = (amount - 400000) * 0.05;
  } else if (amount > 800000 && amount <= 1200000) {
    tax = (amount - 800000) * 0.12+20000;
  } else if (amount > 1200000 && amount <= 1600000) {
    tax = (amount - 1200000) * 0.15+68000;
  } else if (amount > 1600000 && amount <= 2000000) {
    tax = (amount - 1600000) * 0.2+128000;
  } else if (amount > 2000000 && amount <= 2400000) {
    tax = (amount - 400000) * 0.25+228000;
  }

  document.querySelector("h2").textContent = `Total Tax : ${tax}`;
});
