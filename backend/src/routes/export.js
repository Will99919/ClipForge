import express from "express";
import path from "path";
import fs from "fs";
import ffmpeg from "fluent-ffmpeg";

const router = express.Router();

const uploadsDir = path.join(process.cwd(), "uploads");
const exportsDir = path.join(process.cwd(), "exports");

function exportVerticalToFile(inputPath, outputPath) {
  return new Promise((resolve, reject) => {
    ffmpeg(inputPath)
      .outputOptions([
        "-vf",
        "scale=1080:1920:force_original_aspect_ratio=decrease,pad=1080:1920:(ow-iw)/2:(oh-ih)/2:black",
        "-c:v",
        "libx264",
        "-preset",
        "fast",
        "-crf",
        "23",
        "-c:a",
        "aac",
        "-b:a",
        "128k",
      ])
      .output(outputPath)
      .on("end", () => resolve())
      .on("error", (err) => reject(err))
      .run();
  });
}

router.post("/", async (req, res) => {
  const { filename } = req.body || {};
  if (!filename || typeof filename !== "string") {
    return res.status(400).json({ error: "filename required" });
  }

  const safeName = path.basename(filename);
  const inputPath = path.join(uploadsDir, safeName);

  if (!fs.existsSync(inputPath)) {
    return res.status(404).json({ error: "File not found" });
  }

  const base = path.parse(safeName).name;
  const outName = `vertical_${base}.mp4`;
  const outputPath = path.join(exportsDir, outName);

  try {
    await exportVerticalToFile(inputPath, outputPath);
    res.json({ file: `exports/${outName}` });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message || "Export failed" });
  }
});

export default router;
