"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import type { MaintenanceIssue } from "@/lib/data";
import { Separator } from "@/components/ui/separator";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Bar, BarChart, CartesianGrid, XAxis, YAxis, ResponsiveContainer, Tooltip as RechartsTooltip } from 'recharts';
import { ChartContainer, ChartTooltip, ChartTooltipContent, ChartConfig } from "@/components/ui/chart";

const chartConfig = {
    value: {
        label: "Vibration (mm/s)",
    },
    Before: {
        label: "Before",
        color: "hsl(var(--chart-4))",
    },
    After: {
        label: "After",
        color: "hsl(var(--chart-2))",
    },
} satisfies ChartConfig;

const mockAnalysisData = [
    { reading: 'Velocity', Before: 7.8, After: 1.2 },
    { reading: 'Acceleration', Before: 5.2, After: 0.9 },
    { reading: 'Displacement', Before: 6.5, After: 1.1 },
]

export function AnalysisTab({ issue }: { issue: MaintenanceIssue }) {
    const isAnalyzable = issue.status === 'ANALYSIS';
    const analysisData = issue.analysis?.data ? [{ name: 'Vibration', Before: issue.analysis.data[0].value, After: issue.analysis.data[1].value }] : mockAnalysisData.slice(0, 1);

    return (
        <Card>
            <CardHeader>
                <CardTitle>Post-Maintenance Analysis</CardTitle>
                <CardDescription>Verification of equipment status after repair work.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
                {issue.analysis ? (
                    <div className="space-y-4">
                        <div>
                            <p className="font-semibold">{issue.analysis.analyst}</p>
                            <p className="text-sm text-muted-foreground">{new Date(issue.analysis.timestamp).toLocaleString()}</p>
                        </div>
                        <p className="text-sm">{issue.analysis.summary}</p>
                        <div className="rounded-lg border bg-card text-card-foreground shadow-sm p-4">
                            <h4 className="font-semibold mb-4">Vibration Analysis: Before vs. After</h4>
                            <ChartContainer config={chartConfig} className="h-[250px] w-full">
                                <ResponsiveContainer width="100%" height="100%">
                                    <BarChart data={analysisData} accessibilityLayer>
                                        <CartesianGrid vertical={false} />
                                        <XAxis dataKey="name" tickLine={false} tickMargin={10} axisLine={false} />
                                        <YAxis />
                                        <RechartsTooltip cursor={false} content={<ChartTooltipContent />} />
                                        <Bar dataKey="Before" fill="var(--color-Before)" radius={4} />
                                        <Bar dataKey="After" fill="var(--color-After)" radius={4} />
                                    </BarChart>
                                </ResponsiveContainer>
                            </ChartContainer>
                        </div>

                        <div className="flex items-center gap-4">
                            <p className="font-semibold">Final Verdict:</p>
                            <p className={`font-bold text-lg ${issue.analysis.result === 'Pass' ? 'text-green-500' : 'text-red-500'}`}>
                                {issue.analysis.result}
                            </p>
                        </div>
                    </div>
                ) : (
                    <p className="text-muted-foreground text-sm text-center py-4">No analysis has been performed yet.</p>
                )}

                {isAnalyzable && (
                    <>
                        <Separator />
                        <div className="space-y-4">
                            <h3 className="font-semibold">Submit Final Analysis</h3>
                            {/* In a real app, this would be a more complex form */}
                            <RadioGroup defaultValue="pass">
                                <div className="flex items-center space-x-2">
                                    <RadioGroupItem value="pass" id="pass" />
                                    <Label htmlFor="pass">Pass - Issue Resolved</Label>
                                </div>
                                <div className="flex items-center space-x-2">
                                    <RadioGroupItem value="fail" id="fail" />
                                    <Label htmlFor="fail">Fail - Issue Persists</Label>
                                </div>
                            </RadioGroup>
                            <Button>Submit Analysis & Close</Button>
                        </div>
                    </>
                )}

            </CardContent>
        </Card>
    );
}
