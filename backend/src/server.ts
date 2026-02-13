import express from "express";
import cors from "cors";

const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

app.get("/api/nodes", (req, res) => {
  const nodes = Array.from({ length: 50 }, (_, i) => ({
    id: `node-${i + 1}`,
    name: `Worker Node ${i + 1}`,
    status: ["online", "offline", "maintenance"][Math.floor(Math.random() * 3)],
    cpuUsage: Math.floor(Math.random() * 101),
    memoryUsage: Number((Math.random() * 16).toFixed(1)),
    timestamp: new Date().toISOString(),
  }));

  res.json(nodes);
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
