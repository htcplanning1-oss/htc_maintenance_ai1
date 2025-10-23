// Define types and implement Genkit flow for automatic anomaly detection and alert creation.
'use server';
/**
 * @fileOverview This file defines a Genkit flow for detecting equipment anomalies using sensor data and maintenance logs.
 *
 * - detectEquipmentAnomaliesAndAlert - A function that initiates the anomaly detection process.
 * - DetectEquipmentAnomaliesAndAlertInput - The input type for the detectEquipmentAnomaliesAndAlert function.
 * - DetectEquipmentAnomaliesAndAlertOutput - The return type for the detectEquipmentAnomaliesAndAlert function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const DetectEquipmentAnomaliesAndAlertInputSchema = z.object({
  sensorData: z.string().describe('Sensor data readings from the equipment.'),
  maintenanceLogs: z.string().describe('Maintenance logs associated with the equipment.'),
  equipmentType: z.string().describe('Type of the equipment being monitored.'),
  alertThreshold: z.number().describe('Threshold for triggering an alert based on anomaly score.'),
});

export type DetectEquipmentAnomaliesAndAlertInput = z.infer<typeof DetectEquipmentAnomaliesAndAlertInputSchema>;

const DetectEquipmentAnomaliesAndAlertOutputSchema = z.object({
  isAnomalyDetected: z.boolean().describe('Indicates whether an anomaly has been detected.'),
  anomalyScore: z.number().describe('A score representing the severity of the anomaly.'),
  alertMessage: z.string().describe('A message describing the detected anomaly and recommended actions.'),
  issueCreated: z.boolean().describe('Indicates whether a new issue has been created in the system.'),
});

export type DetectEquipmentAnomaliesAndAlertOutput = z.infer<typeof DetectEquipmentAnomaliesAndAlertOutputSchema>;

export async function detectEquipmentAnomaliesAndAlert(input: DetectEquipmentAnomaliesAndAlertInput): Promise<DetectEquipmentAnomaliesAndAlertOutput> {
  return detectEquipmentAnomaliesAndAlertFlow(input);
}

const detectEquipmentAnomaliesAndAlertPrompt = ai.definePrompt({
  name: 'detectEquipmentAnomaliesAndAlertPrompt',
  input: {schema: DetectEquipmentAnomaliesAndAlertInputSchema},
  output: {schema: DetectEquipmentAnomaliesAndAlertOutputSchema},
  prompt: `You are an expert in analyzing equipment sensor data and maintenance logs to detect anomalies.

  Based on the provided sensor data, maintenance logs, and equipment type, determine if there is an anomaly.
  Calculate an anomaly score representing the severity of the anomaly. If the anomaly score exceeds the given alert threshold, trigger an alert and create a new issue in the system.

  Sensor Data: {{{sensorData}}}
  Maintenance Logs: {{{maintenanceLogs}}}
  Equipment Type: {{{equipmentType}}}
  Alert Threshold: {{{alertThreshold}}}

  Consider factors such as unusual patterns, deviations from historical data, and correlations between sensor readings and maintenance events.
  If an anomaly is detected (isAnomalyDetected: true), provide a detailed alert message describing the anomaly, its potential impact, and recommended actions.
  Also specify is an issue has been created in the system (issueCreated: true/false).
  If no anomaly is detected, indicate isAnomalyDetected: false and provide a message saying that the equipment is operating normally.

  Ensure that the output is a valid JSON object conforming to the DetectEquipmentAnomaliesAndAlertOutputSchema.  The schema Zod descriptions are also passed to the prompt to request for output to be in a specific format.
  `,
});

const detectEquipmentAnomaliesAndAlertFlow = ai.defineFlow(
  {
    name: 'detectEquipmentAnomaliesAndAlertFlow',
    inputSchema: DetectEquipmentAnomaliesAndAlertInputSchema,
    outputSchema: DetectEquipmentAnomaliesAndAlertOutputSchema,
  },
  async input => {
    const {output} = await detectEquipmentAnomaliesAndAlertPrompt(input);
    return output!;
  }
);
