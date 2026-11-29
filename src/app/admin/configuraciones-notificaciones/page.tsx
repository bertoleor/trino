import Link from 'next/link';

export default function ConfiguracionesNotificacionesPage() {
  return (
    <div className="prose max-w-none">
      <h1 className="mb-6 text-2xl font-bold">Configuración de Notificaciones</h1>

      <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <div className="rounded-lg border border-[var(--ink)] bg-[var(--cream)] p-4">
          <h3 className="text-sm font-semibold tracking-wider text-[var(--ink)] uppercase">
            Notificaciones por Email
          </h3>
          <p className="text-body-sm text-[var(--text-primary)]/70">Activadas</p>
          <p className="text-body-sm text-[var(--text-primary)]/70">Notificaciones a socias</p>
        </div>
        <div className="rounded-lg border border-[var(--ink)] bg-[var(--cream)] p-4">
          <h3 className="text-sm font-semibold tracking-wider text-[var(--ink)] uppercase">
            Notificaciones por SMS
          </h3>
          <p className="text-body-sm text-[var(--text-primary)]/70">Desactivadas</p>
          <p className="text-body-sm text-[var(--text-primary)]/70">Sin números registrados</p>
        </div>
        <div className="rounded-lg border border-[var(--ink)] bg-[var(--cream)] p-4">
          <h3 className="text-sm font-semibold tracking-wider text-[var(--ink)] uppercase">
            Alertas de Stock Bajo
          </h3>
          <p className="mt-1 text-3xl font-bold text-[var(--ink)]">12</p>
          <p className="text-body-sm text-[var(--text-primary)]/70">Productos por reabastecer</p>
        </div>
      </div>

      <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <div className="rounded-lg border border-[var(--ink)] bg-[var(--cream)] p-4">
          <h3 className="text-sm font-semibold tracking-wider text-[var(--ink)] uppercase">
            Notificaciones de Pedidos
          </h3>
          <p className="text-body-sm text-[var(--text-primary)]/70">Activadas</p>
          <p className="text-body-sm text-[var(--text-primary)]/70">Al crear y despachar</p>
        </div>
        <div className="rounded-lg border border-[var(--ink)] bg-[var(--cream)] p-4">
          <h3 className="text-sm font-semibold tracking-wider text-[var(--ink)] uppercase">
            Alertas de Pago
          </h3>
          <p className="mt-1 text-3xl font-bold text-[var(--ink)]">0</p>
          <p className="text-body-sm text-[var(--text-primary)]/70">Sin pagos pendientes</p>
        </div>
        <div className="rounded-lg border border-[var(--ink)] bg-[var(--cream)] p-4">
          <h3 className="text-sm font-semibold tracking-wider text-[var(--ink)] uppercase">
            Alertas de Ingreso
          </h3>
          <p className="mt-1 text-3xl font-bold text-[var(--ink)]">0</p>
          <p className="text-body-sm text-[var(--text-primary)]/70">Sin ingresos pendientes</p>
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
