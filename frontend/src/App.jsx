import { useState } from "react";
import Sidebar from "./components/Sidebar";
import Header from "./components/Header";
import UploadCard from "./components/UploadCard";
import VideoPreview from "./components/VideoPreview";
import AlertCard from "./components/AlertCard";


export default function App() {
const [selectedFile, setSelectedFile] = useState(null);
const [previewURL, setPreviewURL] = useState(null);
const [uploadProgress, setUploadProgress] = useState(0);
const [serverResponse, setServerResponse] = useState(null);

const handleFileSelect = (file) => {
if (!file) return;
setSelectedFile(file);
setPreviewURL(URL.createObjectURL(file));
};


const handleUpload = () => {
if (!selectedFile) return alert("Choisis un fichier d'abord.");


const formData = new FormData();
formData.append("video", selectedFile);


const xhr = new XMLHttpRequest();
xhr.open("POST", "http://localhost:5000/upload");


xhr.upload.onprogress = (e) => {
if (e.lengthComputable) {
const percent = Math.round((e.loaded / e.total) * 100);
setUploadProgress(percent);
}
};

xhr.onload = () => {
try {
const response = JSON.parse(xhr.responseText);
setServerResponse(response);
} catch (err) {
setServerResponse({ error: "Invalid server response" });
}
setUploadProgress(0);
};


xhr.onerror = () => {
setServerResponse({ error: "Upload failed" });
setUploadProgress(0);
};


xhr.send(formData);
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