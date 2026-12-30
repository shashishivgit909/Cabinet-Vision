import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { FavoritesProvider } from './context/FavoritesContext';
import { Layout } from './components/Layout';
import { HomePage } from './pages/HomePage';
import { AboutTeamPage } from './pages/AboutTeamPage';
import { GalleryPage } from './pages/GalleryPage';
import { PartnerCollectionPage } from './pages/PartnerCollectionPage';
import { DesignDetailPage } from './pages/DesignDetailPage';
import { FavoritesPage } from './pages/FavoritesPage';
import { BlogPage } from './pages/BlogPage';
import { ContactPage } from './pages/ContactPage';
import { PrivacyPolicyPage } from './pages/PrivacyPolicyPage';

export function App() {
  return (
    <FavoritesProvider>
      <BrowserRouter>
        <Routes>
          <Route element={<Layout />}>
            <Route index element={<HomePage />} />
            <Route path="about-the-team" element={<AboutTeamPage />} />
            <Route path="gallery" element={<GalleryPage />} />
            <Route path="collections/:partnerSlug" element={<PartnerCollectionPage />} />
            <Route path="collections" element={<Navigate to="/gallery" replace />} />
            <Route path="design/:designId" element={<DesignDetailPage />} />
            <Route path="favorites" element={<FavoritesPage />} />
            <Route path="services-9" element={<Navigate to="/gallery" replace />} />
            <Route path="blog" element={<BlogPage />} />
            <Route path="contact" element={<ContactPage />} />
            <Route path="privacy-policy" element={<PrivacyPolicyPage />} />
            <Route path="english-privacy-policy" element={<Navigate to="/privacy-policy" replace />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </FavoritesProvider>
  );
}

export default App;
