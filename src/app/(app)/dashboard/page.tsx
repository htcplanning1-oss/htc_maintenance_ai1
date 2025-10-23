import { issues } from '@/lib/data';
import { DashboardStats } from '@/components/dashboard/dashboard-stats';
import { IssuesTable } from '@/components/dashboard/issues-table';
import { Separator } from '@/components/ui/separator';

export default function DashboardPage() {
  const ongoingIssues = issues.filter(issue => issue.status !== 'COMPLETED');

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-headline font-bold tracking-tight">Dashboard</h1>
        <p className="text-muted-foreground">Real-time equipment status and maintenance overview.</p>
      </div>
      <DashboardStats issues={issues} />
      <Separator />
      <IssuesTable issues={ongoingIssues} />
    </div>
  );
}
