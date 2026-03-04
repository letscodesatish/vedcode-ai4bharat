const express = require("express");
const cors = require("cors");
const { executeCode } = require("./execute.service");

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

app.post("/api/execute", async (req, res) => {
  const { language, version, code, stdin } = req.body;

  if (!language || !code) {
    return res.status(400).json({ error: "Language and code are required." });
  }

  try {
    const result = await executeCode(language, version, code, stdin);
    res.json(result);
  } catch (error) {
    res.status(500).json({ error: error.message || "Execution failed" });
  }
});

app.listen(PORT, () => {
  console.log(`Backend server is running on http://localhost:${PORT}`);
});
