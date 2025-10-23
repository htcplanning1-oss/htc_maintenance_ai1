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
const now_create_date = (days: number) => new Date(new Date().setDate(new Date().getDate() + days)).toISOString();

export const issues: MaintenanceIssue[] = [
  {
    id: 'T-101',
    equipmentName: '주 냉각 펌프 A',
    equipmentTag: 'PMP-CL-001A',
    title: '비정상적인 진동 감지',
    description: '주 냉각 펌프의 진동 수준이 상한 임계값을 초과했습니다. 즉각적인 점검이 필요합니다.',
    status: 'SURVEILLANCE',
    reporter: '홍길동',
    assignee: '김철수',
    createdAt: now_create_date(-2),
    updatedAt: now_create_date(-2),
    logs: [],
    initialImages: [
        { url: placeholderImages.find(p => p.id === "pump1")!.imageUrl, hint: placeholderImages.find(p => p.id === "pump1")!.imageHint }
    ],
    emergencyLevel: 'High',
  },
  {
    id: 'T-102',
    equipmentName: '컨베이어 벨트 모터',
    equipmentTag: 'MOT-CNV-003B',
    title: '과열 및 이상 소음',
    description: '컨베이어 벨트 모터가 고온으로 작동하며 갈리는 소음이 발생합니다. 베어링 고장 가능성이 있습니다.',
    status: 'ACTION',
    reporter: '이영희',
    assignee: '박민준',
    createdAt: now_create_date(-5),
    updatedAt: now_create_date(-1),
    logs: [
      {
        id: 'L-201',
        timestamp: now_create_date(-1),
        author: '박민준',
        description: '모터를 분해하여 마모된 베어링을 발견했습니다. 새 베어링으로 교체했습니다.',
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
    equipmentName: '유압 프레스',
    equipmentTag: 'PRS-HYD-002',
    title: '경미한 유압유 누출',
    description: '주 실린더 연결부에서 소량의 누출이 관찰되었습니다. 현재 모니터링 중이지만 수리가 필요합니다.',
    status: 'ANALYSIS',
    reporter: '최수진',
    assignee: '정우성',
    createdAt: now_create_date(-10),
    updatedAt: now_create_date(-3),
    logs: [
      {
        id: 'L-202',
        timestamp: now_create_date(-4),
        author: '정우성',
        description: '주 실린더의 피팅을 조이고 개스킷을 교체했습니다. 누출이 멈춘 것으로 보입니다.',
      },
    ],
    analysis: {
        id: 'A-301',
        timestamp: now_create_date(-3),
        analyst: '김철수',
        type: 'Vibration',
        result: 'Pass',
        summary: '수리 후 진동 분석 결과 시그니처가 정상 작동 범위 내에 있습니다. 장비가 안정적입니다.',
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
    equipmentName: '공기 압축기 #3',
    equipmentTag: 'CMP-AIR-003',
    title: '압력 유지 실패',
    description: '압축기가 목표 압력에 도달하고 유지하는 데 반복적으로 실패합니다. 여러 번의 재설정으로 문제가 해결되지 않았습니다.',
    status: 'COUNTERMEASURE',
    reporter: '윤서아',
    assignee: '강지훈',
    createdAt: now_create_date(-20),
    updatedAt: now_create_date(-8),
    logs: [
      {
        id: 'L-203',
        timestamp: now_create_date(-15),
        author: '강지훈',
        description: '피스톤 씰을 교체했습니다. 압력이 약간 더 잘 유지되지만 여전히 떨어집니다.',
      }
    ],
    analysis: {
        id: 'A-302',
        timestamp: now_create_date(-14),
        analyst: '김철수',
        type: 'Vibration',
        result: 'Fail',
        summary: '씰 교체 후에도 압력 강하가 계속됩니다. 진동 분석 결과 밸브 플레이트에 잠재적인 문제가 있음을 나타냅니다.',
        data: [
          { name: 'Before', value: 4.5 },
          { name: 'After', value: 4.2 },
        ]
    },
    countermeasure: {
      id: 'C-401',
      timestamp: now_create_date(-8),
      author: '김철수',
      rootCauseAnalysis: "여러 압축기에서 반복되는 압력 손실 사고를 분석한 결과, 공급업체의 피스톤 씰이 당사의 특정 작동 온도에서 조기 고장률이 높은 것으로 나타났습니다. 이 문제는 초기 시운전 중에 감지되지 않은 약간 잘못 정렬된 밸브 플레이트로 인해 악화되었습니다.",
      preventiveMeasures: "1. 대체 고급 공급업체(공급업체 B)로부터 피스톤 씰을 공급받습니다. \n2. 6개월마다 밸브 플레이트 정렬 검사를 포함하도록 표준 유지보수 절차를 업데이트합니다. \n3. 성능을 모니터링하기 위해 다음 분기 동안 모든 공기 압축기의 작동 점검 간격을 월별에서 격주로 줄입니다."
    },
    initialImages: [
        { url: placeholderImages.find(p => p.id === "airCompressor")!.imageUrl, hint: placeholderImages.find(p => p.id === "airCompressor")!.imageHint }
    ],
    emergencyLevel: 'Low',
  },
  {
    id: 'T-105',
    equipmentName: '포장 라인 로봇 팔',
    equipmentTag: 'ROBO-PKG-001',
    title: '완료: 3축 모터 교체',
    description: '로봇 팔 3축 모터가 고장나 위치 오류가 발생했습니다. 성공적으로 교체하고 보정했습니다.',
    status: 'COMPLETED',
    reporter: '임도윤',
    assignee: '박민준',
    createdAt: now_create_date(-30),
    updatedAt: now_create_date(-25),
    logs: [
      {
        id: 'L-204',
        timestamp: now_create_date(-26),
        author: '박민준',
        description: '3축 모터를 교체하고 로봇 팔을 재보정했습니다. 모든 진단 테스트를 통과했습니다.',
        imageBeforeUrl: placeholderImages.find(p => p.id === "robotArm")!.imageUrl,
        imageBeforeHint: placeholderImages.find(p => p.id === "robotArm")!.imageHint,
        imageAfterUrl: placeholderImages.find(p => p.id === "robotArm")!.imageUrl,
        imageAfterHint: placeholderImages.find(p => p.id === "robotArm")!.imageHint,
      }
    ],
    analysis: {
        id: 'A-303',
        timestamp: now_create_date(-25),
        analyst: '김철수',
        type: 'Vibration',
        result: 'Pass',
        summary: '로봇 팔이 모든 위치 및 스트레스 테스트를 통과했습니다. 성능이 정상입니다. 이슈 종결.',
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
