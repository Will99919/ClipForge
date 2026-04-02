export const API_URL = (import.meta.env.VITE_API_URL || "http://localhost:5000").replace(
  /\/$/,
  ""
);

export function assetUrl(relativePath) {
  const p = relativePath.startsWith("/") ? relativePath : `/${relativePath}`;
  return `${API_URL}${p}`;
}

export async function uploadVideo(file) {
  const formData = new FormData();
  formData.append("video", file);

  const res = await fetch(`${API_URL}/upload`, {
    method: "POST",
    body: formData,
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.error || `Upload failed (${res.status})`);
  return data;
}

export function uploadVideoWithProgress(file, onProgress) {
  return new Promise((resolve, reject) => {
    const formData = new FormData();
    formData.append("video", file);
    const xhr = new XMLHttpRequest();
    xhr.open("POST", `${API_URL}/upload`);
    xhr.upload.onprogress = (e) => {
      if (e.lengthComputable) {
        onProgress(Math.round((e.loaded / e.total) * 100));
      }
    };
    xhr.onload = () => {
      try {
        const response = JSON.parse(xhr.responseText);
        if (xhr.status < 200 || xhr.status >= 300) {
          reject(new Error(response.error || `Upload failed (${xhr.status})`));
          return;
        }
        resolve(response);
      } catch {
        reject(new Error("Réponse serveur invalide"));
      }
    };
    xhr.onerror = () => reject(new Error("Échec de l’upload"));
    xhr.send(formData);
  });
}

export async function fetchJobStatus(jobId) {
  const res = await fetch(`${API_URL}/status/${jobId}`);
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.error || `Status ${res.status}`);
  return data;
}

export async function exportVertical(filename) {
  const res = await fetch(`${API_URL}/export`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ filename }),
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.error || `Export failed (${res.status})`);
  return data;
}
