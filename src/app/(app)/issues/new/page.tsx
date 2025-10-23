import { NewIssueForm } from "@/components/issues/new-issue-form";

export default function NewIssuePage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-headline font-bold tracking-tight">Report New Issue</h1>
        <p className="text-muted-foreground">Log a new equipment anomaly to initiate the maintenance workflow.</p>
      </div>
      <NewIssueForm />
    </div>
  );
}
