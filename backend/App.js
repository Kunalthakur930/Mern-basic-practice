require("dotenv").config();
const PORT = process.env.PORT || 5000;
const express = require("express");
const server = express();
const cors = require("cors");
server.use(cors());
server.use(express.json());
require("./Database/connection");
server.use("/api", require("./Routes/userRoutes"));
server.listen(PORT, () => {
  console.log("Server running at :http://localhost:5000");
});
