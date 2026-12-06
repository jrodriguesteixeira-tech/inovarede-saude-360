(() => {
  const standalone = window.matchMedia("(display-mode: standalone)").matches || window.navigator.standalone === true;
  let deferredPrompt = null;
  const button = document.createElement("button");
  button.type = "button";
  button.textContent = "Instalar Inov@Rede";
  button.setAttribute("aria-label", "Instalar aplicativo Inov@Rede Saúde 360");
  Object.assign(button.style, {
    position: "fixed", right: "18px", bottom: "18px", zIndex: "9999",
    display: "none", border: "0", borderRadius: "999px", padding: "13px 18px",
    background: "#063f57", color: "#fff", font: "700 14px system-ui",
    boxShadow: "0 8px 24px rgba(6,63,87,.24)", cursor: "pointer"
  });
  document.addEventListener("DOMContentLoaded", () => {
    if (!standalone) document.body.append(button);
  });
  window.addEventListener("beforeinstallprompt", (event) => {
    event.preventDefault();
    deferredPrompt = event;
    button.style.display = "block";
  });
  button.addEventListener("click", async () => {
    if (!deferredPrompt) return;
    deferredPrompt.prompt();
    await deferredPrompt.userChoice;
    deferredPrompt = null;
    button.style.display = "none";
  });
  window.addEventListener("appinstalled", () => {
    button.style.display = "none";
    deferredPrompt = null;
  });
  if ("serviceWorker" in navigator && window.isSecureContext) {
    window.addEventListener("load", () => {
      navigator.serviceWorker.register("./service-worker.js", { scope: "./" })
        .catch((error) => console.warn("Não foi possível registrar o modo offline:", error));
    });
  }
})();
