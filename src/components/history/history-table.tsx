"use client";

import React, { useState, useMemo } from 'react';
import Link from 'next/link';
import type { MaintenanceIssue } from '@/lib/data';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { StatusBadge } from '@/components/status-badge';
import { formatDate } from '@/lib/utils';
import { Button } from '../ui/button';
import { DatePicker } from '../ui/date-picker';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '../ui/accordion';

export function HistoryTable({ issues }: { issues: MaintenanceIssue[] }) {
    const [searchTerm, setSearchTerm] = useState('');
    const [dateFrom, setDateFrom] = useState<Date | undefined>();
    const [dateTo, setDateTo] = useState<Date | undefined>();

    const filteredIssues = useMemo(() => {
        return issues.filter(issue => {
            const issueDate = new Date(issue.updatedAt);
            const matchesSearch = searchTerm.length < 2 ||
                issue.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                issue.equipmentName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                issue.equipmentTag.toLowerCase().includes(searchTerm.toLowerCase()) ||
                (issue.analysis?.summary.toLowerCase().includes(searchTerm.toLowerCase()) ?? false);
            
            const matchesDate = 
                (!dateFrom || issueDate >= dateFrom) &&
                (!dateTo || issueDate <= dateTo);

            return matchesSearch && matchesDate;
        });
    }, [issues, searchTerm, dateFrom, dateTo]);
    
    const clearFilters = () => {
      setSearchTerm('');
      setDateFrom(undefined);
      setDateTo(undefined);
    }

    const renderDetail = (text: string | undefined) => {
        if (!text) return null;
        return text.split('\n').map((line, index) => {
            if (line.startsWith('*') || line.startsWith('.') || line.startsWith('<')) {
                return <p key={index} className="pl-4">{line}</p>;
            }
            return <p key={index}>{line}</p>;
        });
    }

    return (
        <Card>
            <CardHeader>
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                    <div>
                        <CardTitle>완료된 작업</CardTitle>
                        <p className="text-sm text-muted-foreground">해결된 모든 이슈의 검색 가능한 아카이브입니다.</p>
                    </div>
                    <div className="flex flex-col sm:flex-row gap-2 w-full sm:w-auto">
                        <Input 
                            placeholder="장비, 제목, 분석 요약 검색..." 
                            className="w-full sm:w-64"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                        <div className="flex gap-2">
                           <DatePicker date={dateFrom} setDate={setDateFrom} placeholder="시작 날짜" />
                           <DatePicker date={dateTo} setDate={setDateTo} placeholder="종료 날짜" />
                        </div>
                        <Button variant="ghost" onClick={clearFilters}>초기화</Button>
                    </div>
                </div>
            </CardHeader>
            <CardContent>
                <Accordion type="single" collapsible className="w-full">
                    {filteredIssues.length > 0 ? (
                        filteredIssues.map(issue => (
                            <AccordionItem value={issue.id} key={issue.id}>
                                <AccordionTrigger>
                                    <div className="flex justify-between w-full pr-4">
                                        <div className='text-left'>
                                            <p className="font-semibold">{issue.equipmentName} - {issue.title}</p>
                                            <p className="text-sm text-muted-foreground">{issue.equipmentTag} | 완료일: {formatDate(issue.updatedAt)}</p>
                                        </div>
                                        <StatusBadge status={issue.status} />
                                    </div>
                                </AccordionTrigger>
                                <AccordionContent className="p-4 bg-muted/50 rounded-md">
                                    <div className="space-y-4 text-sm">
                                        {issue.history?.plant && <p className='font-bold'>(검사 수행 공장_진동: {issue.history.plant})</p>}
                                        <h4 className="font-semibold text-base">{issue.history?.checkTitle}</h4>

                                        <div>
                                            <h5 className="font-semibold">* 설비 정보</h5>
                                            <div className="whitespace-pre-wrap text-muted-foreground">{renderDetail(issue.history?.equipmentInfo)}</div>
                                        </div>
                                        <div>
                                            <h5 className="font-semibold">* 점검 결과 {issue.history?.checkResultDate && `(${issue.history.checkResultDate})`}</h5>
                                            <div className="whitespace-pre-wrap text-muted-foreground">{renderDetail(issue.history?.checkResult)}</div>
                                        </div>
                                        <div>
                                            <h5 className="font-semibold">* {issue.history?.causeTitle}</h5>
                                            <div className="whitespace-pre-wrap text-muted-foreground">{renderDetail(issue.history?.causeDetails)}</div>
                                        </div>
                                        <div>
                                            <h5 className="font-semibold">* 결론</h5>
                                            <div className="whitespace-pre-wrap text-muted-foreground">{renderDetail(issue.history?.conclusion)}</div>
                                        </div>
                                         <Link href={`/issues/${issue.id}`} className="text-primary hover:underline font-semibold">
                                            전체 이슈 상세 보기
                                        </Link>
                                    </div>
                                </AccordionContent>
                            </AccordionItem>
                        ))
                    ) : (
                        <div className="text-center text-muted-foreground py-10">
                            일치하는 이슈가 없습니다.
                        </div>
                    )}
                </Accordion>
            </CardContent>
        </Card>
    );
}
