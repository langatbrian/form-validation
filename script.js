const form = document.querySelector("form");

const email = document.querySelector("#email");
const country = document.querySelector("#country");
const postal = document.querySelector("#postal");
const password = document.querySelector("#password");
const confirm = document.querySelector("#confirm");

// Email validation
email.addEventListener("input", () => {
  if (!email.validity.valid) {
    email.nextElementSibling.textContent = "Enter a valid email";
  } else {
    email.nextElementSibling.textContent = "";
  }
});

// Country validation
country.addEventListener("input", () => {
  if (!country.validity.valid) {
    country.nextElementSibling.textContent = "Country required";
  } else {
    country.nextElementSibling.textContent = "";
  }
});

// Postal validation
postal.addEventListener("input", () => {
  if (!postal.validity.valid) {
    postal.nextElementSibling.textContent = "Postal required";
  } else {
    postal.nextElementSibling.textContent = "";
  }
});

// Password validation
password.addEventListener("input", () => {
  if (password.value.length < 6) {
    password.nextElementSibling.textContent = "Password must be 6 characters";
  } else {
    password.nextElementSibling.textContent = "";
  }
});

// Confirm password validation
confirm.addEventListener("input", () => {
  if (password.value !== confirm.value) {
    confirm.nextElementSibling.textContent = "Passwords do not match";
  } else {
    confirm.nextElementSibling.textContent = "";
  }
});

// Submit validation
form.addEventListener("submit", (e) => {
  if (
    !email.validity.valid ||
    !country.validity.valid ||
    !postal.validity.valid ||
    password.value.length < 6 ||
    password.value !== confirm.value
  ) {
    e.preventDefault();
  } else {
  const successMsg = document.createElement("p");
successMsg.textContent = "🎉 High Five! Form Submitted!";
successMsg.style.color = "green";
successMsg.style.fontWeight = "bold";
form.appendChild(successMsg);  
  }
});
