import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import type { MaintenanceIssue } from "@/lib/data";
import Image from "next/image";

export function SurveillanceTab({ issue }: { issue: MaintenanceIssue }) {
    return (
        <Card>
            <CardHeader>
                <CardTitle>초기 감시 보고서</CardTitle>
                <CardDescription>최초 보고된 이상의 세부 정보입니다.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
                <div>
                    <h3 className="font-semibold mb-2">설명</h3>
                    <p className="text-muted-foreground whitespace-pre-wrap">{issue.description}</p>
                </div>
                <div>
                    <h3 className="font-semibold mb-2">첨부 이미지</h3>
                    {issue.initialImages && issue.initialImages.length > 0 ? (
                        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                            {issue.initialImages.map((image, index) => (
                                <div key={index} className="rounded-lg overflow-hidden border">
                                    <Image
                                        src={image.url}
                                        alt={`초기 보고서 이미지 ${index + 1}`}
                                        width={600}
                                        height={400}
                                        className="object-cover aspect-[3/2]"
                                        data-ai-hint={image.hint}
                                    />
                                </div>
                            ))}
                        </div>
                    ) : (
                        <p className="text-muted-foreground">초기 보고서에 첨부된 이미지가 없습니다.</p>
                    )}
                </div>
            </CardContent>
        </Card>
    );
}
