document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("contact-form");
  const feedback = document.getElementById("form-feedback");

  if (!form || !feedback) {
    return;
  }

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();

    if (!name || !email || !message) {
      feedback.textContent = "Erreur : veuillez remplir tous les champs obligatoires.";
      feedback.className = "form-feedback form-feedback--error";
      feedback.hidden = false;
      return;
    }

    feedback.textContent =
      "Merci pour votre message ! Notre équipe vous répondra sous 48 heures.";
    feedback.className = "form-feedback form-feedback--success";
    feedback.hidden = false;
    form.reset();
  });
});
