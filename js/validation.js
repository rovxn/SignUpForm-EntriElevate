document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("signupForm");

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    // Input fields
    const fullName = document.getElementById("fullName");
    const email = document.getElementById("email");
    const password = document.getElementById("password");
    const confirmPassword = document.getElementById("confirmPassword");
    const terms = document.getElementById("terms");

    // Error messages
    const nameError = document.getElementById("nameError");
    const emailError = document.getElementById("emailError");
    const passwordError = document.getElementById("passwordError");
    const confirmPasswordError = document.getElementById("confirmPasswordError");
    const termsError = document.getElementById("termsError");

    let isValid = true;

    // Full Name Validation
    if (fullName.value.trim() === "") {
      nameError.classList.remove("hidden");
      isValid = false;
    } else {
      nameError.classList.add("hidden");
    }

    // Email Validation
    const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
    if (!email.value.match(emailPattern)) {
      emailError.classList.remove("hidden");
      isValid = false;
    } else {
      emailError.classList.add("hidden");
    }

    // Password Validation
    if (password.value.length < 8) {
      passwordError.classList.remove("hidden");
      isValid = false;
    } else {
      passwordError.classList.add("hidden");
    }

    // Confirm Password Validation
    if (password.value !== confirmPassword.value || confirmPassword.value === "") {
      confirmPasswordError.classList.remove("hidden");
      isValid = false;
    } else {
      confirmPasswordError.classList.add("hidden");
    }

    // Terms Validation
    if (!terms.checked) {
      termsError.classList.remove("hidden");
      isValid = false;
    } else {
      termsError.classList.add("hidden");
    }

    // Final Submit
    if (isValid) {
      alert("Sign Up Successful ✅");
      form.reset();
    }
  });
});
