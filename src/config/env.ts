import * as dotenv from "dotenv";
dotenv.config();

const isDev=process.env.NODE_ENV =="development";

export const env={
     port:process.env.PORT || 3001,
     nodeEnv:process.env.NODE_ENV || "development",

     appUrl:isDev ? "http://localhost:3000" :process.env.APP_URL,

     postgres:{
        host:process.env.POSTGRES_HOST ||"localhost",
        port:process.env.POSTGRES_PORT ? parseInt(process.env.POSTGRES_PORT):5432,
        username:process.env.POSTGRES_USER,
        password:process.env.POSTGRES_PASSWORD,
        database:process.env.POSTGRES_DB,
     },

      jwt: {
      secret: process.env.JWT_SECRET!,
      refreshSecret: process.env.JWT_REFRESH_SECRET!,
      expiresIn: process.env.JWT_EXPIRES_IN ?? "1h",
      refreshExpiresIn: process.env.REFRESH_TOKEN_EXPIRES_IN ?? "7d",
    },
      
     cookie: {
      secret: process.env.COOKIE_SECRET!,
      maxAge: Number(process.env.COOKIE_MAX_AGE) || 604800000,
    },

    email: {
    user: process.env.EMAIL_USER!,
    pass: process.env.EMAIL_PASS!,
    from: process.env.FROM_EMAIL!,
  },

     cors: {
     origins: (() => {
      const raw = process.env.CORS_ORIGINS
        ? process.env.CORS_ORIGINS.split(",").map(o => o.trim())
        : [];

      if (isDev) {
        if (!raw.includes("http://localhost:3000")) {
          raw.push("http://localhost:3000");
        }
        return raw;
      }

      return raw.filter(o => o !== "http://localhost:3000");
    })(),
    },

}