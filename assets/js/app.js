// ===== ELEMENTS =====
const loginForm = document.getElementById("loginForm");
const signupForm = document.getElementById("signupForm");
const title = document.getElementById("title");
const subtitle = document.getElementById("subtitle");
const switchText = document.getElementById("switchText");

// LOGIN
const loginEmail = document.getElementById("loginEmail");
const loginPassword = document.getElementById("loginPassword");
const loginBtn = document.getElementById("loginBtn");
const loginEmailError = document.getElementById("loginEmailError");
const loginPasswordError = document.getElementById("loginPasswordError");

// SIGNUP
const signupEmail = document.getElementById("signupEmail");
const signupPassword = document.getElementById("signupPassword");
const signupBtn = document.getElementById("signupBtn");
const signupEmailError = document.getElementById("signupEmailError");
const signupPasswordError = document.getElementById("signupPasswordError");

// ===== TOGGLE FORM =====
function toggleForm() {
  loginForm.classList.toggle("active");
  signupForm.classList.toggle("active");

  if (loginForm.classList.contains("active")) {
    title.innerText = "Welcome Back";
    subtitle.innerText = "Login to your account";
    switchText.innerText = "Create new account";
  } else {
    title.innerText = "Create Account";
    subtitle.innerText = "Sign up to get started";
    switchText.innerText = "Already have an account? Login";
  }
}

// ===== SHOW/HIDE PASSWORD =====
function togglePassword(id, el) {
  const input = document.getElementById(id);
  if (input.type === "password") {
    input.type = "text";
    el.innerText = "Hide";
  } else {
    input.type = "password";
    el.innerText = "Show";
  }
}

// ===== VALIDATION =====
function validate(email, password, emailError, passError, button) {
  let valid = true;
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (email.value === "") {
    emailError.style.display = "none";
    valid = false;
  } else if (!emailPattern.test(email.value)) {
    emailError.style.display = "block";
    valid = false;
  } else {
    emailError.style.display = "none";
  }

  if (password.value === "") {
    passError.style.display = "none";
    valid = false;
  } else if (password.value.length < 6) {
    passError.style.display = "block";
    valid = false;
  } else {
    passError.style.display = "none";
  }

  button.disabled = !valid;
}

// ===== EVENTS =====
loginForm.addEventListener("input", () => {
  validate(loginEmail, loginPassword, loginEmailError, loginPasswordError, loginBtn);
});

signupForm.addEventListener("input", () => {
  validate(signupEmail, signupPassword, signupEmailError, signupPasswordError, signupBtn);
});

loginForm.addEventListener("submit", (e) => e.preventDefault());
signupForm.addEventListener("submit", (e) => e.preventDefault());
