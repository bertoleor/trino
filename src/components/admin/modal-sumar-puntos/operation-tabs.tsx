import { Button } from '@/components/ui/button';

interface OperationTabsProps {
  operation: 'acreditar' | 'descontar' | 'correccion';
  onChange: (op: 'acreditar' | 'descontar' | 'correccion') => void;
}

const TABS: readonly ['acreditar', 'descontar', 'correccion'] = [
  'acreditar',
  'descontar',
  'correccion',
] as const;

export function OperationTabs({ operation, onChange }: OperationTabsProps) {
  const tab = (op: (typeof TABS)[number]) =>
    `flex-1 border-b-2 ${operation === op ? `border-[var(--ink)] ${op === 'acreditar' ? 'bg-[var(--lemon)]' : op === 'descontar' ? 'bg-[var(--pink)]' : 'bg-[var(--lilac)]'}` : 'border-transparent text-[var(--text-primary)]/50'}`;

  return (
    <div className="flex gap-1 rounded-none border-2 border-[var(--ink)]">
      {TABS.map((op) => (
        <Button key={op} variant="ghost" size="sm" onClick={() => onChange(op)} className={tab(op)}>
          {op === 'acreditar' ? '+Acreditar' : op === 'descontar' ? 'Descontar' : 'Corrección'}
        </Button>
      ))}
    </div>
  );
}
