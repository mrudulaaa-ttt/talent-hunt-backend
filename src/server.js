const db = require("./config/db");
const express = require("express");
const cors = require("cors");
const PORT = process.env.PORT || 5000;


const app = express();

app.use(cors());
app.use(express.json());

const exportRoutes = require("./routes/exportRoutes");
app.use("/api/reports", exportRoutes);

const resultRoutes = require("./routes/resultRoutes");
app.use("/api/results", resultRoutes);

const authRoutes = require("./routes/authRoutes");
app.use("/api/auth", authRoutes);

const adminRoutes = require("./routes/adminRoutes");
app.use("/api/admin", adminRoutes);


app.get("/", (req, res) => {
  res.send("Talent Hunt Backend Running");
});
const { exportResults } = require("./controllers/exportController");

app.get("/api/reports/export", exportResults);

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

