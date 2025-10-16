document.addEventListener("DOMContentLoaded", () => {
  const includeElements = document.querySelectorAll("[data-include]");

  includeElements.forEach(async (el) => {
    const file = el.getAttribute("data-include");
    if (file) {
      try {
        const response = await fetch(file);
        const data = await response.text();
        el.innerHTML = data;
      } catch (error) {
        el.innerHTML = `<p style="color:red;">Error loading ${file}</p>`;
      }
    }
  });
});

