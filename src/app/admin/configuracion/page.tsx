import Link from 'next/link';

export default function ConfiguracionPage() {
  return (
    <div className="prose max-w-none">
      <h1 className="mb-6 text-2xl font-bold">Configuración del Sistema</h1>

      <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <div className="rounded-lg border border-[var(--ink)] bg-[var(--cream)] p-4">
          <h3 className="text-sm font-semibold tracking-wider text-[var(--ink)] uppercase">
            Autenticación
          </h3>
          <p className="text-body-sm text-[var(--text-primary)]/70">2FA requerido: Sí</p>
          <p className="text-body-sm text-[var(--text-primary)]/70">Intentos fallidos: 0</p>
        </div>
        <div className="rounded-lg border border-[var(--ink)] bg-[var(--cream)] p-4">
          <h3 className="text-sm font-semibold tracking-wider text-[var(--ink)] uppercase">
            Notificaciones
          </h3>
          <p className="text-body-sm text-[var(--text-primary)]/70">Email: Activado</p>
          <p className="text-body-sm text-[var(--text-primary)]/70">SMS: Activado</p>
        </div>
        <div className="rounded-lg border border-[var(--ink)] bg-[var(--cream)] p-4">
          <h3 className="text-sm font-semibold tracking-wider text-[var(--ink)] uppercase">
            Integraciones
          </h3>
          <p className="text-body-sm text-[var(--text-primary)]/70">Supabase: Conectado</p>
          <p className="text-body-sm text-[var(--text-primary)]/70">Upstash: Conectado</p>
        </div>
      </div>

      <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <div className="rounded-lg border border-[var(--ink)] bg-[var(--cream)] p-4">
          <h3 className="text-sm font-semibold tracking-wider text-[var(--ink)] uppercase">
            Horario de Corte
          </h3>
          <p className="text-body-sm text-[var(--text-primary)]/70">16:30 HS - Lunes a Sábado</p>
          <p className="text-body-sm text-[var(--text-primary)]/70">Último corte: Hoy 16:25</p>
        </div>
        <div className="rounded-lg border border-[var(--ink)] bg-[var(--cream)] p-4">
          <h3 className="text-sm font-semibold tracking-wider text-[var(--ink)] uppercase">
            Zonas de Entrega
          </h3>
          <p className="text-body-sm text-[var(--text-primary)]/70">
            CABA, Vicente López, San Isidro
          </p>
        </div>
        <div className="rounded-lg border border-[var(--ink)] bg-[var(--cream)] p-4">
          <h3 className="text-sm font-semibold tracking-wider text-[var(--ink)] uppercase">
            Modo Mantenimiento
          </h3>
          <p className="text-body-sm text-[var(--text-primary)]/70">Desactivado</p>
        </div>
      </div>

      <div className="mt-6">
        <Link
          href="/admin/usuarios"
          className="inline-block rounded-lg bg-[var(--ink)] px-4 py-2 text-sm font-medium tracking-wider text-[var(--cream)] uppercase"
        >
          Usuarios y Staff
        </Link>
      </div>
    </div>
  );
}
