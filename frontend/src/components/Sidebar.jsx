import { NavLink } from "react-router-dom";

const linkClass = ({ isActive }) =>
  `block px-3 py-2 rounded-md ${
    isActive ? "bg-indigo-50 text-indigo-600 font-medium" : "hover:bg-gray-50 text-gray-700"
  }`;

export default function Sidebar() {
  return (
    <div className="sticky top-8 bg-white border rounded-lg p-4 shadow-sm">
      <div className="flex items-center gap-3 mb-6">
        <div className="w-10 h-10 rounded-md bg-gradient-to-br from-indigo-600 to-indigo-400 flex items-center justify-center text-white font-bold">
          CF
        </div>
        <div>
          <h3 className="text-lg font-semibold">ClipForge</h3>
          <p className="text-sm text-gray-500">Creator toolkit</p>
        </div>
      </div>

      <nav className="space-y-1">
        <NavLink to="/" end className={linkClass}>
          Upload & clips
        </NavLink>
        <NavLink to="/editor" className={linkClass}>
          Export vertical
        </NavLink>
        <span className="block px-3 py-2 rounded-md text-gray-400 cursor-not-allowed">Projets</span>
        <span className="block px-3 py-2 rounded-md text-gray-400 cursor-not-allowed">Réglages</span>
      </nav>

      <div className="mt-6 pt-4 border-t text-sm text-gray-500">
        <p>Besoin d&apos;aide ?</p>
        <span className="text-indigo-600">Docs (bientôt)</span>
      </div>
    </div>
  );
}
