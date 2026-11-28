import Link from 'next/link';

export default function EtiquetasPage() {
  return (
    <div className="prose max-w-none">
      <h1 className="mb-6 text-2xl font-bold">Escaneo de Etiquetas y Remitos</h1>

      <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <div className="rounded-lg border border-[var(--ink)] bg-[var(--cream)] p-4">
          <h3 className="text-sm font-semibold tracking-wider text-[var(--ink)] uppercase">
            Pedientes de Despacho
          </h3>
          <p className="mt-1 text-3xl font-bold text-[var(--ink)]">3</p>
          <p className="text-sm text-[var(--text-primary)]/70">En cola de espera</p>
        </div>
        <div className="rounded-lg border border-[var(--ink)] bg-[var(--cream)] p-4">
          <h3 className="text-sm font-semibold tracking-wider text-[var(--ink)] uppercase">
            Etiquetas Hoy
          </h3>
          <p className="mt-1 text-3xl font-bold text-[var(--ink)]">14</p>
          <p className="text-sm text-[var(--text-primary)]/70">Generadas y listo</p>
        </div>
        <div className="rounded-lg border border-[var(--ink)] bg-[var(--cream)] p-4">
          <h3 className="text-sm font-semibold tracking-wider text-[var(--ink)] uppercase">
            Escaneos Exitosos
          </h3>
          <p className="mt-1 text-3xl font-bold text-[var(--ink)]">98%</p>
          <p className="text-sm text-[var(--text-primary)]/70">Porcentaje de éxito</p>
        </div>
      </div>

      <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <div className="rounded-lg border border-[var(--ink)] bg-[var(--cream)] p-4">
          <h3 className="text-sm font-semibold tracking-wider text-[var(--ink)] uppercase">
            Último Escaneo
          </h3>
          <p className="text-body-sm text-[var(--text-primary)]/70">TR-88219 - Camila</p>
          <p className="text-body-sm text-[var(--text-primary)]/70">Hace 10 minutos</p>
        </div>
        <div className="rounded-lg border border-[var(--ink)] bg-[var(--cream)] p-4">
          <h3 className="text-sm font-semibold tracking-wider text-[var(--ink)] uppercase">
            Tipos de Documentos
          </h3>
          <p className="text-body-sm text-[var(--text-primary)]/70">Remito: 45</p>
          <p className="text-body-sm text-[var(--text-primary)]/70">Orden: 32</p>
        </div>
        <div className="rounded-lg border border-[var(--ink)] bg-[var(--cream)] p-4">
          <h3 className="text-sm font-semibold tracking-wider text-[var(--ink)] uppercase">
            Dispositivos
          </h3>
          <p className="text-body-sm text-[var(--text-primary)]/70">Móvil: 8</p>
        </div>
      </div>

      <div className="mt-6">
        <Link
          href="/admin/remito-scanner"
          className="inline-block rounded-lg bg-[var(--ink)] px-4 py-2 text-sm font-medium tracking-wider text-[var(--cream)] uppercase"
        >
          Abrir Scanner Manual
        </Link>
      </div>
    </div>
  );
}
