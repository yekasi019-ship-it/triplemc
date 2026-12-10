document.querySelectorAll("[data-copy]").forEach((button) => {
  button.addEventListener("click", async () => {
    const value = button.getAttribute("data-copy");
    const status = button.parentElement.querySelector(".copy-status");
    try {
      await navigator.clipboard.writeText(value);
      if (status) status.textContent = "آیدی کپی شد.";
    } catch {
      if (status) status.textContent = "آیدی: " + value;
    }
  });
});