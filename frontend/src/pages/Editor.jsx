import { useState } from "react";
import UploadArea from "../components/UploadArea";
import { exportVertical } from "../api";

export default function Editor() {
  const [filename, setFilename] = useState(null);
  const [exportedFile, setExportedFile] = useState(null);

  async function handleExport() {
    const res = await exportVertical(filename);
    setExportedFile(res.file);
  }

  return (
    <div className="p-10">
      {!filename && <UploadArea onUploaded={setFilename} />}

      {filename && (
        <>
          <p>Video uploaded: {filename}</p>
          <button 
            className="mt-4 bg-blue-600 text-white px-4 py-2 rounded"
            onClick={handleExport}
          >
            Export to vertical
          </button>
        </>
      )}

      {exportedFile && (
        <a 
          className="block mt-4 text-green-600 underline"
          href={`http://localhost:5000/${exportedFile}`}
          target="_blank"
        >
          Download exported clip
        </a>
      )}
    </div>
  );
}
