import { NavLink } from "react-router-dom";

export default function Header() {
  return (
    <header className="w-full bg-sky-900 text-white shadow-md">
      <nav className="max-w-6xl mx-auto flex items-center justify-between px-4 py-3">
        {/* Logo */}
        <NavLink
          to="/"
          className="text-lg font-bold tracking-tight hover:opacity-90 transition"
        >
          CuidaBot
        </NavLink>

        {/* Menu */}
        <ul className="flex gap-6 text-sm font-medium">
          {[
            { to: "/", label: "Início" },
            { to: "/integrantes", label: "Integrantes" },
            { to: "/faq", label: "FAQ" },
            { to: "/contato", label: "Contato" },
            { to: "/pacientes", label: "Pacientes" }, 
            { to: "/sobre", label: "Solução" },        
          ].map((item) => (
            <li key={item.to}>
              <NavLink
                to={item.to}
                className={({ isActive }) =>
                  `transition hover:text-slate-200 ${
                    isActive
                      ? "font-semibold underline underline-offset-4 text-white"
                      : "text-slate-100"
                  }`
                }
              >
                {item.label}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
