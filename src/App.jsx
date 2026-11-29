import { lazy } from 'react';
import { Route, Routes } from 'react-router-dom';
import { ScrollToTop } from './components/common/Misc';
import PublicLayout from './components/layout/PublicLayout';
import Home from './pages/Home';

// Route-level code splitting keeps the first load small.
const About = lazy(() => import('./pages/About'));
const Services = lazy(() => import('./pages/Services'));
const ServiceDetail = lazy(() => import('./pages/ServiceDetail'));
const Solutions = lazy(() => import('./pages/Solutions'));
const Industries = lazy(() => import('./pages/Industries'));

const Contact = lazy(() => import('./pages/Contact'));
const ProductPage = lazy(() => import('./pages/ProductPage'));
const NotFound = lazy(() => import('./pages/NotFound'));
const PrivacyPolicy = lazy(() => import('./pages/Legal').then((m) => ({ default: m.PrivacyPolicy })));
const Terms = lazy(() => import('./pages/Legal').then((m) => ({ default: m.Terms })));

export default function App() {
  return (
    <>
      <ScrollToTop />
      <Routes>
        <Route element={<PublicLayout />}>
          <Route index element={<Home />} />
          <Route path="about" element={<About />} />
          <Route path="services" element={<Services />} />
          <Route path="services/:slug" element={<ServiceDetail />} />
          <Route path="solutions" element={<Solutions />} />
          <Route path="industries" element={<Industries />} />

          <Route path="contact" element={<Contact />} />
          <Route path="products/:slug" element={<ProductPage />} />
          <Route path="privacy-policy" element={<PrivacyPolicy />} />
          <Route path="terms" element={<Terms />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </>
  );
}
