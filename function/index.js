const express = require("express");
const pool = require("./config/db");
require("dotenv").config();
const app = express();

app.use(express.json());

app.get("/users", async (req, res) => {
    try {
        const result = await pool.query("SELECT * FROM users");

        res.json({
            success: true,
            data: result.rows
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
});

app.listen(5000, () => {
    console.log("Server running on port 5000");
});