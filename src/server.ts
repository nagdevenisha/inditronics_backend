import { startServer } from "./app";

startServer.catch((err)=>{
    console.error("Error starting server:", err);
})