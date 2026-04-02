import { useState } from "react";
import { uploadVideo } from "../api";

export default function UploadArea({ onUploaded }) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  async function handleFile(e) {
    const file = e.target.files?.[0];
    if (!file) return;

    setLoading(true);
    setError(null);

    try {
      const res = await uploadVideo(file);
      if (!res.filename) {
        setError(res.error || "Réponse serveur inattendue");
        return;
      }
      onUploaded(res.filename);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Échec de l’upload");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="border-dashed border-2 p-10 text-center rounded-lg">
      <input type="file" accept="video/*" onChange={handleFile} disabled={loading} />

      {loading && <p className="mt-4 text-gray-600">Envoi en cours…</p>}
      {error && (
        <p className="mt-4 text-sm text-red-600" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}
