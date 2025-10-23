import { NewIssueForm } from "@/components/issues/new-issue-form";

export default function NewIssuePage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-headline font-bold tracking-tight">새 이슈 보고</h1>
        <p className="text-muted-foreground">새로운 장비 이상을 기록하여 유지보수 워크플로우를 시작합니다.</p>
      </div>
      <NewIssueForm />
    </div>
  );
}
