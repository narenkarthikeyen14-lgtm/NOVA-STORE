
require("dotenv").config();

const express = require("express");
const cors = require("cors");
const sequelize = require("./config/database");

// Load models and relationships
require("./models");

// Import routes
const authRoutes = require("./routes/authRoutes");
const productRoutes = require("./routes/productRoutes");
const orderRoutes = require("./routes/orderRoutes");

const app = express();

// Middleware
app.use(cors({
  origin: process.env.FRONTEND_URL || "http://localhost:5173",
}));

app.use(express.json());

// API routes
app.get("/", (req, res) => {
  res.json({
    message: "NOVA STORE API is running!",
  });
});

app.use("/api/auth", authRoutes);
app.use("/api/products", productRoutes);
app.use("/api/orders", orderRoutes);

// Not found handler
app.use((req, res) => {
  res.status(404).json({
    message: "API route not found",
  });
});

// Start server after database connection
const PORT = process.env.PORT || 5000;

const startServer = async () => {
  try {
    console.log("Checking database configuration...");

console.log({
  host: process.env.DB_HOST,
  port: process.env.DB_PORT,
  database: process.env.DB_NAME,
  usernameConfigured: Boolean(process.env.DB_USER),
  passwordConfigured: Boolean(process.env.DB_PASSWORD),
});
    await sequelize.authenticate();
    console.log("MySQL Database Connected Successfully!");

    await sequelize.sync();
    console.log("Database Tables Synchronized!");

    app.listen(PORT, "0.0.0.0", () => {
      console.log(`NOVA STORE server running on port ${PORT}`);
    });
 } catch (error) {
  console.error("SERVER STARTUP FAILED:");
  console.error(error);
  process.exit(1);
}
};

startServer();
