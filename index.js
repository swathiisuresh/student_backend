require("dotenv").config()

const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");

const studentRoutes = require("./routes/route");

const app = express();

app.use(cors());
app.use(express.json());

connectDB();

app.use("/api", studentRoutes);

app.listen(5000, () => {
  console.log("Server running on port 5000");
});