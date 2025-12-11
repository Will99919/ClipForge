import React from "react";


export default function Sidebar() {
return (
<div className="sticky top-8 bg-white border rounded-lg p-4 shadow-sm">
<div className="flex items-center gap-3 mb-6">
<div className="w-10 h-10 rounded-md bg-gradient-to-br from-indigo-600 to-indigo-400 flex items-center justify-center text-white font-bold">CF</div>
<div>
<h3 className="text-lg font-semibold">ClipForge</h3>
<p className="text-sm text-gray-500">Creator toolkit</p>
</div>
</div>


<nav className="space-y-1">
<a href="#" className="block px-3 py-2 rounded-md bg-indigo-50 text-indigo-600 font-medium">Upload</a>
<a href="#" className="block px-3 py-2 rounded-md hover:bg-gray-50">Projects</a>
<a href="#" className="block px-3 py-2 rounded-md hover:bg-gray-50">Exports</a>
<a href="#" className="block px-3 py-2 rounded-md hover:bg-gray-50">Settings</a>
</nav>


<div className="mt-6 pt-4 border-t text-sm text-gray-500">
<p>Need help?</p>
<a className="text-indigo-600 hover:underline" href="#">Docs</a>
</div>
</div>
);
}