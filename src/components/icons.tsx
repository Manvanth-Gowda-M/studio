import { Leaf, type LucideProps } from 'lucide-react';

export function EcoScanAiLogo(props: LucideProps) {
  return (
    <div className="flex items-center gap-2" {...props}>
      <Leaf className="h-6 w-6 text-primary" />
      <span className="font-bold text-lg text-primary font-headline">EcoScanAI</span>
    </div>
  );
}
