import express from "express";
import multer from "multer";
import path from "path";
import { createJobForFile } from "../services/processor.js";

const router = express.Router();

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, path.join(process.cwd(), "uploads")),
  filename: (req, file, cb) => {
    const name = `${Date.now()}${path.extname(file.originalname)}`;
    cb(null, name);
  }
});

const upload = multer({ storage, limits: { fileSize: 2_000_000_000 } }); // 2GB max

router.post("/", upload.single("video"), async (req, res) => {
  if (!req.file) return res.status(400).json({ error: "No file uploaded" });

  try {
    const job = await createJobForFile(req.file.filename);
    // retourne l'id du job et le nom du fichier pour le front
    res.json({ message: "Upload received", jobId: job.id, filename: req.file.filename });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
});

export default router;
