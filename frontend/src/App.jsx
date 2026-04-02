import { useState, useEffect } from "react";
import Sidebar from "./components/Sidebar";
import Header from "./components/Header";
import UploadCard from "./components/UploadCard";
import VideoPreview from "./components/VideoPreview";
import AlertCard from "./components/AlertCard";
import { uploadVideoWithProgress, fetchJobStatus, assetUrl } from "./api";

export default function App() {
  const [selectedFile, setSelectedFile] = useState(null);
  const [previewURL, setPreviewURL] = useState(null);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [serverResponse, setServerResponse] = useState(null);
  const [jobId, setJobId] = useState(null);
  const [jobStatus, setJobStatus] = useState(null);

  useEffect(() => {
    return () => {
      if (previewURL) URL.revokeObjectURL(previewURL);
    };
  }, [previewURL]);

  useEffect(() => {
    if (!jobId) return;
    let cancelled = false;
    let timer = null;
    const tick = async () => {
      try {
        const j = await fetchJobStatus(jobId);
        if (cancelled) return;
        setJobStatus(j);
        if (j.status === "done" || j.status === "failed") {
          if (timer) clearInterval(timer);
        }
      } catch {
        if (!cancelled) {
          setJobStatus({ status: "failed", error: "Impossible de récupérer le statut" });
          if (timer) clearInterval(timer);
        }
      }
    };
    timer = setInterval(tick, 1000);
    tick();
    return () => {
      cancelled = true;
      if (timer) clearInterval(timer);
    };
  }, [jobId]);

  const handleFileSelect = (file) => {
    if (!file) return;
    setSelectedFile(file);
    setPreviewURL(URL.createObjectURL(file));
  };

  const handleUpload = async () => {
    if (!selectedFile) return alert("Choisis un fichier d'abord.");
    setServerResponse(null);
    setJobStatus(null);
    setJobId(null);
    try {
      const response = await uploadVideoWithProgress(selectedFile, setUploadProgress);
      setServerResponse(response);
      if (response.jobId) setJobId(response.jobId);
    } catch (err) {
      setServerResponse({ error: err instanceof Error ? err.message : "Erreur inconnue" });
    } finally {
      setUploadProgress(0);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900">
      <div className="max-w-7xl mx-auto grid grid-cols-12 gap-8 py-12 px-6">
        <aside className="col-span-3">
          <Sidebar />
        </aside>

        <main className="col-span-9">
          <Header />

          <div className="mt-6 grid grid-cols-12 gap-6">
            <section className="col-span-7">
              <UploadCard
                onFileSelect={handleFileSelect}
                onUpload={handleUpload}
                uploadProgress={uploadProgress}
                selectedFile={selectedFile}
              />

              {serverResponse && (
                <div className="mt-6">
                  <AlertCard data={serverResponse} />
                </div>
              )}

              {jobStatus && (
                <div className="mt-6 p-4 rounded-lg border bg-white shadow-sm">
                  <h4 className="font-semibold text-gray-800">Traitement vidéo</h4>
                  <p className="text-sm text-gray-600 mt-1">
                    Statut : <span className="font-medium">{jobStatus.status}</span>
                    {typeof jobStatus.progress === "number" && (
                      <> — {jobStatus.progress}%</>
                    )}
                  </p>
                  {jobStatus.error && (
                    <p className="text-sm text-red-600 mt-2">{jobStatus.error}</p>
                  )}
                  {jobStatus.status === "done" && jobStatus.clips?.length > 0 && (
                    <ul className="mt-3 space-y-2 text-sm">
                      {jobStatus.clips.map((c) => (
                        <li key={c.filename}>
                          <a
                            className="text-indigo-600 hover:underline"
                            href={assetUrl(c.path)}
                            target="_blank"
                            rel="noreferrer"
                          >
                            {c.filename}
                          </a>
                          <span className="text-gray-400 ml-2">
                            ({c.start}s – {c.end}s)
                          </span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              )}
            </section>

            <aside className="col-span-5">
              <VideoPreview previewURL={previewURL} />
            </aside>
          </div>
        </main>
      </div>
    </div>
  );
}
