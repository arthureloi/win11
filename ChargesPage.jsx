import React, { useState, useEffect, useRef } from 'react';
import { Helmet } from 'react-helmet';
import { useNavigate } from 'react-router-dom';
import pb from '@/lib/pocketbaseClient';
import { X } from 'lucide-react';

const ChargesPage = () => {
  const [charges, setCharges] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedImage, setSelectedImage] = useState(null);
  const navigate = useNavigate();

  // Secret Admin Access State
  const [clicks, setClicks] = useState(0);
  const timerRef = useRef(null);

  useEffect(() => {
    fetchCharges();
  }, []);

  const fetchCharges = async () => {
    try {
      setLoading(true);
      const records = await pb.collection('charges').getList(1, 50, {
        sort: '-createdAt',
        $autoCancel: false
      });
      setCharges(records.items);
    } catch (err) {
      console.error('Error fetching charges:', err);
      setError('Não foi possível carregar as charges no momento.');
    } finally {
      setLoading(false);
    }
  };

  const handleSecretClick = () => {
    setClicks((prev) => prev + 1);
    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => setClicks(0), 2000);
  };

  useEffect(() => {
    if (clicks >= 4) {
      setClicks(0);
      if (timerRef.current) clearTimeout(timerRef.current);
      navigate('/login');
    }
  }, [clicks, navigate]);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  return (
    <>
      <Helmet>
        <title>Charges - Sertão Diário</title>
        <meta name="description" content="Galeria de charges do Sertão Diário." />
      </Helmet>

      <div className="min-h-screen bg-theme-gradient text-white py-12 relative">
        
        {/* Secret Admin Access Dot (Darker white dot, 4 clicks) */}
        <div 
          className="fixed bottom-4 left-4 w-6 h-6 bg-white opacity-5 rounded-full cursor-default z-50 hover:opacity-10 transition-opacity"
          onClick={handleSecretClick}
          aria-hidden="true"
        />

        <div className="container mx-auto px-4">
          <div className="mb-12 text-center">
            <h1 className="text-4xl md:text-5xl font-extrabold mb-4">Charges</h1>
            <div className="w-24 h-1 bg-white/30 mx-auto rounded-full"></div>
            <p className="mt-4 text-blue-200 text-lg">Humor e crítica social em traços.</p>
          </div>

          {loading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {[1, 2, 3, 4, 5, 6].map((i) => (
                <div key={i} className="bg-white/10 backdrop-blur-md rounded-2xl border border-white/20 overflow-hidden animate-pulse aspect-square">
                  <div className="w-full h-full bg-white/5"></div>
                </div>
              ))}
            </div>
          ) : error ? (
            <div className="text-center py-24 bg-white/10 backdrop-blur-md rounded-3xl border border-white/20">
              <p className="text-white text-lg">{error}</p>
            </div>
          ) : charges.length === 0 ? (
            <div className="text-center py-24 bg-white/10 backdrop-blur-md rounded-3xl border border-white/20">
              <p className="text-white text-lg">Nenhuma charge publicada ainda.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {charges.map((charge) => (
                <div 
                  key={charge.id}
                  onClick={() => setSelectedImage(pb.files.getUrl(charge, charge.image))}
                  className="group relative bg-white/10 backdrop-blur-md rounded-2xl border border-white/20 hover:border-white/40 overflow-hidden cursor-pointer aspect-square transition-all duration-300 shadow-lg hover:shadow-2xl"
                >
                  {charge.image && (
                    <img 
                      src={pb.files.getUrl(charge, charge.image)}
                      alt={charge.title}
                      className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500"
                    />
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#003366]/90 via-[#003366]/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                    <h3 className="text-white font-bold text-xl leading-tight drop-shadow-md">{charge.title}</h3>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Image Modal */}
      {selectedImage && (
        <div 
          className="fixed inset-0 z-[100] bg-[#001a33]/95 backdrop-blur-sm flex items-center justify-center p-4 animate-in fade-in duration-200"
          onClick={() => setSelectedImage(null)}
        >
          <button 
            className="absolute top-6 right-6 text-white/70 hover:text-white transition-colors bg-white/10 rounded-full p-2"
            onClick={() => setSelectedImage(null)}
          >
            <X className="w-8 h-8" />
          </button>
          <img 
            src={selectedImage} 
            alt="Charge em tamanho real" 
            className="max-w-full max-h-[90vh] object-contain rounded-xl shadow-2xl border border-white/20"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}
    </>
  );
};

export default ChargesPage;