export default function LandingPage() {
  const whatsappNumber = "5551998585571";
  const whatsappLink = `https://wa.me/${whatsappNumber}`;

  return (
    <div className="min-h-screen bg-gray-100 text-gray-800">

      {/* HERO */}
      <section className="bg-white">
        <div className="max-w-6xl mx-auto px-6 py-20 text-center">
          <p className="text-green-600 font-semibold mb-4">
            Atendimento em Teutônia e região
          </p>

          <h1 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">
            Seu sofá com aparência de novo <br /> em poucas horas
          </h1>

          <p className="text-lg md:text-xl mb-8 text-gray-600 max-w-3xl mx-auto">
            Eliminamos ácaros, bactérias, manchas e odores com equipamentos profissionais de extração profunda.
            Secagem rápida e sem cheiro forte.
          </p>

          <a
            href={whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block bg-green-600 text-white px-10 py-4 rounded-2xl text-lg font-semibold shadow-xl hover:scale-105 transition"
          >
            Solicitar Orçamento no WhatsApp
          </a>

          <p className="text-red-600 font-semibold mt-6">
            ⚠️ Vagas limitadas por semana
          </p>
        </div>
      </section>

      {/* DIFERENCIAIS */}
      <section className="max-w-6xl mx-auto px-6 py-16">
        <div className="grid md:grid-cols-3 gap-8 text-center">
          <div className="bg-white p-8 rounded-2xl shadow">
            <h3 className="text-xl font-semibold mb-3">Extração Profunda</h3>
            <p className="text-gray-600">
              Remoção real da sujeira interna, não apenas limpeza superficial.
            </p>
          </div>

          <div className="bg-white p-8 rounded-2xl shadow">
            <h3 className="text-xl font-semibold mb-3">Produtos Profissionais</h3>
            <p className="text-gray-600">
              Produtos específicos para cada tipo de tecido, seguros para crianças e pets.
            </p>
          </div>

          <div className="bg-white p-8 rounded-2xl shadow">
            <h3 className="text-xl font-semibold mb-3">Secagem Rápida</h3>
            <p className="text-gray-600">
              Processo otimizado para reduzir o tempo de espera após o serviço.
            </p>
          </div>
        </div>
      </section>

      {/* SERVIÇOS */}
      <section className="bg-white py-16">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-3xl font-bold text-center mb-12">
            Nossos Serviços
          </h2>

          <div className="grid md:grid-cols-2 gap-10">
            <div>
              <h3 className="text-xl font-semibold mb-3">Higienização de Sofás</h3>
              <p className="text-gray-600">
                Remoção de manchas, sujeiras profundas e neutralização de odores.
              </p>
            </div>

            <div>
              <h3 className="text-xl font-semibold mb-3">Higienização de Colchões</h3>
              <p className="text-gray-600">
                Eliminação de ácaros e microrganismos que prejudicam sua saúde.
              </p>
            </div>

            <div>
              <h3 className="text-xl font-semibold mb-3">Limpeza de Estofados</h3>
              <p className="text-gray-600">
                Poltronas, cadeiras e estofados em geral com tratamento adequado.
              </p>
            </div>

            <div>
              <h3 className="text-xl font-semibold mb-3">Higienização Automotiva</h3>
              <p className="text-gray-600">
                Limpeza interna completa para deixar seu veículo renovado.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* GARANTIA */}
      <section className="bg-gray-900 text-white py-16 text-center">
        <div className="max-w-4xl mx-auto px-6">
          <h2 className="text-3xl font-bold mb-6">
            Garantia de Satisfação
          </h2>
          <p className="text-gray-300 text-lg">
            Se você não ficar satisfeito com o resultado, ajustamos o serviço.
            Nosso compromisso é entregar qualidade real.
          </p>
        </div>
      </section>

      {/* DEPOIMENTOS */}
      <section className="max-w-6xl mx-auto px-6 py-16">
        <h2 className="text-3xl font-bold text-center mb-12">
          O que nossos clientes dizem
        </h2>

        <div className="grid md:grid-cols-2 gap-8">
          <div className="bg-white p-8 rounded-2xl shadow">
            <p className="text-gray-600 mb-4">
              "Meu sofá ficou com aparência de novo. Atendimento pontual e muito profissional."
            </p>
            <strong>Marcos – Teutônia ⭐⭐⭐⭐⭐</strong>
          </div>

          <div className="bg-white p-8 rounded-2xl shadow">
            <p className="text-gray-600 mb-4">
              "Serviço excelente e secagem rápida. Recomendo sem dúvidas."
            </p>
            <strong>Juliana – Região ⭐⭐⭐⭐⭐</strong>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-white py-16">
        <div className="max-w-4xl mx-auto px-6">
          <h2 className="text-3xl font-bold text-center mb-12">
            Perguntas Frequentes
          </h2>

          <div className="space-y-8">
            <div>
              <h3 className="font-semibold mb-2">Quanto tempo demora para secar?</h3>
              <p className="text-gray-600">
                Em média de 4 a 8 horas, dependendo do tecido e ventilação do ambiente.
              </p>
            </div>

            <div>
              <h3 className="font-semibold mb-2">Remove qualquer mancha?</h3>
              <p className="text-gray-600">
                Muitas manchas são removidas completamente. Algumas podem apenas clarear,
                dependendo do tempo e tipo de sujeira.
              </p>
            </div>

            <div>
              <h3 className="font-semibold mb-2">Os produtos fazem mal para crianças ou pets?</h3>
              <p className="text-gray-600">
                Não. Utilizamos produtos apropriados para uso residencial.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA FINAL */}
      <section className="bg-green-600 text-white py-16 text-center">
        <h2 className="text-3xl font-bold mb-6">
          Solicite seu orçamento agora
        </h2>
        <p className="mb-8 text-green-100">
          Atendimento rápido direto pelo WhatsApp
        </p>

        <a
          href={whatsappLink}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block bg-white text-green-700 px-10 py-4 rounded-2xl text-lg font-semibold shadow-xl hover:scale-105 transition"
        >
          Falar com a CC Clean
        </a>
      </section>

      {/* FOOTER */}
      <footer className="bg-black text-gray-400 py-8 text-center text-sm">
        <p>© 2026 CC Clean - Todos os direitos reservados</p>
      </footer>
    </div>
  );
}
