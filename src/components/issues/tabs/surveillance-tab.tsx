import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import type { MaintenanceIssue } from "@/lib/data";
import Image from "next/image";

export function SurveillanceTab({ issue }: { issue: MaintenanceIssue }) {
    return (
        <Card>
            <CardHeader>
                <CardTitle>Initial Surveillance Report</CardTitle>
                <CardDescription>Details of the anomaly as first reported.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
                <div>
                    <h3 className="font-semibold mb-2">Description</h3>
                    <p className="text-muted-foreground whitespace-pre-wrap">{issue.description}</p>
                </div>
                <div>
                    <h3 className="font-semibold mb-2">Attached Images</h3>
                    {issue.initialImages && issue.initialImages.length > 0 ? (
                        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                            {issue.initialImages.map((image, index) => (
                                <div key={index} className="rounded-lg overflow-hidden border">
                                    <Image
                                        src={image.url}
                                        alt={`Initial report image ${index + 1}`}
                                        width={600}
                                        height={400}
                                        className="object-cover aspect-[3/2]"
                                        data-ai-hint={image.hint}
                                    />
                                </div>
                            ))}
                        </div>
                    ) : (
                        <p className="text-muted-foreground">No images were attached to the initial report.</p>
                    )}
                </div>
            </CardContent>
        </Card>
    );
}
