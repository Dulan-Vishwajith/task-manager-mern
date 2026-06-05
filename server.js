const express = require("express");
const dotenv = require("dotenv");
const connectDB = require("./config/db");
const User = require("./models/User");

dotenv.config();

connectDB();

const app = express();

const PORT = process.env.PORT || 5000;

app.get("/", async (req, res) => {

  const user = await User.create({
    name: "User",
    email: "user@gmail.com",
    password: "123456"
  });

  res.json(user);

});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});