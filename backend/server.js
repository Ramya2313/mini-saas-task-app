
const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const { sequelize } = require("./models");
const authRoutes = require("./routes/authRoutes");
const taskRoutes = require("./routes/taskRoutes");

dotenv.config();
const app = express();
app.use(cors());
app.use(express.json());
app.use("/api/auth", authRoutes);
app.use("/api/tasks", taskRoutes);
app.get("/", (req, res) => res.json({ message: "API running 🚀" }));

const PORT = process.env.PORT || 5000;
sequelize.sync({ alter: true }).then(() => {
  console.log("✅ DB connected");
  app.listen(PORT, () => console.log(`🚀 Server on http://localhost:${PORT}`));
}).catch(err => console.error("❌ DB failed:", err));
