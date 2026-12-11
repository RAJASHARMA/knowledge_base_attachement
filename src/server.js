require("dotenv").config();

const app = require("./app");
const { connectDB } = require("./config/db");
const PORT = process.env.PORT || 5000;

const startServer = async () => {
  try {
    await connectDB();

    app.listen(PORT, () => {
      console.log(`Serever running on port ${PORT}`);

      const expressListRoutes = require("express-list-routes");
      expressListRoutes(app);
    });
  } catch (error) {
    console.error("Failed to start server: ", error.message);
    process.exit(1);
  }
};

startServer();
