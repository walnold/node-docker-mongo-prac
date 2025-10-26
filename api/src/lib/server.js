import express from "express";
import config from "./config.js";

export const startServer = () => {
  const httpServer = express();
  const port = config.port;

  console.log("port: ", port);

  try {
    httpServer.listen(port, () => {
      console.log(`Test port  running on  port ${port}`);
    });
  } catch (err) {
    throw new Error(err);
  }
};
