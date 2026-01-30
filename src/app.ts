import { env } from "./config/env";
import { AppDataSource } from "./database/connection";
import router from "./api";
import cors from "cors";
import express from 'express'
import cookieParser from "cookie-parser";


const app=express();


const allowedOrigins=env.cors.origins;


app.use(
  cors({
    origin: (origin, callback) => {
      if (!origin || allowedOrigins.includes(origin)) {
        return callback(null, true);
      }
      return callback(new Error("Not allowed by CORS: " + origin));
    },
    credentials: true,
  })
);


app.use(express.json());
app.use(cookieParser(env.cookie.secret));
app.use((req, _res, next) => {
  console.log("🌍 GLOBAL:", req.method, req.url);
  next();
});

//API

app.use("/api/v1",router);

//health
app.get("/health", (_req, res) => res.json({ success: true, msg: "OK" }));


async function bootstrap(){

     try {
    
    await AppDataSource.initialize();
    console.log("Data Source has been initialized!");
    console.log("origin",allowedOrigins)

    const port = env.port || 3000;
    app.listen(port, () => {
      console.log(`Server is running on port ${port}`);
    });
  } catch (err) {
    console.error("Failed to start server:", err);
    process.exit(1);
  }
}

export const startServer=bootstrap();
export default app;