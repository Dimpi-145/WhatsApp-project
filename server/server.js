import createApp from "./app.js";
import env from "./src/config/env.js";
import http from "node:http";
import { Server } from "socket.io";
import logger from "./src/config/logger.js";
import { connectDB } from "./src/database/mongodb.js";
import initSocket from "./src/socket/socket.js";

const app = createApp();
const httpServer = http.createServer(app);
const io = new Server(httpServer,{
    cors:{
        origin: env.CORS_ORIGIN.split(",").map((origin)=>origin.trim()),
        methods:["GET", "POST"],
        credentials: true
    }
});

initSocket(io)

const startServer = async () => {
  try {
    await connectDB();
    httpServer.listen(env.PORT, () => {
      logger.info({ port: env.PORT }, "server running");
    });
  } catch (err) {
    logger.error({ err }, "error while running server");
    process.exit(1);
  }
};

startServer();
