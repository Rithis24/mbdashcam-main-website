import React, { useState } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import ScrollToTop from './components/ScrollToTop';
import ScrollAnimationManager from './components/ScrollAnimationManager';
import Header from './components/Header';
import Footer from './components/Footer';
import OrderModal from './components/OrderModal';

// Pages
import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import ProductsPage from './pages/ProductsPage';
import ProductDetailPage from './pages/ProductDetailPage';
import ApplicationsPage from './pages/ApplicationsPage';
import WarrantyPage from './pages/WarrantyPage';
import ResourcesPage from './pages/ResourcesPage';
import GalleryPage from './pages/GalleryPage';
import VideoGalleryPage from './pages/VideoGalleryPage';
import EventGalleryPage from './pages/EventGalleryPage';
import PhotoGalleryPage from './pages/PhotoGalleryPage';
import DownloadsPage from './pages/DownloadsPage';
import CertificatesPage from './pages/CertificatesPage';
import PartnersPage from './pages/PartnersPage';
import ContactPage from './pages/ContactPage';
import NotFoundPage from './pages/NotFoundPage';

export default function App() {
  const [orderModalOpen, setOrderModalOpen] = useState(false);
  const [selectedProductForOrder, setSelectedProductForOrder] = useState(null);

  const handleOpenOrder = (product = null) => {
    setSelectedProductForOrder(product);
    setOrderModalOpen(true);
  };

  const handleCloseOrder = () => {
    setOrderModalOpen(false);
    setSelectedProductForOrder(null);
  };

  return (
    <BrowserRouter>
      <ScrollToTop />
      <ScrollAnimationManager />

      {/* Header with Navigation & Mega Menu */}
      <Header onOpenOrder={() => handleOpenOrder(null)} />

      {/* Main Content Viewport */}
      <main style={{ minHeight: 'calc(100vh - 140px)' }}>
        <Routes>
          <Route path="/" element={<HomePage onOpenOrder={handleOpenOrder} />} />
          <Route path="/about" element={<AboutPage onOpenOrder={handleOpenOrder} />} />
          <Route path="/about-us" element={<Navigate to="/about" replace />} />

          {/* Products & Subcategories */}
          <Route path="/products" element={<ProductsPage onOpenOrder={handleOpenOrder} />} />
          <Route path="/products/:categorySlug" element={<ProductsPage onOpenOrder={handleOpenOrder} />} />
          <Route path="/product-category/:categorySlug" element={<ProductsPage onOpenOrder={handleOpenOrder} />} />
          <Route path="/shop" element={<Navigate to="/products" replace />} />
          <Route path="/product/:productId" element={<ProductDetailPage onOpenOrder={handleOpenOrder} />} />

          {/* Applications */}
          <Route path="/applications" element={<ApplicationsPage onOpenOrder={handleOpenOrder} />} />
          <Route path="/applications/:appId" element={<ApplicationsPage onOpenOrder={handleOpenOrder} />} />

          {/* Warranty Registration */}
          <Route path="/warranty" element={<WarrantyPage />} />
          <Route path="/warranty-registration" element={<Navigate to="/warranty" replace />} />

          {/* Resources & FAQs */}
          <Route path="/resources" element={<ResourcesPage />} />
          <Route path="/faqs" element={<Navigate to="/resources" replace />} />
          <Route path="/faq" element={<Navigate to="/resources" replace />} />
          <Route path="/reviews" element={<Navigate to="/about" replace />} />

          {/* Gallery & Dedicated Media Pages */}
          <Route path="/gallery" element={<GalleryPage onOpenOrder={handleOpenOrder} />} />
          <Route path="/video-gallery" element={<VideoGalleryPage onOpenOrder={handleOpenOrder} />} />
          <Route path="/gallery/videos" element={<VideoGalleryPage onOpenOrder={handleOpenOrder} />} />
          <Route path="/event-gallery" element={<EventGalleryPage onOpenOrder={handleOpenOrder} />} />
          <Route path="/events" element={<EventGalleryPage onOpenOrder={handleOpenOrder} />} />
          <Route path="/gallery/events" element={<EventGalleryPage onOpenOrder={handleOpenOrder} />} />
          <Route path="/photo-gallery" element={<PhotoGalleryPage onOpenOrder={handleOpenOrder} />} />
          <Route path="/gallery/photos" element={<PhotoGalleryPage onOpenOrder={handleOpenOrder} />} />
          <Route path="/gallery/:galleryType" element={<GalleryPage onOpenOrder={handleOpenOrder} />} />

          {/* Downloads & Subcategories */}
          <Route path="/downloads" element={<DownloadsPage onOpenOrder={handleOpenOrder} />} />
          <Route path="/downloads/:downloadType" element={<DownloadsPage onOpenOrder={handleOpenOrder} />} />
          <Route path="/download" element={<Navigate to="/downloads" replace />} />
          <Route path="/brochure" element={<Navigate to="/downloads" replace />} />

          {/* Certificates */}
          <Route path="/certificates" element={<CertificatesPage onOpenOrder={handleOpenOrder} />} />
          <Route path="/our-certificates" element={<Navigate to="/certificates" replace />} />

          {/* Channel Partners & OEM */}
          <Route path="/partners" element={<PartnersPage onOpenOrder={handleOpenOrder} />} />
          <Route path="/channel-partners" element={<Navigate to="/partners" replace />} />
          <Route path="/our-partners" element={<Navigate to="/partners" replace />} />

          {/* Contact Us */}
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/contact-us" element={<Navigate to="/contact" replace />} />

          {/* 404 Catch-All */}
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>

      {/* Footer */}
      <Footer onOpenOrder={() => handleOpenOrder(null)} />

      {/* Global Order / Trade Quotation Modal */}
      <OrderModal
        isOpen={orderModalOpen}
        onClose={handleCloseOrder}
        preselectedProduct={selectedProductForOrder}
      />
    </BrowserRouter>
  );
}
