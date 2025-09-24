import express from "express";
import dotenv from "dotenv";
import connectToDB from "./config/db.js";
import urlRouter from "./routes/new.js";
import { redirectToUrl } from "./controllers/ShortUrl.js";
import cors from "cors";

dotenv.config();

const app = express();
const port = process.env.PORT || 4000;

app.use(express.json());


// CORS: reflect requesting origin and handle preflight globally
app.use(cors({ origin: true }));
app.use((req, res, next) => {
  res.header("Access-Control-Allow-Origin", req.headers.origin || "*");
  res.header("Vary", "Origin");
  res.header("Access-Control-Allow-Methods", "GET,POST,PUT,DELETE,OPTIONS");
  res.header("Access-Control-Allow-Headers", "Content-Type, Authorization");
  if (req.method === "OPTIONS") return res.sendStatus(204);
  next();
});

app.use("/api/url", urlRouter);
app.get("/:shortId", redirectToUrl);

connectToDB();

app.listen(port, () =>
  console.log(`Server running on port ${port}`)
);
