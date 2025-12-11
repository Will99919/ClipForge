import ffmpeg from "fluent-ffmpeg";
import path from "path";
import fs from "fs";

const uploadsDir = path.join(process.cwd(), "uploads");
const exportsDir = path.join(process.cwd(), "exports");

// simple store en mémoire des jobs
const jobs = new Map();

// utilitaire pour promisifier ffprobe
function ffprobePromise(filePath) {
  return new Promise((resolve, reject) => {
    ffmpeg.ffprobe(filePath, (err, metadata) => {
      if (err) return reject(err);
      resolve(metadata);
    });
  });
}

// utilitaire pour exécuter une découpe (retourne une Promise)
function cutSegment(inputPath, startSec, durationSec, outPath) {
  return new Promise((resolve, reject) => {
    ffmpeg(inputPath)
      .setStartTime(startSec)
      .setDuration(durationSec)
      .outputOptions("-c", "copy") // fast copy when possible
      .output(outPath)
      .on("end", () => resolve(outPath))
      .on("error", (err) => reject(err))
      .run();
  });
}

export async function createJobForFile(filename) {
  const id = `job_${Date.now()}_${Math.floor(Math.random()*1000)}`;
  const job = {
    id,
    filename,
    status: "queued",
    progress: 0,
    clips: []
  };
  jobs.set(id, job);

  // lancer le traitement asynchrone (ne pas attendre)
  process.nextTick(() => processJob(job).catch(err => {
    console.error("Job processing failed", err);
    const j = jobs.get(id);
    if (j) { j.status = "failed"; j.error = err.message; }
  }));

  return job;
}

export function getJob(jobId) {
  return jobs.get(jobId);
}

async function processJob(job) {
  job.status = "processing";

  const inputPath = path.join(uploadsDir, job.filename);

  // vérifier existence
  if (!fs.existsSync(inputPath)) throw new Error("Input file missing");

  // 1) obtenir la durée via ffprobe
  const meta = await ffprobePromise(inputPath);
  const duration = Math.floor((meta.format && meta.format.duration) || 0);
  job.duration = duration;

  // découpage fixe : 15s
  const chunkLen = 15;
  let totalChunks = Math.ceil(Math.max(duration, 1) / chunkLen);
  if (totalChunks === 0) totalChunks = 1; // safe

  let created = 0;
  for (let i = 0; i < totalChunks; i++) {
    const start = i * chunkLen;
    const dur = (start + chunkLen > duration) ? (duration - start) : chunkLen;
    const outName = `${path.parse(job.filename).name}_clip_${i}.mp4`;
    const outPath = path.join(exportsDir, outName);

    // exécuter la découpe
    await cutSegment(inputPath, start, dur, outPath);

    // enregistrer le clip (métadonnées)
    const clipMeta = {
      filename: outName,
      path: `/exports/${outName}`,
      start,
      end: start + dur
    };
    job.clips.push(clipMeta);

    created++;
    job.progress = Math.round((created / totalChunks) * 100);
  }

  job.status = "done";
  job.progress = 100;
}
