import { issues } from '@/lib/data';
import { DashboardStats } from '@/components/dashboard/dashboard-stats';
import { IssuesTable } from '@/components/dashboard/issues-table';
import { Separator } from '@/components/ui/separator';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ListChecks, UserCheck } from 'lucide-react';
import Link from 'next/link';

export default function DashboardPage() {
  const ongoingIssues = issues.filter(issue => issue.status !== '정비완료');

  const maintenanceTeamTasks = issues.filter(issue => issue.status === '조치중' && issue.assignee === '정비팀');
  const inspectionTeamTasks = issues.filter(issue => issue.status === '점검' && issue.assignee === '검사팀');

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-headline font-bold tracking-tight">대시보드</h1>
        <p className="text-muted-foreground">실시간 장비 상태 및 유지보수 개요입니다.</p>
      </div>
      <DashboardStats issues={issues} />
      <div className="grid gap-6 md:grid-cols-2">
        <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-lg font-medium">정비팀 오늘 작업 리스트</CardTitle>
                <UserCheck className="h-5 w-5 text-muted-foreground" />
            </CardHeader>
            <CardContent>
                {maintenanceTeamTasks.length > 0 ? (
                    <ul className="space-y-2">
                        {maintenanceTeamTasks.map(task => (
                            <li key={task.id} className="text-sm">
                                <Link href={`/issues/${task.id}`} className="text-primary hover:underline">
                                    {task.equipmentName} ({task.equipmentTag}): {task.title}
                                </Link>
                            </li>
                        ))}
                    </ul>
                ) : (
                    <p className="text-sm text-muted-foreground">오늘 예정된 정비 작업이 없습니다.</p>
                )}
            </CardContent>
        </Card>
        <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-lg font-medium">검사팀 오늘 작업 리스트</CardTitle>
                <ListChecks className="h-5 w-5 text-muted-foreground" />
            </CardHeader>
            <CardContent>
                 {inspectionTeamTasks.length > 0 ? (
                    <ul className="space-y-2">
                        {inspectionTeamTasks.map(task => (
                            <li key={task.id} className="text-sm">
                               <Link href={`/issues/${task.id}`} className="text-primary hover:underline">
                                    {task.equipmentName} ({task.equipmentTag}): {task.title}
                                </Link>
                            </li>
                        ))}
                    </ul>
                ) : (
                    <p className="text-sm text-muted-foreground">오늘 예정된 검사 작업이 없습니다.</p>
                )}
            </CardContent>
        </Card>
      </div>
      <Separator />
      <IssuesTable issues={ongoingIssues} />
    </div>
  );
}
