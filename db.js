require("dotenv").config();
const mysql = require("mysql2");

const db = mysql.createPool({
  host: process.env.DB_HOST || "localhost",
  user: process.env.DB_USER || "root",
  password: process.env.DB_PASS || "12345",
  database: process.env.DB_NAME || "agro2"
});

db.getConnection((err, conn) => {
  if (err) {
    console.error("MySQL connection failed", err);
    console.warn("Server starting without database connection.");
    return; // Prevent crash due to undefined conn
    // process.exit(1); 
  }
  console.log("MySQL Connected");
  conn.release();
});

module.exports = db;
