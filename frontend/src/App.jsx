import { useState } from "react";

function App() {
  const [selectedFile, setSelectedFile] = useState(null);
  const [serverResponse, setServerResponse] = useState(null);

  const handleFileChange = (event) => {
    setSelectedFile(event.target.files[0]);
  };

  const handleUpload = async () => {
    if (!selectedFile) return alert("Please select a file first.");

    const formData = new FormData();
    formData.append("video", selectedFile);

    const res = await fetch("http://localhost:5000/upload", {
      method: "POST",
      body: formData,
    });

    const data = await res.json();
    setServerResponse(data);
  };

  return (
    <div className="h-screen flex flex-col items-center justify-center gap-6 bg-gray-900 text-white">
      <h1 className="text-3xl font-bold">Test Upload ClipForge</h1>

      <input 
        type="file" 
        accept="video/*" 
        onChange={handleFileChange}
        className="text-white"
      />

      <button 
        onClick={handleUpload}
        className="px-4 py-2 bg-blue-600 rounded-lg hover:bg-blue-700"
      >
        Upload
      </button>

      {serverResponse && (
        <pre className="bg-black/40 p-4 rounded-lg">
          {JSON.stringify(serverResponse, null, 2)}
        </pre>
      )}
    </div>
  );
}

export default App;