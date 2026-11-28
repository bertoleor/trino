import Link from 'next/link';

export default function DropsPage() {
  return (
    <div className="prose max-w-none">
      <h1 className="mb-6 text-2xl font-bold">Gestión de Drops y Campañas</h1>

      <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <div className="rounded-lg border border-[var(--ink)] bg-[var(--cream)] p-4">
          <h3 className="text-sm font-semibold tracking-wider text-[var(--ink)] uppercase">
            Drops Activos
          </h3>
          <p className="mt-1 text-3xl font-bold text-[var(--ink)]">5</p>
          <p className="text-sm text-[var(--text-primary)]/70">Campañas vigentes</p>
        </div>
        <div className="rounded-lg border border-[var(--ink)] bg-[var(--cream)] p-4">
          <h3 className="text-sm font-semibold tracking-wider text-[var(--ink)] uppercase">
            Programados
          </h3>
          <p className="mt-1 text-3xl font-bold text-[var(--ink)]">2</p>
          <p className="text-sm text-[var(--text-primary)]/70">Fechas futuras</p>
        </div>
        <div className="rounded-lg border border-[var(--ink)] bg-[var(--cream)] p-4">
          <h3 className="text-sm font-semibold tracking-wider text-[var(--ink)] uppercase">
            Finalizados
          </h3>
          <p className="mt-1 text-3xl font-bold text-[var(--ink)]">12</p>
          <p className="text-sm text-[var(--text-primary)]/70">Campañas completadas</p>
        </div>
      </div>

      <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <div className="rounded-lg border border-[var(--ink)] bg-[var(--cream)] p-4">
          <h3 className="text-sm font-semibold tracking-wider text-[var(--ink)] uppercase">
            Productos por Drop
          </h3>
          <p className="text-body-sm text-[var(--text-primary)]/70">Promedio: 8 productos</p>
        </div>
        <div className="rounded-lg border border-[var(--ink)] bg-[var(--cream)] p-4">
          <h3 className="text-sm font-semibold tracking-wider text-[var(--ink)] uppercase">
            Fecha Inicio
          </h3>
          <p className="text-body-sm text-[var(--text-primary)]/70">Próximo: 05/12</p>
        </div>
        <div className="rounded-lg border border-[var(--ink)] bg-[var(--cream)] p-4">
          <h3 className="text-sm font-semibold tracking-wider text-[var(--ink)] uppercase">
            Estado
          </h3>
          <p className="text-body-sm text-[var(--text-primary)]/70">5 Activos, 2 Programados</p>
        </div>
      </div>

      <div className="mt-6">
        <Link
          href="/admin/crear-drop"
          className="inline-block rounded-lg bg-[var(--ink)] px-4 py-2 text-sm font-medium tracking-wider text-[var(--cream)] uppercase"
        >
          Crear Nuevo Drop
        </Link>
      </div>
    </div>
  );
}
