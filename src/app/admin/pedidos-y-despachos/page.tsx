import Link from 'next/link';

export default function PedidosYDespachosPage() {
  return (
    <div className="prose max-w-none">
      <h1 className="mb-6 text-2xl font-bold">Pedidos y Despachos</h1>

      <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <div className="rounded-lg border border-[var(--ink)] bg-[var(--cream)] p-4">
          <h3 className="text-sm font-semibold tracking-wider text-[var(--ink)] uppercase">
            Pedidos Pendientes
          </h3>
          <p className="mt-1 text-3xl font-bold text-[var(--ink)]">14</p>
          <p className="text-body-sm text-[var(--text-primary)]/70">Por armar</p>
        </div>
        <div className="rounded-lg border border-[var(--ink)] bg-[var(--cream)] p-4">
          <h3 className="text-sm font-semibold tracking-wider text-[var(--ink)] uppercase">
            Listos para Despachar
          </h3>
          <p className="mt-1 text-3xl font-bold text-[var(--ink)]">09</p>
          <p className="text-body-sm text-[var(--text-primary)]/70">Listos para cadetería</p>
        </div>
        <div className="rounded-lg border border-[var(--ink)] bg-[var(--cream)] p-4">
          <h3 className="text-sm font-semibold tracking-wider text-[var(--ink)] uppercase">
            Entregados Hoy
          </h3>
          <p className="mt-1 text-3xl font-bold text-[var(--ink)]">23</p>
          <p className="text-body-sm text-[var(--text-primary)]/70">Clientes satisfechos</p>
        </div>
      </div>

      <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <div className="rounded-lg border border-[var(--ink)] bg-[var(--cream)] p-4">
          <h3 className="text-sm font-semibold tracking-wider text-[var(--ink)] uppercase">
            Incidencias
          </h3>
          <p className="mt-1 text-3xl font-bold text-[var(--ink)]">02</p>
          <p className="text-body-sm text-[var(--text-primary)]/70">Pagos por revisar</p>
        </div>
        <div className="rounded-lg border border-[var(--ink)] bg-[var(--cream)] p-4">
          <h3 className="text-sm font-semibold tracking-wider text-[var(--ink)] uppercase">
            Moto Express
          </h3>
          <p className="mt-1 text-3xl font-bold text-[var(--ink)]">28</p>
          <p className="text-body-sm text-[var(--text-primary)]/70">En CABA</p>
        </div>
        <div className="rounded-lg border border-[var(--ink)] bg-[var(--cream)] p-4">
          <h3 className="text-sm font-semibold tracking-wider text-[var(--ink)] uppercase">
            Nacional
          </h3>
          <p className="mt-1 text-3xl font-bold text-[var(--ink)]">73</p>
          <p className="text-body-sm text-[var(--text-primary)]/70">En camino</p>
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
