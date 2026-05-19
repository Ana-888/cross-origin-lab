const results = document.getElementById("results");
const inlineStyleTarget = document.getElementById("inline-style-target");

function formatResult(label, passed, detail) {
  const status = passed ? "allowed" : "blocked";
  return "<strong>" + label + ":</strong> " + status + "<br />" + detail;
}

function runEvalPayload() {
  try {
    window.evalPayloadExecuted = false;
    eval("window.evalPayloadExecuted = true");

    return {
      detail: "window.evalPayloadExecuted = " + window.evalPayloadExecuted,
      passed: window.evalPayloadExecuted === true,
    };
  } catch (error) {
    return {
      detail: error.name + ": " + error.message,
      passed: false,
    };
  }
}

const inlineScriptPassed = window.inlineScriptExecuted === true;
const evalResult = runEvalPayload();
const inlineStyleColor = window.getComputedStyle(inlineStyleTarget).backgroundColor;
const inlineStylePassed = inlineStyleColor === "rgb(217, 247, 220)";

results.innerHTML = [
  formatResult(
    "Inline script",
    inlineScriptPassed,
    "window.inlineScriptExecuted = " + Boolean(window.inlineScriptExecuted),
  ),
  formatResult("eval()", evalResult.passed, evalResult.detail),
  formatResult("Inline style", inlineStylePassed, "computed background-color = " + inlineStyleColor),
]
  .map((item) => "<li>" + item + "</li>")
  .join("");
