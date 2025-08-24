const express = require("express");
const mongoose = require("mongoose");
const dotenv = require("dotenv");
const userRoute = require("./routes/userRoute.js")
const cors = require("cors")

dotenv.config();
const app = express();
app.use(express.json())
app.use(cors())

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log("Connected To DB");
    app.listen(process.env.PORT || 8000, (err) => {
      if (err) console.log(err);
      console.log("Server Connected");
    });
  })
  .catch((err) => {
    console.log(err);
  });

app.use(userRoute)
