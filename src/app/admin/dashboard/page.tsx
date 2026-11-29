import Link from 'next/link';

export default function AdminDashboardPage() {
  return (
    <div className="prose max-w-none">
      <h1 className="mb-6 text-2xl font-bold">Panel de Control</h1>

      <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <div className="rounded-lg border border-[var(--ink)] bg-[var(--cream)] p-4">
          <h3 className="text-sm font-semibold tracking-wider text-[var(--ink)] uppercase">
            Ventas Hoy
          </h3>
          <p className="mt-1 text-3xl font-bold text-[var(--ink)]">$485.200</p>
          <p className="text-body-sm text-[var(--text-primary)]/70">12 pedidos completados</p>
        </div>
        <div className="rounded-lg border border-[var(--ink)] bg-[var(--cream)] p-4">
          <h3 className="text-sm font-semibold tracking-wider text-[var(--ink)] uppercase">
            Pedidos Pendientes
          </h3>
          <p className="mt-1 text-3xl font-bold text-[var(--ink)]">7</p>
          <p className="text-body-sm text-[var(--text-primary)]/70">Listos para despacho</p>
        </div>
        <div className="rounded-lg border border-[var(--ink)] bg-[var(--cream)] p-4">
          <h3 className="text-sm font-semibold tracking-wider text-[var(--ink)] uppercase">
            Stock Bajo
          </h3>
          <p className="mt-1 text-3xl font-bold text-[var(--ink)]">15</p>
          <p className="text-body-sm text-[var(--text-primary)]/70">Productos por reabastecer</p>
        </div>
      </div>

      <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <div className="rounded-lg border border-[var(--ink)] bg-[var(--cream)] p-4">
          <h3 className="text-sm font-semibold tracking-wider text-[var(--ink)] uppercase">
            Nuevas Socias
          </h3>
          <p className="mt-1 text-3xl font-bold text-[var(--ink)]">3</p>
          <p className="text-body-sm text-[var(--text-primary)]/70">Esta semana</p>
        </div>
        <div className="rounded-lg border border-[var(--ink)] bg-[var(--cream)] p-4">
          <h3 className="text-sm font-semibold tracking-wider text-[var(--ink)] uppercase">
            Envíos Pendientes
          </h3>
          <p className="mt-1 text-3xl font-bold text-[var(--ink)]">4</p>
          <p className="text-body-sm text-[var(--text-primary)]/70">En camino al cliente</p>
        </div>
        <div className="rounded-lg border border-[var(--ink)] bg-[var(--cream)] p-4">
          <h3 className="text-sm font-semibold tracking-wider text-[var(--ink)] uppercase">
            Devoluciones
          </h3>
          <p className="mt-1 text-3xl font-bold text-[var(--ink)]">0</p>
          <p className="text-body-sm text-[var(--text-primary)]/70">Sin devoluciones hoy</p>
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
