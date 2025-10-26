import path from "path";
import { fileURLToPath } from "url";
import dotenv from "dotenv";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

dotenv.config({
  path: path.join(__dirname, ".env"),
  quiet: true,
});

const config = () => ({
  AM_DB_NAME: process.env.AM_DB_NAME,
  AM_DB_HOST: process.env.AM_DB_HOST,
  AM_DB_UN: process.env.AM_DB_UN,
  AM_DB_PW: process.env.AM_DB_PW,
  AM_DB_PORT: process.env.AM_DB_PORT,

  PORT: process.env.PORT || 5000,
  ACCESS_TOKEN_EXPIRATION: process.env.ACCESS_TOKEN_EXPIRATION || "1d",
  REFRESH_TOKEN_EXPIRATION: process.env.REFRESH_TOKEN_EXPIRATION || "7d",

  JWT_SECRET: process.env.JWT_SECRET,
  JWT_EXPIRATION: process.env.JWT_EXPIRATION,
});

export default config;
