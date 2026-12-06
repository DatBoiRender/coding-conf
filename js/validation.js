/**
 * validation.js
 * Intercepts the registration form, validates every field,
 * shows errors in the DOM and saves the result to localStorage.
 */

// Validation rules and limits
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;   // user@domain.com
const GITHUB_PATTERN = /^@[A-Za-z0-9](?:[A-Za-z0-9-]{0,38})$/; // @handle
const ALLOWED_TYPES = ["image/jpeg", "image/png"];
const MAX_FILE_SIZE = 500 * 1024; // 500KB
const STORAGE_KEY = "codingConfTicket";

const form = document.getElementById("registration-form");
const fullNameInput = document.getElementById("fullName");
const emailInput = document.getElementById("email");
const githubInput = document.getElementById("github");
const avatarInput = document.getElementById("avatar");

/**
 * Show or clear an error message for one field.
 * @param {HTMLElement} input - the field being checked
 * @param {string} message - error text (empty string clears the error)
 */
function setError(input, message) {
  const errorElement = document.getElementById(`${input.id}-error`);
  errorElement.textContent = message;
  input.setAttribute("aria-invalid", message ? "true" : "false");
}

/** Full name: required and not just spaces. */
function validateName() {
  const valid = fullNameInput.value.trim() !== "";
  setError(fullNameInput, valid ? "" : "Please enter your full name.");
  return valid;
}

/** Email: must match user@domain.com structure. */
function validateEmail() {
  const valid = EMAIL_PATTERN.test(emailInput.value.trim());
  setError(emailInput, valid ? "" : "Enter a valid email like user@domain.com.");
  return valid;
}

/** GitHub: must begin with @ followed by a valid handle. */
function validateGithub() {
  const valid = GITHUB_PATTERN.test(githubInput.value.trim());
  setError(githubInput, valid ? "" : "Enter a GitHub handle starting with @ (e.g. @octocat).");
  return valid;
}

/** Avatar: must exist, be JPEG/PNG and be under 500KB. */
function validateAvatar() {
  const file = avatarInput.files[0];
  let message = "";

  if (!file) {
    message = "Please upload an avatar image.";
  } else if (!ALLOWED_TYPES.includes(file.type)) {
    message = "Avatar must be a JPEG or PNG image.";
  } else if (file.size > MAX_FILE_SIZE) {
    message = "Avatar must be smaller than 500KB.";
  }

  setError(avatarInput, message);
  return message === "";
}

/** Create a short serial such as #01609. */
function generateSerial() {
  return `#${String(Math.floor(Math.random() * 100000)).padStart(5, "0")}`;
}

/**
 * Convert the avatar to a data URL, save everything, then open the ticket.
 */
function saveAndRedirect() {
  const reader = new FileReader();

  reader.addEventListener("load", () => {
    const ticket = {
      name: fullNameInput.value.trim(),
      email: emailInput.value.trim(),
      github: githubInput.value.trim(),
      avatar: reader.result,
      serial: generateSerial()
    };

    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(ticket));
      window.location.href = "ticket.html";
    } catch (error) {
      setError(avatarInput, "Could not save your ticket. Try a smaller image.");
    }
  });

  reader.readAsDataURL(avatarInput.files[0]);
}

// Intercept submission and run every check (no short-circuit, so all errors show)
form.addEventListener("submit", (event) => {
  event.preventDefault();

  const results = [validateName(), validateEmail(), validateGithub(), validateAvatar()];

  if (results.every(Boolean)) {
    saveAndRedirect();
  }
});

// Instant feedback once the user leaves a field
fullNameInput.addEventListener("blur", validateName);
emailInput.addEventListener("blur", validateEmail);
githubInput.addEventListener("blur", validateGithub);
avatarInput.addEventListener("change", validateAvatar);