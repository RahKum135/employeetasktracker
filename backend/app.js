const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const routes = require("./routes/taskRoutes");
dotenv.config();

const connectDB = require("./config/db"); 

connectDB();

const app = express();

// Middlewares
app.use(cors({
  origin: ['http://localhost:4200'],
  credentials: true
}));
app.use(express.json());
app.use("/api/tasks",routes);

// Test route
app.get("/", (req, res) => {
  res.send("Backend Running with Keycloak 🚀");
});

// Protected example route (later you will add Keycloak middleware here)
app.get("/api/test", (req, res) => {
  res.json({ message: "This is a protected API (Keycloak will secure it)" });
});

// Start server
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});