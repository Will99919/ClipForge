import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import path from "path";
import fs from "fs";
import uploadRoute from "./routes/upload.js";
import statusRoute from "./routes/status.js";
import exportRoute from "./routes/export.js";

dotenv.config();

const uploadsDir = path.join(process.cwd(), "uploads");
const exportsDir = path.join(process.cwd(), "exports");
for (const dir of [uploadsDir, exportsDir]) {
  fs.mkdirSync(dir, { recursive: true });
}

const app = express();
app.use(cors());
app.use(express.json());

// routes
app.use("/upload", uploadRoute);
app.use("/status", statusRoute);
app.use("/export", exportRoute);

// servir les exports statiques
app.use("/exports", express.static(path.join(process.cwd(), "exports")));

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Backend running on http://localhost:${PORT}`));
