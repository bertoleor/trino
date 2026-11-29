import Link from 'next/link';

export default function ConsultaStockMobilePage() {
  return (
    <div className="prose max-w-none">
      <h1 className="mb-6 text-2xl font-bold">Consulta de Stock Móvil</h1>

      <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <div className="rounded-lg border border-[var(--ink)] bg-[var(--cream)] p-4">
          <h3 className="text-sm font-semibold tracking-wider text-[var(--ink)] uppercase">
            Productos en Stock
          </h3>
          <p className="mt-1 text-3xl font-bold text-[var(--ink)]">418</p>
          <p className="text-body-sm text-[var(--text-primary)]/70">Unidades disponibles</p>
        </div>
        <div className="rounded-lg border border-[var(--ink)] bg-[var(--cream)] p-4">
          <h3 className="text-sm font-semibold tracking-wider text-[var(--ink)] uppercase">
            Bajo Stock
          </h3>
          <p className="mt-1 text-3xl font-bold text-[var(--ink)]">12</p>
          <p className="text-body-sm text-[var(--text-primary)]/70">Por debajo del mínimo</p>
        </div>
        <div className="rounded-lg border border-[var(--ink)] bg-[var(--cream)] p-4">
          <h3 className="text-sm font-semibold tracking-wider text-[var(--ink)] uppercase">
            Sin Stock
          </h3>
          <p className="mt-1 text-3xl font-bold text-[var(--ink)]">0</p>
          <p className="text-body-sm text-[var(--text-primary)]/70">Sin unidades disponibles</p>
        </div>
      </div>

      <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <div className="rounded-lg border border-[var(--ink)] bg-[var(--cream)] p-4">
          <h3 className="text-sm font-semibold tracking-wider text-[var(--ink)] uppercase">
            Última Actualización
          </h3>
          <p className="mt-1 text-3xl font-bold text-[var(--ink)]">Hace 10 min</p>
          <p className="text-body-sm text-[var(--text-primary)]/70">Última sincronización</p>
        </div>
        <div className="rounded-lg border border-[var(--ink)] bg-[var(--cream)] p-4">
          <h3 className="text-sm font-semibold tracking-wider text-[var(--ink)] uppercase">
            Dispositivos Móviles
          </h3>
          <p className="mt-1 text-3xl font-bold text-[var(--ink)]">5</p>
          <p className="text-body-sm text-[var(--text-primary)]/70">Dispositivos activos</p>
        </div>
        <div className="rounded-lg border border-[var(--ink)] bg-[var(--cream)] p-4">
          <h3 className="text-sm font-semibold tracking-wider text-[var(--ink)] uppercase">
            Última Sincronización
          </h3>
          <p className="mt-1 text-3xl font-bold text-[var(--ink)]">Hace 15 min</p>
          <p className="text-body-sm text-[var(--text-primary)]/70">Última sincronización</p>
        </div>
      </div>

      <div className="mt-6">
        <Link
          href="/admin/inventario"
          className="inline-block rounded-lg bg-[var(--ink)] px-4 py-2 text-sm font-medium tracking-wider text-[var(--cream)] uppercase"
        >
          Ver inventario completo
        </Link>
        <Link
          href="/admin/pedidos"
          className="ml-2 inline-block rounded-lg border border-[var(--ink)] bg-[var(--cream)] px-4 py-2 text-sm font-medium tracking-wider text-[var(--ink)] uppercase"
        >
          Ver pedidos
        </Link>
      </div>
    </div>
  );
}
