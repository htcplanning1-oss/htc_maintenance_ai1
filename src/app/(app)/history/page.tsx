import { issues } from '@/lib/data';
import { HistoryTable } from '@/components/history/history-table';

export default function HistoryPage() {
  // 실제 앱에서는 이 데이터를 가져옵니다.
  const completedIssues = issues.filter(issue => issue.status === '정비완료' || issue.status === '사후관리');

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-headline font-bold tracking-tight">이슈 이력</h1>
        <p className="text-muted-foreground">완료된 유지보수 작업을 검색하고 분석합니다.</p>
      </div>
      <HistoryTable issues={completedIssues} />
    </div>
  );
}
