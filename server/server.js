const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const connectDB = require("./config/db");
const path = require("path");

dotenv.config();

const app = express();

// connect DB
connectDB();

// middleware
app.use(express.json());
app.use(cors());


app.use("/api/auth", require("./routes/authRoutes"));
app.use("/api/projects", require("./routes/projectRoutes"));
app.use("/api/tasks", require("./routes/taskRoutes"));


const __dirname1 = path.resolve();

app.use(express.static(path.join(__dirname1, "../client/dist")));

app.use((req, res) => {
  res.sendFile(path.join(__dirname1, "../client/dist/index.html"));
});


const PORT = process.env.PORT || 5000;

app.listen(PORT, () => console.log(`Server running on port ${PORT}`));