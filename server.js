const express = require("express");
const app = express();
const PORT = process.env.PORT || 3000;

// Home Route
app.get("/", (req, res) => {
  res.send("Server is running 🚀");
});

// Health Check Route
app.get("/health", (req, res) => {
  res.json({
    status: "ok",
    message: "Server is healthy 👍",
    timestamp: new Date().toISOString(),
  });
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
