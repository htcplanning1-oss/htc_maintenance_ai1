"use client";

import { Badge } from "@/components/ui/badge";
import type { MaintenanceStatus } from "@/lib/data";
import { cn } from "@/lib/utils";
import { Circle, Wrench, CheckCircle, Search } from "lucide-react";

const statusConfig: Record<MaintenanceStatus, { label: string; icon: React.ComponentType<{ className?: string }>; colorClasses: string }> = {
    '점검': {
      label: "점검",
      icon: Circle,
      colorClasses: "bg-red-500/20 text-red-400 border-red-500/30",
    },
    '조치중': {
      label: "조치중",
      icon: Wrench,
      colorClasses: "bg-yellow-500/20 text-yellow-400 border-yellow-500/30",
    },
    '정비완료': {
      label: "정비완료",
      icon: CheckCircle,
      colorClasses: "bg-green-500/20 text-green-400 border-green-500/30",
    },
    '사후관리': {
      label: "사후관리",
      icon: Search,
      colorClasses: "bg-blue-500/20 text-blue-400 border-blue-500/30",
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
