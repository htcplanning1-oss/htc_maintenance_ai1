import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import type { MaintenanceIssue } from "@/lib/data";
import { RootCauseAnalysisTool } from "../root-cause-analysis-tool";

export function CountermeasureTab({ issue }: { issue: MaintenanceIssue }) {
    const isActionable = issue.status === 'COUNTERMEASURE';

    return (
        <Card>
            <CardHeader>
                <CardTitle>Root Cause Analysis & Countermeasures</CardTitle>
                <CardDescription>Analyze the issue to define long-term preventive actions.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
                {issue.countermeasure ? (
                    <div className="space-y-4">
                        <div>
                            <h3 className="font-semibold">Root Cause Analysis (RCA)</h3>
                            <p className="text-sm text-muted-foreground whitespace-pre-wrap mt-1">{issue.countermeasure.rootCauseAnalysis}</p>
                        </div>
                         <div>
                            <h3 className="font-semibold">Preventive Measures</h3>
                            <p className="text-sm text-muted-foreground whitespace-pre-wrap mt-1">{issue.countermeasure.preventiveMeasures}</p>
                        </div>
                    </div>
                ) : isActionable ? (
                     <RootCauseAnalysisTool issue={issue} />
                ) : (
                    <p className="text-muted-foreground text-sm text-center py-4">
                        A countermeasure is not required for this issue, or the previous stage is not complete.
                    </p>
                )}
            </CardContent>
        </Card>
    );
}
