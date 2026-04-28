const express = require("express");
const app = express();

app.use(express.json());

app.post("/attendance", (req, res) => {
  const id = req.body.fingerprint_id;

  if (id == 8) {
    res.json({ name: "Nikhil" });
  } else {
    res.json({ name: "Unknown" });
  }
});

app.get("/check-enroll", (req, res) => {
  res.json({ status: "none" });
});

app.post("/enroll-done", (req, res) => {
  res.json({ status: "done" });
});

app.listen(3000, () => console.log("Server running"));
