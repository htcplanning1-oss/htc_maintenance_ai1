import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import type { MaintenanceIssue } from "@/lib/data";
import { StatusBadge } from "../status-badge";
import { formatDate } from "@/lib/utils";
import { Separator } from "../ui/separator";

export function IssueHeader({ issue }: { issue: MaintenanceIssue }) {
    return (
        <Card>
            <CardHeader>
                <div className="flex justify-between items-start">
                    <div>
                        <CardTitle className="text-2xl font-headline">{issue.title}</CardTitle>
                        <CardDescription>이슈 ID: {issue.id}</CardDescription>
                    </div>
                    <StatusBadge status={issue.status} />
                </div>
            </CardHeader>
            <CardContent>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                    <div className="space-y-1">
                        <p className="text-muted-foreground">장비명</p>
                        <p className="font-medium">{issue.equipmentName}</p>
                    </div>
                    <div className="space-y-1">
                        <p className="text-muted-foreground">장비 태그</p>
                        <p className="font-medium">{issue.equipmentTag}</p>
                    </div>
                    <div className="space-y-1">
                        <p className="text-muted-foreground">담당자</p>
                        <p className="font-medium">{issue.assignee}</p>
                    </div>
                    <div className="space-y-1">
                        <p className="text-muted-foreground">보고자</p>
                        <p className="font-medium">{issue.reporter}</p>
                    </div>
                </div>
                <Separator className="my-4" />
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                    <div className="space-y-1">
                        <p className="text-muted-foreground">생성일</p>
                        <p className="font-medium">{formatDate(issue.createdAt)}</p>
                    </div>
                    <div className="space-y-1">
                        <p className="text-muted-foreground">최종 수정일</p>
                        <p className="font-medium">{formatDate(issue.updatedAt)}</p>
                    </div>
                    <div className="space-y-1">
                        <p className="text-muted-foreground">긴급도</p>
                        <p className="font-medium">{issue.emergencyLevel}</p>
                    </div>
                </div>
            </CardContent>
        </Card>
    );
}
