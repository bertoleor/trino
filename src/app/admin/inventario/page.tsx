import Link from 'next/link';

export default function InventarioPage() {
  return (
    <div className="prose max-w-none">
      <h1 className="mb-6 text-2xl font-bold">Inventario y Stock</h1>

      <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <div className="rounded-lg border border-[var(--ink)] bg-[var(--cream)] p-4">
          <h3 className="text-sm font-semibold tracking-wider text-[var(--ink)] uppercase">
            Productos en Stock
          </h3>
          <p className="mt-1 text-3xl font-bold text-[var(--ink)]">418</p>
          <p className="text-sm text-[var(--text-primary)]/70">Unidades en piso Palermo</p>
        </div>
        <div className="rounded-lg border border-[var(--ink)] bg-[var(--cream)] p-4">
          <h3 className="text-sm font-semibold tracking-wider text-[var(--ink)] uppercase">
            Códigos Barras
          </h3>
          <p className="mt-1 text-3xl font-bold text-[var(--ink)]">284</p>
          <p className="text-sm text-[var(--text-primary)]/70">Escaneados este mes</p>
        </div>
        <div className="rounded-lg border border-[var(--ink)] bg-[var(--cream)] p-4">
          <h3 className="text-sm font-semibold tracking-wider text-[var(--ink)] uppercase">
            Ajustes Pendientes
          </h3>
          <p className="mt-1 text-3xl font-bold text-[var(--lemon)]">12</p>
          <p className="text-sm text-[var(--text-primary)]/70">Por procesar</p>
        </div>
      </div>

      <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <div className="rounded-lg border border-[var(--ink)] bg-[var(--cream)] p-4">
          <h3 className="text-sm font-semibold tracking-wider text-[var(--ink)] uppercase">
            Stock Mínimo
          </h3>
          <p className="mt-1 text-3xl font-bold text-[var(--ink)]">15</p>
          <p className="text-sm text-[var(--text-primary)]/70">Productos por reabastecer</p>
        </div>
        <div className="rounded-lg border border-[var(--ink)] bg-[var(--cream)] p-4">
          <h3 className="text-sm font-semibold tracking-wider text-[var(--ink)] uppercase">
            Ubicaciones
          </h3>
          <p className="mt-1 text-3xl font-bold text-[var(--ink)]">8</p>
          <p className="text-sm text-[var(--text-primary)]/70">Galerías en bodega</p>
        </div>
        <div className="rounded-lg border border-[var(--ink)] bg-[var(--cream)] p-4">
          <h3 className="text-sm font-semibold tracking-wider text-[var(--ink)] uppercase">
            Última Entrada
          </h3>
          <p className="mt-1 text-3xl font-bold text-[var(--ink)]">Hace 2h</p>
          <p className="text-sm text-[var(--text-primary)]/70">Producto: Gloss Oil Melocotón</p>
        </div>
      </div>

      <div className="mt-6">
        <Link
          href="/admin/inventario/ajustes"
          className="inline-block rounded-lg bg-[var(--ink)] px-4 py-2 text-sm font-medium tracking-wider text-[var(--cream)] uppercase"
        >
          Ajustes de Stock
        </Link>
        <Link
          href="/admin/inventario/movimientos"
          className="ml-2 inline-block rounded-lg bg-[var(--lemon)] px-4 py-2 text-sm font-medium tracking-wider text-[var(--ink)] uppercase"
        >
          Movimientos
        </Link>
      </div>
    </div>
  );
}
