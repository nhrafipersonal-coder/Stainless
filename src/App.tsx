/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { ErrorBoundary } from './components/ErrorBoundary';
import { Footer } from './components/Footer';
import { MagneticCursor } from './components/MagneticCursor';
import { Navbar } from './components/Navbar';
import { OrderConfirmationModal } from './components/OrderConfirmationModal';
import { FirebaseProvider } from './contexts/FirebaseContext';
import { AboutPage } from './pages/AboutPage';
import { HomePage } from './pages/HomePage';
import { OrderPortalPage } from './pages/OrderPortalPage';
import { PortfolioPage } from './pages/PortfolioPage';
import { RescueLabPage } from './pages/RescueLabPage';
import { ServicesPage } from './pages/ServicesPage';
import {
  PageRoute,
  ProjectOrderRecord,
  ProjectStage,
  ServiceId,
} from './types';

function routeFromPathname(pathname: string): PageRoute {
  const clean = pathname.replace(/\/+$/, '') || '/';
  switch (clean) {
    case '/rescue':
      return 'rescue';
    case '/services':
      return 'services';
    case '/portfolio':
      return 'portfolio';
    case '/about':
      return 'about';
    case '/order':
      return 'order';
    default:
      return 'home';
  }
}

function pathnameFromRoute(route: PageRoute): string {
  return route === 'home' ? '/' : `/${route}`;
}

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageRoute>(() =>
    typeof window !== 'undefined'
      ? routeFromPathname(window.location.pathname)
      : 'home'
  );
  const [preselectedServices, setPreselectedServices] = useState<ServiceId[]>([
    'vibe-rescue',
  ]);
  const [preselectedStage, setPreselectedStage] =
    useState<ProjectStage>('vibe-fix');
  const [selectionTimestamp, setSelectionTimestamp] = useState(0);
  const [activeOrderModal, setActiveOrderModal] =
    useState<ProjectOrderRecord | null>(null);
  const [portalLookupId, setPortalLookupId] = useState('');

  useEffect(() => {
    const handlePopState = () => {
      setCurrentPage(routeFromPathname(window.location.pathname));
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const navigateTo = (page: PageRoute) => {
    setCurrentPage(page);
    if (typeof window !== 'undefined') {
      const targetPath = pathnameFromRoute(page);
      if (window.location.pathname !== targetPath) {
        window.history.pushState({}, '', targetPath);
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleStartOrder = (
    services: ServiceId[],
    stage: ProjectStage = 'scratch'
  ) => {
    setPreselectedServices(services);
    setPreselectedStage(stage);
    setSelectionTimestamp(Date.now());
    navigateTo('order');
  };

  const handleTrackOrderFromModal = (orderId: string) => {
    setActiveOrderModal(null);
    setPortalLookupId(orderId);
    navigateTo('order');
  };

  return (
    <ErrorBoundary>
      <FirebaseProvider>
        <div className="min-h-screen bg-[#F4F4F0] text-[#0B0B0F]">
          <MagneticCursor />
          <Navbar currentPage={currentPage} onNavigate={navigateTo} />

          <main className="min-h-[75vh]">
            <div key={currentPage} className="page-enter">
              {currentPage === 'home' ? (
                <HomePage
                  onNavigate={navigateTo}
                  onOrderCreated={(order) => setActiveOrderModal(order)}
                />
              ) : null}
              {currentPage === 'rescue' ? (
                <RescueLabPage onStartOrder={handleStartOrder} />
              ) : null}
              {currentPage === 'services' ? (
                <ServicesPage onStartOrder={handleStartOrder} />
              ) : null}
              {currentPage === 'portfolio' ? (
                <PortfolioPage onStartOrder={handleStartOrder} />
              ) : null}
              {currentPage === 'about' ? (
                <AboutPage onStartOrder={handleStartOrder} />
              ) : null}
              {currentPage === 'order' ? (
                <OrderPortalPage
                  preselectedServices={preselectedServices}
                  preselectedStage={preselectedStage}
                  selectionTimestamp={selectionTimestamp}
                  initialLookupId={portalLookupId}
                  onOrderCreated={(order) => setActiveOrderModal(order)}
                />
              ) : null}
            </div>
          </main>

          <Footer onNavigate={navigateTo} />

          <OrderConfirmationModal
            order={activeOrderModal}
            onClose={() => setActiveOrderModal(null)}
            onTrackOrder={handleTrackOrderFromModal}
          />
        </div>
      </FirebaseProvider>
    </ErrorBoundary>
  );
}
