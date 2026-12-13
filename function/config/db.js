const { Pool } = require("pg");
const dotenv = require("dotenv");
const path = require("path");

// Load .env from function folder
dotenv.config({
    path: path.resolve(__dirname, "../.env")
});
const pool = new Pool({
    host: process.env.DB_HOST,
    port: process.env.DB_PORT,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
});

pool.connect()
    .then(client => {
        console.log("PostgreSQL Connected Successfully");
        client.release();
    })
    .catch(err => {
        console.error("PostgreSQL Connection Failed:", err.message);
    });

module.exports = pool;