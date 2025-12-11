import React from "react";


export default function VideoPreview({ previewURL }) {
return (
<div className="bg-white border rounded-lg p-4 shadow">
<h3 className="text-sm font-medium text-gray-700 mb-3">Aperçu</h3>
{!previewURL && (
<div className="h-48 flex items-center justify-center rounded-md border border-dashed border-gray-200 text-gray-400">
Pas d'aperçu
</div>
)}


{previewURL && (
<video src={previewURL} controls className="w-full rounded-md" />
)}


<div className="mt-3 text-xs text-gray-500">Preview uses local URL and won’t be uploaded until you click "Générer les clips".</div>
</div>
);
}