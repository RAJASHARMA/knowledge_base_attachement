const express = require("express");
const cors = require("cors");

const authRoutes = require("./routes/authRoutes");
const collectionRoutes = require("./routes/collectionRoutes");
// import collectionRoutes from "./routes/collectionRoutes";
const app = express();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get("/", (req, res) => {
  res.json({
    message: "Knowlegde Base API is running!",
  });
});

app.use("/api/auth", authRoutes);
app.use("/api/collections", collectionRoutes);

module.exports = app;
