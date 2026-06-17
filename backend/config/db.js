const mongoose = require("mongoose");
require("dotenv").config();

const dbConnect = () => {
  mongoose
    .connect(process.env.DATABASE_URL || process.env.MONGODB_URL)
    .then(() => console.log("DB connected successfully"))
    .catch((err) => console.error("DB connection failed:", err && err.message ? err.message : err));
};

module.exports = dbConnect;
