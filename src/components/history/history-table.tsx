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
                (issue.countermeasure?.rootCauseAnalysis.toLowerCase().includes(searchTerm.toLowerCase()) ?? false);
            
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
                            placeholder="장비, 제목, RCA 검색..." 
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
                <div className="border rounded-lg">
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead className="w-[120px]">이슈 ID</TableHead>
                                <TableHead>장비</TableHead>
                                <TableHead>제목</TableHead>
                                <TableHead className="w-[180px]">상태</TableHead>
                                <TableHead>해결자</TableHead>
                                <TableHead className="text-right">완료일</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {filteredIssues.length > 0 ? (
                                filteredIssues.map(issue => (
                                    <TableRow key={issue.id}>
                                        <TableCell className="font-medium">
                                            <Link href={`/issues/${issue.id}`} className="text-primary hover:underline">
                                                {issue.id}
                                            </Link>
                                        </TableCell>
                                        <TableCell>
                                            <div className="font-medium">{issue.equipmentName}</div>
                                            <div className="text-sm text-muted-foreground">{issue.equipmentTag}</div>
                                        </TableCell>
                                        <TableCell>{issue.title}</TableCell>
                                        <TableCell>
                                            <StatusBadge status={issue.status} />
                                        </TableCell>
                                        <TableCell>{issue.assignee}</TableCell>
                                        <TableCell className="text-right">{formatDate(issue.updatedAt)}</TableCell>
                                    </TableRow>
                                ))
                            ) : (
                                <TableRow>
                                    <TableCell colSpan={6} className="h-24 text-center">
                                        일치하는 이슈가 없습니다.
                                    </TableCell>
                                </TableRow>
                            )}
                        </TableBody>
                    </Table>
                </div>
            </CardContent>
        </Card>
    );
}
