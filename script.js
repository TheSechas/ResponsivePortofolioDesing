// Copiar el email al portapapeles
const copyBtn = document.getElementById("copyBtn");
const email = document.getElementById("email").textContent.trim();
const label = copyBtn.textContent;

copyBtn.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(email);
    copyBtn.textContent = "Copiado ✓";
  } catch {
    copyBtn.textContent = "No se pudo copiar";
  }
  setTimeout(() => (copyBtn.textContent = label), 1500);
});
