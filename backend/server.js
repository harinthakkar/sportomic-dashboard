const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// DB connection
connectDB();

// Routes
app.use("/api/dashboard", require("./routes/dashboard.routes"));

app.listen(5000, () => {
  console.log("Backend running on port 5000");
});
