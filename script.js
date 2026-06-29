const form = document.getElementById("myForm");

const nameInput = document.getElementById("name");
const phoneInput = document.getElementById("phone");
const stateInput = document.getElementById("state");
const emailInput = document.getElementById("email");
const passwordInput = document.getElementById("password");
const confirmPasswordInput = document.getElementById("confirmPassword");

const nameError = nameInput.nextElementSibling;
const phoneError = phoneInput.nextElementSibling;
const stateError = stateInput.nextElementSibling;
const emailError = emailInput.nextElementSibling;
const passwordError = passwordInput.nextElementSibling;
const confirmPasswordError = confirmPasswordInput.nextElementSibling;

const genderError = document
  .querySelector('input[name="gender"]')
  .closest(".gender-box").nextElementSibling;

const successMsg = document.getElementById("successMsg");

function showError(input, errorElement, message) {
  errorElement.innerText = message;
  input.style.border = "2px solid red";
}

function showSuccess(input, errorElement) {
  errorElement.innerText = "";
  input.style.border = "2px solid green";
}

function isValidEmail(email) {
  const pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  return pattern.test(email);
}

function checkPasswordStrength(password) {
  if (password.length < 6) {
    return "weak";
  }

  if (password.length < 10) {
    return "medium";
  }

  return "strong";
}

phoneInput.addEventListener("input", function () {
  this.value = this.value.replace(/\D/g, "");
});

nameInput.addEventListener("input", function () {
  if (nameInput.value.trim() === "") {
    showError(nameInput, nameError, "Name is required");
  } else {
    showSuccess(nameInput, nameError);
  }
});

emailInput.addEventListener("blur", function () {
  const email = emailInput.value.trim();

  if (email === "") {
    showError(emailInput, emailError, "Email is required");
  } else if (!isValidEmail(email)) {
    showError(emailInput, emailError, "Invalid email format");
  } else {
    showSuccess(emailInput, emailError);
  }
});

passwordInput.addEventListener("input", function () {
  const password = passwordInput.value.trim();

  if (password === "") {
    showError(passwordInput, passwordError, "Password is required");
  } else {
    const strength = checkPasswordStrength(password);

    if (strength === "weak") {
      showError(passwordInput, passwordError, "Weak password");
    } else if (strength === "medium") {
      passwordError.innerText = "Medium password";

      passwordInput.style.border = "2px solid orange";
    } else {
      showSuccess(passwordInput, passwordError);
    }
  }
});

confirmPasswordInput.addEventListener("input", function () {
  if (confirmPasswordInput.value === "") {
    showError(
      confirmPasswordInput,
      confirmPasswordError,
      "Confirm Password is required",
    );
  } else if (passwordInput.value !== confirmPasswordInput.value) {
    showError(
      confirmPasswordInput,
      confirmPasswordError,
      "Passwords do not match",
    );
  } else {
    showSuccess(confirmPasswordInput, confirmPasswordError);
  }
});

form.addEventListener("submit", function (e) {
  e.preventDefault();

  let isValid = true;

  const name = nameInput.value.trim();
  const phone = phoneInput.value.trim();
  const state = stateInput.value;
  const email = emailInput.value.trim();
  const password = passwordInput.value.trim();
  const confirmPassword = confirmPasswordInput.value.trim();

  const gender = document.querySelector('input[name="gender"]:checked');

  successMsg.innerText = "";

  if (name === "") {
    showError(nameInput, nameError, "Name is required");
    isValid = false;
  } else {
    showSuccess(nameInput, nameError);
  }

  if (phone === "") {
    showError(phoneInput, phoneError, "Phone is required");
    isValid = false;
  } else if (!/^\d{10}$/.test(phone)) {
    showError(phoneInput, phoneError, "Enter valid 10-digit phone number");
    isValid = false;
  } else {
    showSuccess(phoneInput, phoneError);
  }

  if (!gender) {
    genderError.innerText = "Select gender";
    genderError.style.color = "red";
    isValid = false;
  } else {
    genderError.innerText = "";
  }

  if (state === "") {
    showError(stateInput, stateError, "Select state");
    isValid = false;
  } else {
    showSuccess(stateInput, stateError);
  }

  if (email === "") {
    showError(emailInput, emailError, "Email is required");
    isValid = false;
  } else if (!isValidEmail(email)) {
    showError(emailInput, emailError, "Invalid email format");
    isValid = false;
  } else {
    showSuccess(emailInput, emailError);
  }

  if (password === "") {
    showError(passwordInput, passwordError, "Password is required");
    isValid = false;
  } else {
    const strength = checkPasswordStrength(password);

    if (strength === "weak") {
      showError(passwordInput, passwordError, "Weak password");

      isValid = false;
    } else if (strength === "medium") {
      passwordError.innerText = "Medium password";

      passwordInput.style.border = "2px solid orange";
    } else {
      showSuccess(passwordInput, passwordError);
    }
  }

  if (confirmPassword === "") {
    showError(
      confirmPasswordInput,
      confirmPasswordError,
      "Confirm Password is required",
    );

    isValid = false;
  } else if (password !== confirmPassword) {
    showError(
      confirmPasswordInput,
      confirmPasswordError,
      "Passwords do not match",
    );

    isValid = false;
  } else {
    showSuccess(confirmPasswordInput, confirmPasswordError);
  }

  if (isValid) {
    successMsg.innerText = "🎉 Form submitted successfully!";

    localStorage.setItem(
      "formData",
      JSON.stringify({
        name,
        phone,
        gender: gender.value,
        state,
        email,
        password,
      }),
    );

    form.reset();

    document.querySelectorAll("input, select").forEach((element) => {
      element.style.border = "1px solid #d1d5db";
    });

    setTimeout(() => {
      successMsg.innerText = "";
    }, 3000);
  }
});

window.addEventListener("load", function () {
  const savedData = JSON.parse(localStorage.getItem("formData"));

  if (!savedData) return;

  nameInput.value = savedData.name || "";

  phoneInput.value = savedData.phone || "";

  stateInput.value = savedData.state || "";

  emailInput.value = savedData.email || "";

  passwordInput.value = savedData.password || "";

  confirmPasswordInput.value = savedData.password || "";

  if (savedData.gender) {
    const radio = document.querySelector(
      `input[name="gender"][value="${savedData.gender}"]`,
    );

    if (radio) {
      radio.checked = true;
    }
  }
});
