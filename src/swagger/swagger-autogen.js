const path = require("path");
const swaggerAutogen = require("swagger-autogen")({ openapi: "3.0.0" });

const outputFile = path.join(process.cwd(), "openapi.autogen.json");
const endpointsFiles = [path.join(process.cwd(), "src/app.js")];

const doc = {
  info: {
    title: "Knowledge Base API",
    description:
      "Generated with swagger-autogen from the Express application routes.",
    version: "1.0.0",
    contact: {
      name: "Knowledge Base API Support",
    },
  },
  host: "localhost:5000",
  basePath: "/api",
  schemes: ["http"],
  consumes: ["application/json", "multipart/form-data"],
  produces: ["application/json", "application/octet-stream"],
  tags: [
    { name: "Authentication", description: "Authentication endpoints" },
    { name: "Collections", description: "Collection endpoints" },
    { name: "Articles", description: "Article endpoints" },
    { name: "Attachments", description: "Attachment endpoints" },
    { name: "Jobs", description: "Job endpoints" },
  ],
  securityDefinitions: {
    bearerAuth: {
      type: "http",
      scheme: "bearer",
      bearerFormat: "JWT",
    },
  },
};

swaggerAutogen(outputFile, endpointsFiles, doc)
  .then(() => {
    console.log(`Swagger AutoGen specification generated at ${outputFile}`);
  })
  .catch((error) => {
    console.error("Swagger AutoGen failed:", error);
    process.exitCode = 1;
  });
