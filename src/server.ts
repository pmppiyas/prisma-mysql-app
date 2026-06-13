import dotenv from "dotenv";
dotenv.config();
import http, { Server } from "http";
import app from './app';

let server: Server | null = null;


async function startServer() {
  try {
    server = http.createServer(app);

    server.listen(process.env.PORT, () => {
      console.log(`🚀 Server is running on port ${process.env.PORT}`);
    })

  } catch (error) {
    console.error('❌ Error during server startup:', error);
    process.exit(1);
  }
}


startServer()
