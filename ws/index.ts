import express from "express";
import { createServer } from "http";
import { fileURLToPath } from "url";
import { dirname, join } from "path";

const PORT = 4000;
const app = express();
const server = createServer(app);

const _dirname = dirname(fileURLToPath(import.meta.url));

app.get("/", (_, res) => {
  return res.sendFile(join(_dirname, "index.html"));
  // return res.sendFile(_dirname + "/" + "index.html");
});

server.listen(PORT, () => {
  console.log("server is running at ", PORT);
});
