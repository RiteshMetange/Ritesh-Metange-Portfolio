document.addEventListener("DOMContentLoaded", () => {
  const buttons = [...document.querySelectorAll(".card-buttons button")];
  const sections = [...document.querySelectorAll(".card-section")];
  const card = document.querySelector(".card");

  function activate(button, updateHash = true) {
    const target = button.dataset.section;
    const section = card.querySelector(target);
    if (!section) return;

    buttons.forEach(item => {
      const active = item === button;
      item.classList.toggle("is-active", active);
      item.setAttribute("aria-selected", String(active));
      item.tabIndex = active ? 0 : -1;
    });
    sections.forEach(item => item.classList.toggle("is-active", item === section));
    card.dataset.state = target;
    card.classList.toggle("is-active", target !== "#about");
    if (updateHash) history.replaceState(null, "", target);
  }

  buttons.forEach(button => {
    button.addEventListener("click", () => activate(button));
    button.addEventListener("keydown", event => {
      if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
      event.preventDefault();
      const index = buttons.indexOf(button);
      const offset = event.key === "ArrowRight" ? 1 : -1;
      const nextButton = buttons[(index + offset + buttons.length) % buttons.length];
      nextButton.focus();
      activate(nextButton);
    });
  });

  const initialButton = buttons.find(button => button.dataset.section === location.hash) || buttons[0];
  if (initialButton) activate(initialButton, Boolean(location.hash));
});
