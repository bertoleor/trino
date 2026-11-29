import Link from 'next/link';

export default function DropsCampanasPage() {
  return (
    <div className="prose max-w-none">
      <h1 className="mb-6 text-2xl font-bold">Drops y Campañas</h1>

      <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <div className="rounded-lg border border-[var(--ink)] bg-[var(--cream)] p-4">
          <h3 className="text-sm font-semibold tracking-wider text-[var(--ink)] uppercase">
            Drops Activos
          </h3>
          <p className="mt-1 text-3xl font-bold text-[var(--ink)]">5</p>
          <p className="text-body-sm text-[var(--text-primary)]/70">Campañas activas</p>
        </div>
        <div className="rounded-lg border border-[var(--ink)] bg-[var(--cream)] p-4">
          <h3 className="text-sm font-semibold tracking-wider text-[var(--ink)] uppercase">
            Programados
          </h3>
          <p className="mt-1 text-3xl font-bold text-[var(--ink)]">2</p>
          <p className="text-body-sm text-[var(--text-primary)]/70">Próximos lanzamientos</p>
        </div>
        <div className="rounded-lg border border-[var(--ink)] bg-[var(--cream)] p-4">
          <h3 className="text-sm font-semibold tracking-wider text-[var(--ink)] uppercase">
            Finalizados
          </h3>
          <p className="mt-1 text-3xl font-bold text-[var(--ink)]">12</p>
          <p className="text-body-sm text-[var(--text-primary)]/70">Campañas completadas</p>
        </div>
      </div>

      <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <div className="rounded-lg border border-[var(--ink)] bg-[var(--cream)] p-4">
          <h3 className="text-sm font-semibold tracking-wider text-[var(--ink)] uppercase">
            Ventas por Drop
          </h3>
          <p className="mt-1 text-3xl font-bold text-[var(--ink)]">$450.000</p>
          <p className="text-body-sm text-[var(--text-primary)]/70">Ventas este mes</p>
        </div>
        <div className="rounded-lg border border-[var(--ink)] bg-[var(--cream)] p-4">
          <h3 className="text-sm font-semibold tracking-wider text-[var(--ink)] uppercase">
            Clientes Nuevos
          </h3>
          <p className="mt-1 text-3xl font-bold text-[var(--ink)]">89</p>
          <p className="text-body-sm text-[var(--text-primary)]/70">Nuevas socias</p>
        </div>
        <div className="rounded-lg border border-[var(--ink)] bg-[var(--cream)] p-4">
          <h3 className="text-sm font-semibold tracking-wider text-[var(--ink)] uppercase">
            Tasa de Conversión
          </h3>
          <p className="mt-1 text-3xl font-bold text-[var(--ink)]">8.5%</p>
          <p className="text-body-sm text-[var(--text-primary)]/70">Tasa de conversión</p>
        </div>
      </div>

      <div className="mt-6">
        <Link
          href="/admin/pedidos"
          className="inline-block rounded-lg bg-[var(--ink)] px-4 py-2 text-sm font-medium tracking-wider text-[var(--cream)] uppercase"
        >
          Ver pedidos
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
