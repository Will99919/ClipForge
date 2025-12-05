import express from 'express';
import ffmeg from 'fluent-ffmpeg';
import path from "path";

const router = express.Router();

router.post("/", async (req, res) => {
    const { filename } = req.body;

    if (!filename) return res.status(400).json({ message: "Filename is required" });

    const input = path.join("uploads", filename);
    const output = path.join("exports", `clip-${Date.now()}.mp4`);

    ffmeg(input)
    .size("1080x1920") // Format vertical
    .output(output)
    .on("end", () => {
        res.json({ message: "Video exported successfully", file: output });
    })
    .on("error", (err) => {
        res.status(500).json({ error: err.message });
    })
    .run();
});

export default router;