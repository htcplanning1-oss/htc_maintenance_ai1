import { issues } from '@/lib/data';
import { notFound } from 'next/navigation';
import { IssueDetailView } from '@/components/issues/issue-detail-view';
import { ArrowLeft } from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';

export default function IssuePage({ params }: { params: { id: string } }) {
  const issue = issues.find(i => i.id === params.id);

  if (!issue) {
    notFound();
  }

  return (
    <div className="space-y-4">
      <Link href="/dashboard" legacyBehavior>
        <Button variant="outline" className="gap-2">
          <ArrowLeft className="h-4 w-4" />
          Back to Dashboard
        </Button>
      </Link>
      <IssueDetailView issue={issue} />
    </div>
  );
}
