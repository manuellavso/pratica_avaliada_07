import { ListIcon, XIcon } from "@phosphor-icons/react";
import { useState } from "react";
import { Link } from "react-router-dom";

export default function Navbar() {
  const [menuAberto, setMenuAberto] = useState(false);

  return (
    <header className="sticky flex items-center top-0 w-full z-50 border-b border-slate-200 shadow-sm bg-white backdrop-blur-md">
      <nav className="flex items-center justify-between w-full px-4 md:px-8 py-3 max-w-7xl mx-auto">
        {/* Marca */}
        <Link to="/" className="flex items-center active:scale-95 transition-transform" onClick={() => setMenuAberto(false)}>
          <img
            alt="Tech Nexus Logo"
            className="h-10 md:h-12 w-auto"
            src="https://ik.imagekit.io/iibl43pgxp/logo_startup.svg"
          />
        </Link>

        {/* Links de navegação (Desktop) */}
        <div className="hidden md:flex md:gap-4 ml-auto">
          <Link to="/" className="px-3 py-1 text-slate-600 hover:text-blue-600 transition-colors">Home</Link>
          <Link to="/about" className="px-3 py-1 text-slate-600 hover:text-blue-600 transition-colors">Sobre Nós</Link>
          <Link to="/contact" className="px-3 py-1 text-slate-600 hover:text-blue-600 transition-colors">Contato</Link>
        </div>

        {/* Ícones + hambúrguer */}
        <div className="flex items-center gap-1">
          <button
            className="md:hidden text-slate-600 p-2"
            onClick={() => setMenuAberto((open) => !open)}
            aria-label={menuAberto ? "Fechar menu" : "Abrir menu"}
            aria-expanded={menuAberto}
          >
            {menuAberto ? <XIcon size={26} /> : <ListIcon size={26} />}
          </button>
        </div>
      </nav>

      {/* Links de navegação (Mobile) */}
      <div className={`${menuAberto ? "flex" : "hidden"} md:hidden flex-col gap-1 border-t border-slate-200 px-4 py-3`}>
        <Link to="/" className="px-3 py-1 text-slate-600 hover:text-blue-600 transition-colors" onClick={() => setMenuAberto(false)}>Home</Link>
        <Link to="/about" className="px-3 py-1 text-slate-600 hover:text-blue-600 transition-colors" onClick={() => setMenuAberto(false)}>Sobre</Link>
        <Link to="/contact" className="px-3 py-1 text-slate-600 hover:text-blue-600 transition-colors" onClick={() => setMenuAberto(false)}>Contato</Link>
      </div>
    </header>
  );
}