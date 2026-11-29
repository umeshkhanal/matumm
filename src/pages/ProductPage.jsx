import { useParams } from 'react-router-dom';
import CTASection from '../components/sections/CTASection';
import PageHeader from '../components/sections/PageHeader';
import { findLaunchedProduct } from '../config/products';
import { useSeo } from '../hooks/useSeo';
import NotFound from './NotFound';

/**
 * Generic product landing page, reachable only for products marked `launched`
 * in src/config/products.js. Extend with screenshots, features, pricing,
 * demo booking and documentation links when Matumm ERP launches.
 */
export default function ProductPage() {
  const { slug } = useParams();
  const product = findLaunchedProduct(slug);
  useSeo({ title: product?.name || 'Not found', description: product?.summary, path: `/products/${slug}`, noindex: !product });
  if (!product) return <NotFound />;

  return (
    <>
      <PageHeader eyebrow="Product" title={product.name} description={product.summary} breadcrumbs={[{ label: product.name }]} />
      {/* Product sections (features, screenshots, pricing, demo booking) go here. */}
      <CTASection title={`Interested in ${product.name}?`} cta="Book a demo" />
    </>
  );
}
