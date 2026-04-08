const express = require("express");
const cors = require("cors");
require("dotenv").config();
const { connectDB } = require("./db");

const laureatesRouter = require("./routes/laureates");
const statsRouter = require("./routes/stats");

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

app.use("/api/laureates", laureatesRouter);
app.use("/api/stats", statsRouter);

connectDB().then(() => {
  app.listen(PORT, () => {
    console.log(`Serwer działa na porcie ${PORT}`);
  });
});
