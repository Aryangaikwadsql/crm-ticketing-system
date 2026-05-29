require("dotenv").config();
const express = require("express");
const cors = require("cors");
const { initDb } = require("./database/db");

const ticketRoutes = require("./routes/tickets");
const { errorHandler } = require("./middleware/validators");

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors({ origin: process.env.FRONTEND_URL || "*", methods: ["GET", "POST", "PUT", "DELETE"] }));
app.use(express.json());
app.use("/api/tickets", ticketRoutes);
app.get("/health", (req, res) => res.json({ status: "ok" }));
app.use(errorHandler);

// Initialize DB first, then start server
initDb().then(() => {
  app.listen(PORT, () => console.log(`🚀 Server running at http://localhost:${PORT}`));
}).catch(err => {
  console.error("Failed to initialize database:", err);
  process.exit(1);
});
