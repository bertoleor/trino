import Link from 'next/link';

export default function TerminalPdaPickingPage() {
  return (
    <div className="prose max-w-none">
      <h1 className="mb-6 text-2xl font-bold">Terminal PDA Picking</h1>

      <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <div className="rounded-lg border border-[var(--ink)] bg-[var(--cream)] p-4">
          <h3 className="text-sm font-semibold tracking-wider text-[var(--ink)] uppercase">
            Pedidos para Picking
          </h3>
          <p className="mt-1 text-3xl font-bold text-[var(--ink)]">14</p>
          <p className="text-body-sm text-[var(--text-primary)]/70">Listos para escanear</p>
        </div>
        <div className="rounded-lg border border-[var(--ink)] bg-[var(--cream)] p-4">
          <h3 className="text-sm font-semibold tracking-wider text-[var(--ink)] uppercase">
            En Proceso
          </h3>
          <p className="mt-1 text-3xl font-bold text-[var(--ink)]">06</p>
          <p className="text-body-sm text-[var(--text-primary)]/70">En escaneo activo</p>
        </div>
        <div className="rounded-lg border border-[var(--ink)] bg-[var(--cream)] p-4">
          <h3 className="text-sm font-semibold tracking-wider text-[var(--ink)] uppercase">
            Completados Hoy
          </h3>
          <p className="mt-1 text-3xl font-bold text-[var(--ink)]">32</p>
          <p className="text-body-sm text-[var(--text-primary)]/70">Pedidos completados</p>
        </div>
      </div>

      <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <div className="rounded-lg border border-[var(--ink)] bg-[var(--cream)] p-4">
          <h3 className="text-sm font-semibold tracking-wider text-[var(--ink)] uppercase">
            Sin Stock
          </h3>
          <p className="mt-1 text-3xl font-bold text-[var(--ink)]">02</p>
          <p className="text-body-sm text-[var(--text-primary)]/70">Requieren reabastecer</p>
        </div>
        <div className="rounded-lg border border-[var(--ink)] bg-[var(--cream)] p-4">
          <h3 className="text-sm font-semibold tracking-wider text-[var(--ink)] uppercase">
            Errores de Escaneo
          </h3>
          <p className="mt-1 text-3xl font-bold text-[var(--ink)]">00</p>
          <p className="text-body-sm text-[var(--text-primary)]/70">Sin errores hoy</p>
        </div>
        <div className="rounded-lg border border-[var(--ink)] bg-[var(--cream)] p-4">
          <h3 className="text-sm font-semibold tracking-wider text-[var(--ink)] uppercase">
            Tiempo Promedio
          </h3>
          <p className="mt-1 text-3xl font-bold text-[var(--ink)]">12m</p>
          <p className="text-body-sm text-[var(--text-primary)]/70">Por pedido</p>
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
