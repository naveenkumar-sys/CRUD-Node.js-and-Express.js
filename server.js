import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import router from "./Routers/routers.js";

//dotenv configure

dotenv.config();

//initialization
const app = express();

//default middleware
app.use(express.json());

//core middleware
app.use(cors());

//default router
app.get("/", (req, res) => {
  res.status(200).send("Welcome to backend");
});

//custom router
app.use("/api/recipes",router)

//getting env port
const port = process.env.PORT || 5000;

//start the server

app.listen(port, () => {
  console.log(`The server is running on port ${port}`);
});
