"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import type { MaintenanceIssue } from "@/lib/data";
import { Separator } from "@/components/ui/separator";
import Image from "next/image";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Upload } from "lucide-react";

export function ActionTab({ issue }: { issue: MaintenanceIssue }) {
    const isActionable = issue.status === 'ACTION';

    return (
        <Card>
            <CardHeader>
                <CardTitle>Maintenance Action Logs</CardTitle>
                <CardDescription>Record of all repair and maintenance work performed.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
                {issue.logs.length > 0 ? (
                    <div className="space-y-4">
                        {issue.logs.map((log, index) => (
                            <div key={log.id}>
                                <div className="space-y-1">
                                    <p className="font-semibold">{log.author}</p>
                                    <p className="text-sm text-muted-foreground">{new Date(log.timestamp).toLocaleString()}</p>
                                </div>
                                <p className="mt-2 text-sm">{log.description}</p>
                                {(log.imageBeforeUrl || log.imageAfterUrl) && (
                                    <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-4">
                                        {log.imageBeforeUrl && (
                                            <div>
                                                <h4 className="font-medium text-sm mb-2">Old Part</h4>
                                                <Image src={log.imageBeforeUrl} alt="Before action" width={400} height={300} className="rounded-md border object-cover aspect-[4/3]" data-ai-hint={log.imageBeforeHint} />
                                            </div>
                                        )}
                                        {log.imageAfterUrl && (
                                            <div>
                                                <h4 className="font-medium text-sm mb-2">New Part</h4>
                                                <Image src={log.imageAfterUrl} alt="After action" width={400} height={300} className="rounded-md border object-cover aspect-[4/3]" data-ai-hint={log.imageAfterHint} />
                                            </div>
                                        )}
                                    </div>
                                )}
                                {index < issue.logs.length - 1 && <Separator className="my-4" />}
                            </div>
                        ))}
                    </div>
                ) : (
                    <p className="text-muted-foreground text-sm text-center py-4">No actions have been logged yet.</p>
                )}

                {isActionable && (
                    <>
                        <Separator />
                        <div className="space-y-4">
                            <h3 className="font-semibold">Add New Action Log</h3>
                            <Textarea placeholder="Describe the maintenance action performed..." />
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                <Button variant="outline"><Upload className="mr-2 h-4 w-4" /> Upload 'Old Part' Image</Button>
                                <Button variant="outline"><Upload className="mr-2 h-4 w-4" /> Upload 'New Part' Image</Button>
                            </div>
                            <Button>Submit Action Log</Button>
                        </div>
                    </>
                )}

            </CardContent>
        </Card>
    );
}
