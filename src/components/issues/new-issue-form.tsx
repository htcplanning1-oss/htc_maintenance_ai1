"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "../ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select";
import { useToast } from "@/hooks/use-toast";

const formSchema = z.object({
  equipmentName: z.string().min(2, "장비 이름은 필수입니다."),
  equipmentTag: z.string().min(2, "장비 태그는 필수입니다."),
  title: z.string().min(5, "제목은 5자 이상이어야 합니다."),
  description: z.string().min(10, "설명은 10자 이상이어야 합니다."),
  emergencyLevel: z.enum(["High", "Medium", "Low"]),
});

type NewIssueFormValues = z.infer<typeof formSchema>;

export function NewIssueForm() {
  const { toast } = useToast();

  const form = useForm<NewIssueFormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      equipmentName: "",
      equipmentTag: "",
      title: "",
      description: "",
      emergencyLevel: "Medium",
    },
  });

  function onSubmit(values: NewIssueFormValues) {
    console.log(values);
    toast({
        title: "이슈 제출됨",
        description: "새 유지보수 이슈가 성공적으로 생성되었습니다."
    })
  }

  return (
    <Card>
        <CardHeader>
            <CardTitle>이슈 상세 정보</CardTitle>
            <CardDescription>장비와 관찰된 이상의 세부 정보를 제공해주세요.</CardDescription>
        </CardHeader>
        <CardContent>
            <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
                <div className="grid sm:grid-cols-2 gap-4">
                    <FormField
                        control={form.control}
                        name="equipmentName"
                        render={({ field }) => (
                            <FormItem>
                            <FormLabel>장비명</FormLabel>
                            <FormControl>
                                <Input placeholder="예: 주 냉각 펌프 A" {...field} />
                            </FormControl>
                            <FormMessage />
                            </FormItem>
                        )}
                    />
                     <FormField
                        control={form.control}
                        name="equipmentTag"
                        render={({ field }) => (
                            <FormItem>
                            <FormLabel>장비 태그</FormLabel>
                            <FormControl>
                                <Input placeholder="예: PMP-CL-001A" {...field} />
                            </FormControl>
                            <FormMessage />
                            </FormItem>
                        )}
                    />
                </div>
                <FormField
                    control={form.control}
                    name="title"
                    render={({ field }) => (
                        <FormItem>
                        <FormLabel>이슈 제목</FormLabel>
                        <FormControl>
                            <Input placeholder="간결하고 명확한 이슈 제목" {...field} />
                        </FormControl>
                        <FormMessage />
                        </FormItem>
                    )}
                />
                <FormField
                    control={form.control}
                    name="description"
                    render={({ field }) => (
                        <FormItem>
                        <FormLabel>상세 설명</FormLabel>
                        <FormControl>
                            <Textarea placeholder="위치, 증상 및 기타 관련 세부 정보를 포함하여 이상 현상을 설명해주세요." className="min-h-[120px]" {...field} />
                        </FormControl>
                         <FormDescription>세부 정보가 많을수록 진단에 좋습니다.</FormDescription>
                        <FormMessage />
                        </FormItem>
                    )}
                />
                <FormField
                    control={form.control}
                    name="emergencyLevel"
                    render={({ field }) => (
                        <FormItem>
                        <FormLabel>긴급도</FormLabel>
                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                            <FormControl>
                            <SelectTrigger>
                                <SelectValue placeholder="이 이슈의 긴급도를 선택하세요" />
                            </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                            <SelectItem value="High">높음</SelectItem>
                            <SelectItem value="Medium">중간</SelectItem>
                            <SelectItem value="Low">낮음</SelectItem>
                            </SelectContent>
                        </Select>
                        <FormMessage />
                        </FormItem>
                    )}
                />
                <Button type="submit">이슈 생성</Button>
            </form>
            </Form>
        </CardContent>
    </Card>
  );
}
