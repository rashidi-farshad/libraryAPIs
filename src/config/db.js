import PG from "pg";
import env from "./envConfigs.js";
const { Pool } = PG;

const pool = new Pool(env.db);

pool.on("error", (err) => {
  console.error("Unexpected database error:", err);
});

export default pool;
