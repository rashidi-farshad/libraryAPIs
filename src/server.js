import env from "./config/envConfigs.js";
import pool from "./config/db.js";
import app from "./app.js";

const startServer = async () => {
  try {
    await pool.query("SELECT 1");
    console.log("Database connected successfully");
    app.listen(env.port, () => console.log(`server run on port ${env.port}`));
  } catch (err) {
    console.error("Database connection failed:", err.message);
    process.exit(1);
  }
};
startServer();
