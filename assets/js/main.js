// Small helpers
const yearEl = document.getElementById("year");
if (yearEl) yearEl.textContent = new Date().getFullYear();

function submitForm(e) {
  e.preventDefault();
  const status = document.getElementById("form-status");
  if (status)
    status.textContent =
      "Thanks! This demo form is ready to connect to your backend or a form service.";
  return false;
}
