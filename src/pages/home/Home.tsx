import { Link } from "react-router-dom";

export default function Home() {
  return (
    <main className="grow w-full max-w-7xl mx-auto px-4 md:px-6 lg:px-8 pt-1  pb-1 flex flex-col gap-12">
      <section className="flex flex-col md:flex-row items-center justify-between gap-10 p-6 md:p-12">
        <div className="flex-1 flex flex-col gap-6">
          <h1 className="text-3xl md:text-7xl font-bold text-blue-600">
            Inovando o Futuro Digital
          </h1>
          <p className="text-base md:text-xl text-slate-600">
            Construímos soluções tecnológicas inteligentes que
            aceleram a transformação da sua empresa. Precisão
            enterprise com a agilidade de uma startup moderna.
          </p>
          <div className="mt-1">
            <button className="bg-blue-600 text-white text-base px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors font-medium cursor-pointer">
              <Link to="/about">Saiba mais</Link>

            </button>
          </div>
        </div>

        <div className="flex-1 w-full aspect-square rounded-2xl overflow-hidden border border-slate-800  shadow-md shadow-slate-800">
          <img
            className="w-full h-full object-cover"
            alt="Vários prédios conectados através de uma rede de internet."
            src="https://ik.imagekit.io/iibl43pgxp/hero.jpg"
          />
        </div>

      </section>
    </main>
  );
}