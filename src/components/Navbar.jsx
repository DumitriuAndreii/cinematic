import { Link, NavLink } from "react-router-dom"

const Navbar = () => {
  return (
    <header className="border-b border-slate-800 bg-slate-900/50 backdrop-blur sticky top-0 z-20">
      <nav className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="text-xl font-bold tracking-tight">
          <span className="text-emerald-400">Cine</span>Log
        </Link>

        {/* Links */}
        <div className="hidden md:flex gap-4 text-sm">
          <NavLink
            to="/"
            className={({ isActive }) =>
              isActive ? "text-emerald-400" : "text-slate-300 hover:text-emerald-300"
            }
          >
            Home
          </NavLink>

          <NavLink
            to="/search"
            className={({ isActive }) =>
              isActive ? "text-emerald-400" : "text-slate-300 hover:text-emerald-300"
            }
          >
            Movies
          </NavLink>
        </div>

        {/* Auth buttons – deocamdată statice */}
        <div className="flex gap-2 text-sm">
          <Link
            to="/login"
            className="px-3 py-1 border border-slate-600 rounded hover:border-emerald-400 hover:text-emerald-400"
          >
            Login
          </Link>

          <Link
            to="/register"
            className="px-3 py-1 rounded bg-emerald-500 text-slate-950 font-medium hover:bg-emerald-400"
          >
            Register
          </Link>
        </div>
      </nav>
    </header>
  )
}

export default Navbar