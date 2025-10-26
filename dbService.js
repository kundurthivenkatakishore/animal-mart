import environmentVariables from "../environment/env.js";
import mysql from "mysql2/promise";

var connectionPool;

const getDbPool = async () => {
  let { AM_DB_HOST, AM_DB_NAME, AM_DB_UN, AM_DB_PW, AM_DB_PORT } =
    environmentVariables();
  if (!connectionPool) {
    console.log("new connection pool is created");
    connectionPool = mysql.createPool({
      host: AM_DB_HOST,
      database: AM_DB_NAME,
      user: AM_DB_UN,
      password: AM_DB_PW,
      port: AM_DB_PORT,
      ssl: {
        rejectUnauthorized: false,
      },

      waitForConnections: true,
      connectionLimit: 20,
      queueLimit: 0,
      idleTimeout: 30000,
      connectTimeout: 100000,
      timezone: "Z",
    });
    connectionPool.on("error", (err) =>
      console.error("Error in connection pool:", err)
    );
    connectionPool.on("connection", () =>
      console.log("Connection established")
    );
  }
  return connectionPool;
};

export default getDbPool;
