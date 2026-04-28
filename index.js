```javascript
const express = require("express");
const fetch = require("node-fetch"); // install dependency

const app = express();
app.use(express.json());

// 👉 Render base URL
const RENDER_BASE = "https://niktech-backend.onrender.com";

// ===== ATTENDANCE (POST) =====
app.post("/attendance", async (req, res) => {
  try {
    const response = await fetch(RENDER_BASE + "/attendance", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(req.body),
    });

    const data = await response.text(); // raw forward
    res.status(response.status).send(data);
  } catch (err) {
    console.log(err);
    res.status(500).json({ error: "Bridge Error" });
  }
});

// ===== CHECK ENROLL (GET) =====
app.get("/check-enroll", async (req, res) => {
  try {
    const response = await fetch(RENDER_BASE + "/check-enroll");
    const data = await response.text();
    res.status(response.status).send(data);
  } catch (err) {
    console.log(err);
    res.status(500).json({ error: "Bridge Error" });
  }
});

// ===== ENROLL DONE (POST) =====
app.post("/enroll-done", async (req, res) => {
  try {
    const response = await fetch(RENDER_BASE + "/enroll-done", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(req.body),
    });

    const data = await response.text();
    res.status(response.status).send(data);
  } catch (err) {
    console.log(err);
    res.status(500).json({ error: "Bridge Error" });
  }
});

app.listen(3000, () => console.log("Bridge running"));
```
