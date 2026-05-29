const form = document.querySelector(".pledge-form");
const note = document.querySelector(".form-note");

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const formData = new FormData(form);
  const move = formData.get("move-choice");
  const name = String(formData.get("first-name") || "").trim();
  const greeting = name ? `${name}, ` : "";

  note.textContent = `${greeting}your move is saved: ${move}. Try it once this week and bring someone along.`;
});
