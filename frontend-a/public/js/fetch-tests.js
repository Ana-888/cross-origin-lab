const apiOrigin = "http://localhost:4000";
const output = document.getElementById("output");

async function runTest(testName) {
  output.textContent = "Running " + testName + "...";

  try {
    let response;

    if (testName === "public-get") {
      response = await fetch(apiOrigin + "/api/public");
    } else if (testName === "no-cors-info") {
      response = await fetch(apiOrigin + "/api/no-cors-info");
    } else if (testName === "echo-post") {
      response = await fetch(apiOrigin + "/api/echo", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          from: "frontend-a",
          test: "POST /api/echo",
        }),
      });
    } else if (testName === "set-cookie") {
      response = await fetch(apiOrigin + "/api/set-cookie", {
        credentials: "include",
      });
    } else if (testName === "check-cookie") {
      response = await fetch(apiOrigin + "/api/check-cookie", {
        credentials: "include",
      });
    }

    const text = await response.text();
    output.textContent = "Status: " + response.status + "\n\n" + text;
  } catch (error) {
    output.textContent = "Request failed:\n\n" + error;
  }
}

document.querySelectorAll("button[data-test]").forEach((button) => {
  button.addEventListener("click", () => runTest(button.dataset.test));
});
