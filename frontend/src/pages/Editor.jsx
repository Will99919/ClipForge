import { useState } from "react";
import UploadArea from "../components/UploadArea";
import Sidebar from "../components/Sidebar";
import { exportVertical, assetUrl } from "../api";

export default function Editor() {
  const [filename, setFilename] = useState(null);
  const [exportedFile, setExportedFile] = useState(null);
  const [exportError, setExportError] = useState(null);

  async function handleExport() {
    setExportError(null);
    setExportedFile(null);
    try {
      const res = await exportVertical(filename);
      if (res.file) setExportedFile(res.file);
    } catch (err) {
      setExportError(err instanceof Error ? err.message : "Export impossible");
    }
  }

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900">
      <div className="max-w-7xl mx-auto grid grid-cols-12 gap-8 py-12 px-6">
        <aside className="col-span-3">
          <Sidebar />
        </aside>
        <main className="col-span-9">
          <h1 className="text-2xl font-semibold text-gray-900">Export vertical</h1>
          <p className="text-sm text-gray-500 mt-1">
            Redimensionne la vidéo au format 9:16 (1080×1920) avec bandes si besoin.
          </p>

          <div className="mt-8 max-w-xl">
            {!filename && <UploadArea onUploaded={setFilename} />}

            {filename && (
              <>
                <p className="text-gray-700">Vidéo : {filename}</p>
                <button
                  type="button"
                  className="mt-4 bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
                  onClick={handleExport}
                >
                  Exporter en vertical (9:16)
                </button>
              </>
            )}

            {exportError && (
              <p className="mt-4 text-sm text-red-600" role="alert">
                {exportError}
              </p>
            )}

            {exportedFile && (
              <a
                className="block mt-4 text-green-700 underline font-medium"
                href={assetUrl(exportedFile)}
                target="_blank"
                rel="noreferrer"
              >
                Télécharger la vidéo exportée
              </a>
            )}
          </div>
        </main>
      </div>
    </div>
  );
}
