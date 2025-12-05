import { useState } from "react";
import { uploadVideo } from "../api";

export default function UploadArea({ onUploaded }) {
  const [loading, setLoading] = useState(false);

  async function handleFile(e) {
    const file = e.target.files[0];
    if (!file) return;

    setLoading(true);

    const res = await uploadVideo(file);
    onUploaded(res.filename);
    setLoading(false);
  }

  return (
    <div className="border-dashed border-2 p-10 text-center rounded-lg">
      <input type="file" accept="video/*" onChange={handleFile} />

      {loading && <p>Uploading...</p>}
    </div>
  );
}
