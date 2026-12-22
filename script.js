const form = document.getElementById("converter-form");
const input = document.getElementById("fahrenheit");
const result = document.getElementById("result");

function fahrenheitToCelsius(f) {
  return (f - 32) * 5 / 9;
}

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const fahrenheit = parseFloat(input.value);

  if (Number.isNaN(fahrenheit)) {
    result.textContent = "Please enter a valid number.";
    result.classList.add("error");
    return;
  }

  const celsius = fahrenheitToCelsius(fahrenheit);
  result.textContent = `${fahrenheit}°F = ${celsius.toFixed(2)}°C`;
  result.classList.remove("error");
});
