import { issues } from '@/lib/data';
import { HistoryTable } from '@/components/history/history-table';

export default function HistoryPage() {
  // In a real app, you would fetch this data
  const completedIssues = issues.filter(issue => issue.status === 'COMPLETED');

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-headline font-bold tracking-tight">Issue History</h1>
        <p className="text-muted-foreground">Search and analyze completed maintenance tasks.</p>
      </div>
      <HistoryTable issues={completedIssues} />
    </div>
  );
}
