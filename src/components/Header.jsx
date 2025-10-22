import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";

export default function Header() {
  const { user, logout } = useAuth();

  return (
    <header className="bg-white shadow p-4 flex justify-between items-center">
      {/* Logo */}
      <Link to="/">
        <img
          className="w-40 h-16 object-contain"
          src="/logo_nrh.png"
          alt="Nextalent RH"
        />
      </Link>

      {/* Navigation */}
      <nav className="flex items-center space-x-6 text-gray-700">
        <Link to="/" className="hover:underline">
          Accueil
        </Link>
        <Link to="/jobs" className="hover:underline">
          Offres
        </Link>
        {user && (
          <Link to="/dashboard" className="hover:underline">
            Dashboard
          </Link>
        )}
      </nav>

      {/* Auth actions */}
      <div>
        {user ? (
          <button
            onClick={logout}
            className="text-sm underline text-gray-600 hover:text-red-600"
          >
            Déconnexion
          </button>
        ) : (
          <Link to="/login" className="text-sm underline text-blue-600">
            Connexion
          </Link>
        )}
      </div>
    </header>
  );
}
