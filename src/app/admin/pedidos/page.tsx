import Link from 'next/link';

export default function PedidosPage() {
  return (
    <div className="prose max-w-none">
      <h1 className="mb-6 text-2xl font-bold">Panel de Órdenes</h1>

      <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <div className="rounded-lg border border-[var(--ink)] bg-[var(--cream)] p-4">
          <h3 className="text-sm font-semibold tracking-wider text-[var(--ink)] uppercase">
            Pedidos Pendientes
          </h3>
          <p className="mt-1 text-3xl font-bold text-[var(--ink)]">14</p>
          <p className="text-sm text-[var(--text-primary)]/70">Por armar</p>
        </div>
        <div className="rounded-lg border border-[var(--ink)] bg-[var(--cream)] p-4">
          <h3 className="text-sm font-semibold tracking-wider text-[var(--ink)] uppercase">
            Listos para Despacho
          </h3>
          <p className="mt-1 text-3xl font-bold text-[var(--ink)]">09</p>
          <p className="text-sm text-[var(--text-primary)]/70">Listos para cadetería</p>
        </div>
        <div className="rounded-lg border border-[var(--ink)] bg-[var(--cream)] p-4">
          <h3 className="text-sm font-semibold tracking-wider text-[var(--ink)] uppercase">
            Entregados Hoy
          </h3>
          <p className="mt-1 text-3xl font-bold text-[var(--ink)]">98</p>
          <p className="text-sm text-[var(--text-primary)]/70">Clientes satisfechos</p>
        </div>
      </div>

      <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <div className="rounded-lg border border-[var(--ink)] bg-[var(--cream)] p-4">
          <h3 className="text-sm font-semibold tracking-wider text-[var(--orange)] uppercase">
            Incidencias
          </h3>
          <p className="mt-1 text-3xl font-bold text-[var(--orange)]">2</p>
          <p className="text-sm text-[var(--text-primary)]/70">Pagos por revisar</p>
        </div>
        <div className="rounded-lg border border-[var(--ink)] bg-[var(--cream)] p-4">
          <h3 className="text-sm font-semibold tracking-wider text-[var(--aqua)] uppercase">
            Moto Express
          </h3>
          <p className="mt-1 text-3xl font-bold text-[var(--aqua)]">28</p>
          <p className="text-sm text-[var(--text-primary)]/70">En CABA</p>
        </div>
        <div className="rounded-lg border border-[var(--ink)] bg-[var(--cream)] p-4">
          <h3 className="text-sm font-semibold tracking-wider text-[var(--ink)] uppercase">
            Nacional
          </h3>
          <p className="mt-1 text-3xl font-bold text-[var(--ink)]">73</p>
          <p className="text-sm text-[var(--text-primary)]/70">En camino</p>
        </div>
      </div>

      <div className="mt-6">
        <Link
          href="/admin/pedidos/detalle"
          className="inline-block rounded-lg bg-[var(--ink)] px-4 py-2 text-sm font-medium tracking-wider text-[var(--cream)] uppercase"
        >
          Ver todo el detalle de pedidos
        </Link>
      </div>
    </div>
  );
}
