import express from "express";
import { createServer } from "http";
import { fileURLToPath } from "url";
import { dirname, join } from "path";
import { Server } from "socket.io";

const PORT = 4000;
const app = express();
const server = createServer(app);
const wss = new Server(server);

const _dirname = dirname(fileURLToPath(import.meta.url));

app.get("/", (_, res) => {
  return res.sendFile(join(_dirname, "index.html"));
  // return res.sendFile(_dirname + "/" + "index.html");
});

wss.on("connection", (ws) => {
  console.log("user connected ", ws.id);

  ws.on("message", (data) => {
    console.log("on message ", data);
    // ws.broadcast.emit("message", data); // for sedning to everyone except present on
    wss.emit("message", data); // for sedning to eveyone
  })

  ws.on("disconnect", (ws) => {
    console.log("user disconnected ", ws);
  });
});

server.listen(PORT, () => {
  console.log("server is running at ", PORT);
});
