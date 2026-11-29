import Link from 'next/link';

export default function ReportesMensualesPage() {
  return (
    <div className="prose max-w-none">
      <h1 className="mb-6 text-2xl font-bold">Reportes Mensuales</h1>

      <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <div className="rounded-lg border border-[var(--ink)] bg-[var(--cream)] p-4">
          <h3 className="text-sm font-semibold tracking-wider text-[var(--ink)] uppercase">
            Ventas del Mes
          </h3>
          <p className="mt-1 text-3xl font-bold text-[var(--ink)]">$1.850.000</p>
          <p className="text-body-sm text-[var(--text-primary)]/70">+12% vs mes anterior</p>
        </div>
        <div className="rounded-lg border border-[var(--ink)] bg-[var(--cream)] p-4">
          <h3 className="text-sm font-semibold tracking-wider text-[var(--ink)] uppercase">
            Pedidos Completados
          </h3>
          <p className="mt-1 text-3xl font-bold text-[var(--ink)]">142</p>
          <p className="text-body-sm text-[var(--text-primary)]/70">Clientes atendidos</p>
        </div>
        <div className="rounded-lg border border-[var(--ink)] bg-[var(--cream)] p-4">
          <h3 className="text-sm font-semibold tracking-wider text-[var(--ink)] uppercase">
            Ticket Promedio
          </h3>
          <p className="mt-1 text-3xl font-bold text-[var(--ink)]">$13.028</p>
          <p className="text-body-sm text-[var(--text-primary)]/70">Por orden</p>
        </div>
      </div>

      <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <div className="rounded-lg border border-[var(--ink)] bg-[var(--cream)] p-4">
          <h3 className="text-sm font-semibold tracking-wider text-[var(--ink)] uppercase">
            Socias Nuevas
          </h3>
          <p className="mt-1 text-3xl font-bold text-[var(--ink)]">23</p>
          <p className="text-body-sm text-[var(--text-primary)]/70">Registradas este mes</p>
        </div>
        <div className="rounded-lg border border-[var(--ink)] bg-[var(--cream)] p-4">
          <h3 className="text-sm font-semibold tracking-wider text-[var(--ink)] uppercase">
            Devoluciones
          </h3>
          <p className="mt-1 text-3xl font-bold text-[var(--ink)]">4</p>
          <p className="text-body-sm text-[var(--text-primary)]/70">2.8% del total</p>
        </div>
        <div className="rounded-lg border border-[var(--ink)] bg-[var(--cream)] p-4">
          <h3 className="text-sm font-semibold tracking-wider text-[var(--ink)] uppercase">
            Ingresos Netos
          </h3>
          <p className="mt-1 text-3xl font-bold text-[var(--ink)]">$1.720.000</p>
          <p className="text-body-sm text-[var(--text-primary)]/70">Después de devoluciones</p>
        </div>
      </div>

      <div className="mt-6">
        <Link
          href="/admin/pedidos"
          className="inline-block rounded-lg bg-[var(--ink)] px-4 py-2 text-sm font-medium tracking-wider text-[var(--cream)] uppercase"
        >
          Ver detalle de pedidos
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
