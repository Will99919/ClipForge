const API_URL = "http://localhost:5000";

export async function uploadVideo(file) {
  const formData = new FormData();
  formData.append("video", file);

  const res = await fetch(`${API_URL}/upload`, {
    method: "POST",
    body: formData
  });

  return res.json();
}

export async function exportVertical(filename) {
  const res = await fetch(`${API_URL}/export`, {
    method: "POST",
    headers: {"Content-Type": "application/json"},
    body: JSON.stringify({ filename })
  });

  return res.json();
}
