const status = document.getElementById("status");

function renderStatus(prefix) {
  const execution = window.apiBRemoteExecution || null;
  status.textContent = prefix + "\n\nwindow.apiBRemoteExecution = " + JSON.stringify(execution, null, 2);
}

function loadScript(mode) {
  delete window.apiBRemoteExecution;
  document.querySelectorAll("script[data-remote-script]").forEach((node) => node.remove());

  const script = document.createElement("script");
  script.src = "http://localhost:4000/js/remote.js?mode=" + encodeURIComponent(mode) + "&t=" + Date.now();
  script.dataset.remoteScript = "true";

  if (mode !== "none") {
    script.crossOrigin = mode;
  }

  script.onload = () => renderStatus("Remote script loaded.");
  script.onerror = () => renderStatus("Remote script failed to load.");

  document.body.appendChild(script);
}

document.querySelectorAll("button[data-mode]").forEach((button) => {
  button.addEventListener("click", () => loadScript(button.dataset.mode));
});
