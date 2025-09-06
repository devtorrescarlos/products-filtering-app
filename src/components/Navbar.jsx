import { Link, NavLink } from "react-router-dom";

export default function Navbar() {
  return (
    <header className="p-4 bg-gray-100 shadow-sm border-b-1 border-gray-200">
      <nav className="flex justify-between items-center">
        <p className="text-2xl font-bold text-gray-900">TiendaPro</p>
        <div className="flex gap-4 text-lg ">
          <Link
            className="text-gray-500 hover:text-gray-900 transition-colors duration-300"
            to="/"
          >
            Inicio
          </Link>
          <Link
            className="text-gray-500 hover:text-gray-900 transition-colors duration-300"
            to="/about"
          >
            Acerca de
          </Link>
        </div>
      </nav>
    </header>
  );
}
