/* eslint-disable sort-imports */
import {
  Crop,
  LayoutDashboard,
  Package,
  ReceiptText,
  ScanLine,
  SlidersHorizontal,
  Truck,
  UserRound,
  UserRoundPlus,
} from 'lucide-react';

import Link from 'next/link';
import { redirect } from 'next/navigation';
import { signOut } from '@/app/auth/actions';
import { createClient } from '@/lib/supabase/server';

export const dynamic = 'force-dynamic';

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) redirect('/login');
  if (user.app_metadata?.role !== 'admin') redirect('/account');

  return (
    <div className="mx-auto flex w-full max-w-7xl flex-1 flex-col px-6 py-8 lg:flex-row lg:gap-8">
      <aside className="mb-6 flex lg:mb-0 lg:w-52 lg:flex-col">
        <p className="hidden text-xs font-semibold tracking-wide text-[var(--ink)]/70 uppercase lg:block">
          Panel de administración
        </p>
        <nav aria-label="Navegación principal" className="mt-2 flex gap-4 lg:flex-col">
          <Link href="/" className="text-[var(--ink)]/60 hover:text-[var(--ink)]">
            <LayoutDashboard aria-hidden="true" className="h-[18px] w-[18px]" />
            <span className="hidden lg:inline">Dashboard</span>
          </Link>
          <Link href="/admin/pedidos" className="text-[var(--ink)]/60 hover:text-[var(--ink)]">
            <ReceiptText aria-hidden="true" className="h-[18px] w-[18px]" />
            <span className="hidden lg:inline">Órdenes</span>
          </Link>
          <Link href="/admin/inventario" className="text-[var(--ink)]/60 hover:text-[var(--ink)]">
            <Package aria-hidden="true" className="h-[18px] w-[18px]" />
            <span className="hidden lg:inline">Inventario</span>
          </Link>
          <Link href="/admin/usuarios" className="text-[var(--ink)]/60 hover:text-[var(--ink)]">
            <UserRound aria-hidden="true" className="h-[18px] w-[18px]" />
            <span className="hidden lg:inline">Usuarios</span>
          </Link>
          <Link
            href="/admin/configuracion"
            className="text-[var(--ink)]/60 hover:text-[var(--ink)]"
          >
            <SlidersHorizontal aria-hidden="true" className="h-[18px] w-[18px]" />
            <span className="hidden lg:inline">Configuración</span>
          </Link>
          <Link
            href="/admin/registrar-socia"
            className="text-[var(--ink)]/60 hover:text-[var(--ink)]"
          >
            <UserRoundPlus aria-hidden="true" className="h-[18px] w-[18px]" />
            <span className="hidden lg:inline">Registrar Socia</span>
          </Link>
          <Link href="/admin/mercader" className="text-[var(--ink)]/60 hover:text-[var(--ink)]">
            <Truck aria-hidden="true" className="h-[18px] w-[18px]" />
            <span className="hidden lg:inline">Mercader & Remito</span>
          </Link>
          <Link href="/admin/etiquetas" className="text-[var(--ink)]/60 hover:text-[var(--ink)]">
            <ScanLine aria-hidden="true" className="h-[18px] w-[18px]" />
            <span className="hidden lg:inline">Etiquetas</span>
          </Link>
          <Link href="/admin/drops" className="text-[var(--ink)]/60 hover:text-[var(--ink)]">
            <Crop aria-hidden="true" className="h-[18px] w-[18px]" />
            <span className="hidden lg:inline">Drops</span>
          </Link>
          <Link href="/admin/perfil" className="text-[var(--ink)]/60 hover:text-[var(--ink)]">
            <UserRound aria-hidden="true" className="h-[18px] w-[18px]" />
            <span className="hidden lg:inline">Perfil</span>
          </Link>
          <form action={signOut}>
            <button type="submit" className="text-[var(--surface-error)] hover:underline">
              Cerrar sesión
            </button>
          </form>
        </nav>
      </aside>
      <section className="flex-1">{children}</section>
    </div>
  );
}
