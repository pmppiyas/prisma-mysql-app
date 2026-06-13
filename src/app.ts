import express, { Express } from "express";
import { Server } from "http";
import compression from 'compression';
import cookieParser from 'cookie-parser';

const app: Express = express();
let server: Server | undefined;

app.use(cookieParser());
app.use(express.json());
app.use(compression());


app.get("/", (req, res) => {
  res.send("Welcome to MySql Server!")
})


app.use((req, res, next) => {
  res.status(404).json({
    success: false,
    message: 'Route Not Found',
  });
});





async function gracefulShutdown(signal: string) {
  console.warn(`🔄 Received ${signal}, shutting down gracefully...`);

  if (server) {
    server.close(async () => {
      console.log('✅ HTTP server closed.');

      try {
        console.log('Server shutdown complete.');
      } catch (error) {
        console.error('❌ Error during shutdown:', error);
      }

      process.exit(0);
    });
  } else {
    process.exit(0);
  }
}


function handleProcessEvents() {
  process.on('SIGTERM', () => gracefulShutdown('SIGTERM'));
  process.on('SIGINT', () => gracefulShutdown('SIGINT'));

  process.on('uncaughtException', (error) => {
    console.error('💥 Uncaught Exception:', error);
    gracefulShutdown('uncaughtException');
  });

  process.on('unhandledRejection', (reason) => {
    console.error('💥 Unhandled Rejection:', reason);
    gracefulShutdown('unhandledRejection');
  });
}

export default app;
