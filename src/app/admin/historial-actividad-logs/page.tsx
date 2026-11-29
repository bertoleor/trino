import Link from 'next/link';

export default function HistorialActividadLogsPage() {
  return (
    <div className="prose max-w-none">
      <h1 className="mb-6 text-2xl font-bold">Historial de Actividad</h1>

      <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <div className="rounded-lg border border-[var(--ink)] bg-[var(--cream)] p-4">
          <h3 className="text-sm font-semibold tracking-wider text-[var(--ink)] uppercase">
            Accesos Hoy
          </h3>
          <p className="mt-1 text-3xl font-bold text-[var(--ink)]">45</p>
          <p className="text-body-sm text-[var(--text-primary)]/70">Accesos al sistema</p>
        </div>
        <div className="rounded-lg border border-[var(--ink)] bg-[var(--cream)] p-4">
          <h3 className="text-sm font-semibold tracking-wider text-[var(--ink)] uppercase">
            Cambios de Stock
          </h3>
          <p className="mt-1 text-3xl font-bold text-[var(--ink)]">12</p>
          <p className="text-body-sm text-[var(--text-primary)]/70">Cambios de inventario</p>
        </div>
        <div className="rounded-lg border border-[var(--ink)] bg-[var(--cream)] p-4">
          <h3 className="text-sm font-semibold tracking-wider text-[var(--ink)] uppercase">
            Cambios de Precio
          </h3>
          <p className="mt-1 text-3xl font-bold text-[var(--ink)]">8</p>
          <p className="text-body-sm text-[var(--text-primary)]/70">Cambios de precio</p>
        </div>
      </div>

      <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <div className="rounded-lg border border-[var(--ink)] bg-[var(--cream)] p-4">
          <h3 className="text-sm font-semibold tracking-wider text-[var(--ink)] uppercase">
            Última Actividad
          </h3>
          <p className="mt-1 text-3xl font-bold text-[var(--ink)]">Hace 5 min</p>
          <p className="text-body-sm text-[var(--text-primary)]/70">Última actividad registrada</p>
        </div>
        <div className="rounded-lg border border-[var(--ink)] bg-[var(--cream)] p-4">
          <h3 className="text-sm font-semibold tracking-wider text-[var(--ink)] uppercase">
            Errores de Sistema
          </h3>
          <p className="mt-1 text-3xl font-bold text-[var(--ink)]">0</p>
          <p className="text-body-sm text-[var(--text-primary)]/70">Sin errores hoy</p>
        </div>
        <div className="rounded-lg border border-[var(--ink)] bg-[var(--cream)] p-4">
          <h3 className="text-sm font-semibold tracking-wider text-[var(--ink)] uppercase">
            Sesiones Activas
          </h3>
          <p className="mt-1 text-3xl font-bold text-[var(--ink)]">12</p>
          <p className="text-body-sm text-[var(--text-primary)]/70">Sesiones activas</p>
        </div>
      </div>

      <div className="mt-6">
        <Link
          href="/admin/usuarios"
          className="inline-block rounded-lg bg-[var(--ink)] px-4 py-2 text-sm font-medium tracking-wider text-[var(--cream)] uppercase"
        >
          Ver usuarios
        </Link>
        <Link
          href="/admin/configuracion"
          className="ml-2 inline-block rounded-lg border border-[var(--ink)] bg-[var(--cream)] px-4 py-2 text-sm font-medium tracking-wider text-[var(--ink)] uppercase"
        >
          Ver configuración
        </Link>
      </div>
    </div>
  );
}
