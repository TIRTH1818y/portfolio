import React, { useState, useEffect } from 'react';
import type { PortfolioData } from './types';
import { dataService } from './services/dataService';
import { ThemeProvider } from './context/ThemeContext';
import { AuthProvider, useAuth } from './context/AuthContext';

// Common 3D & Cursor components
import { CustomCursor } from './components/common/CustomCursor';
import { Preloader3D } from './components/common/Preloader3D';
import { ScrollReveal } from './components/common/ScrollReveal';
import { GlobalBackgroundScene } from './components/3d/GlobalBackgroundScene';

// Public Redesigned 3D Experience components
import { HeaderNav } from './components/public/HeaderNav';
import { HeroRedesign } from './components/public/HeroRedesign';
import { ProjectMarquee } from './components/public/ProjectMarquee';
import { AboutRedesign } from './components/public/AboutRedesign';
import { SkillsRedesign } from './components/public/SkillsRedesign';
import { ProjectsRedesign } from './components/public/ProjectsRedesign';
import { ExperienceRedesign } from './components/public/ExperienceRedesign';
import { ServicesRedesign } from './components/public/ServicesRedesign';
import { DigitalLabSection } from './components/public/DigitalLabSection';
import { BlogSection } from './components/public/BlogSection';
import { ConnectSection } from './components/public/ConnectSection';
import { GitHubSection } from './components/public/GitHubSection';
import { ContactRedesign } from './components/public/ContactRedesign';
import { FooterRedesign } from './components/public/FooterRedesign';
import { NotFound3D } from './components/public/NotFound3D';

// Modals and Admin Layout
import { ResumeModal } from './components/public/ResumeModal';
import { AdminLoginModal } from './components/admin/AdminLoginModal';
import { AdminLayout } from './components/admin/AdminLayout';

const PortfolioContent: React.FC = () => {
  const [data, setData] = useState<PortfolioData>(dataService.getData());
  const [loading, setLoading] = useState(true);
  const [resumeModalOpen, setResumeModalOpen] = useState(false);
  const [adminLoginModalOpen, setAdminLoginModalOpen] = useState(false);
  const [adminPanelOpen, setAdminPanelOpen] = useState(false);
  const { isAuthenticated } = useAuth();
  const isUnknownRoute =
    typeof window !== 'undefined' &&
    window.location.pathname !== '/' &&
    window.location.pathname !== '/index.html';

  useEffect(() => {
    const unsubscribe = dataService.subscribe((newData) => {
      setData({ ...newData });
    });
    return unsubscribe;
  }, []);

  // Sync CMS SEO Settings to document head
  useEffect(() => {
    const { seoSettings } = data;
    if (!seoSettings) return;
    if (seoSettings.websiteTitle) {
      document.title = seoSettings.websiteTitle;
    }
    const setMeta = (selector: string, content: string) => {
      if (!content) return;
      const el = document.querySelector(selector);
      if (el) el.setAttribute('content', content);
    };
    setMeta('meta[name="description"]', seoSettings.metaDescription);
    setMeta('meta[name="keywords"]', seoSettings.keywords);
    setMeta('meta[property="og:title"]', seoSettings.websiteTitle);
    setMeta('meta[property="og:description"]', seoSettings.metaDescription);
    setMeta('meta[property="og:image"]', seoSettings.ogImage);
    if (seoSettings.canonicalUrl) {
      let link = document.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
      if (!link) {
        link = document.createElement('link');
        link.rel = 'canonical';
        document.head.appendChild(link);
      }
      link.href = seoSettings.canonicalUrl;
    }
  }, [data]);

  if (isUnknownRoute) {
    return <NotFound3D />;
  }

  const handleOpenAdmin = () => {
    if (isAuthenticated) {
      setAdminPanelOpen(true);
    } else {
      setAdminLoginModalOpen(true);
    }
  };

  return (
    <div className="min-h-screen text-white selection:bg-indigo-500 selection:text-white relative overflow-x-hidden">
      {/* 3D Preloader Screen */}
      {loading && <Preloader3D onComplete={() => setLoading(false)} />}

      {/* Custom Precision Cursor */}
      <CustomCursor />

      {/* Persistent Three.js Background Canvas Layer */}
      <GlobalBackgroundScene
        threeSettings={data.threeSettings}
        themeSettings={data.themeSettings}
      />

      {/* Floating Minimal Navigation Bar */}
      <HeaderNav
        data={data}
        onOpenAdmin={handleOpenAdmin}
        onOpenResume={() => setResumeModalOpen(true)}
      />

      {/* Main 3D Editorial Portfolio Sections */}
      <main className="relative z-10">
        <HeroRedesign data={data} onOpenResume={() => setResumeModalOpen(true)} />
        <ScrollReveal yOffset={16}>
          <ProjectMarquee />
        </ScrollReveal>
        <ScrollReveal>
          <AboutRedesign data={data} />
        </ScrollReveal>
        <ScrollReveal>
          <SkillsRedesign data={data} />
        </ScrollReveal>
        <ScrollReveal>
          <ProjectsRedesign data={data} />
        </ScrollReveal>
        <ScrollReveal>
          <ExperienceRedesign data={data} />
        </ScrollReveal>
        <ScrollReveal>
          <ServicesRedesign data={data} />
        </ScrollReveal>
        <ScrollReveal>
          <DigitalLabSection data={data} />
        </ScrollReveal>
        <ScrollReveal>
          <BlogSection data={data} />
        </ScrollReveal>
        <ScrollReveal>
          <GitHubSection />
        </ScrollReveal>
        <ScrollReveal>
          <ConnectSection data={data} />
        </ScrollReveal>
        <ScrollReveal>
          <ContactRedesign data={data} />
        </ScrollReveal>
      </main>

      {/* Editorial 3D Footer */}
      <ScrollReveal yOffset={24}>
        <FooterRedesign data={data} onOpenAdmin={handleOpenAdmin} />
      </ScrollReveal>

      {/* Resume Modal */}
      {resumeModalOpen && (
        <ResumeModal
          resume={data.resume}
          onClose={() => setResumeModalOpen(false)}
        />
      )}

      {/* Admin Login Modal */}
      <AdminLoginModal
        isOpen={adminLoginModalOpen}
        onClose={() => setAdminLoginModalOpen(false)}
        onSuccess={() => {
          setAdminLoginModalOpen(false);
          setAdminPanelOpen(true);
        }}
      />

      {/* Protected Admin CMS Dashboard Panel */}
      {adminPanelOpen && isAuthenticated && (
        <AdminLayout
          data={data}
          onCloseAdmin={() => setAdminPanelOpen(false)}
        />
      )}
    </div>
  );
};

export default function App() {
  return (
    <AuthProvider>
      <ThemeProvider>
        <PortfolioContent />
      </ThemeProvider>
    </AuthProvider>
  );
}
