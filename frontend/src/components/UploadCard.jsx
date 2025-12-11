import React, { useRef } from "react";


export default function UploadCard({ onFileSelect, onUpload, uploadProgress, selectedFile }) {
const dropRef = useRef(null);


const handleDrop = (e) => {
e.preventDefault();
e.stopPropagation();
const file = e.dataTransfer.files[0];
if (file) onFileSelect(file);
dropRef.current.classList.remove("ring-2", "ring-indigo-300");
};


const handleDragOver = (e) => {
e.preventDefault();
dropRef.current.classList.add("ring-2", "ring-indigo-300");
};


const handleDragLeave = () => {
dropRef.current.classList.remove("ring-2", "ring-indigo-300");
};


return (
<div className="bg-white border rounded-lg p-6 shadow">
<div
ref={dropRef}
onDrop={handleDrop}
onDragOver={handleDragOver}
onDragLeave={handleDragLeave}
onClick={() => document.getElementById("file-input").click()}
className="border-2 border-dashed border-gray-200 rounded-lg p-8 text-center cursor-pointer hover:border-indigo-300 transition"
>
<input id="file-input" type="file" accept="video/*" className="hidden" onChange={(e) => onFileSelect(e.target.files[0])} />


<div className="text-gray-700">
<p className="text-lg font-medium">Glisse-dépose ta vidéo ou clique pour sélectionner</p>
<p className="text-sm mt-2">Formats supportés: MP4, MOV, MKV · Taille max: 1GB (local)</p>
</div>
</div>


<div className="mt-4 flex items-center justify-between gap-4">
<div className="flex-1">
<p className="text-sm text-gray-600">Fichier sélectionné</p>
<p className="text-sm font-medium text-gray-800 truncate">{selectedFile ? selectedFile.name : "Aucun fichier"}</p>
</div>


<button
onClick={onUpload}
className="px-4 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700 disabled:opacity-50"
disabled={!selectedFile}
>
Générer les clips
</button>
</div>


{uploadProgress > 0 && (
<div className="mt-4">
<div className="w-full bg-gray-100 rounded-full h-3">
<div className="h-3 rounded-full bg-indigo-600 transition-all" style={{ width: `${uploadProgress}%` }}></div>
</div>
<p className="text-xs text-gray-500 mt-1">Uploading: {uploadProgress}%</p>
</div>
)}


<div className="mt-4 text-xs text-gray-500">Tip: start with short clips to test faster.</div>
</div>
);
}