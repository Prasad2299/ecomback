const express = require("express");
const colors = require("colors");
const cors = require("cors");
// const dotenv = require("dotenv").config({ path: "../.env" });//when it is outside my root folder
const dotenv = require("dotenv").config();
const connectDb = require("./config/db");
const authRoutes = require("./routes/authRoutes");
const categoryRoutes = require("./routes/categoryRoutes");
const productRoutes = require("./routes/productRoutes")
const app = express();

app.use(cors());
app.use(express.json());

app.use("/user", authRoutes);
app.use("/category",categoryRoutes)
app.use("/product",productRoutes)

const PORT = process.env.PORT;
connectDb();

app.listen(PORT, () => {
  console.log(`server is running on port no : ${PORT}`.bgBlue);
});
