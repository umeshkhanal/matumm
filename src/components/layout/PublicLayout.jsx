import { Suspense } from 'react';
import { Outlet } from 'react-router-dom';
import { PageLoader } from '../common/Misc';
import Footer from './Footer';
import Header from './Header';

export default function PublicLayout() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />

      <main id="main" className="flex-1">
        <Suspense
          fallback={
            <div className="bg-navy-900 pt-[72px]">
              <PageLoader />
            </div>
          }
        >
          <Outlet />
        </Suspense>
      </main>

      <Footer />
    </div>
  );
}