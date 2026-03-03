import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet';
import { useParams, useNavigate } from 'react-router-dom';
import pb from '@/lib/pocketbaseClient';
import { Button } from '@/components/ui/button';
import { ArrowLeft, Calendar } from 'lucide-react';

const NewsDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [newsItem, setNewsItem] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchNewsDetail();
  }, [id]);

  const fetchNewsDetail = async () => {
    try {
      setLoading(true);
      const record = await pb.collection('news').getOne(id, {
        $autoCancel: false
      });
      setNewsItem(record);
    } catch (error) {
      console.error('Error fetching news detail:', error);
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('pt-BR', {
      day: '2-digit',
      month: 'long',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#5BA3F5] mx-auto"></div>
          <p className="mt-4 text-gray-600">Carregando notícia...</p>
        </div>
      </div>
    );
  }

  if (!newsItem) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <p className="text-gray-600 text-lg mb-4">Notícia não encontrada</p>
          <Button onClick={() => navigate('/')} className="bg-[#5BA3F5] hover:bg-blue-600">Voltar para Home</Button>
        </div>
      </div>
    );
  }

  // Parse content and layout
  let textContent = newsItem.content;
  let layout = 'top'; // default
  try {
    const parsed = JSON.parse(newsItem.content);
    if (parsed.text) textContent = parsed.text;
    if (parsed.layout) layout = parsed.layout;
  } catch (e) {
    // Not JSON, use defaults
  }

  const imageUrl = newsItem.image ? pb.files.getUrl(newsItem, newsItem.image) : null;

  const renderContent = () => {
    const textElement = (
      <div className="prose prose-lg max-w-none text-gray-800 leading-relaxed whitespace-pre-wrap font-serif">
        {textContent}
      </div>
    );

    const imageElement = imageUrl ? (
      <div className="w-full rounded-xl overflow-hidden shadow-md mb-8">
        <img src={imageUrl} alt={newsItem.title} className="w-full h-auto object-cover max-h-[600px]" />
      </div>
    ) : null;

    switch (layout) {
      case 'text-only':
        return textElement;
      case 'left':
        return (
          <div className="flex flex-col lg:flex-row gap-8">
            {imageUrl && (
              <div className="w-full lg:w-1/2 flex-shrink-0">
                <img src={imageUrl} alt={newsItem.title} className="w-full h-auto object-cover rounded-xl shadow-md" />
              </div>
            )}
            <div className="w-full lg:w-1/2">{textElement}</div>
          </div>
        );
      case 'right':
        return (
          <div className="flex flex-col lg:flex-row-reverse gap-8">
            {imageUrl && (
              <div className="w-full lg:w-1/2 flex-shrink-0">
                <img src={imageUrl} alt={newsItem.title} className="w-full h-auto object-cover rounded-xl shadow-md" />
              </div>
            )}
            <div className="w-full lg:w-1/2">{textElement}</div>
          </div>
        );
      case 'top':
      default:
        return (
          <>
            {imageElement}
            {textElement}
          </>
        );
    }
  };

  return (
    <>
      <Helmet>
        <title>{`${newsItem.title} - Sertão Diário`}</title>
        <meta name="description" content={textContent.substring(0, 160)} />
      </Helmet>

      <div className="min-h-screen bg-white pb-24">
        <div className="container mx-auto px-4 py-8 max-w-4xl">
          <Button 
            variant="ghost"
            onClick={() => navigate('/')}
            className="mb-8 text-[#5BA3F5] hover:text-blue-700 hover:bg-blue-50 -ml-4"
          >
            <ArrowLeft className="w-5 h-5 mr-2" />
            Voltar
          </Button>

          <article>
            <header className="mb-10">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-gray-900 mb-6 leading-tight tracking-tight">
                {newsItem.title}
              </h1>
              
              <div className="flex items-center text-gray-500 py-4 border-y border-gray-100">
                <Calendar className="w-5 h-5 mr-2 text-[#5BA3F5]" />
                <span className="font-medium">Publicado em {formatDate(newsItem.createdAt)}</span>
              </div>
            </header>

            <div className="mt-8">
              {renderContent()}
            </div>
          </article>
        </div>
      </div>
    </>
  );
};

export default NewsDetailPage;