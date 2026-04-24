const express = require("express");

const {
  checkCookie,
  echoRequest,
  getIframeContent,
  getNoCorsInfo,
  getPublicData,
  setCookie,
} = require("../controllers/apiController");

const router = express.Router();

router.get("/public", getPublicData);
router.get("/no-cors-info", getNoCorsInfo);
router.post("/echo", echoRequest);
router.get("/iframe-content", getIframeContent);
router.get("/set-cookie", setCookie);
router.get("/check-cookie", checkCookie);

module.exports = router;
