import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import type { MaintenanceIssue } from "@/lib/data";

export function CountermeasureTab({ issue }: { issue: MaintenanceIssue }) {

    return (
        <Card>
            <CardHeader>
                <CardTitle>근본 원인 분석 및 대책</CardTitle>
                <CardDescription>장기적인 예방 조치를 정의하기 위해 문제를 분석합니다.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
                {issue.countermeasure ? (
                    <div className="space-y-4">
                        <div>
                            <h3 className="font-semibold">근본 원인 분석 (RCA)</h3>
                            <p className="text-sm text-muted-foreground whitespace-pre-wrap mt-1">{issue.countermeasure.rootCauseAnalysis}</p>
                        </div>
                         <div>
                            <h3 className="font-semibold">예방 조치</h3>
                            <p className="text-sm text-muted-foreground whitespace-pre-wrap mt-1">{issue.countermeasure.preventiveMeasures}</p>
                        </div>
                    </div>
                ) : (
                    <p className="text-muted-foreground text-sm text-center py-4">
                        이 이슈에 대한 대책이 필요하지 않거나 이전 단계가 완료되지 않았습니다.
                    </p>
                )}
            </CardContent>
        </Card>
    );
}
