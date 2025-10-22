document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("contact-form");
  const successMsg = document.getElementById("success-message");

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    let valid = true;
    successMsg.hidden = true;

    const name = form.name.value.trim();
    const email = form.email.value.trim();
    const subject = form.subject.value.trim();
    const message = form.message.value.trim();

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    const showError = (id, msg) => {
      const errorEl = document.getElementById(`test-contact-error-${id}`);
      errorEl.textContent = msg;
      if (msg) valid = false;
    };

    showError("name", name ? "" : "Full name is required.");
    showError("email", !email ? "Email is required." : (!emailPattern.test(email) ? "Invalid email address." : ""));
    showError("subject", subject ? "" : "Subject is required.");
    showError("message", message.length >= 10 ? "" : "Message must be at least 10 characters.");

    if (valid) {
      form.reset();
      successMsg.hidden = false;
    }
  });
});
