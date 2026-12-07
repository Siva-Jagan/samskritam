document.addEventListener("DOMContentLoaded", () => {
  const buttons = Array.from(document.querySelectorAll(".language-button"));
  const localKey = "samskritam-cheatsheet-language";

  function setLanguage(language) {
    const safeLanguage = language === "ta" ? "ta" : "en";
    document.documentElement.lang = safeLanguage === "ta" ? "ta" : "en";

    document.querySelectorAll("[data-en][data-ta]").forEach((element) => {
      element.textContent = element.dataset[safeLanguage];
    });

    buttons.forEach((button) => {
      const active = button.dataset.language === safeLanguage;
      button.classList.toggle("active", active);
      button.setAttribute("aria-pressed", String(active));
    });

    try {
      localStorage.setItem(localKey, safeLanguage);
    } catch (_) {}
  }

  buttons.forEach((button) => {
    button.addEventListener("click", () => setLanguage(button.dataset.language));
  });

  let savedLanguage = "en";
  try {
    savedLanguage = localStorage.getItem(localKey) || "en";
  } catch (_) {}
  setLanguage(savedLanguage);
});
