import Link from 'next/link';

export default function OrdenesVistasAvanzadasDesktopPage() {
  return (
    <div className="prose max-w-none">
      <h1 className="mb-6 text-2xl font-bold">Vistas Avanzadas de Órdenes - Desktop</h1>

      <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <div className="rounded-lg border border-[var(--ink)] bg-[var(--cream)] p-4">
          <h3 className="text-sm font-semibold tracking-wider text-[var(--ink)] uppercase">
            Órdenes Pendientes
          </h3>
          <p className="mt-1 text-3xl font-bold text-[var(--ink)]">24</p>
          <p className="text-body-sm text-[var(--text-primary)]/70">Esperando procesamiento</p>
        </div>
        <div className="rounded-lg border border-[var(--ink)] bg-[var(--cream)] p-4">
          <h3 className="text-sm font-semibold tracking-wider text-[var(--ink)] uppercase">
            En Proceso
          </h3>
          <p className="mt-1 text-3xl font-bold text-[var(--ink)]">18</p>
          <p className="text-body-sm text-[var(--text-primary)]/70">En preparación</p>
        </div>
        <div className="rounded-lg border border-[var(--ink)] bg-[var(--cream)] p-4">
          <h3 className="text-sm font-semibold tracking-wider text-[var(--ink)] uppercase">
            Completadas Hoy
          </h3>
          <p className="mt-1 text-3xl font-bold text-[var(--ink)]">46</p>
          <p className="text-body-sm text-[var(--text-primary)]/70">Finalizadas hoy</p>
        </div>
      </div>

      <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <div className="rounded-lg border border-[var(--ink)] bg-[var(--cream)] p-4">
          <h3 className="text-sm font-semibold tracking-wider text-[var(--ink)] uppercase">
            Retrasadas
          </h3>
          <p className="mt-1 text-3xl font-bold text-[var(--ink)]">03</p>
          <p className="text-body-sm text-[var(--text-primary)]/70">Requieren atención</p>
        </div>
        <div className="rounded-lg border border-[var(--ink)] bg-[var(--cream)] p-4">
          <h3 className="text-sm font-semibold tracking-wider text-[var(--ink)] uppercase">
            Canceladas
          </h3>
          <p className="mt-1 text-3xl font-bold text-[var(--ink)]">05</p>
          <p className="text-body-sm text-[var(--text-primary)]/70">Por el cliente</p>
        </div>
        <div className="rounded-lg border border-[var(--ink)] bg-[var(--cream)] p-4">
          <h3 className="text-sm font-semibold tracking-wider text-[var(--ink)] uppercase">
            Tiempo Promedio
          </h3>
          <p className="mt-1 text-3xl font-bold text-[var(--ink)]">24h</p>
          <p className="text-body-sm text-[var(--text-primary)]/70">De pedido a entrega</p>
        </div>
      </div>

      <div className="mt-6">
        <Link
          href="/admin/pedidos"
          className="inline-block rounded-lg bg-[var(--ink)] px-4 py-2 text-sm font-medium tracking-wider text-[var(--cream)] uppercase"
        >
          Ver todos los pedidos
        </Link>
        <Link
          href="/admin/usuarios"
          className="ml-2 inline-block rounded-lg border border-[var(--ink)] bg-[var(--cream)] px-4 py-2 text-sm font-medium tracking-wider text-[var(--ink)] uppercase"
        >
          Ver usuarios
        </Link>
      </div>
    </div>
  );
}
