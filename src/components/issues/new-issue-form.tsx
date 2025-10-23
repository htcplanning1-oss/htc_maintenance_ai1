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
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select";
import { Separator } from "../ui/separator";
import { Wand2 } from "lucide-react";
import { useState, useTransition } from "react";
import { useToast } from "@/hooks/use-toast";
import { detectEquipmentAnomaliesAndAlert } from "@/ai/flows/detect-equipment-anomalies-and-alert";
import { Skeleton } from "../ui/skeleton";

const formSchema = z.object({
  equipmentName: z.string().min(2, "Equipment name is required."),
  equipmentTag: z.string().min(2, "Equipment tag is required."),
  title: z.string().min(5, "Title must be at least 5 characters."),
  description: z.string().min(10, "Description must be at least 10 characters."),
  emergencyLevel: z.enum(["High", "Medium", "Low"]),
});

type NewIssueFormValues = z.infer<typeof formSchema>;

// Server action for AI
async function runAnomalyDetection(sensorData: string, maintenanceLogs: string) {
    const response = await detectEquipmentAnomaliesAndAlert({
        sensorData,
        maintenanceLogs,
        equipmentType: 'Generic Pump',
        alertThreshold: 0.7
    });
    return response;
}

export function NewIssueForm() {
  const { toast } = useToast();
  const [isPending, startTransition] = useTransition();
  const [aiSensorData, setAiSensorData] = useState('');
  const [aiLogs, setAiLogs] = useState('');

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
        title: "Issue Submitted",
        description: "The new maintenance issue has been created successfully."
    })
  }

  const handleAiPrefill = () => {
    startTransition(async () => {
        const result = await runAnomalyDetection(aiSensorData, aiLogs);
        if (result && result.isAnomalyDetected) {
            form.setValue("title", "AI Detected: Potential Anomaly");
            form.setValue("description", result.alertMessage);
            form.setValue("emergencyLevel", result.anomalyScore > 0.8 ? 'High' : 'Medium');
            toast({
                title: "AI Anomaly Detected!",
                description: "Form has been pre-filled with AI analysis."
            })
        } else if (result) {
             toast({
                title: "No Anomaly Detected",
                description: "AI analysis suggests the equipment is operating normally.",
            })
        }
        else {
            toast({ variant: "destructive", title: "AI Error", description: "Could not perform analysis." });
        }
    });
  }

  return (
    <div className="grid md:grid-cols-3 gap-8">
      <div className="md:col-span-2">
        <Card>
            <CardHeader>
                <CardTitle>Issue Details</CardTitle>
                <CardDescription>Provide the details of the equipment and the observed anomaly.</CardDescription>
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
                                <FormLabel>Equipment Name</FormLabel>
                                <FormControl>
                                    <Input placeholder="e.g., Main Cooling Pump A" {...field} />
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
                                <FormLabel>Equipment Tag</FormLabel>
                                <FormControl>
                                    <Input placeholder="e.g., PMP-CL-001A" {...field} />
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
                            <FormLabel>Issue Title</FormLabel>
                            <FormControl>
                                <Input placeholder="A brief, clear title for the issue" {...field} />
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
                            <FormLabel>Detailed Description</FormLabel>
                            <FormControl>
                                <Textarea placeholder="Describe the anomaly, including location, symptoms, and any other relevant details." className="min-h-[120px]" {...field} />
                            </FormControl>
                             <FormDescription>The more detail, the better for diagnosis.</FormDescription>
                            <FormMessage />
                            </FormItem>
                        )}
                    />
                    <FormField
                        control={form.control}
                        name="emergencyLevel"
                        render={({ field }) => (
                            <FormItem>
                            <FormLabel>Emergency Level</FormLabel>
                            <Select onValueChange={field.onChange} defaultValue={field.value}>
                                <FormControl>
                                <SelectTrigger>
                                    <SelectValue placeholder="Select the urgency of this issue" />
                                </SelectTrigger>
                                </FormControl>
                                <SelectContent>
                                <SelectItem value="High">High</SelectItem>
                                <SelectItem value="Medium">Medium</SelectItem>
                                <SelectItem value="Low">Low</SelectItem>
                                </SelectContent>
                            </Select>
                            <FormMessage />
                            </FormItem>
                        )}
                    />
                    <Button type="submit">Create Issue</Button>
                </form>
                </Form>
            </CardContent>
        </Card>
      </div>
      <div>
        <Card className="sticky top-20">
            <CardHeader>
                <CardTitle className="flex items-center gap-2">
                    <Wand2 className="text-primary"/>
                    GenAI Anomaly Detection
                </CardTitle>
                <CardDescription>Paste raw sensor data and logs to let AI detect anomalies and pre-fill this form.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
                <div>
                    <Label htmlFor="sensor-data">Sensor Data</Label>
                    <Textarea id="sensor-data" placeholder="Paste sensor data (e.g., vibration, temperature)..." className="mt-1 h-24 font-mono text-xs" value={aiSensorData} onChange={(e) => setAiSensorData(e.target.value)} />
                </div>
                 <div>
                    <Label htmlFor="maintenance-logs">Maintenance Logs</Label>
                    <Textarea id="maintenance-logs" placeholder="Paste relevant maintenance logs..." className="mt-1 h-24 font-mono text-xs" value={aiLogs} onChange={(e) => setAiLogs(e.target.value)} />
                </div>
                {isPending && <Skeleton className="h-10 w-full" />}
                {!isPending && (
                    <Button variant="outline" className="w-full" onClick={handleAiPrefill} disabled={!aiSensorData && !aiLogs}>
                        <Wand2 className="mr-2 h-4 w-4" />
                        Detect & Pre-fill Form
                    </Button>
                )}
            </CardContent>
        </Card>
      </div>
    </div>
  );
}
