// server.mjs
import { createServer } from "node:http";

const callback = (_, res) => {
  res.writeHead(200, { "Content-Type": "text/plain" });
  res.end("Hello World!\n");
};
const server = createServer(callback);

// starts a simple http server locally on port 3000
server.listen(3000, "127.0.0.1", () => {
  console.log("Server is running on 127.0.0.1:3000!!! >:)");
});

// run with `node server.mjs`
