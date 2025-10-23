"use client";

import { analyzeMaintenanceRecordsForRootCause } from "@/ai/flows/analyze-maintenance-records-for-root-cause";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import type { MaintenanceIssue } from "@/lib/data";
import { Wand2 } from "lucide-react";
import { useState, useTransition } from "react";

type AIResult = {
    rootCauseAnalysis: string;
    preventiveMeasures: string;
}

// Server action to call the Genkit flow
async function runRcaAnalysis(maintenanceRecords: string) {
    return await analyzeMaintenanceRecordsForRootCause({ maintenanceRecords });
}

export function RootCauseAnalysisTool({ issue }: { issue: MaintenanceIssue }) {
    const { toast } = useToast();
    const [isPending, startTransition] = useTransition();
    const [result, setResult] = useState<AIResult | null>(null);

    const fullMaintenanceRecord = `
        Issue Title: ${issue.title}
        Equipment: ${issue.equipmentName} (${issue.equipmentTag})
        Initial Description: ${issue.description}
        ---
        Action Logs:
        ${issue.logs.map(log => `[${new Date(log.timestamp).toLocaleDateString()}] ${log.author}: ${log.description}`).join('\n')}
        ---
        Final Analysis:
        Result: ${issue.analysis?.result}
        Summary: ${issue.analysis?.summary}
    `;

    const handleAnalysis = () => {
        startTransition(async () => {
            const response = await runRcaAnalysis(fullMaintenanceRecord);
            if (response) {
                setResult(response);
                toast({
                    title: "AI Analysis Complete",
                    description: "Root cause and preventive measures have been generated.",
                });
            } else {
                toast({
                    variant: "destructive",
                    title: "Analysis Failed",
                    description: "The AI could not generate a response. Please try again.",
                });
            }
        });
    };

    return (
        <div className="space-y-4">
            <Card>
                <CardHeader>
                    <CardTitle>GenAI: Root Cause Analysis</CardTitle>
                    <CardDescription>Use AI to analyze the full maintenance record and suggest a root cause and preventive measures.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div>
                        <label className="text-sm font-medium">Full Maintenance Record (for AI analysis)</label>
                        <Textarea readOnly value={fullMaintenanceRecord} className="mt-2 h-48 font-mono text-xs" />
                    </div>
                    <Button onClick={handleAnalysis} disabled={isPending}>
                        <Wand2 className="mr-2 h-4 w-4" />
                        {isPending ? "Analyzing..." : "Run AI Analysis"}
                    </Button>
                </CardContent>
            </Card>

            {isPending && (
                <div className="space-y-4">
                    <Skeleton className="h-24 w-full" />
                    <Skeleton className="h-24 w-full" />
                </div>
            )}

            {result && (
                <div className="space-y-4">
                    <Card>
                        <CardHeader>
                            <CardTitle>AI-Generated Root Cause Analysis</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <p className="whitespace-pre-wrap">{result.rootCauseAnalysis}</p>
                        </CardContent>
                    </Card>
                    <Card>
                        <CardHeader>
                            <CardTitle>AI-Generated Preventive Measures</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <p className="whitespace-pre-wrap">{result.preventiveMeasures}</p>
                        </CardContent>
                    </Card>
                    <Button>Save Countermeasure</Button>
                </div>
            )}
        </div>
    )
}
