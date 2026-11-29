import Link from 'next/link';

export default function CategoriasLogoPage() {
  return (
    <div className="prose max-w-none">
      <h1 className="mb-6 text-2xl font-bold">Categorías y Logos</h1>

      <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <div className="rounded-lg border border-[var(--ink)] bg-[var(--cream)] p-4">
          <h3 className="text-sm font-semibold tracking-wider text-[var(--ink)] uppercase">
            Categorías Activas
          </h3>
          <p className="mt-1 text-3xl font-bold text-[var(--ink)]">12</p>
          <p className="text-body-sm text-[var(--text-primary)]/70">Categorías de productos</p>
        </div>
        <div className="rounded-lg border border-[var(--ink)] bg-[var(--cream)] p-4">
          <h3 className="text-sm font-semibold tracking-wider text-[var(--ink)] uppercase">
            Logos Cargados
          </h3>
          <p className="mt-1 text-3xl font-bold text-[var(--ink)]">5</p>
          <p className="text-body-sm text-[var(--text-primary)]/70">Logos de marca</p>
        </div>
        <div className="rounded-lg border border-[var(--ink)] bg-[var(--cream)] p-4">
          <h3 className="text-sm font-semibold tracking-wider text-[var(--ink)] uppercase">
            Sin Categoría
          </h3>
          <p className="mt-1 text-3xl font-bold text-[var(--ink)]">3</p>
          <p className="text-body-sm text-[var(--text-primary)]/70">Productos sin categoría</p>
        </div>
      </div>

      <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <div className="rounded-lg border border-[var(--ink)] bg-[var(--cream)] p-4">
          <h3 className="text-sm font-semibold tracking-wider text-[var(--ink)] uppercase">
            Belleza y Cuidado
          </h3>
          <p className="text-body-sm text-[var(--text-primary)]/70">
            Productos de belleza y cuidado personal
          </p>
        </div>
        <div className="rounded-lg border border-[var(--ink)] bg-[var(--cream)] p-4">
          <h3 className="text-sm font-semibold tracking-wider text-[var(--ink)] uppercase">
            Maquillaje
          </h3>
          <p className="text-body-sm text-[var(--text-primary)]/70">Productos de maquillaje</p>
        </div>
        <div className="rounded-lg border border-[var(--ink)] bg-[var(--cream)] p-4">
          <h3 className="text-sm font-semibold tracking-wider text-[var(--ink)] uppercase">
            Cuidado Capilar
          </h3>
          <p className="text-body-sm text-[var(--text-primary)]/70">Productos para el cabello</p>
        </div>
      </div>

      <div className="mt-6">
        <Link
          href="/admin/inventario"
          className="inline-block rounded-lg bg-[var(--ink)] px-4 py-2 text-sm font-medium tracking-wider text-[var(--cream)] uppercase"
        >
          Ver inventario
        </Link>
        <Link
          href="/admin/configuracion"
          className="ml-2 inline-block rounded-lg border border-[var(--ink)] bg-[var(--cream)] px-4 py-2 text-sm font-medium tracking-wider text-[var(--ink)] uppercase"
        >
          Volver a configuración
        </Link>
      </div>
    </div>
  );
}
