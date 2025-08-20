const mongoose = require("mongoose");
const colors = require("colors");

const connectDb = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGO_URL);
    console.log(
      `succesfully connected to mongodb server : ${conn.connection.host}`.blue
    );
  } catch (error) {
    console.log("error while connecting to mongodb server!".red, error.red);
  }
};

module.exports = connectDb;
