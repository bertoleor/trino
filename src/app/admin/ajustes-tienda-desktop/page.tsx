import Link from 'next/link';

export default function AjustesTiendaDesktopPage() {
  return (
    <div className="prose max-w-none">
      <h1 className="mb-6 text-2xl font-bold">Configuración de Tienda - Escritorio</h1>

      <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <div className="rounded-lg border border-[var(--ink)] bg-[var(--cream)] p-4">
          <h3 className="text-sm font-semibold tracking-wider text-[var(--ink)] uppercase">
            Resolución de Pantalla
          </h3>
          <p className="mt-1 text-3xl font-bold text-[var(--ink)]">1920x1080</p>
          <p className="text-body-sm text-[var(--text-primary)]/70">Resolución recomendada</p>
        </div>
        <div className="rounded-lg border border-[var(--ink)] bg-[var(--cream)] p-4">
          <h3 className="text-sm font-semibold tracking-wider text-[var(--ink)] uppercase">
            Escala de Pantalla
          </h3>
          <p className="mt-1 text-3xl font-bold text-[var(--ink)]">100%</p>
          <p className="text-body-sm text-[var(--text-primary)]/70">Escala de visualización</p>
        </div>
        <div className="rounded-lg border border-[var(--ink)] bg-[var(--cream)] p-4">
          <h3 className="text-sm font-semibold tracking-wider text-[var(--ink)] uppercase">
            Modo Oscuro
          </h3>
          <p className="mt-1 text-3xl font-bold text-[var(--ink)]">Desactivado</p>
          <p className="text-body-sm text-[var(--text-primary)]/70">Modo claro activo</p>
        </div>
      </div>

      <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <div className="rounded-lg border border-[var(--ink)] bg-[var(--cream)] p-4">
          <h3 className="text-sm font-semibold tracking-wider text-[var(--ink)] uppercase">
            Barra de Tareas
          </h3>
          <p className="text-body-sm text-[var(--text-primary)]/70">Oculta automáticamente</p>
          <p className="text-body-sm text-[var(--text-primary)]/70">Oculta en escritorio</p>
        </div>
        <div className="rounded-lg border border-[var(--ink)] bg-[var(--cream)] p-4">
          <h3 className="text-sm font-semibold tracking-wider text-[var(--ink)] uppercase">
            Notificaciones de Escritorio
          </h3>
          <p className="mt-1 text-3xl font-bold text-[var(--ink)]">Activadas</p>
          <p className="text-body-sm text-[var(--text-primary)]/70">Notificaciones habilitadas</p>
        </div>
        <div className="rounded-lg border border-[var(--ink)] bg-[var(--cream)] p-4">
          <h3 className="text-sm font-semibold tracking-wider text-[var(--ink)] uppercase">
            Atajos de Teclado
          </h3>
          <p className="mt-1 text-3xl font-bold text-[var(--ink)]">Activados</p>
          <p className="text-body-sm text-[var(--text-primary)]/70">Atajos habilitados</p>
        </div>
      </div>

      <div className="mt-6">
        <Link
          href="/admin/configuracion"
          className="inline-block rounded-lg bg-[var(--ink)] px-4 py-2 text-sm font-medium tracking-wider text-[var(--cream)] uppercase"
        >
          Volver a configuración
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
