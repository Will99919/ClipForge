import React from "react";


export default function Header() {
return (
<header className="flex items-center justify-between">
<div>
<h2 className="text-2xl font-semibold">Upload</h2>
<p className="text-sm text-gray-500">Génère des clips courts à partir de longues vidéos</p>
</div>


<div className="flex items-center gap-4">
<div className="hidden sm:block">
<input
placeholder="Rechercher..."
className="px-3 py-2 border rounded-md w-64 text-sm"
/>
</div>
<div className="flex items-center gap-3">
<button className="px-3 py-2 bg-white border rounded-md text-sm">Upgrade</button>
<div className="w-9 h-9 rounded-full bg-gray-200 flex items-center justify-center text-sm">LD</div>
</div>
</div>
</header>
);
}