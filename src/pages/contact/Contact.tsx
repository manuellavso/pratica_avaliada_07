function Contact() {
  return (
    <main className="grow w-full max-w-7xl mx-auto px-4 md:px-6 lg:px-8 pt-1  pb-1 flex flex-col gap-12">
      <section className="grid grid-cols-1 items-center gap-10 p-6 md:p-12">
        <div className="grid grid-cols-1 gap-6 text-center">
          <h1 className="text-3xl md:text-7xl font-bold text-blue-600">
            Fale Conosco
          </h1>
          <p className="text-base md:text-xl text-slate-600">
            Entre em contato para discutir parcerias, soluções enterprise ou dúvidas técnicas.
          </p>
        </div>

        <form className="grid grid-cols-1 w-full rounded-2xl overflow-hidden bg-white border border-slate-300 shadow-2xl p-8 gap-4">
          <div className="grid gap-1">
            <label htmlFor="nome" className="text-black font-semibold">Nome Completo</label>
            <input
              id="nome"
              name="nome"
              type="text"
              placeholder="Manuella Oliveira"
              required
              className="border border-slate-300 rounded-lg px-4 py-2"
            />
          </div>

          <div className="grid gap-1">
            <label htmlFor="email" className="text-black font-semibold" >E-mail Corporativo</label>
            <input
              id="email"
              name="email"
              type="email"
              placeholder="manuellao1@genstudents.org"
              required
              className="border border-slate-300 rounded-lg px-4 py-2"
            />
          </div>

          <div className="grid gap-1">
            <label htmlFor="assunto" className="text-black font-semibold" >Assunto</label>
            <input
              id="assunto"
              name="assunto"
              type="text"
              placeholder="Soluções Enterprise"
              required
              className="border border-slate-300 rounded-lg px-4 py-2"
            />
          </div>

          <div className="grid gap-1">
            <label htmlFor="mensagem" className="text-black font-semibold">Mensagem</label>
            <textarea
              id="mensagem"
              name="mensagem"
              placeholder="Como podemos ajudar a escalar seu negócio?"
              required
              className="border border-slate-300 rounded-lg px-4 py-2 min-h-30 resize-none"
            />
          </div>


          <div className="mt-2">
            <button className="bg-blue-600 text-white text-base px-6 py-3 rounded-sm hover:bg-blue-700 transition-colors font-medium cursor-pointer">
              Enviar mensagem
            </button>
          </div>

        </form>

      </section>
    </main>
  );
}

export default Contact