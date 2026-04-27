const express = require("express");
const bodyParser = require("body-parser");
const cors = require("cors");

require("dotenv").config();

// DB Connection (ONLY ONE WAY)
const authConnection = require("./dataBase/db");

// Middleware
const { notFound, errorHandler } = require("./middleware/errorMiddleWare");

// Routes
const userRoutes = require("./routes/user.routes");
const companies = require("./routes/companies.routes");
const resumeRoutes = require("./routes/resume.routes");
const jobRoutes = require("./routes/jobRoutes");

const app = express();

// Middleware
app.use(express.json());
app.use(bodyParser.json());
app.use(cors());

// Routes
app.get("/", (req, res) => {
  res.send("FROM HOME");
});

app.use("/api/users", userRoutes);
app.use("/api/companies", companies);
app.use("/api/resume", resumeRoutes);
app.use("/api/jobs", jobRoutes);

// Error handlers
app.use(notFound);
app.use(errorHandler);

// Connect DB ONCE
authConnection();

// Start server
const PORT = process.env.PORT || 8085;

app.listen(PORT, () => {
  console.log(`🚀 Server Running On http://localhost:${PORT}`);
});