import Link from 'next/link';

export default function AjustesDelAdministradorPage() {
  return (
    <div className="prose max-w-none">
      <h1 className="mb-6 text-2xl font-bold">Configuración del Administrador</h1>

      <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <div className="rounded-lg border border-[var(--ink)] bg-[var(--cream)] p-4">
          <h3 className="text-sm font-semibold tracking-wider text-[var(--ink)] uppercase">
            Nombre de Usuario
          </h3>
          <p className="mt-1 text-3xl font-bold text-[var(--ink)]">admin</p>
          <p className="text-body-sm text-[var(--text-primary)]/70">
            Nombre de usuario del sistema
          </p>
        </div>
        <div className="rounded-lg border border-[var(--ink)] bg-[var(--cream)] p-4">
          <h3 className="text-sm font-semibold tracking-wider text-[var(--ink)] uppercase">
            Email de Contacto
          </h3>
          <p className="mt-1 text-3xl font-bold text-[var(--ink)]">admin@trinobeauty.com</p>
          <p className="text-body-sm text-[var(--text-primary)]/70">Email para notificaciones</p>
        </div>
        <div className="rounded-lg border border-[var(--ink)] bg-[var(--cream)] p-4">
          <h3 className="text-sm font-semibold tracking-wider text-[var(--ink)] uppercase">
            Teléfono de Contacto
          </h3>
          <p className="mt-1 text-3xl font-bold text-[var(--ink)]">+54 9 11 1234-5678</p>
          <p className="text-body-sm text-[var(--text-primary)]/70">Teléfono de emergencia</p>
        </div>
      </div>

      <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <div className="rounded-lg border border-[var(--ink)] bg-[var(--cream)] p-4">
          <h3 className="text-sm font-semibold tracking-wider text-[var(--ink)] uppercase">
            Nivel de Acceso
          </h3>
          <p className="mt-1 text-3xl font-bold text-[var(--ink)]">Super Admin</p>
          <p className="text-body-sm text-[var(--text-primary)]/70">Acceso total al sistema</p>
        </div>
        <div className="rounded-lg border border-[var(--ink)] bg-[var(--cream)] p-4">
          <h3 className="text-sm font-semibold tracking-wider text-[var(--ink)] uppercase">
            Último Cambio de Contraseña
          </h3>
          <p className="mt-1 text-3xl font-bold text-[var(--ink)]">Hace 30 días</p>
          <p className="text-body-sm text-[var(--text-primary)]/70">
            Cambio requerido cada 90 días
          </p>
        </div>
        <div className="rounded-lg border border-[var(--ink)] bg-[var(--cream)] p-4">
          <h3 className="text-sm font-semibold tracking-wider text-[var(--ink)] uppercase">
            Sesiones Activas
          </h3>
          <p className="mt-1 text-3xl font-bold text-[var(--ink)]">2</p>
          <p className="text-body-sm text-[var(--text-primary)]/70">Sesiones activas actualmente</p>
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
          Volver a configuración
        </Link>
      </div>
    </div>
  );
}
