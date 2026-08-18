function About() {
  return (
    <main className="grow w-full max-w-7xl mx-auto px-4 md:px-6 lg:px-8 pt-1 pb-1 flex flex-col gap-12">
      <section className="flex flex-col md:flex-row items-center justify-between gap-10 p-6 md:p-12">
        <div className="flex-1 flex flex-col gap-6">
          <h1 className="text-3xl md:text-7xl font-bold text-blue-600">
            Nossa Missão
          </h1>
          <p className="text-base md:text-xl text-slate-600">
            Transformar o cenário empresarial através da
            tecnologia. Na TechNexus, acreditamos que a inovação
            não é apenas um diferencial, mas a espinha dorsal do
            progresso sustentável. Desenvolvemos soluções
            robustas, escaláveis e intuitivas que capacitam as
            organizações a atingirem seu potencial máximo na era
            digital.
          </p>

        </div>

        <div className="flex-1 w-full aspect-square rounded-2xl overflow-hidden border border-slate-200 shadow-md shadow-slate-200">
          <img
            className="w-full h-full object-cover"
            alt="Cinco funcionários da Tech Nexus em uma reunião, sentados em uma mesa conversando."
            src="https://ik.imagekit.io/iibl43pgxp/sobre.png"
          />
        </div>

      </section>
    </main>
  );
}

export default About