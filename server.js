import express from "express";
import userRouter from './routes/user.route.js'
import connectDB from "./config/db.js";
import cors from 'cors'

// body parse karne ke liye
const app = express();
app.use(express.json());
app.use(cors());
connectDB()

app.get("/", (req, res) => {
  res.send("my 1 api is running");
});

app.use("/api/v1/user",userRouter)

app.listen(3000, () => {
  console.log("server is running");
});