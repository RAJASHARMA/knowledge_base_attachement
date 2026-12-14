const express = require("express");
const cors = require("cors");
const fs = require("fs");
const path = require("path");

const authRoutes = require("./routes/authRoutes");
const collectionRoutes = require("./routes/collectionRoutes");
const articleRoutes = require("./routes/articleRoutes");
const articleJobRoutes = require("./routes/articleJobRoutes");
const attachmentRoutes = require("./routes/attachmentRoutes");
const swaggerUi = require("swagger-ui-express");

const swaggerSpecPath = path.join(process.cwd(), "openapi.autogen.json");
const swaggerSpec = fs.existsSync(swaggerSpecPath)
  ? JSON.parse(fs.readFileSync(swaggerSpecPath, "utf8"))
  : {
      openapi: "3.0.0",
      info: { title: "Knowledge Base API", version: "1.0.0" },
      paths: {},
    };

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get("/api-docs.json", (_req, res) => {
  res.json(swaggerSpec);
});
app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));

app.get("/", (_req, res) => {
  res.json({
    message: "Knowlegde Base API is running!",
  });
});

app.use("/api/auth", authRoutes);
app.use("/api/collections", collectionRoutes);
app.use("/api", articleRoutes);
app.use("/api", articleJobRoutes);
app.use("/api", attachmentRoutes);

module.exports = app;
