import "dotenv/config";

const required = ["DB_URI"];

for (const key of required) {
  if (!process.env[key]) {
    throw new Error(`Missing env variable: ${key}`);
  }
}

const env = {
  dbUri: process.env.DB_URI,
  port: Number(process.env.PORT) || 3000,
};

export default env;
