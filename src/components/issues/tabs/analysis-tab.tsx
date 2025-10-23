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
        label: "진동 (mm/s)",
    },
    Before: {
        label: "이전",
        color: "hsl(var(--chart-4))",
    },
    After: {
        label: "이후",
        color: "hsl(var(--chart-2))",
    },
} satisfies ChartConfig;

const mockAnalysisData = [
    { reading: '속도', Before: 7.8, After: 1.2 },
    { reading: '가속도', Before: 5.2, After: 0.9 },
    { reading: '변위', Before: 6.5, After: 1.1 },
]

export function AnalysisTab({ issue }: { issue: MaintenanceIssue }) {
    const isAnalyzable = issue.status === 'ANALYSIS';
    const analysisData = issue.analysis?.data ? [{ name: '진동', Before: issue.analysis.data[0].value, After: issue.analysis.data[1].value }] : mockAnalysisData.slice(0, 1);

    return (
        <Card>
            <CardHeader>
                <CardTitle>유지보수 후 분석</CardTitle>
                <CardDescription>수리 작업 후 장비 상태 확인.</CardDescription>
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
                            <h4 className="font-semibold mb-4">진동 분석: 이전 vs. 이후</h4>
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
                            <p className="font-semibold">최종 판정:</p>
                            <p className={`font-bold text-lg ${issue.analysis.result === 'Pass' ? 'text-green-500' : 'text-red-500'}`}>
                                {issue.analysis.result === 'Pass' ? '통과' : '실패'}
                            </p>
                        </div>
                    </div>
                ) : (
                    <p className="text-muted-foreground text-sm text-center py-4">아직 분석이 수행되지 않았습니다.</p>
                )}

                {isAnalyzable && (
                    <>
                        <Separator />
                        <div className="space-y-4">
                            <h3 className="font-semibold">최종 분석 제출</h3>
                            {/* 실제 앱에서는 더 복잡한 폼이 될 것입니다. */}
                            <RadioGroup defaultValue="pass">
                                <div className="flex items-center space-x-2">
                                    <RadioGroupItem value="pass" id="pass" />
                                    <Label htmlFor="pass">통과 - 이슈 해결됨</Label>
                                </div>
                                <div className="flex items-center space-x-2">
                                    <RadioGroupItem value="fail" id="fail" />
                                    <Label htmlFor="fail">실패 - 이슈 지속</Label>
                                </div>
                            </RadioGroup>
                            <Button>분석 제출 및 종료</Button>
                        </div>
                    </>
                )}

            </CardContent>
        </Card>
    );
}
