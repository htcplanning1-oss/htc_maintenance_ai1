"use client";

import type { MaintenanceIssue } from "@/lib/data";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { IssueHeader } from "./issue-header";
import { SurveillanceTab } from "./tabs/surveillance-tab";
import { ActionTab } from "./tabs/action-tab";
import { AnalysisTab } from "./tabs/analysis-tab";
import { CountermeasureTab } from "./tabs/countermeasure-tab";
import { Circle, Wrench, CheckCircle, Search } from "lucide-react";
import { cn } from "@/lib/utils";

const tabOrder: MaintenanceIssue['status'][] = ['점검', '조치중', '정비완료', '사후관리'];

const tabConfig = {
    '점검': { icon: Circle, label: '점검' },
    '조치중': { icon: Wrench, label: '조치중' },
    '정비완료': { icon: CheckCircle, label: '정비완료' },
    '사후관리': { icon: Search, label: '사후관리' }
}

export function IssueDetailView({ issue }: { issue: MaintenanceIssue }) {
    const currentTabIndex = tabOrder.indexOf(issue.status);

    const getDefaultTab = () => {
      if (issue.status === '정비완료' || issue.status === "사후관리") {
        return '정비완료';
      }
      return issue.status;
    }

    return (
        <div className="space-y-6">
            <IssueHeader issue={issue} />
            <Tabs defaultValue={getDefaultTab()} className="w-full">
                <TabsList className="grid w-full grid-cols-4">
                    {(['점검', '조치중', '정비완료', '사후관리'] as const).map((status, index) => {
                        const config = tabConfig[status];
                        const Icon = config.icon;
                        const isCompletedOrLater = issue.status === '정비완료' || issue.status === '사후관리';
                        const isDisabled = index > currentTabIndex && !isCompletedOrLater;

                        return (
                            <TabsTrigger key={status} value={status} disabled={isDisabled} className={cn("gap-2", {"text-primary/70": isDisabled })}>
                                <Icon className="h-4 w-4" />
                                {config.label}
                            </TabsTrigger>
                        )
                    })}
                </TabsList>
                <TabsContent value="점검">
                    <SurveillanceTab issue={issue} />
                </TabsContent>
                <TabsContent value="조치중">
                    <ActionTab issue={issue} />
                </TabsContent>
                <TabsContent value="정비완료">
                    <AnalysisTab issue={issue} />
                </TabsContent>
                <TabsContent value="사후관리">
                    <CountermeasureTab issue={issue} />
                </TabsContent>
            </Tabs>
        </div>
    );
}
