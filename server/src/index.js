import "dotenv/config";
import express from "express";
import mongoose from "mongoose";
import cookieParser from "cookie-parser";
import cors from "cors";
import helmet from "helmet";
import rateLimit from "express-rate-limit";
import "express-async-errors";
import auth from "./routes/auth.js";
import invoices from "./routes/invoices.js";
import account from "./routes/account.js";
import { protect } from "./middleware/auth.js";
import { error, notFound } from "./middleware/error.js";
if (!process.env.JWT_SECRET || !process.env.MONGODB_URI)
  throw Error("MONGODB_URI and JWT_SECRET are required");
const app = express();
app.set("trust proxy", 1);
app.use(helmet());
app.use(cors({ origin: process.env.CLIENT_URL, credentials: true }));
app.use(express.json({ limit: "200kb" }));
app.use(cookieParser());
app.use("/api", rateLimit({ windowMs: 15 * 60 * 1000, max: 300 }));
app.get("/health", (_, res) => res.json({ ok: true }));
app.use("/api/auth", auth);
app.use("/api/invoices", protect, invoices);
app.use("/api/account", protect, account);
app.use(notFound);
app.use(error);
mongoose
  .connect(process.env.MONGODB_URI)
  .then(() => app.listen(process.env.APP_PORT || process.env.PORT || 5000, "0.0.0.0"));
