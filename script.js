// PriceDropper – discount calculator logic

const form = document.getElementById("discount-form");
const priceInput = document.getElementById("price");
const discountInput = document.getElementById("discount");
const priceError = document.getElementById("price-error");
const discountError = document.getElementById("discount-error");
const resultBox = document.getElementById("result");
const resetBtn = document.getElementById("reset");

// Format a number as Indian Rupees
function formatMoney(value) {
  return "₹" + value.toLocaleString("en-IN", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  });
}

// Only digits and a single decimal point are allowed
function isValidNumber(text) {
  return /^\d*\.?\d+$|^\d+\.$/.test(text.trim()) && text.trim() !== "";
}

// Block non-numeric characters while typing / pasting
function restrictToNumbers(input) {
  input.addEventListener("input", () => {
    let cleaned = input.value.replace(/[^0-9.]/g, "");
    const firstDot = cleaned.indexOf(".");
    if (firstDot !== -1) {
      cleaned = cleaned.slice(0, firstDot + 1) + cleaned.slice(firstDot + 1).replace(/\./g, "");
    }
    input.value = cleaned;
    clearError(input);
  });
}

function showError(input, errorEl, message) {
  errorEl.textContent = message;
  input.parentElement.classList.add("invalid");
}

function clearError(input) {
  const errorEl = input === priceInput ? priceError : discountError;
  errorEl.textContent = "";
  input.parentElement.classList.remove("invalid");
}

// Core calculation
function calculateDiscount(price, discountPercent) {
  const discountAmount = (price * discountPercent) / 100;
  const finalAmount = price - discountAmount;
  return { discountAmount, finalAmount };
}

function validate() {
  let ok = true;

  if (!isValidNumber(priceInput.value)) {
    showError(priceInput, priceError, "Enter a valid price using numbers only.");
    ok = false;
  } else if (parseFloat(priceInput.value) <= 0) {
    showError(priceInput, priceError, "Price must be greater than 0.");
    ok = false;
  }

  if (!isValidNumber(discountInput.value)) {
    showError(discountInput, discountError, "Enter a valid discount using numbers only.");
    ok = false;
  } else if (parseFloat(discountInput.value) > 100) {
    showError(discountInput, discountError, "Discount cannot be more than 100%.");
    ok = false;
  }

  return ok;
}

function showResult(price, discount) {
  const { discountAmount, finalAmount } = calculateDiscount(price, discount);
  document.getElementById("final-amount").textContent = formatMoney(finalAmount);
  document.getElementById("orig-amount").textContent = formatMoney(price);
  document.getElementById("saved-amount").textContent = "− " + formatMoney(discountAmount);
  document.getElementById("rate").textContent = discount + "%";
  resultBox.classList.remove("hidden");
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  if (!validate()) {
    resultBox.classList.add("hidden");
    return;
  }
  showResult(parseFloat(priceInput.value), parseFloat(discountInput.value));
});

resetBtn.addEventListener("click", () => {
  form.reset();
  clearError(priceInput);
  clearError(discountInput);
  resultBox.classList.add("hidden");
  priceInput.focus();
});

restrictToNumbers(priceInput);
restrictToNumbers(discountInput);
