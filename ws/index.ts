import express from "express";
import { createServer } from "http";

const PORT = 4000;
const app = express();
const server = createServer(app);

app.get("/health", (_, res) => {
  return res.send("good hai")
})

server.listen(PORT, () => {
  console.log("server is running at ", PORT)
})