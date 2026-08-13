import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import mongoose from "mongoose";
import chatRoutes from "./routes/chat.js";

dotenv.config();

const app = express();

app.use(express.json());
app.use(cors());

app.use("/api", chatRoutes);

const connectDb = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log("Connected To Db");

    app.listen(process.env.PORT, () => {
      console.log(`Server is Listening on ${process.env.PORT}`);
    });
  } catch (err) {
    console.log("Database connection failed");
    console.log(err);
  }
};

connectDb();
