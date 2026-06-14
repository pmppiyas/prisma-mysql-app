import express, { Express } from "express";
import compression from 'compression';
import cookieParser from 'cookie-parser';
import router from './app/routes/routes';

const app: Express = express();

app.use(cookieParser());
app.use(express.json());
app.use(compression());
app.use(express.urlencoded({ extended: true }));

app.get("/", (req, res) => {
  res.send("Welcome to MySql Server!")
})

app.use("/api/v1", router)

app.use((req, res, next) => {
  res.status(404).json({
    success: false,
    message: 'Route Not Found',
  });
});

export default app;
