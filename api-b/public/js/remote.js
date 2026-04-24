(function () {
  window.apiBRemoteExecution = {
    from: "api-b",
    path: "/js/remote.js",
    executedAt: new Date().toISOString(),
  };

  console.log("api-b remote.js executed", window.apiBRemoteExecution);

  if (document.body) {
    document.body.setAttribute("data-api-b-remote", "executed");
  }
})();
