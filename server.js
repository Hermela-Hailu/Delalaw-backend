const express = require("express");
const cors = require("cors");

const app = express();
const PORT = process.env.PORT || 5000;

// middleware
app.use(cors());
app.use(express.json());

// test route
app.get("/", (req, res) => {
  res.send("Delalaw backend is running 🚀");
});

// example API route
app.get("/api/test", (req, res) => {
  res.json({ message: "API is working ✅" });
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
