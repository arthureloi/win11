import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet';
import pb from '@/lib/pocketbaseClient';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Trash2, Edit, CheckCircle, AlertCircle, Image as ImageIcon, AlignLeft, AlignRight, AlignJustify } from 'lucide-react';

const AdminDashboard = () => {
  const [news, setNews] = useState([]);
  const [denuncias, setDenuncias] = useState([]);
  const [charges, setCharges] = useState([]);
  const [loading, setLoading] = useState(true);
  
  // News Form State
  const [newsForm, setNewsForm] = useState({ title: '', content: '', layout: 'top', image: null });
  const [editingNewsId, setEditingNewsId] = useState(null);
  const [submittingNews, setSubmittingNews] = useState(false);

  // Charge Form State
  const [chargeForm, setChargeForm] = useState({ title: '', image: null });
  const [submittingCharge, setSubmittingCharge] = useState(false);

  const { toast } = useToast();

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      setLoading(true);
      const [newsRecords, denunciasRecords, chargesRecords] = await Promise.all([
        pb.collection('news').getList(1, 100, { sort: '-createdAt', $autoCancel: false }),
        pb.collection('denuncias').getList(1, 100, { sort: '-createdAt', $autoCancel: false }),
        pb.collection('charges').getList(1, 100, { sort: '-createdAt', $autoCancel: false })
      ]);
      setNews(newsRecords.items);
      setDenuncias(denunciasRecords.items);
      setCharges(chargesRecords.items);
    } catch (error) {
      console.error('Error fetching data:', error);
      toast({
        title: "Erro ao carregar dados",
        description: "Tente recarregar a página.",
        variant: "destructive"
      });
    } finally {
      setLoading(false);
    }
  };

  // --- News Handlers ---
  const handleNewsSubmit = async (e) => {
    e.preventDefault();
    if (!newsForm.title || !newsForm.content) {
      toast({ title: "Erro", description: "Preencha título e conteúdo.", variant: "destructive" });
      return;
    }

    try {
      setSubmittingNews(true);
      const data = new FormData();
      data.append('title', newsForm.title);
      
      const serializedContent = JSON.stringify({
        text: newsForm.content,
        layout: newsForm.layout
      });
      data.append('content', serializedContent);
      
      if (newsForm.image) {
        data.append('image', newsForm.image);
      }

      if (editingNewsId) {
        await pb.collection('news').update(editingNewsId, data, { $autoCancel: false });
        toast({ title: "Notícia atualizada!" });
      } else {
        await pb.collection('news').create(data, { $autoCancel: false });
        toast({ title: "Notícia criada!" });
      }

      setNewsForm({ title: '', content: '', layout: 'top', image: null });
      setEditingNewsId(null);
      fetchData();
    } catch (error) {
      console.error('Error saving news:', error);
      toast({ title: "Erro ao salvar", description: error.message, variant: "destructive" });
    } finally {
      setSubmittingNews(false);
    }
  };

  const handleEditNews = (item) => {
    let text = item.content;
    let layout = 'top';
    try {
      const parsed = JSON.parse(item.content);
      if (parsed.text) text = parsed.text;
      if (parsed.layout) layout = parsed.layout;
    } catch (e) {
      // Not JSON, use defaults
    }
    setNewsForm({ title: item.title, content: text, layout, image: null });
    setEditingNewsId(item.id);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleDeleteNews = async (id) => {
    if (!window.confirm('Tem certeza que deseja excluir esta notícia?')) return;
    try {
      await pb.collection('news').delete(id, { $autoCancel: false });
      toast({ title: "Notícia excluída!" });
      fetchData();
    } catch (error) {
      toast({ title: "Erro ao excluir", description: error.message, variant: "destructive" });
    }
  };

  // --- Charge Handlers ---
  const handleChargeSubmit = async (e) => {
    e.preventDefault();
    if (!chargeForm.title || !chargeForm.image) {
      toast({ title: "Erro", description: "Preencha título e selecione uma imagem.", variant: "destructive" });
      return;
    }

    try {
      setSubmittingCharge(true);
      const data = new FormData();
      data.append('title', chargeForm.title);
      data.append('image', chargeForm.image);

      await pb.collection('charges').create(data, { $autoCancel: false });
      toast({ title: "Charge publicada!" });
      setChargeForm({ title: '', image: null });
      fetchData();
    } catch (error) {
      console.error('Error saving charge:', error);
      toast({ title: "Erro ao salvar", description: error.message, variant: "destructive" });
    } finally {
      setSubmittingCharge(false);
    }
  };

  const handleDeleteCharge = async (id) => {
    if (!window.confirm('Tem certeza que deseja excluir esta charge?')) return;
    try {
      await pb.collection('charges').delete(id, { $autoCancel: false });
      toast({ title: "Charge excluída!" });
      fetchData();
    } catch (error) {
      toast({ title: "Erro ao excluir", description: error.message, variant: "destructive" });
    }
  };

  // --- Denuncia Handlers ---
  const handleMarkReviewed = async (id) => {
    try {
      await pb.collection('denuncias').update(id, { status: 'reviewed' }, { $autoCancel: false });
      toast({ title: "Denúncia marcada como revisada!" });
      fetchData();
    } catch (error) {
      toast({ title: "Erro ao atualizar", description: error.message, variant: "destructive" });
    }
  };

  const handleDeleteDenuncia = async (id) => {
    if (!window.confirm('Tem certeza que deseja excluir esta denúncia?')) return;
    try {
      await pb.collection('denuncias').delete(id, { $autoCancel: false });
      toast({ title: "Denúncia excluída!" });
      fetchData();
    } catch (error) {
      toast({ title: "Erro ao excluir", description: error.message, variant: "destructive" });
    }
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('pt-BR', {
      day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit'
    });
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-theme-gradient">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-white"></div>
      </div>
    );
  }

  return (
    <>
      <Helmet>
        <title>Admin Dashboard - Sertão Diário</title>
      </Helmet>

      <div className="min-h-screen bg-theme-gradient text-white py-12">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl font-extrabold mb-8 tracking-tight">Painel Administrativo</h1>

          <Tabs defaultValue="news" className="space-y-8">
            <TabsList className="grid w-full grid-cols-1 md:grid-cols-3 gap-4 bg-transparent h-auto">
              <TabsTrigger value="news" className="data-[state=active]:bg-white data-[state=active]:text-[#003366] bg-white/10 text-white hover:bg-white/20 py-4 rounded-xl shadow-lg border border-white/20 transition-all font-bold text-lg">Notícias</TabsTrigger>
              <TabsTrigger value="charges" className="data-[state=active]:bg-white data-[state=active]:text-[#003366] bg-white/10 text-white hover:bg-white/20 py-4 rounded-xl shadow-lg border border-white/20 transition-all font-bold text-lg">Charges</TabsTrigger>
              <TabsTrigger value="denuncias" className="data-[state=active]:bg-white data-[state=active]:text-[#003366] bg-white/10 text-white hover:bg-white/20 py-4 rounded-xl shadow-lg border border-white/20 transition-all font-bold text-lg">Denúncias ({denuncias.length})</TabsTrigger>
            </TabsList>

            {/* --- NEWS TAB --- */}
            <TabsContent value="news" className="space-y-8">
              {/* Editor */}
              <div className="bg-white/10 backdrop-blur-md rounded-3xl shadow-2xl border border-white/20 p-8">
                <h2 className="text-2xl font-bold text-white mb-6">
                  {editingNewsId ? 'Editar Notícia' : 'Criar Nova Notícia'}
                </h2>
                <form onSubmit={handleNewsSubmit} className="space-y-6">
                  <div>
                    <label className="block text-sm font-semibold text-white mb-2">Título</label>
                    <input
                      type="text"
                      value={newsForm.title}
                      onChange={(e) => setNewsForm({ ...newsForm, title: e.target.value })}
                      className="w-full px-4 py-3 bg-white border-2 border-transparent rounded-xl focus:border-[#007FFF] outline-none text-gray-900 font-medium"
                      required
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div>
                      <label className="block text-sm font-semibold text-white mb-2">Conteúdo</label>
                      <textarea
                        value={newsForm.content}
                        onChange={(e) => setNewsForm({ ...newsForm, content: e.target.value })}
                        className="w-full h-64 px-4 py-3 bg-white border-2 border-transparent rounded-xl focus:border-[#007FFF] outline-none resize-none text-gray-900 font-medium"
                        required
                      />
                    </div>
                    
                    <div className="space-y-6">
                      <div>
                        <label className="block text-sm font-semibold text-white mb-2">Imagem</label>
                        <div className="flex items-center gap-4">
                          <input
                            type="file"
                            accept="image/*"
                            onChange={(e) => setNewsForm({ ...newsForm, image: e.target.files[0] })}
                            className="flex-1 px-4 py-2 bg-white/20 border border-white/30 rounded-xl text-sm text-white file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-white file:text-[#003366] hover:file:bg-blue-50"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-sm font-semibold text-white mb-3">Layout da Notícia</label>
                        <div className="grid grid-cols-2 gap-3">
                          <button
                            type="button"
                            onClick={() => setNewsForm({ ...newsForm, layout: 'top' })}
                            className={`p-4 border rounded-xl flex flex-col items-center gap-2 transition-colors ${newsForm.layout === 'top' ? 'bg-white text-[#003366] border-white' : 'bg-white/10 text-white border-white/20 hover:bg-white/20'}`}
                          >
                            <ImageIcon className="w-6 h-6" />
                            <span className="text-xs font-bold">Imagem no Topo</span>
                          </button>
                          <button
                            type="button"
                            onClick={() => setNewsForm({ ...newsForm, layout: 'left' })}
                            className={`p-4 border rounded-xl flex flex-col items-center gap-2 transition-colors ${newsForm.layout === 'left' ? 'bg-white text-[#003366] border-white' : 'bg-white/10 text-white border-white/20 hover:bg-white/20'}`}
                          >
                            <AlignLeft className="w-6 h-6" />
                            <span className="text-xs font-bold">Imagem à Esquerda</span>
                          </button>
                          <button
                            type="button"
                            onClick={() => setNewsForm({ ...newsForm, layout: 'right' })}
                            className={`p-4 border rounded-xl flex flex-col items-center gap-2 transition-colors ${newsForm.layout === 'right' ? 'bg-white text-[#003366] border-white' : 'bg-white/10 text-white border-white/20 hover:bg-white/20'}`}
                          >
                            <AlignRight className="w-6 h-6" />
                            <span className="text-xs font-bold">Imagem à Direita</span>
                          </button>
                          <button
                            type="button"
                            onClick={() => setNewsForm({ ...newsForm, layout: 'text-only' })}
                            className={`p-4 border rounded-xl flex flex-col items-center gap-2 transition-colors ${newsForm.layout === 'text-only' ? 'bg-white text-[#003366] border-white' : 'bg-white/10 text-white border-white/20 hover:bg-white/20'}`}
                          >
                            <AlignJustify className="w-6 h-6" />
                            <span className="text-xs font-bold">Apenas Texto</span>
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="flex gap-4 pt-4">
                    <Button type="submit" disabled={submittingNews} className="bg-white text-[#003366] hover:bg-blue-50 font-bold px-8 py-6 rounded-xl">
                      {submittingNews ? 'Salvando...' : (editingNewsId ? 'Atualizar Notícia' : 'Publicar Notícia')}
                    </Button>
                    {editingNewsId && (
                      <Button type="button" variant="outline" onClick={() => { setNewsForm({ title: '', content: '', layout: 'top', image: null }); setEditingNewsId(null); }} className="bg-transparent border-white/30 text-white hover:bg-white/10 py-6 rounded-xl">
                        Cancelar
                      </Button>
                    )}
                  </div>
                </form>
              </div>

              {/* List */}
              <div className="bg-white/10 backdrop-blur-md rounded-3xl shadow-2xl border border-white/20 p-8">
                <h2 className="text-2xl font-bold text-white mb-6">Notícias Publicadas</h2>
                <div className="space-y-4">
                  {news.map((item) => {
                    return (
                      <div key={item.id} className="flex items-center justify-between p-5 bg-white/5 border border-white/10 rounded-xl hover:bg-white/10 transition-colors">
                        <div>
                          <h3 className="font-bold text-white text-lg">{item.title}</h3>
                          <p className="text-sm text-blue-200">{formatDate(item.createdAt)}</p>
                        </div>
                        <div className="flex gap-3">
                          <Button onClick={() => handleEditNews(item)} variant="outline" size="sm" className="bg-white/10 border-white/20 text-white hover:bg-white hover:text-[#003366]">
                            <Edit className="w-4 h-4" />
                          </Button>
                          <Button onClick={() => handleDeleteNews(item.id)} variant="outline" size="sm" className="bg-red-500/20 border-red-500/50 text-white hover:bg-red-500">
                            <Trash2 className="w-4 h-4" />
                          </Button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </TabsContent>

            {/* --- CHARGES TAB --- */}
            <TabsContent value="charges" className="space-y-8">
              <div className="bg-white/10 backdrop-blur-md rounded-3xl shadow-2xl border border-white/20 p-8">
                <h2 className="text-2xl font-bold text-white mb-6">Publicar Nova Charge</h2>
                <form onSubmit={handleChargeSubmit} className="space-y-6 max-w-2xl">
                  <div>
                    <label className="block text-sm font-semibold text-white mb-2">Título da Charge</label>
                    <input
                      type="text"
                      value={chargeForm.title}
                      onChange={(e) => setChargeForm({ ...chargeForm, title: e.target.value })}
                      className="w-full px-4 py-3 bg-white border-2 border-transparent rounded-xl focus:border-[#007FFF] outline-none text-gray-900 font-medium"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-white mb-2">Arquivo de Imagem</label>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={(e) => setChargeForm({ ...chargeForm, image: e.target.files[0] })}
                      className="w-full px-4 py-2 bg-white/20 border border-white/30 rounded-xl text-sm text-white file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-white file:text-[#003366] hover:file:bg-blue-50"
                      required
                    />
                  </div>
                  <Button type="submit" disabled={submittingCharge} className="bg-white text-[#003366] hover:bg-blue-50 font-bold px-8 py-6 rounded-xl">
                    {submittingCharge ? 'Enviando...' : 'Publicar Charge'}
                  </Button>
                </form>
              </div>

              <div className="bg-white/10 backdrop-blur-md rounded-3xl shadow-2xl border border-white/20 p-8">
                <h2 className="text-2xl font-bold text-white mb-6">Charges Publicadas</h2>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                  {charges.map((charge) => (
                    <div key={charge.id} className="relative group rounded-2xl overflow-hidden border border-white/20 aspect-square bg-white/5">
                      {charge.image && (
                        <img src={pb.files.getUrl(charge, charge.image)} alt={charge.title} className="w-full h-full object-cover" />
                      )}
                      <div className="absolute inset-0 bg-[#003366]/80 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center p-4 text-center backdrop-blur-sm">
                        <p className="text-white font-bold text-lg mb-4 line-clamp-2">{charge.title}</p>
                        <Button onClick={() => handleDeleteCharge(charge.id)} size="sm" variant="destructive" className="bg-red-500 hover:bg-red-600 text-white rounded-xl">
                          <Trash2 className="w-4 h-4 mr-2" /> Excluir
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </TabsContent>

            {/* --- DENUNCIAS TAB --- */}
            <TabsContent value="denuncias">
              <div className="bg-white/10 backdrop-blur-md rounded-3xl shadow-2xl border border-white/20 p-8">
                <h2 className="text-2xl font-bold text-white mb-6">Denúncias Recebidas</h2>
                {denuncias.length === 0 ? (
                  <p className="text-blue-200 text-center py-8 text-lg">Nenhuma denúncia recebida ainda.</p>
                ) : (
                  <div className="space-y-6">
                    {denuncias.map((item) => (
                      <div key={item.id} className="bg-white/5 border border-white/20 rounded-2xl p-6 hover:bg-white/10 transition-colors">
                        <div className="flex flex-col md:flex-row items-start justify-between gap-6">
                          <div className="flex-1">
                            <div className="flex items-center gap-3 mb-4">
                              {item.status === 'new' ? (
                                <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-bold bg-yellow-400 text-yellow-900 uppercase tracking-wider shadow-sm">
                                  <AlertCircle className="w-3 h-3 mr-1" /> Nova
                                </span>
                              ) : (
                                <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-bold bg-green-400 text-green-900 uppercase tracking-wider shadow-sm">
                                  <CheckCircle className="w-3 h-3 mr-1" /> Revisada
                                </span>
                              )}
                              <span className="text-sm text-blue-200 font-medium">{formatDate(item.createdAt)}</span>
                            </div>
                            <p className="text-white text-lg leading-relaxed whitespace-pre-wrap">{item.content}</p>
                          </div>
                          <div className="flex flex-row md:flex-col gap-3 w-full md:w-auto">
                            {item.status === 'new' && (
                              <Button onClick={() => handleMarkReviewed(item.id)} variant="outline" size="sm" className="flex-1 md:flex-none bg-green-500/20 border-green-400 text-white hover:bg-green-500 rounded-xl">
                                <CheckCircle className="w-4 h-4 mr-2" /> Marcar Revisada
                              </Button>
                            )}
                            <Button onClick={() => handleDeleteDenuncia(item.id)} variant="outline" size="sm" className="flex-1 md:flex-none bg-red-500/20 border-red-500/50 text-white hover:bg-red-500 rounded-xl">
                              <Trash2 className="w-4 h-4 mr-2" /> Excluir
                            </Button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </TabsContent>

          </Tabs>
        </div>
      </div>
    </>
  );
};

export default AdminDashboard;