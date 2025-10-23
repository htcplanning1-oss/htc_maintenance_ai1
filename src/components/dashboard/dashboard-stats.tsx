"use client";

import type { MaintenanceIssue, MaintenanceStatus } from "@/lib/data";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Circle, Wrench, FlaskConical, Search, CheckCircle, Package } from "lucide-react";
import React from "react";

const statusConfig: Record<MaintenanceStatus, { icon: React.ComponentType<{ className?: string }>; color: string, label: string }> = {
    SURVEILLANCE: { icon: Circle, color: "text-red-500", label: "Surveillance" },
    ACTION: { icon: Wrench, color: "text-yellow-500", label: "Action" },
    ANALYSIS: { icon: FlaskConical, color: "text-green-500", label: "Analysis" },
    COUNTERMEASURE: { icon: Search, color: "text-blue-500", label: "Countermeasure" },
    COMPLETED: { icon: CheckCircle, color: "text-gray-500", label: "Completed" },
};

export function DashboardStats({ issues }: { issues: MaintenanceIssue[] }) {
    const totalIssues = issues.length;
    const stats = React.useMemo(() => {
        const statusCounts = issues.reduce((acc, issue) => {
            acc[issue.status] = (acc[issue.status] || 0) + 1;
            return acc;
        }, {} as Record<MaintenanceStatus, number>);
        return statusCounts;
    }, [issues]);

    return (
        <div className="grid gap-4 md:grid-cols-3 lg:grid-cols-6">
            <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Total Issues</CardTitle>
                    <Package className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                    <div className="text-2xl font-bold">{totalIssues}</div>
                    <p className="text-xs text-muted-foreground">All recorded maintenance tickets</p>
                </CardContent>
            </Card>
            {Object.entries(statusConfig).map(([status, config]) => {
                const Icon = config.icon;
                const count = stats[status as MaintenanceStatus] || 0;
                return (
                    <Card key={status}>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">{config.label}</CardTitle>
                            <Icon className={`h-4 w-4 ${config.color}`} />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">{count}</div>
                            <p className="text-xs text-muted-foreground">{((count / totalIssues) * 100).toFixed(1)}% of total</p>
                        </CardContent>
                    </Card>
                );
            })}
        </div>
    );
}
