const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const app = express();

app.use(cors());
app.use(express.json());

/* ✅ CONNECT TO MONGODB */
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("✅ MongoDB Connected"))
  .catch((err) => console.error("❌ MongoDB Error:", err));

/* ✅ ROUTES */
app.use("/api/destinations", require("./routes/destinationRoutes"));
app.use("/api/trips", require("./routes/tripRoutes")); // ✅ THIS WAS MISSING

const PORT = 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
