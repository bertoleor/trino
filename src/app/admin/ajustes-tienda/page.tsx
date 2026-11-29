import Link from 'next/link';

export default function AjustesTiendaPage() {
  return (
    <div className="prose max-w-none">
      <h1 className="mb-6 text-2xl font-bold">Configuración de Tienda</h1>

      <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <div className="rounded-lg border border-[var(--ink)] bg-[var(--cream)] p-4">
          <h3 className="text-sm font-semibold tracking-wider text-[var(--ink)] uppercase">
            Nombre de Tienda
          </h3>
          <p className="mt-1 text-3xl font-bold text-[var(--ink)]">Trino Beauty</p>
          <p className="text-body-sm text-[var(--text-primary)]/70">Nombre comercial</p>
        </div>
        <div className="rounded-lg border border-[var(--ink)] bg-[var(--cream)] p-4">
          <h3 className="text-sm font-semibold tracking-wider text-[var(--ink)] uppercase">
            Dirección Comercial
          </h3>
          <p className="mt-1 text-3xl font-bold text-[var(--ink)]">Av. Corrientes 1234</p>
          <p className="text-body-sm text-[var(--text-primary)]/70">CABA, Buenos Aires</p>
        </div>
        <div className="rounded-lg border border-[var(--ink)] bg-[var(--cream)] p-4">
          <h3 className="text-sm font-semibold tracking-wider text-[var(--ink)] uppercase">
            Teléfono Comercial
          </h3>
          <p className="mt-1 text-3xl font-bold text-[var(--ink)]">+54 9 11 1234-5678</p>
          <p className="text-body-sm text-[var(--text-primary)]/70">Teléfono comercial</p>
        </div>
      </div>

      <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <div className="rounded-lg border border-[var(--ink)] bg-[var(--cream)] p-4">
          <h3 className="text-sm font-semibold tracking-wider text-[var(--ink)] uppercase">
            Email Comercial
          </h3>
          <p className="mt-1 text-3xl font-bold text-[var(--ink)]">hola@trinobeauty.com</p>
          <p className="text-body-sm text-[var(--text-primary)]/70">Email comercial</p>
        </div>
        <div className="rounded-lg border border-[var(--ink)] bg-[var(--cream)] p-4">
          <h3 className="text-sm font-semibold tracking-wider text-[var(--ink)] uppercase">
            Horario de Atención
          </h3>
          <p className="mt-1 text-3xl font-bold text-[var(--ink)]">9:00 - 18:00</p>
          <p className="text-body-sm text-[var(--text-primary)]/70">Lunes a Viernes</p>
        </div>
        <div className="rounded-lg border border-[var(--ink)] bg-[var(--cream)] p-4">
          <h3 className="text-sm font-semibold tracking-wider text-[var(--ink)] uppercase">
            Moneda
          </h3>
          <p className="mt-1 text-3xl font-bold text-[var(--ink)]">ARS</p>
          <p className="text-body-sm text-[var(--text-primary)]/70">Peso argentino</p>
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
