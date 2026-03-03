import React, { useState, useEffect, useRef } from 'react';
import { Helmet } from 'react-helmet';
import { useNavigate } from 'react-router-dom';
import pb from '@/lib/pocketbaseClient';
import { Calendar, ArrowRight, ShieldAlert, Newspaper, Image as ImageIcon, FileText } from 'lucide-react';
import { Button } from '@/components/ui/button';

const HomePage = () => {
  const [featuredNews, setFeaturedNews] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  // Secret Admin Access State
  const [clicks, setClicks] = useState(0);
  const timerRef = useRef(null);

  useEffect(() => {
    fetchFeaturedNews();
  }, []);

  const fetchFeaturedNews = async () => {
    try {
      setLoading(true);
      const records = await pb.collection('news').getList(1, 3, {
        sort: '-createdAt',
        $autoCancel: false
      });
      setFeaturedNews(records.items);
    } catch (err) {
      console.error('Error fetching featured news:', err);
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
    if (clicks >= 5) {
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

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('pt-BR', {
      day: '2-digit',
      month: 'long',
      year: 'numeric'
    });
  };

  const getExcerpt = (contentStr, maxLength = 100) => {
    let text = contentStr;
    try {
      const parsed = JSON.parse(contentStr);
      if (parsed.text) text = parsed.text;
    } catch (e) {}
    if (text.length <= maxLength) return text;
    return text.substring(0, maxLength) + '...';
  };

  const quickLinks = [
    {
      title: 'Notícias',
      description: 'Acompanhe as últimas atualizações.',
      icon: <Newspaper className="w-8 h-8" />,
      path: '/noticias',
      color: 'from-blue-400 to-blue-600'
    },
    {
      title: 'Denúncia Anônima',
      description: 'Sua voz segura e protegida.',
      icon: <ShieldAlert className="w-8 h-8" />,
      path: '/denunciar',
      color: 'from-red-400 to-red-600'
    },
    {
      title: 'Charges',
      description: 'Humor e crítica social.',
      icon: <ImageIcon className="w-8 h-8" />,
      path: '/charges',
      color: 'from-purple-400 to-purple-600'
    },
    {
      title: 'Esclarecimento',
      description: 'Nosso compromisso com a verdade.',
      icon: <FileText className="w-8 h-8" />,
      path: '/nota-esclarecimento',
      color: 'from-green-400 to-green-600'
    }
  ];

  return (
    <>
      <Helmet>
        <title>Sertão Diário - O Portal do Sertão</title>
        <meta name="description" content="Portal de notícias do sertão com denúncias anônimas e debates sem censura." />
      </Helmet>

      <div className="min-h-screen bg-theme-gradient text-white relative overflow-hidden">
        
        {/* Secret Admin Access Dot (Lighter white dot, 5 clicks) */}
        <div 
          className="fixed bottom-4 right-4 w-6 h-6 bg-white opacity-10 rounded-full cursor-default z-50 hover:opacity-20 transition-opacity"
          onClick={handleSecretClick}
          aria-hidden="true"
        />

        {/* Hero Section */}
        <section className="relative pt-20 pb-32 px-4 flex flex-col items-center justify-center text-center min-h-[70vh]">
          <div className="absolute inset-0 bg-[url('https://horizons-cdn.hostinger.com/73d76ff8-bcfa-45e4-bdc1-10e24cb633de/c3d9e7643843ba02f82f2b49b50cda78.jpg')] bg-cover bg-center opacity-10 mix-blend-overlay"></div>
          <div className="relative z-10 max-w-4xl mx-auto">
            <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-6 leading-tight drop-shadow-lg">
              A Voz do <span className="text-blue-300">Sertão</span>
            </h1>
            <p className="text-xl md:text-2xl text-blue-100 mb-10 leading-relaxed max-w-2xl mx-auto">
              Informação em tempo real, denúncias anônimas e o compromisso inabalável com a verdade da nossa região.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                onClick={() => navigate('/noticias')}
                className="bg-white text-[#003366] hover:bg-blue-50 font-bold px-8 py-6 rounded-xl shadow-xl text-lg transition-all transform hover:-translate-y-1"
              >
                Ler Notícias
              </Button>
              <Button 
                onClick={() => navigate('/denunciar')}
                variant="outline"
                className="bg-transparent border-2 border-white text-white hover:bg-white/10 font-bold px-8 py-6 rounded-xl shadow-xl text-lg transition-all transform hover:-translate-y-1"
              >
                <ShieldAlert className="w-5 h-5 mr-2" />
                Fazer Denúncia
              </Button>
            </div>
          </div>
        </section>

        {/* Quick Access Cards */}
        <section className="container mx-auto px-4 -mt-16 relative z-20 mb-24">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {quickLinks.map((link, index) => (
              <div 
                key={index}
                onClick={() => navigate(link.path)}
                className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl p-6 cursor-pointer hover:bg-white/20 transition-all duration-300 transform hover:-translate-y-2 shadow-2xl group"
              >
                <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${link.color} flex items-center justify-center mb-4 shadow-lg group-hover:scale-110 transition-transform`}>
                  {link.icon}
                </div>
                <h3 className="text-xl font-bold text-white mb-2">{link.title}</h3>
                <p className="text-blue-200 text-sm">{link.description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Featured News Section */}
        <section className="container mx-auto px-4 pb-24">
          <div className="flex justify-between items-end mb-10">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-2">Destaques Recentes</h2>
              <div className="w-20 h-1 bg-blue-400 rounded-full"></div>
            </div>
            <Button 
              variant="ghost" 
              onClick={() => navigate('/noticias')}
              className="text-blue-200 hover:text-white hover:bg-white/10 hidden md:flex"
            >
              Ver todas <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </div>

          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[1, 2, 3].map((i) => (
                <div key={i} className="bg-white/5 rounded-2xl h-80 animate-pulse border border-white/10"></div>
              ))}
            </div>
          ) : featuredNews.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {featuredNews.map((item) => (
                <article 
                  key={item.id}
                  onClick={() => navigate(`/noticias/${item.id}`)}
                  className="group bg-white/10 backdrop-blur-md rounded-2xl border border-white/20 hover:bg-white/20 overflow-hidden transition-all duration-500 cursor-pointer flex flex-col h-full shadow-lg"
                >
                  <div className="h-48 overflow-hidden relative">
                    {item.image ? (
                      <img 
                        src={pb.files.getUrl(item, item.image)}
                        alt={item.title}
                        className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700 ease-out"
                      />
                    ) : (
                      <div className="w-full h-full bg-white/5 flex items-center justify-center">
                        <Newspaper className="w-12 h-12 text-white/20" />
                      </div>
                    )}
                  </div>
                  <div className="p-6 flex flex-col flex-1">
                    <div className="flex items-center text-xs font-semibold text-blue-300 uppercase tracking-wider mb-3">
                      <Calendar className="w-3 h-3 mr-2" />
                      {formatDate(item.createdAt)}
                    </div>
                    <h3 className="text-xl font-bold text-white mb-3 line-clamp-2 group-hover:text-blue-200 transition-colors">
                      {item.title}
                    </h3>
                    <p className="text-blue-100/80 text-sm line-clamp-2 mb-4 flex-1">
                      {getExcerpt(item.content)}
                    </p>
                    <div className="mt-auto flex items-center text-white font-bold text-sm group-hover:translate-x-2 transition-transform">
                      Ler mais <ArrowRight className="w-4 h-4 ml-1" />
                    </div>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="text-center py-12 bg-white/5 rounded-2xl border border-white/10">
              <p className="text-blue-200">Nenhuma notícia em destaque no momento.</p>
            </div>
          )}
          
          <div className="mt-8 text-center md:hidden">
            <Button 
              variant="outline" 
              onClick={() => navigate('/noticias')}
              className="w-full bg-transparent border-white/30 text-white hover:bg-white/10"
            >
              Ver todas as notícias
            </Button>
          </div>
        </section>

      </div>
    </>
  );
};

export default HomePage;