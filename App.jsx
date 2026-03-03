import React from 'react';
import { Route, Routes, BrowserRouter as Router } from 'react-router-dom';
import { AuthProvider } from '@/contexts/AuthContext.jsx';
import ScrollToTop from '@/components/ScrollToTop.jsx';
import ProtectedRoute from '@/components/ProtectedRoute.jsx';
import Header from '@/components/Header.jsx';
import Footer from '@/components/Footer.jsx';
import HomePage from '@/pages/HomePage.jsx';
import NoticiasPage from '@/pages/NoticiasPage.jsx';
import NewsDetailPage from '@/pages/NewsDetailPage.jsx';
import ChargesPage from '@/pages/ChargesPage.jsx';
import DenunciaPage from '@/pages/DenunciaPage.jsx';
import NotaEsclarecimentoPage from '@/pages/NotaEsclarecimentoPage.jsx';
import LoginPage from '@/pages/LoginPage.jsx';
import AdminDashboard from '@/pages/AdminDashboard.jsx';
import { Toaster } from '@/components/ui/toaster';

function App() {
  return (
    <AuthProvider>
      <Router>
        <ScrollToTop />
        <div className="flex flex-col min-h-screen bg-theme-gradient">
          <Header />
          <main className="flex-1 flex flex-col">
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/noticias" element={<NoticiasPage />} />
              <Route path="/noticias/:id" element={<NewsDetailPage />} />
              <Route path="/charges" element={<ChargesPage />} />
              <Route path="/denunciar" element={<DenunciaPage />} />
              <Route path="/nota-esclarecimento" element={<NotaEsclarecimentoPage />} />
              <Route path="/login" element={<LoginPage />} />
              <Route 
                path="/admin" 
                element={
                  <ProtectedRoute>
                    <AdminDashboard />
                  </ProtectedRoute>
                } 
              />
            </Routes>
          </main>
          <Footer />
        </div>
        <Toaster />
      </Router>
    </AuthProvider>
  );
}

export default App;