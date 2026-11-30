import pool from "./config/db.js";
import app from "./app.js";
import env from "./config/envConfigs.js";

const startServer = async () => {
  try {
    await pool.query("SELECT 1");
    console.log("Database connected successfully");
    app.listen(env.port, () => console.log(`server run on port ${env.port}`));
  } catch (error) {
    console.error("Database connection failed", error);
    process.exit(1);
  }
};

startServer();
