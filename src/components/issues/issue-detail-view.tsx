"use client";

import type { MaintenanceIssue } from "@/lib/data";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { IssueHeader } from "./issue-header";
import { SurveillanceTab } from "./tabs/surveillance-tab";
import { ActionTab } from "./tabs/action-tab";
import { AnalysisTab } from "./tabs/analysis-tab";
import { CountermeasureTab } from "./tabs/countermeasure-tab";
import { Circle, Wrench, FlaskConical, Search } from "lucide-react";
import { cn } from "@/lib/utils";

const tabOrder: MaintenanceIssue['status'][] = ['SURVEILLANCE', 'ACTION', 'ANALYSIS', 'COUNTERMEASURE'];

const tabConfig = {
    'SURVEILLANCE': { icon: Circle, label: 'Surveillance' },
    'ACTION': { icon: Wrench, label: 'Action' },
    'ANALYSIS': { icon: FlaskConical, label: 'Analysis' },
    'COUNTERMEASURE': { icon: Search, label: 'Countermeasure' }
}

export function IssueDetailView({ issue }: { issue: MaintenanceIssue }) {
    const currentTabIndex = tabOrder.indexOf(issue.status);

    const getDefaultTab = () => {
      if (issue.status === 'COMPLETED') {
        return 'ANALYSIS';
      }
      return issue.status;
    }

    return (
        <div className="space-y-6">
            <IssueHeader issue={issue} />
            <Tabs defaultValue={getDefaultTab()} className="w-full">
                <TabsList className="grid w-full grid-cols-4">
                    {tabOrder.map((status, index) => {
                        const config = tabConfig[status];
                        const Icon = config.icon;
                        const isDisabled = index > currentTabIndex && issue.status !== 'COMPLETED';

                        return (
                            <TabsTrigger key={status} value={status} disabled={isDisabled} className={cn("gap-2", {"text-primary/70": isDisabled })}>
                                <Icon className="h-4 w-4" />
                                {config.label}
                            </TabsTrigger>
                        )
                    })}
                </TabsList>
                <TabsContent value="SURVEILLANCE">
                    <SurveillanceTab issue={issue} />
                </TabsContent>
                <TabsContent value="ACTION">
                    <ActionTab issue={issue} />
                </TabsContent>
                <TabsContent value="ANALYSIS">
                    <AnalysisTab issue={issue} />
                </TabsContent>
                <TabsContent value="COUNTERMEASURE">
                    <CountermeasureTab issue={issue} />
                </TabsContent>
            </Tabs>
        </div>
    );
}
