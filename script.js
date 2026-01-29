const form = document.getElementById("form");
const username = document.getElementById("username");
const email = document.getElementById("email");
const password1 = document.getElementById("password1");
const password2 = document.getElementById("password2");

form.addEventListener("submit", (e) => {
  e.preventDefault();
  validateInputs();
});

function setError(input, message) {
  const inputControl = input.parentElement;
  const errorDisplay = inputControl.querySelector("div");
  errorDisplay.innerText = message;
  inputControl.classList.add("error");
  inputControl.classList.remove("success");
}

function setSuccess(input) {
  const inputControl = input.parentElement;
  const errorDisplay = inputControl.querySelector("div");
  errorDisplay.innerText = "";
  inputControl.classList.add("success");
  inputControl.classList.remove("error");
}
function isValidEmail(email) {
  return /^[a-zA-Z0-9._%+-]+@(gmail\.com|edu|org|in)$/.test(email);
}

function isValidPassword(password) {
  return /^[A-Z][A-Za-z0-9!@#$%^&*]{5,11}$/.test(password) && /[^A-Za-z0-9]/.test(password);
}

function validateInputs() {
  const usernameVal = username.value.trim();
  const emailVal = email.value.trim();
  const password1Val = password1.value.trim();
  const password2Val = password2.value.trim();

if (usernameVal === "") {
    setError(username, "Please fill the above required field.");
} 
else if (usernameVal.length <= 8) {
    setError(username, "Name must be greater than 8 characters.");
} 
else {
    setSuccess(username);
}

if (emailVal === "") {
    setError(email, "Please fill the above required field.");
} 
else if (!isValidEmail(emailVal)) {
    setError(email, "Email should be in @gmail.com");
} 
else {
    setSuccess(email);
}

if (password1Val === "") {
    setError(password1, "Please fill the above required field.");
}
else if (!isValidPassword(password1Val)) {
    setError(password1, "Password must be 6-12 chars, start with uppercase, include one special character.");
} 
else {
    setSuccess(password1);
}
if (password2Val === "") {
    setError(password2, "Please fill the above required field.");
} else if (password2Val !== password1Val) {
    setError(password2, "Passwords do not match.");
} 
else {
    setSuccess(password2);
}
}