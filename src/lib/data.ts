import { placeholderImages } from './placeholder-images';

export type MaintenanceStatus = 'SURVEILLANCE' | 'ACTION' | 'ANALYSIS' | 'COUNTERMEASURE' | 'COMPLETED';

export type Log = {
  id: string;
  timestamp: string;
  author: string;
  description: string;
  imageBeforeUrl?: string;
  imageAfterUrl?: string;
  imageBeforeHint?: string;
  imageAfterHint?: string;
};

export type Analysis = {
  id: string;
  timestamp: string;
  analyst: string;
  type: 'Vibration' | 'Thermal' | 'Oil';
  result: 'Pass' | 'Fail';
  summary: string;
  data: any;
};

export type Countermeasure = {
  id: string;
  timestamp: string;
  author: string;
  rootCauseAnalysis: string;
  preventiveMeasures: string;
};

export type MaintenanceIssue = {
  id: string;
  equipmentName: string;
  equipmentTag: string;
  title: string;
  description: string;
  status: MaintenanceStatus;
  reporter: string;
  assignee: string;
  createdAt: string;
  updatedAt: string;
  logs: Log[];
  analysis?: Analysis;
  countermeasure?: Countermeasure;
  initialImages: { url: string; hint: string }[];
  emergencyLevel: 'High' | 'Medium' | 'Low';
};

const now = new Date();
const now_create_date = (days: number) => new Date().setDate(new Date().getDate() + days);

export const issues: MaintenanceIssue[] = [
  {
    id: 'T-101',
    equipmentName: 'Main Cooling Pump A',
    equipmentTag: 'PMP-CL-001A',
    title: 'Abnormal vibration detected',
    description: 'Vibration levels on the main cooling pump have exceeded the upper threshold. Immediate inspection required.',
    status: 'SURVEILLANCE',
    reporter: 'John Doe',
    assignee: 'Alice Smith',
    createdAt: new Date(now.setDate(now.getDate() - 2)).toISOString(),
    updatedAt: new Date(now.setDate(now.getDate() - 2)).toISOString(),
    logs: [],
    initialImages: [
        { url: placeholderImages.find(p => p.id === "pump1")!.imageUrl, hint: placeholderImages.find(p => p.id === "pump1")!.imageHint }
    ],
    emergencyLevel: 'High',
  },
  {
    id: 'T-102',
    equipmentName: 'Conveyor Belt Motor',
    equipmentTag: 'MOT-CNV-003B',
    title: 'Overheating and unusual noise',
    description: 'The conveyor belt motor is running at a high temperature and emitting a grinding noise. Potential bearing failure.',
    status: 'ACTION',
    reporter: 'Jane Roe',
    assignee: 'Bob Johnson',
    createdAt: new Date(now.setDate(now.getDate() - 5)).toISOString(),
    updatedAt: new Date(now.setDate(now.getDate() - 1)).toISOString(),
    logs: [
      {
        id: 'L-201',
        timestamp: new Date(now.setDate(now.getDate() - 1)).toISOString(),
        author: 'Bob Johnson',
        description: 'Disassembled motor and found worn bearings. Replaced bearings with new ones.',
        imageBeforeUrl: placeholderImages.find(p => p.id === "wornBearing")!.imageUrl,
        imageBeforeHint: placeholderImages.find(p => p.id === "wornBearing")!.imageHint,
        imageAfterUrl: placeholderImages.find(p => p.id === "newBearing")!.imageUrl,
        imageAfterHint: placeholderImages.find(p => p.id === "newBearing")!.imageHint,
      }
    ],
    initialImages: [
        { url: placeholderImages.find(p => p.id === "conveyorMotor")!.imageUrl, hint: placeholderImages.find(p => p.id === "conveyorMotor")!.imageHint }
    ],
    emergencyLevel: 'High',
  },
  {
    id: 'T-103',
    equipmentName: 'Hydraulic Press',
    equipmentTag: 'PRS-HYD-002',
    title: 'Minor hydraulic fluid leak',
    description: 'A small leak was observed at the main cylinder connection. Currently monitoring, but requires repair.',
    status: 'ANALYSIS',
    reporter: 'Emily White',
    assignee: 'Charlie Green',
    createdAt: new Date(now.setDate(now.getDate() - 10)).toISOString(),
    updatedAt: new Date(now.setDate(now.getDate() - 3)).toISOString(),
    logs: [
      {
        id: 'L-202',
        timestamp: new Date(now.setDate(now.getDate() - 4)).toISOString(),
        author: 'Charlie Green',
        description: 'Tightened the fitting and replaced the gasket at the main cylinder. Leak appears to have stopped.',
      },
    ],
    analysis: {
        id: 'A-301',
        timestamp: new Date(now.setDate(now.getDate() - 3)).toISOString(),
        analyst: 'Alice Smith',
        type: 'Vibration',
        result: 'Pass',
        summary: 'Post-repair vibration analysis shows signatures are within normal operating limits. The equipment is stable.',
        data: [
          { name: 'Before', value: 7.8 },
          { name: 'After', value: 1.2 },
        ]
    },
    initialImages: [
        { url: placeholderImages.find(p => p.id === "hydraulicPress")!.imageUrl, hint: placeholderImages.find(p => p.id === "hydraulicPress")!.imageHint }
    ],
    emergencyLevel: 'Medium',
  },
  {
    id: 'T-104',
    equipmentName: 'Air Compressor #3',
    equipmentTag: 'CMP-AIR-003',
    title: 'Fails to maintain pressure',
    description: 'Compressor repeatedly fails to reach and maintain the target pressure. Multiple resets have not solved the issue.',
    status: 'COUNTERMEASURE',
    reporter: 'David Black',
    assignee: 'Frank Wright',
    createdAt: new Date(now_create_date(-20)).toISOString(),
    updatedAt: new Date(now_create_date(-8)).toISOString(),
    logs: [
      {
        id: 'L-203',
        timestamp: new Date(now_create_date(-15)).toISOString(),
        author: 'Frank Wright',
        description: 'Replaced piston seals. Pressure holding slightly better but still dropping.',
      }
    ],
    analysis: {
        id: 'A-302',
        timestamp: new Date(now_create_date(-14)).toISOString(),
        analyst: 'Alice Smith',
        type: 'Vibration',
        result: 'Fail',
        summary: 'Pressure drop continues post-seal replacement. Vibration analysis indicates a potential issue with the valve plate.',
        data: [
          { name: 'Before', value: 4.5 },
          { name: 'After', value: 4.2 },
        ]
    },
    countermeasure: {
      id: 'C-401',
      timestamp: new Date(now_create_date(-8)).toISOString(),
      author: 'Alice Smith',
      rootCauseAnalysis: "Analysis of recurring pressure loss incidents across multiple compressors reveals that the supplier's piston seals have a high premature failure rate under our specific operating temperatures. The issue is exacerbated by a slightly misaligned valve plate, which was not detected during initial commissioning.",
      preventiveMeasures: "1. Source piston seals from an alternative, higher-rated supplier (Supplier B). \n2. Update the standard maintenance procedure to include a valve plate alignment check every 6 months. \n3. Reduce the operational inspection interval for all air compressors from monthly to bi-weekly for the next quarter to monitor performance."
    },
    initialImages: [
        { url: placeholderImages.find(p => p.id === "airCompressor")!.imageUrl, hint: placeholderImages.find(p => p.id === "airCompressor")!.imageHint }
    ],
    emergencyLevel: 'Low',
  },
  {
    id: 'T-105',
    equipmentName: 'Packaging Line Robot Arm',
    equipmentTag: 'ROBO-PKG-001',
    title: 'Completed: Axis 3 motor replacement',
    description: 'The robot arm Axis 3 motor was failing, causing positioning errors. It has been successfully replaced and calibrated.',
    status: 'COMPLETED',
    reporter: 'Grace Hopper',
    assignee: 'Bob Johnson',
    createdAt: new Date(now_create_date(-30)).toISOString(),
    updatedAt: new Date(now_create_date(-25)).toISOString(),
    logs: [
      {
        id: 'L-204',
        timestamp: new Date(now_create_date(-26)).toISOString(),
        author: 'Bob Johnson',
        description: 'Replaced Axis 3 motor and recalibrated the robot arm. All diagnostic tests passed.',
        imageBeforeUrl: placeholderImages.find(p => p.id === "robotArm")!.imageUrl,
        imageBeforeHint: placeholderImages.find(p => p.id === "robotArm")!.imageHint,
        imageAfterUrl: placeholderImages.find(p => p.id === "robotArm")!.imageUrl,
        imageAfterHint: placeholderImages.find(p => p.id === "robotArm")!.imageHint,
      }
    ],
    analysis: {
        id: 'A-303',
        timestamp: new Date(now_create_date(-25)).toISOString(),
        analyst: 'Alice Smith',
        type: 'Vibration',
        result: 'Pass',
        summary: 'Robot arm passed all positioning and stress tests. Performance is nominal. Issue closed.',
        data: [
          { name: 'Before', value: 9.1 },
          { name: 'After', value: 0.8 },
        ]
    },
    initialImages: [
        { url: placeholderImages.find(p => p.id === "robotArm")!.imageUrl, hint: placeholderImages.find(p => p.id === "robotArm")!.imageHint }
    ],
    emergencyLevel: 'Medium',
  },
];
