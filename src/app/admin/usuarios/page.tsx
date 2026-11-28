import Link from 'next/link';

export default function UsuariosPage() {
  return (
    <div className="prose max-w-none">
      <h1 className="mb-6 text-2xl font-bold">Usuarios y Staff</h1>

      <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <div className="rounded-lg border border-[var(--ink)] bg-[var(--cream)] p-4">
          <h3 className="text-sm font-semibold tracking-wider text-[var(--ink)] uppercase">
            Staff Activo
          </h3>
          <p className="mt-1 text-3xl font-bold text-[var(--ink)]">3</p>
          <p className="text-sm text-[var(--text-primary)]/70">Usuarios con acceso</p>
        </div>
        <div className="rounded-lg border border-[var(--ink)] bg-[var(--cream)] p-4">
          <h3 className="text-sm font-semibold tracking-wider text-[var(--ink)] uppercase">
            Rol Admin
          </h3>
          <p className="mt-1 text-3xl font-bold text-[var(--ink)]">1</p>
          <p className="text-sm text-[var(--text-primary)]/70">Super administrador</p>
        </div>
        <div className="rounded-lg border border-[var(--ink)] bg-[var(--cream)] p-4">
          <h3 className="text-sm font-semibold tracking-wider text-[var(--ink)] uppercase">
            Rol Vendedor
          </h3>
          <p className="mt-1 text-3xl font-bold text-[var(--ink)]">2</p>
          <p className="text-sm text-[var(--text-primary)]/70">Acceso a catálogo y ventas</p>
        </div>
      </div>

      <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <div className="rounded-lg border border-[var(--ink)] bg-[var(--cream)] p-4">
          <h3 className="text-sm font-semibold tracking-wider text-[var(--ink)] uppercase">
            Permisos
          </h3>
          <p className="text-body-sm text-[var(--text-primary)]/70">Fulfillment: 2</p>
          <p className="text-body-sm text-[var(--text-primary)]/70">Picking: 2</p>
          <p className="text-body-sm text-[var(--text-primary)]/70">Finance: 1</p>
        </div>
        <div className="rounded-lg border border-[var(--ink)] bg-[var(--cream)] p-4">
          <h3 className="text-sm font-semibold tracking-wider text-[var(--ink)] uppercase">
            Último inicio
          </h3>
          <p className="text-body-sm text-[var(--text-primary)]/70">Hace 15 min</p>
        </div>
        <div className="rounded-lg border border-[var(--ink)] bg-[var(--cream)] p-4">
          <h3 className="text-sm font-semibold tracking-wider text-[var(--ink)] uppercase">
            Sesiones activas
          </h3>
          <p className="text-body-sm text-[var(--text-primary)]/70">2</p>
        </div>
      </div>

      <div className="mt-6">
        <Link
          href="/admin/usuarios/agregar"
          className="inline-block rounded-lg bg-[var(--ink)] px-4 py-2 text-sm font-medium tracking-wider text-[var(--cream)] uppercase"
        >
          Agregar Nuevo Usuario
        </Link>
      </div>
    </div>
  );
}
