import { useState } from "react";
import { NavLink } from "react-router-dom";
import { Menu, X, LogOut } from "lucide-react";

export default function SideMenu({ darkMode, toggleDarkMode }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="flex">
      {/* Botón de mostrar/ocultar menú */}
      <button
        className="fixed top-4 left-4 z-50 zindImp2 p-2 bg-blue-900 text-white rounded-md"
        onClick={() => setIsOpen(!isOpen)}
      >
        {isOpen ? <X size={24} /> : <Menu size={24} />}
      </button>

      {/* Botón de modo oscuro flotante */}
      <button
        onClick={toggleDarkMode}
        className="fixed top-4 right-4 z-50 zindImp2 p-2 bg-gray-700 dark:bg-yellow-500 text-white dark:text-gray-900 rounded-md hover:bg-gray-600 dark:hover:bg-yellow-400 transition-colors"
        title={darkMode ? 'Modo Claro' : 'Modo Oscuro'}
      >
        {darkMode ? (
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/></svg>
        ) : (
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>
        )}
      </button>

      {/* Menú lateral */}
      <div
        className={`fixed zindImp left-0 top-0 h-full ${darkMode ? 'bg-gray-900' : 'bg-gray-800'} text-white w-64 p-5 flex flex-col justify-between transition-transform duration-300 ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        {/* Links */}
        <nav className="flex flex-col space-y-4 mt-10">
          <NavLink
            to="/ejecutivos"
            end
            onClick={() => setIsOpen(false)}
            className={({ isActive }) =>
              `p-2 rounded hover:bg-gray-700 ${isActive ? "bg-gray-700" : ""}`
            }
          >
            Ejecutivos
          </NavLink>

          <NavLink
            to="/general"
            onClick={() => setIsOpen(false)}
            className={({ isActive }) =>
              `p-2 rounded hover:bg-gray-700 ${isActive ? "bg-gray-700" : ""}`
            }
          >
            General
          </NavLink>
        </nav>

        {/* Botón de Logout */}
        <a href="/logout" className="flex items-center justify-center gap-2 p-2 rounded bg-red-600 hover:bg-red-700 text-center">
          <LogOut size={20} />
          Cerrar Sesión
        </a>
      </div>
    </div>
  );
}
