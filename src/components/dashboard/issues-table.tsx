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
                        <CardTitle>Ongoing Issues</CardTitle>
                        <p className="text-sm text-muted-foreground">Maintenance tasks currently in progress.</p>
                    </div>
                    <div className="flex gap-2 w-full sm:w-auto">
                        <Input 
                            placeholder="Search issues..." 
                            className="w-full sm:w-64"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                        <Select value={statusFilter} onValueChange={setStatusFilter}>
                            <SelectTrigger className="w-[180px]">
                                <SelectValue placeholder="Filter by status" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="all">All Statuses</SelectItem>
                                <SelectItem value="SURVEILLANCE">Surveillance</SelectItem>
                                <SelectItem value="ACTION">Action</SelectItem>
                                <SelectItem value="ANALYSIS">Analysis</SelectItem>
                                <SelectItem value="COUNTERMEASURE">Countermeasure</SelectItem>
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
                                <TableHead className="w-[120px]">Issue ID</TableHead>
                                <TableHead>Equipment</TableHead>
                                <TableHead>Title</TableHead>
                                <TableHead className="w-[180px]">Status</TableHead>
                                <TableHead>Assignee</TableHead>
                                <TableHead className="text-right">Last Updated</TableHead>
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
                                        No matching issues found.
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
