import Link from 'next/link';

export default function AjustesCuentaAdminPage() {
  return (
    <div className="prose max-w-none">
      <h1 className="mb-6 text-2xl font-bold">Configuración de Cuenta de Admin</h1>

      <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <div className="rounded-lg border border-[var(--ink)] bg-[var(--cream)] p-4">
          <h3 className="text-sm font-semibold tracking-wider text-[var(--ink)] uppercase">
            Datos de Cuenta
          </h3>
          <p className="text-body-sm text-[var(--text-primary)]/70">admin@trinobeauty.com</p>
          <p className="text-body-sm text-[var(--text-primary)]/70">Rol: Administrador</p>
        </div>
        <div className="rounded-lg border border-[var(--ink)] bg-[var(--cream)] p-4">
          <h3 className="text-sm font-semibold tracking-wider text-[var(--ink)] uppercase">
            Contraseña
          </h3>
          <p className="text-body-sm text-[var(--text-primary)]/70">Último cambio: Hace 30 días</p>
          <p className="text-body-sm text-[var(--text-primary)]/70">Estado: Válida</p>
        </div>
        <div className="rounded-lg border border-[var(--ink)] bg-[var(--cream)] p-4">
          <h3 className="text-sm font-semibold tracking-wider text-[var(--ink)] uppercase">
            Permisos de Acceso
          </h3>
          <p className="mt-1 text-3xl font-bold text-[var(--ink)]">Admin</p>
          <p className="text-body-sm text-[var(--text-primary)]/70">Acceso completo al sistema</p>
        </div>
      </div>

      <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <div className="rounded-lg border border-[var(--ink)] bg-[var(--cream)] p-4">
          <h3 className="text-sm font-semibold tracking-wider text-[var(--ink)] uppercase">
            Notificaciones
          </h3>
          <p className="text-body-sm text-[var(--text-primary)]/70">Email: Activado</p>
          <p className="text-body-sm text-[var(--text-primary)]/70">SMS: Desactivado</p>
        </div>
        <div className="rounded-lg border border-[var(--ink)] bg-[var(--cream)] p-4">
          <h3 className="text-sm font-semibold tracking-wider text-[var(--ink)] uppercase">
            Idioma
          </h3>
          <p className="mt-1 text-3xl font-bold text-[var(--ink)]">Español</p>
          <p className="text-body-sm text-[var(--text-primary)]/70">Idioma principal</p>
        </div>
        <div className="rounded-lg border border-[var(--ink)] bg-[var(--cream)] p-4">
          <h3 className="text-sm font-semibold tracking-wider text-[var(--ink)] uppercase">
            Zona Horaria
          </h3>
          <p className="mt-1 text-3xl font-bold text-[var(--ink)]">GMT-3</p>
          <p className="text-body-sm text-[var(--text-primary)]/70">Argentina</p>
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
