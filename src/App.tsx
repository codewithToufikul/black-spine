import React, { useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation, Navigate } from 'react-router-dom';

// Corporate Pages
import { HomePage } from './pages/corporate/HomePage';
import { AboutPage } from './pages/corporate/AboutPage';
import { VenturesListPage } from './pages/corporate/VenturesListPage';
import { VentureDetailPage } from './pages/corporate/VentureDetailPage';
import { LeadershipPage } from './pages/corporate/LeadershipPage';
import { ContactPage } from './pages/corporate/ContactPage';

// Workspace Components & Pages
import { WorkspaceLayout } from './components/workspace/WorkspaceLayout';
import { WorkspaceDashboard } from './pages/workspace/WorkspaceDashboard';
import { WorkspaceVentureDocsPage } from './pages/workspace/WorkspaceVentureDocsPage';
import { WorkspaceDocDetailPage } from './pages/workspace/WorkspaceDocDetailPage';
import { WorkspaceDocumentsManager } from './pages/workspace/WorkspaceDocumentsManager';
import { WorkspaceCreateDocPage } from './pages/workspace/WorkspaceCreateDocPage';
import { WorkspaceResourcesPage } from './pages/workspace/WorkspaceResourcesPage';
import { WorkspaceUpdatesPage } from './pages/workspace/WorkspaceUpdatesPage';
import { WorkspaceSettingsPage } from './pages/workspace/WorkspaceSettingsPage';

// Auto scroll to top on route navigation
const ScrollToTop: React.FC = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
};

export const App: React.FC = () => {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Routes>
        {/* Public Corporate Website */}
        <Route path="/" element={<HomePage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/ventures" element={<VenturesListPage />} />
        <Route path="/ventures/:slug" element={<VentureDetailPage />} />
        <Route path="/leadership" element={<LeadershipPage />} />
        <Route path="/contact" element={<ContactPage />} />

        {/* Central Documentation & Enterprise Knowledge Portal */}
        <Route path="/workspace" element={<WorkspaceLayout />}>
          <Route index element={<WorkspaceDashboard />} />
          <Route path="ventures" element={<Navigate to="/workspace" replace />} />
          <Route path="ventures/:slug" element={<WorkspaceVentureDocsPage />} />
          <Route path="ventures/:slug/docs" element={<WorkspaceVentureDocsPage />} />
          <Route path="ventures/:slug/docs/:documentSlug" element={<WorkspaceDocDetailPage />} />
          <Route path="documents" element={<WorkspaceDocumentsManager />} />
          <Route path="documents/new" element={<WorkspaceCreateDocPage />} />
          <Route path="documents/edit/:id" element={<WorkspaceCreateDocPage />} />
          <Route path="resources" element={<WorkspaceResourcesPage />} />
          <Route path="updates" element={<WorkspaceUpdatesPage />} />
          <Route path="settings" element={<WorkspaceSettingsPage />} />
        </Route>

        {/* Catch-all fallback */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
};

export default App;
