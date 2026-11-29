/**
 * Product registry. Products are separate from services and stay hidden until launch.
 *
 * - visible:  show the product in the "Products" navigation menu and footer.
 * - launched: make /products/:slug reachable. Until then the route returns 404.
 *
 * The Products menu only appears once at least one product is visible, so the
 * site never advertises Matumm ERP before the company officially launches it.
 * To launch: set visible + launched to true and fill in the landing-page content
 * in src/pages/ProductPage.jsx (or add a dedicated page and point `component` at it).
 */
export const PRODUCTS = [
  {
    slug: 'matumm-erp',
    name: 'Matumm ERP',
    summary: 'Business management platform for finance, inventory and operations.',
    visible: false,
    launched: false,
    // Future: external app login, docs and demo-booking links.
    appUrl: null,
    docsUrl: null,
  },
];

export const visibleProducts = () => PRODUCTS.filter((p) => p.visible);
export const findLaunchedProduct = (slug) => PRODUCTS.find((p) => p.slug === slug && p.launched);
