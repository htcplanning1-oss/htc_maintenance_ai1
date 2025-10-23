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
                <CardTitle>유지보수 조치 기록</CardTitle>
                <CardDescription>수행된 모든 수리 및 유지보수 작업 기록입니다.</CardDescription>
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
                                                <h4 className="font-medium text-sm mb-2">기존 부품</h4>
                                                <Image src={log.imageBeforeUrl} alt="조치 전" width={400} height={300} className="rounded-md border object-cover aspect-[4/3]" data-ai-hint={log.imageBeforeHint} />
                                            </div>
                                        )}
                                        {log.imageAfterUrl && (
                                            <div>
                                                <h4 className="font-medium text-sm mb-2">신규 부품</h4>
                                                <Image src={log.imageAfterUrl} alt="조치 후" width={400} height={300} className="rounded-md border object-cover aspect-[4/3]" data-ai-hint={log.imageAfterHint} />
                                            </div>
                                        )}
                                    </div>
                                )}
                                {index < issue.logs.length - 1 && <Separator className="my-4" />}
                            </div>
                        ))}
                    </div>
                ) : (
                    <p className="text-muted-foreground text-sm text-center py-4">아직 조치 기록이 없습니다.</p>
                )}

                {isActionable && (
                    <>
                        <Separator />
                        <div className="space-y-4">
                            <h3 className="font-semibold">새 조치 기록 추가</h3>
                            <Textarea placeholder="수행한 유지보수 조치를 설명해주세요..." />
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                <Button variant="outline"><Upload className="mr-2 h-4 w-4" /> '기존 부품' 이미지 업로드</Button>
                                <Button variant="outline"><Upload className="mr-2 h-4 w-4" /> '신규 부품' 이미지 업로드</Button>
                            </div>
                            <Button>조치 기록 제출</Button>
                        </div>
                    </>
                )}

            </CardContent>
        </Card>
    );
}
