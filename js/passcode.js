// Passcode gate for the security pages (cameraslocked and its siblings).
// The code and the page to open next are set on <main id="passcode-page">
// with data-passcode and data-next.
const page = document.getElementById("passcode-page");
const CODE = page.dataset.passcode;
const NEXT = page.dataset.next;

const form = document.getElementById("gate-form");
const input = document.getElementById("passcode");
const error = document.getElementById("password-error");

form.addEventListener("submit", (event) => {
  event.preventDefault();

  if (input.value.trim() === CODE) {
    window.location.href = NEXT;
  } else {
    error.textContent = "incorrect passcode!";
    input.value = "";
    input.focus();
  }
});

// Clear the error as soon as they start typing again.
input.addEventListener("input", () => {
  error.textContent = "";
});