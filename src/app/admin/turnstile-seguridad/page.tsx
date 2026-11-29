import Link from 'next/link';

export default function TurnstileSeguridadPage() {
  return (
    <div className="prose max-w-none">
      <h1 className="mb-6 text-2xl font-bold">Turnstile Seguridad</h1>

      <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <div className="rounded-lg border border-[var(--ink)] bg-[var(--cream)] p-4">
          <h3 className="text-sm font-semibold tracking-wider text-[var(--ink)] uppercase">
            Intentos de Acceso
          </h3>
          <p className="mt-1 text-3xl font-bold text-[var(--ink)]">142</p>
          <p className="text-body-sm text-[var(--text-primary)]/70">Intentos hoy</p>
        </div>
        <div className="rounded-lg border border-[var(--ink)] bg-[var(--cream)] p-4">
          <h3 className="text-sm font-semibold tracking-wider text-[var(--ink)] uppercase">
            Bloqueados
          </h3>
          <p className="mt-1 text-3xl font-bold text-[var(--ink)]">03</p>
          <p className="text-body-sm text-[var(--text-primary)]/70">Por intentos fallidos</p>
        </div>
        <div className="rounded-lg border border-[var(--ink)] bg-[var(--cream)] p-4">
          <h3 className="text-sm font-semibold tracking-wider text-[var(--ink)] uppercase">
            Accesos Exitosos
          </h3>
          <p className="mt-1 text-3xl font-bold text-[var(--ink)]">139</p>
          <p className="text-body-sm text-[var(--text-primary)]/70">Sesiones activas</p>
        </div>
      </div>

      <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <div className="rounded-lg border border-[var(--ink)] bg-[var(--cream)] p-4">
          <h3 className="text-sm font-semibold tracking-wider text-[var(--ink)] uppercase">
            Último Acceso
          </h3>
          <p className="mt-1 text-3xl font-bold text-[var(--ink)]">Hace 15m</p>
          <p className="text-body-sm text-[var(--text-primary)]/70">Por admin</p>
        </div>
        <div className="rounded-lg border border-[var(--ink)] bg-[var(--cream)] p-4">
          <h3 className="text-sm font-semibold tracking-wider text-[var(--ink)] uppercase">
            IP Bloqueadas
          </h3>
          <p className="mt-1 text-3xl font-bold text-[var(--ink)]">01</p>
          <p className="text-body-sm text-[var(--text-primary)]/70">Por actividad sospechosa</p>
        </div>
        <div className="rounded-lg border border-[var(--ink)] bg-[var(--cream)] p-4">
          <h3 className="text-sm font-semibold tracking-wider text-[var(--ink)] uppercase">
            Estado de Turnstile
          </h3>
          <p className="mt-1 text-3xl font-bold text-[var(--ink)]">Activo</p>
          <p className="text-body-sm text-[var(--text-primary)]/70">Protección activa</p>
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
