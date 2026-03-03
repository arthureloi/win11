import React from 'react';
import { Helmet } from 'react-helmet';

const NotaEsclarecimentoPage = () => {
  return (
    <>
      <Helmet>
        <title>Nota de Esclarecimento - Sertão Diário</title>
        <meta
          name="description"
          content="Nota de Esclarecimento oficial do Sertão Diário."
        />
      </Helmet>

      <div className="min-h-screen bg-theme-gradient py-16 px-4 flex items-center justify-center">
        <div className="w-full flex justify-center animate-in fade-in zoom-in duration-700">
          
          <img
            src="https://driving-fuchsia-hqp37kz3zl.edgeone.app/WhatsApp%20Image%202026-03-03%20at%2007.38.56.jpeg"
            alt="Nota de Esclarecimento"
            className="rounded-2xl shadow-2xl w-full max-w-2xl object-contain"
          />

        </div>
      </div>
    </>
  );
};

export default NotaEsclarecimentoPage;