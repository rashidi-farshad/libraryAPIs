import pool from "../config/db.js";

export const findUser = async (email, username) => {
  const { rows } = await pool.query(
    "SELECT EXISTS (SELECT 1 FROM users WHERE email = $1 OR username = $2)",
    [email, username],
  );
  return rows[0].exists;
};

export const createUser = async ({ name, username, email, password }) => {
  const { rows } = await pool.query(
    `INSERT INTO users (name, username, email, password) VALUES ($1,$2,$3,$4)
     RETURNING id,name,username,email`,
    [name, username, email, password],
  );
  return rows[0];
};
