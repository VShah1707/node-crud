import mongoose from "mongoose";
import dotenv from "dotenv";
import express from "express";
import connectDB from "./db/index.js";
import userRoute from "./routes/user.routes.js";
const app = express();

dotenv.config({
  path: "./.env",
});

// Middleware to parse incoming request body
app.use(express.json());

app.use("/api/user", userRoute);

connectDB()
  .then(
    app.listen(process.env.PORT, (req, res) => {
      console.log("App is running on", process.env.PORT);
    }),
  )
  .catch((err) => {
    console.log(err, "Something went wrong");
    process.exit();
  });

export default app;
