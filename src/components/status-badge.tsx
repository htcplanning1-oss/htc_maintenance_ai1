"use client";

import { Badge } from "@/components/ui/badge";
import type { MaintenanceStatus } from "@/lib/data";
import { cn } from "@/lib/utils";
import { Circle, Wrench, FlaskConical, Search, CheckCircle } from "lucide-react";

const statusConfig: Record<MaintenanceStatus, { label: string; icon: React.ComponentType<{ className?: string }>; colorClasses: string }> = {
    SURVEILLANCE: {
      label: "Surveillance",
      icon: Circle,
      colorClasses: "bg-red-500/20 text-red-400 border-red-500/30",
    },
    ACTION: {
      label: "Action",
      icon: Wrench,
      colorClasses: "bg-yellow-500/20 text-yellow-400 border-yellow-500/30",
    },
    ANALYSIS: {
      label: "Analysis",
      icon: FlaskConical,
      colorClasses: "bg-green-500/20 text-green-400 border-green-500/30",
    },
    COUNTERMEASURE: {
      label: "Countermeasure",
      icon: Search,
      colorClasses: "bg-blue-500/20 text-blue-400 border-blue-500/30",
    },
    COMPLETED: {
      label: "Completed",
      icon: CheckCircle,
      colorClasses: "bg-gray-500/20 text-gray-400 border-gray-500/30",
    },
};


export function StatusBadge({ status }: { status: MaintenanceStatus }) {
  const config = statusConfig[status];
  if (!config) return null;

  const Icon = config.icon;

  return (
    <Badge variant="outline" className={cn("gap-2 capitalize", config.colorClasses)}>
      <Icon className="h-3 w-3" />
      <span>{config.label}</span>
    </Badge>
  );
}
