import { getTranslations } from 'next-intl/server';
import Link from 'next/link';

interface Product {
  name: string;
  price: string;
  image: string;
  badge?: string;
  category: string;
}

const PRODUCTS = [
  {
    name: 'Tower 28 Lip Oil',
    price: '$24.500 ARS',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuC4ZKxopcUtuYvPVCVQxQTtQtjJCIdVrjJtwlS1u-JNZYyLqzcB_Z288YPIqGY_XBIBYzoGfQJnnx5cNVCl1ipp8ZOBUD8BRDDDC-AInRCyoMa1QTvyhxbLbaoH2hZGKZqXZfasjQKx-OhOzHWNmL8OJTbUCSfpxanlZ3gNk4AGUc9amIEJPLJEjnBUR0bM6iQxH5NkpsroRrQKQLyr9JI5LDGsRbKQwSk5rU2lKizydAhOEkFPUVgfyQ',
    badge: 'EN DEPÓSITO',
    category: 'LABIOS',
  },
  {
    name: 'Rare Beauty Soft Pinch',
    price: '$28.900 ARS',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuC4ZKxopcUtuYvPVCVQxQTtQtjJCIdVrjJtwlS1u-JNZYyLqzcB_Z288YPIqGY_XBIBYzoGfQJnnx5cNVCl1ipp8ZOBUD8BRDDDC-AInRCyoMa1QTvyhxbLbaoH2hZGKZqXZfasjQKx-OhOzHWNmL8OJTbUCSfpxanlZ3gNk4AGUc9amIEJPLJEjnBUR0bM6iQxH5NkpsroRrQKQLyr9JI5LDGsRbKQwSk5rU2lKizydAhOEkFPUVgfyQ',
    badge: 'EN DEPÓSITO',
    category: 'RUBOR',
  },
  {
    name: 'Saie Glowy Super Gel',
    price: '$31.200 ARS',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuC4ZKxopcUtuYvPVCVQxQTtQtjJCIdVrjJtwlS1u-JNZYyLqzcB_Z288YPIqGY_XBIBYzoGfQJnnx5cNVCl1ipp8ZOBUD8BRDDDC-AInRCyoMa1QTvyhxbLbaoH2hZGKZqXZfasjQKx-OhOzHWNmL8OJTbUCSfpxanlZ3gNk4AGUc9amIEJPLJEjnBUR0bM6iQxH5NkpsroRrQKQLyr9JI5LDGsRbKQwSk5rU2lKizydAhOEkFPUVgfyQ',
    badge: 'EN DEPÓSITO',
    category: 'ILUMINADORES',
  },
  {
    name: 'Summer Fridays Lip Butter',
    price: '$26.800 ARS',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuC4ZKxopcUtuYvPVCVQxQTtQtjJCIdVrjJtwlS1u-JNZYyLqzcB_Z288YPIqGY_XBIBYzoGfQJnnx5cNVCl1ipp8ZOBUD8BRDDDC-AInRCyoMa1QTvyhxbLbaoH2hZGKZqXZfasjQKx-OhOzHWNmL8OJTbUCSfpxanlZ3gNk4AGUc9amIEJPLJEjnBUR0bM6iQxH5NkpsroRrQKQLyr9JI5LDGsRbKQwSk5rU2lKizydAhOEkFPUVgfyQ',
    badge: 'EN DEPÓSITO',
    category: 'LABIOS',
  },
];

export async function HomeDrops({ locale }: { locale: string }) {
  const t = await getTranslations({ locale, namespace: 'home' });
  const tStore = await getTranslations({ locale, namespace: 'storefront' });

  const categories = [
    { key: 'all', label: tStore('catalog.filters.all') },
    { key: 'lips', label: tStore('catalog.filters.lips') },
    { key: 'blush', label: tStore('catalog.filters.blush') },
    { key: 'highlighter', label: tStore('catalog.filters.highlighter') },
  ];

  return (
    <section className="w-full px-margin py-space-2xl bg-cream border-b-[3px] border-ink">
      <div className="max-w-7xl mx-auto flex flex-col gap-space-xl">
        {/* Encabezado de sección con filtros de chips */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div>
            <span className="font-label-ticker text-label-ticker uppercase px-3 py-1 bg-lemon border-[2px] border-ink shadow-pop-sm text-ink">
              RESTOCK CONFIRMADO CABA
            </span>
            <h2 className="text-headline-lg text-ink uppercase tracking-tight mt-2" style={{ fontFamily: 'var(--font-display)', fontWeight: 700 }}>
              Drops Destacados en $ ARS<span className="text-orange">.</span>
            </h2>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            {categories.map((cat) => (
              <button
                key={cat.key}
                className={`px-4 py-1.5 font-label-md text-label-md uppercase border-[2px] border-ink rounded-full transition-colors ${
                  cat.key === 'all'
                    ? 'bg-ink text-cream'
                    : 'bg-cream text-ink hover:bg-pink hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-pop transition-all'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>
        {/* Grid de 4 Cards Neo-Pop */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-space-lg">
          {[
            {
              name: 'Tower 28 Lip Oil',
              price: '$24.500 ARS',
              image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuC4ZKxopcUtuYvPVCVQxQTtQtjJCIdVrjJtwlS1u-JNZYyLqzcB_Z288YPIqGY_XBIBYzoGfQJnnx5cNVCl1ipp8ZOBUD8BRDDDC-AInRCyoMa1QTvyhxbLbaoH2hZGKZqXZfasjQKx-OhOzHWNmL8OJTbUCSfpxanlZ3gNk4AGUc9amIEJPLJEjnBUR0bM6iQxH5NkpsroRrQKQLyr9JI5LDGsRbKQwSk5rU2lKizydAhOEkFPUVgfyQ',
              badge: 'EN DEPÓSITO',
              badgeColor: 'bg-lemon border-ink',
              category: 'LABIOS',
            },
            {
              name: 'Rare Beauty Soft Pinch',
              price: '$28.900 ARS',
              image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuC4ZKxopcUtuYvPVCVQxQTtQtjJCIdVrjJtwlS1u-JNZYyLqzcB_Z288YPIqGY_XBIBYzoGfQJnnx5cNVCl1ipp8ZOBUD8BRDDDC-AInRCyoMa1QTvyhxbLbaoH2hZGKZqXZfasjQKx-OhOzHWNmL8OJTbUCSfpxanlZ3gNk4AGUc9amIEJPLJEjnBUR0bM6iQxH5NkpsroRrQKQLyr9JI5LDGsRbKQwSk5rU2lKizydAhOEkFPUVgfyQ',
              badge: 'EN DEPÓSITO',
              badgeColor: 'bg-pink border-ink',
              category: 'RUBOR',
            },
            {
              name: 'Saie Glowy Super Gel',
              price: '$31.200 ARS',
              image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuC4ZKxopcUtuYvPVCVQxQTtQtjJCIdVrjJtwlS1u-JNZYyLqzcB_Z288YPIqGY_XBIBYzoGfQJnnx5cNVCl1ipp8ZOBUD8BRDDDC-AInRCyoMa1QTvyhxbLbaoH2hZGKZqXZfasjQKx-OhOzHWNmL8OJTbUCSfpxanlZ3gNk4AGUc9amIEJPLJEjnBUR0bM6iQxH5NkpsroRrQKQLyr9JI5LDGsRbKQwSk5rU2lKizydAhOEkFPUVgfyQ',
              badge: 'EN DEPÓSITO',
              badgeColor: 'bg-aqua border-ink',
              category: 'ILUMINADORES',
            },
            {
              name: 'Summer Fridays Lip Butter',
              price: '$26.800 ARS',
              image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuC4ZKxopcUtuYvPVCVQxQTtQtjJCIdVrjJtwlS1u-JNZYyLqzcB_Z288YPIqGY_XBIBYzoGfQJnnx5cNVCl1ipp8ZOBUD8BRDDDC-AInRCyoMa1QTvyhxbLbaoH2hZGKZqXZfasjQKx-OhOzHWNmL8OJTbUCSfpxanlZ3gNk4AGUc9amIEJPLJEjnBUR0bM6iQxH5NkpsroRrQKQLyr9JI5LDGsRbKQwSk5rU2lKizydAhOEkFPUVgfyQ',
              badge: 'EN DEPÓSITO',
              badgeColor: 'bg-cobalt text-cream border-ink',
              category: 'LABIOS',
            },
          ].map((product, index) => (
            <Link
              key={product.name}
              href={`/${locale}/producto/${product.name.toLowerCase().replace(/\s+/g, '-')}`}
              className="bg-cream border-[3px] border-ink rounded-[16px] p-space-md shadow-pop hover:-translate-y-1 hover:shadow-pop-lg transition-all flex flex-col justify-between h-64 group cursor-pointer"
            >
              <div className="flex items-center justify-between">
                <span className={`px-2 py-0.5 border-[1.5px] border-ink rounded-full text-[10px] font-black uppercase text-ink ${product.badgeColor}`}>
                  {product.badge}
                </span>
                <span className="material-symbols-outlined text-[20px] text-ink group-hover:translate-x-1 transition-transform" aria-hidden="true">
                  arrow_forward
                </span>
              </div>
              <div className="flex-1 flex flex-col items-center justify-center">
                <img
                  alt={product.name}
                  src={product.image}
                  className="w-full h-32 object-cover object-center rounded-[8px] border-[2px] border-ink bg-cream group-hover:scale-105 transition-transform duration-300"
                />
                <h3 className="text-xl font-black text-ink uppercase tracking-tighter mt-3 mb-1" style={{ fontFamily: 'var(--font-display)', fontWeight: 700 }}>
                  {product.name}<span className="text-orange">.</span>
                </h3>
                <p className="font-body-sm text-body-sm text-ink/70 text-center">{product.category}</p>
              </div>
              <div className="w-full bg-cream border-[3px] border-ink rounded-[16px] p-3 shadow-pop flex items-center justify-between">
                <div className="flex flex-col">
                  <span className="font-label-md text-label-md uppercase text-ink/70 tracking-wide">Drop Seleccionado</span>
                  <span className="font-headline-sm text-headline-sm text-ink leading-tight font-extrabold">${product.price}</span>
                </div>
                <div className="px-3 py-1 bg-aqua border-[2px] border-ink rounded-full text-ink font-label-md text-label-md font-extrabold">
                  3 CUOTAS SIN INT.
                </div>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}