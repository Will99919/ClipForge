import React from "react";


export default function AlertCard({ data }) {
const isError = data && data.error;


return (
<div className={`p-4 rounded-lg border ${isError ? 'bg-red-50 border-red-200 text-red-700' : 'bg-green-50 border-green-200 text-green-700'}`}>
<h4 className="font-semibold">{isError ? 'Erreur' : 'Succès'}</h4>
<pre className="mt-2 text-xs overflow-auto max-h-40">{JSON.stringify(data, null, 2)}</pre>
</div>
);
}