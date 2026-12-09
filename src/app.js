const express = require("express");
const cors = require("cors");

const authRoutes = require("./routes/authRoutes");
const collectionRoutes = require("./routes/collectionRoutes");
const articleRoutes = require("./routes/articleRoutes");
const attachmentRoutes = require("./routes/attachmentRoutes");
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
app.use("/api", articleRoutes);
app.use("/api", attachmentRoutes);

module.exports = app;
