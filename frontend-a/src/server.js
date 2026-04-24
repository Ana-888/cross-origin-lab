const express = require("express");
const path = require("path");

const app = express();
const port = process.env.PORT || 3000;

// `frontend-a` is origin A in the lab and usually serves the main test documents.
app.use(express.static(path.join(__dirname, "..", "public")));

app.listen(port, () => {
  console.log(`frontend-a listening on ${port}`);
});
