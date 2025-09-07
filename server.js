import express from "express";
import cors from "cors";

const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

app.post("/api/register", (req, res) => {
  res.json({ healthID: "DEMO-" + Math.floor(Math.random() * 100000) });
});

app.listen(PORT, () => console.log(`API running on http://localhost:${PORT}`));
