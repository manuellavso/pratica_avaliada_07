import {
  FacebookLogoIcon,
  InstagramLogoIcon,
  LinkedinLogoIcon,
  XLogoIcon,
  YoutubeLogoIcon
} from "@phosphor-icons/react";

export default function Footer() {
  return (
    <footer className="bg-slate-900 border-t border-slate-300 w-full mt-auto">
      <div className="flex flex-col md:flex-row justify-between items-center w-full px-4 md:px-8 py-2 md:py-8 gap-4 max-w-7xl mx-auto">
        <div className="text-xs md:text-base text-slate-400 font-semibold">
          <h1>© 2026 Tech Nexus.</h1>
          <p>Esta empresa e todas as informações são fictícias e criadas exclusivamente para fins educacionais.</p>
        </div>

        <nav className="flex gap-4">
          <a
            className=" text-slate-400 hover:text-slate-100 transition-all"
            href="#"
            title="Facebook"
            aria-label="Facebook"
          >
            <FacebookLogoIcon className="w-7 h-7 md:w-10 md:h-10"
              weight="fill" />
          </a>
          <a
            className="text-slate-400 hover:text-slate-100 transition-all"
            href="#"
            title="Instagram"
            aria-label="Instagram"
          >
            <InstagramLogoIcon className="w-7 h-7 md:w-10 md:h-10" weight="fill" />
          </a>
          <a
            className="text-slate-400 hover:text-slate-100 transition-all"
            href="#"
            title="Twitter"
            aria-label="Twitter"
          >
            <XLogoIcon className="w-7 h-7 md:w-10 md:h-10" weight="fill" />
          </a>
          <a
            className="text-slate-400 hover:text-slate-100 transition-all"
            href="#"
            title="LinkedIn"
            aria-label="LinkedIn"
          >
            <LinkedinLogoIcon className="w-7 h-7 md:w-10 md:h-10" weight="fill" />
          </a>
          <a
            className="text-slate-400 hover:text-slate-100 transition-all"
            href="#"
            title="LinkedIn"
            aria-label="LinkedIn"
          >
            <YoutubeLogoIcon className="w-7 h-7 md:w-10 md:h-10" weight="fill" />
          </a>
        </nav>
      </div>
    </footer>
  );
}