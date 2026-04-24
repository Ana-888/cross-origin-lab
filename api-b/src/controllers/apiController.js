const path = require("path");

const iframeContentPath = path.join(__dirname, "..", "views", "iframe-content.html");

function getPublicData(req, res) {
  res.json({
    message: "Public data from api-b",
    originHint: `${req.protocol}://${req.get("host")}`,
    method: req.method,
    timestamp: new Date().toISOString(),
  });
}

function getNoCorsInfo(req, res) {
  res.json({
    message: "This response has no app-level CORS logic.",
    note: "Use nginx policy files to change browser behavior.",
    timestamp: new Date().toISOString(),
  });
}

function echoRequest(req, res) {
  res.json({
    echoedBody: req.body,
    contentType: req.get("content-type") || null,
    timestamp: new Date().toISOString(),
  });
}

function getIframeContent(req, res) {
  res.sendFile(iframeContentPath);
}

function setCookie(req, res) {
  res.setHeader("Set-Cookie", "labSession=api-b-cookie; Path=/; HttpOnly; SameSite=Lax");
  res.json({
    message: "Test cookie set by api-b.",
    cookieName: "labSession",
  });
}

function checkCookie(req, res) {
  const cookieHeader = req.get("cookie") || null;

  res.json({
    cookieHeader,
    hasLabSession: (cookieHeader || "").includes("labSession="),
  });
}

module.exports = {
  checkCookie,
  echoRequest,
  getIframeContent,
  getNoCorsInfo,
  getPublicData,
  setCookie,
};
