import Link from 'next/link';

export default function ProveedoresMayoristasPage() {
  return (
    <div className="prose max-w-none">
      <h1 className="mb-6 text-2xl font-bold">Proveedores Mayoristas</h1>

      <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <div className="rounded-lg border border-[var(--ink)] bg-[var(--cream)] p-4">
          <h3 className="text-sm font-semibold tracking-wider text-[var(--ink)] uppercase">
            Proveedores Activos
          </h3>
          <p className="mt-1 text-3xl font-bold text-[var(--ink)]">14</p>
          <p className="text-body-sm text-[var(--text-primary)]/70">Con stock disponible</p>
        </div>
        <div className="rounded-lg border border-[var(--ink)] bg-[var(--cream)] p-4">
          <h3 className="text-sm font-semibold tracking-wider text-[var(--ink)] uppercase">
            Pedidos Pendientes
          </h3>
          <p className="mt-1 text-3xl font-bold text-[var(--ink)]">3</p>
          <p className="text-body-sm text-[var(--text-primary)]/70">Esperando confirmación</p>
        </div>
        <div className="rounded-lg border border-[var(--ink)] bg-[var(--cream)] p-4">
          <h3 className="text-sm font-semibold tracking-wider text-[var(--ink)] uppercase">
            Entregas Esta Semana
          </h3>
          <p className="mt-1 text-3xl font-bold text-[var(--ink)]">8</p>
          <p className="text-body-sm text-[var(--text-primary)]/70">Programadas para entrega</p>
        </div>
      </div>

      <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-3 lg:grid-cols-4">
        <div className="rounded-lg border border-[var(--ink)] bg-[var(--cream)] p-4">
          <h3 className="text-sm font-semibold tracking-wider text-[var(--ink)] uppercase">
            Belleza Core
          </h3>
          <p className="text-body-sm text-[var(--text-primary)]/70">Cosméticos y maquillaje</p>
          <p className="mt-2 text-sm font-medium text-[var(--ink)]">Último pedido: Hace 2 días</p>
        </div>
        <div className="rounded-lg border border-[var(--ink)] bg-[var(--cream)] p-4">
          <h3 className="text-sm font-semibold tracking-wider text-[var(--ink)] uppercase">
            Cosméticos del Sur
          </h3>
          <p className="text-body-sm text-[var(--text-primary)]/70">Cuidado personal</p>
          <p className="mt-2 text-sm font-medium text-[var(--ink)]">Último pedido: Hace 5 días</p>
        </div>
        <div className="rounded-lg border border-[var(--ink)] bg-[var(--cream)] p-4">
          <h3 className="text-sm font-semibold tracking-wider text-[var(--ink)] uppercase">
            Perfumería Glow
          </h3>
          <p className="text-body-sm text-[var(--text-primary)]/70">Fragancias y esencias</p>
          <p className="mt-2 text-sm font-medium text-[var(--ink)]">Último pedido: Hace 1 semana</p>
        </div>
      </div>

      <div className="mt-6">
        <Link
          href="/admin/pedidos"
          className="inline-block rounded-lg bg-[var(--ink)] px-4 py-2 text-sm font-medium tracking-wider text-[var(--cream)] uppercase"
        >
          Ver todos los pedidos
        </Link>
        <Link
          href="/admin/inventario"
          className="ml-2 inline-block rounded-lg border border-[var(--ink)] bg-[var(--cream)] px-4 py-2 text-sm font-medium tracking-wider text-[var(--ink)] uppercase"
        >
          Ver inventario
        </Link>
      </div>
    </div>
  );
}
