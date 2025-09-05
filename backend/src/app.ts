import express from "express";
import cors from "cors";
import adRoutes from "./routes/adRoutes.ts";

const app = express();
app.use(cors());
app.use(express.json());

// Test route
app.get("/ping", (_req, res) => {
  console.log("Ping route hit!");
  res.send("pong");
});

app.use("/api/ads", adRoutes);

export default app;
