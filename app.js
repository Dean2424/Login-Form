//DOM Elements
const form = document.getElementById("contact-form");
const usernameInput = document.getElementById("username-input");
const emailInput = document.getElementById("email-input");4
const passwordInput = document.getElementById("password-input");

//Error Messages
const usernameError = document.getElementById("username-error");
const emailError = document.getElementById("email-error");
const passwordError = document.getElementById("password-error");

// Regular Expressions (Regex)
const usernamePattern = /^[a-zA-Z0-9]+$/; //Checks that the username has no spaces and letters and numbers only
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/; //Checks for an @ and .com
const passwordPattern = /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{6,}$/; // Must be at least 6 characters, and have letters and at least one number

//Event Listeners
form.addEventListener("submit", validateForm);


//Functions
function validateForm (e) {

 e.preventDefault();

 //Ignore white space in inputs
 const username = usernameInput.value.trim();
 const email = emailInput.value.trim();
 const password = passwordInput.value.trim();

 //Clear errors
 clearError(usernameInput, usernameError);
 clearError(emailInput, emailError);
 clearError(passwordInput, passwordError);

 //Check if an error is present
let hasError = false;

//Validate username input
if (username === "") {
addError(usernameInput, usernameError, "Username is required.");
hasError = true;
} else if (!usernamePattern.test(username)) {
    addError(usernameInput, usernameError, "Username can only contain letters and numbers");
    hasError = true;
}

//Validate email input
if (email === "") {
addError(emailInput, emailError, "Email is required.");
hasError = true;
} else if (!emailPattern.test(email)) {
    addError(emailInput, emailError, "Please enter a valid email");
    hasError = true;
}

//Validate password input
if (password === "") {
addError(passwordInput, passwordError, "Password is required.");
hasError = true;
} else if (!passwordPattern.test(password)) {
    addError(passwordInput, passwordError, "Password must be 6 characters and have at least one number");
    hasError = true;
}

//Submit form if everything is good
if (!hasError) {
    alert("Form submitted");
}
}

function addError(input, errorElement, message) {

input.classList.add("error-border");
errorElement.textContent = message;

}

function clearError(input, errorElement) {

    input.classList.remove("error-border");
    errorElement.textContent = "";

}