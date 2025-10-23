"use client";

import React, { useState, useMemo } from 'react';
import Link from 'next/link';
import type { MaintenanceIssue } from '@/lib/data';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { StatusBadge } from '@/components/status-badge';
import { formatDate } from '@/lib/utils';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';

export function IssuesTable({ issues }: { issues: MaintenanceIssue[] }) {
    const [searchTerm, setSearchTerm] = useState('');
    const [statusFilter, setStatusFilter] = useState('all');

    const filteredIssues = useMemo(() => {
        return issues.filter(issue => {
            const matchesSearch = searchTerm.length < 2 ||
                issue.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                issue.equipmentName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                issue.equipmentTag.toLowerCase().includes(searchTerm.toLowerCase());
            
            const matchesStatus = statusFilter === 'all' || issue.status === statusFilter;

            return matchesSearch && matchesStatus;
        });
    }, [issues, searchTerm, statusFilter]);

    return (
        <Card>
            <CardHeader>
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                    <div>
                        <CardTitle>진행 중인 이슈</CardTitle>
                        <p className="text-sm text-muted-foreground">현재 진행 중인 유지보수 작업입니다.</p>
                    </div>
                    <div className="flex gap-2 w-full sm:w-auto">
                        <Input 
                            placeholder="이슈 검색..." 
                            className="w-full sm:w-64"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                        <Select value={statusFilter} onValueChange={setStatusFilter}>
                            <SelectTrigger className="w-[180px]">
                                <SelectValue placeholder="상태로 필터링" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="all">모든 상태</SelectItem>
                                <SelectItem value="SURVEILLANCE">감시</SelectItem>
                                <SelectItem value="ACTION">조치</SelectItem>
                                <SelectItem value="ANALYSIS">분석</SelectItem>
                                <SelectItem value="COUNTERMEASURE">대책</SelectItem>
                            </SelectContent>
                        </Select>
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
                                <TableHead>담당자</TableHead>
                                <TableHead className="text-right">최종 업데이트</TableHead>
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
