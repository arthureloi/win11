import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet';
import { useNavigate } from 'react-router-dom';
import pb from '@/lib/pocketbaseClient';
import { Calendar, ArrowRight, Newspaper } from 'lucide-react';

const NoticiasPage = () => {
  const [news, setNews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    fetchNews();
  }, []);

  const fetchNews = async () => {
    try {
      setLoading(true);
      setError(null);
      const records = await pb.collection('news').getList(1, 50, {
        sort: '-createdAt',
        $autoCancel: false
      });
      setNews(records.items);
    } catch (err) {
      console.error('Error fetching news:', err);
      setError('Não foi possível carregar as notícias no momento.');
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('pt-BR', {
      day: '2-digit',
      month: 'long',
      year: 'numeric'
    });
  };

  const getExcerpt = (contentStr, maxLength = 150) => {
    let text = contentStr;
    try {
      const parsed = JSON.parse(contentStr);
      if (parsed.text) text = parsed.text;
    } catch (e) {
      // Not JSON, use as is
    }
    if (text.length <= maxLength) return text;
    return text.substring(0, maxLength) + '...';
  };

  return (
    <>
      <Helmet>
        <title>Notícias - Sertão Diário</title>
        <meta name="description" content="Acompanhe as últimas notícias e atualizações do sertão." />
      </Helmet>

      <div className="min-h-screen bg-theme-gradient text-white py-12">
        <div className="container mx-auto px-4">
          
          <div className="mb-12 text-center">
            <div className="inline-flex items-center justify-center w-20 h-20 bg-white/10 backdrop-blur-md rounded-full mb-6 border border-white/20">
              <Newspaper className="w-10 h-10 text-white" />
            </div>
            <h1 className="text-4xl md:text-5xl font-extrabold mb-4">Notícias</h1>
            <div className="w-24 h-1 bg-white/30 mx-auto rounded-full"></div>
            <p className="mt-4 text-blue-200 text-lg">Fique por dentro de tudo que acontece na região.</p>
          </div>

          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[1, 2, 3, 4, 5, 6].map((i) => (
                <div key={i} className="bg-white/10 backdrop-blur-md rounded-2xl border border-white/20 overflow-hidden animate-pulse h-[400px]">
                  <div className="h-56 bg-white/5"></div>
                  <div className="p-8">
                    <div className="h-6 bg-white/20 rounded w-3/4 mb-4"></div>
                    <div className="h-4 bg-white/20 rounded w-full mb-2"></div>
                    <div className="h-4 bg-white/20 rounded w-5/6"></div>
                  </div>
                </div>
              ))}
            </div>
          ) : error ? (
            <div className="text-center py-24 bg-white/10 backdrop-blur-md rounded-3xl border border-white/20">
              <p className="text-white text-lg">{error}</p>
            </div>
          ) : news.length === 0 ? (
            <div className="text-center py-24 bg-white/10 backdrop-blur-md rounded-3xl border border-white/20">
              <p className="text-white text-lg">Nenhuma notícia publicada ainda.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {news.map((item) => (
                <article 
                  key={item.id}
                  onClick={() => navigate(`/noticias/${item.id}`)}
                  className="group bg-white/10 backdrop-blur-md rounded-2xl border border-white/20 hover:bg-white/20 overflow-hidden transition-all duration-500 cursor-pointer flex flex-col h-full transform hover:-translate-y-2 shadow-lg"
                >
                  <div className="h-56 overflow-hidden relative">
                    {item.image ? (
                      <img 
                        src={pb.files.getUrl(item, item.image)}
                        alt={item.title}
                        className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700 ease-out"
                      />
                    ) : (
                      <div className="w-full h-full bg-white/5 flex items-center justify-center">
                        <span className="text-white font-bold text-xl opacity-30">Sertão Diário</span>
                      </div>
                    )}
                  </div>
                  <div className="p-8 flex flex-col flex-1">
                    <div className="flex items-center text-xs font-semibold text-blue-300 uppercase tracking-wider mb-4">
                      <Calendar className="w-4 h-4 mr-2" />
                      {formatDate(item.createdAt)}
                    </div>
                    <h3 className="text-2xl font-bold text-white mb-4 line-clamp-2 group-hover:text-blue-200 transition-colors duration-300 leading-tight">
                      {item.title}
                    </h3>
                    <p className="text-blue-100 mb-6 line-clamp-3 flex-1 leading-relaxed">
                      {getExcerpt(item.content)}
                    </p>
                    <div className="mt-auto pt-6 border-t border-white/10 flex items-center text-white font-bold group-hover:translate-x-2 transition-transform duration-300">
                      Ler matéria
                      <ArrowRight className="w-5 h-5 ml-2" />
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default NoticiasPage;