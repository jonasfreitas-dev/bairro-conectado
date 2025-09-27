import { Badge } from "@/components/ui/badge";
import type { Demand } from "@/lib/types";
import { cn } from "@/lib/utils";

interface DemandStatusBadgeProps {
  status: Demand['status'];
  className?: string;
}

export function DemandStatusBadge({ status, className }: DemandStatusBadgeProps) {
  const statusStyles: Record<Demand['status'], string> = {
    'Aberto': 'bg-blue-100 text-blue-800 border-blue-200 dark:bg-blue-900/50 dark:text-blue-300 dark:border-blue-800',
    'Em Andamento': 'bg-yellow-100 text-yellow-800 border-yellow-200 dark:bg-yellow-900/50 dark:text-yellow-300 dark:border-yellow-800',
    'Resolvido': 'bg-green-100 text-green-800 border-green-200 dark:bg-green-900/50 dark:text-green-300 dark:border-green-800',
    'Rejeitado': 'bg-red-100 text-red-800 border-red-200 dark:bg-red-900/50 dark:text-red-300 dark:border-red-800',
  };

  return (
    <Badge variant="outline" className={cn(statusStyles[status], className)}>
      {status}
    </Badge>
  );
}
