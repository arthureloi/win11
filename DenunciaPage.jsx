import React from "react";
import { Helmet } from "react-helmet";
import { Mic, Send, ShieldAlert } from "lucide-react";

const DenunciaPage = () => {
  return (
    <>
      <Helmet>
        <title>Enviar Denúncia - Sertão Diário</title>
        <meta
          name="description"
          content="Envie sua denúncia com segurança e sigilo garantido."
        />
      </Helmet>

      <div className="min-h-screen bg-gradient-to-br from-blue-500 via-blue-600 to-blue-900 flex items-center justify-center px-4 py-16">
        
        {/* Container Principal */}
        <div className="w-full max-w-3xl backdrop-blur-xl bg-blue-300/20 border border-blue-900/40 rounded-3xl shadow-2xl p-8 md:p-12">
          
          {/* Header */}
          <div className="text-center mb-10">
            <div className="flex items-center justify-center w-20 h-20 bg-white rounded-full shadow-lg mx-auto mb-6">
              <Mic className="w-10 h-10 text-blue-900" />
            </div>

            <h1 className="text-4xl font-extrabold text-white tracking-wide">
              Envie sua Denúncia
            </h1>

            <p className="text-blue-100 mt-3">
              Sua identidade será mantida em absoluto sigilo.
            </p>
          </div>

          {/* Formulário */}
          <form className="space-y-6">
            
            <div>
              <label className="block text-white mb-2 font-semibold">
                Nome (opcional)
              </label>
              <input
                type="text"
                placeholder="Digite seu nome (se desejar)"
                className="w-full p-4 rounded-xl bg-white/90 focus:outline-none focus:ring-2 focus:ring-blue-400"
              />
            </div>

            <div>
              <label className="block text-white mb-2 font-semibold">
                Contato (opcional)
              </label>
              <input
                type="text"
                placeholder="Telefone ou email"
                className="w-full p-4 rounded-xl bg-white/90 focus:outline-none focus:ring-2 focus:ring-blue-400"
              />
            </div>

            <div>
              <label className="block text-white mb-2 font-semibold">
                Sua Denúncia
              </label>
              <textarea
                rows="6"
                placeholder="Descreva os fatos com o máximo de detalhes possível..."
                className="w-full p-4 rounded-xl bg-white/90 focus:outline-none focus:ring-2 focus:ring-blue-400 resize-none"
              ></textarea>
            </div>

            {/* Botão */}
            <button
              type="submit"
              className="w-full flex items-center justify-center gap-3 bg-blue-900 hover:bg-blue-800 transition-colors text-white font-bold py-4 rounded-xl shadow-lg"
            >
              <Send className="w-5 h-5" />
              Enviar Denúncia
            </button>
          </form>

          {/* Aviso de Segurança */}
          <div className="mt-10 flex items-center gap-3 text-blue-100 text-sm">
            <ShieldAlert className="w-5 h-5" />
            Garantimos total confidencialidade das informações enviadas.
          </div>

        </div>
      </div>
    </>
  );
};

export default DenunciaPage;