const express = require("express");
const pool = require("./config/db");
const cors = require("cors");

require("dotenv").config();
const app = express();
app.use(express.json());
app.use(cors({
    origin: "http://localhost:5173",
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE"],
    credentials: true
}));
const agentRouters=require("./router/agentRoutes")

app.use("/api/v1/",agentRouters)

app.listen(5000, () => {
    console.log("Server running on port 5000");
});