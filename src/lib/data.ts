import { placeholderImages } from './placeholder-images';

export type MaintenanceStatus = '점검' | '조치중' | '정비완료' | '사후관리';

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

export type History = {
    plant: string;
    checkTitle: string;
    equipmentInfo: string;
    checkResult: string;
    checkResultDate: string;
    causeTitle: string;
    causeDetails: string;
    conclusion: string;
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
  history?: History;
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
    status: '점검',
    reporter: '홍길동',
    assignee: '검사팀',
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
    status: '조치중',
    reporter: '이영희',
    assignee: '정비팀',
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
    status: '정비완료',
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
    status: '사후관리',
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
    equipmentName: 'NCC E1-GI102 No.3 Gas Turbine Generator',
    equipmentTag: 'E1-GI102',
    title: '완료: 설비 점검',
    description: 'Gas Turbine Generator 설비 점검 완료',
    status: '정비완료',
    reporter: '관리자',
    assignee: '검사팀',
    createdAt: now_create_date(-30),
    updatedAt: now_create_date(-25),
    logs: [],
    analysis: {
        id: 'A-303',
        timestamp: now_create_date(-25),
        analyst: '김철수',
        type: 'Vibration',
        result: 'Pass',
        summary: '전반적으로 설비 건전성 상태 양호함. 상세 내용은 이력 참조.',
        data: [
          { name: 'Before', value: 9.1 },
          { name: 'After', value: 0.8 },
        ]
    },
    history: {
        plant: "NCC, 운영2, 수처리, PP3, ACP, 공정연구 / 윤활: NCC, PP3",
        checkTitle: "NCC E1-GI102 No.3 Gas Turbine Generator 설비점검",
        equipmentInfo: ". Generator NDE Side 진동 BB13 Hunting으로 23/09/02 이후 Forcing 조치\n. 25/03/21 CI 작업시 NDE Side 진동 BB13 Forcing 해제, 25/03/31 BB13 진동 1.03→7 mm/s RMS로 큰 폭 Hunting(이후 안정화)하여 다시 Forcing 조치.\n. 25/06/12 Generator DE Side 속도 진동 BB10,BB11, NDE측 BB12 모두 진동 Hunting발생. 특히 BB12가 기타 부분에 비해 다소 크게 Hunting 후 안정화됨.\n. 25/06/13 22:10 Normal Shut-Down, 25/06/14 ~ 15 CDM Nozzle leak 부위 수리조치\n. Vibration Trip Interlock (Vibration High Emergency Trip)\n 어느 하나의 Group에서 1개의 Sensor가 12.7 mm/sec Peak 이상이고 또 다른 하나가 25.4 mm/sec Peak 이상일 때\n 어느 하나의 Group에서 Sensor 중 50%가 Fault이고, 또 다른 한개가 25.4 mm/sec Peak이상일 때",
        checkResult: ". Compressor + Turbine + Reduction G/B 진동/이음 및 기타 Parameter 양호\n. Generator DE Side(변위) : 39VS-91/92 : 32/41 μm p-p 이내, NDE Side : 39VS-101/102 : 25/37 μm p-p 이내 : 양호\n. Generator Rotor 동적특성 : 양호, Bearing온도 : DE 74도 이내, NDE 73도 이내 : 양호\n. Generator 진동(속도) DE Side 39V-4A(UBB10) / 4B(UBB11) : 2.5 mm/s Peak 이내에서 비정기적으로 미미하지만 간헐적인 Hunting 계속 발생 중.\n. Generator NDE Side : 39V-5A(UBB12) : 5 mm/s Peak이내에서 비정기적으로 간헐적 Hunting하다가 25/10/21 02:43 순간 21.5 mm/s Peak까지 Hunting 후 안정화 됨. NDE Side 39V-5B(UBB13)(25/03/31 Forcing)\n. DE/NDE 모두 속도진동의 간헐적 Hunting이 동시점에 발생하고 있으며 진동 Hunting 후 전체 진동 Level은 증가 없이 안정적으로 유지하다가 Hunting 발생",
        checkResultDate: "25/06/15 Start ∼ 25/10/22일 금일 09:00까지 설비건전성 파악",
        causeTitle: "Generator 압전형 진동속도 Hunting 추정원인(UBB10,11,12,13)",
        causeDetails: "<신호상의 에러> : 기계 진동과 무관하게 간헐적으로 변화를 유발할 가능성이 높음\n . Sensitivity 4 mV/mm/s 압전형 속도 센서는 압전형 가속도계에 내부 적분 회로를 추가하여 속도 신호를 직접 출력하는 센서임. 센서의 높은 임피던스로 인해 외부 전자기장의 간섭에 취약하여 외부 노이즈 영향에 크게 영향을 받을 수 있음. 압전형 속도 센서의 내부 증폭기와 신호 변환 장치는 Generator의 전기적 Noise에 민감하게 반응할 수 있음.(차폐문제: Isolation) DE Side에 비해 NDE Side가 그러한 영향이 심한 것으로 추정됨.\n . 압전형 가속도계는 적분 Noise에 의해 저주파 대역 Ski Slope현상으로 진동 Hunting을 유발할 수 있음.\n . 느슨하거나 손상된 Cable과 Connector로 인해 간헐적인 오류나 노이즈를 유발하거나 접지 불량으로 접지 Loop가 발생할 수 있으며, 이로 인해 신호에 원치 않는 Noise가 유입되어 불안정 진동을 발생시킬 수 있음. 특히 습하거나 오염된 환경에서는 절연 저항이 불안정해져 진동 신호에 영향을 줄 수 있음.\n<실제 진동 가능성 (가능성 낮음)>\n . 간헐적 Hunting 후 안정화되는 반복적인 패턴으로, 일반적인 진동 열화 패턴과 무관한 것으로 추정됨.\n . 변위 진동에 비해 속도 진동은 상대적으로 고주파수 대역을 측정하므로 Stator 철판부의 떨림 현상이 Bearing Housing으로 전달되면서 발생할 수 있으나, 이번 간헐적인 진동 변화와는 무관한 것으로 추정됨.",
        conclusion: ". 전반적으로 설비 건전성 상태 양호함.\n. Generator DE Side :BB10,BB11, 그리고 NDE Side: BB12는 전기적인 외란에 의해 간헐적인 진동 Hunting 변화가 비정기적으로 계속 발생할 가능성 높음. Trip Interlock과 연동되므로 특히 주의하여 관리 필요\n. 차기 정수(MI) 시 Generator 내부 특정 고정부의 풀림(Looseness), Brace Welding부의 열화(Degradation) 현상 여부 및 진동 Velometer Sensor 시스템 Loop 점검을 권고함\n. 차주 월요일 Generator Bearing부에 동전형 진동속도계(다채널장비)를 설치하여 상호비교 검증 예정."
    },
    initialImages: [
        { url: placeholderImages.find(p => p.id === "robotArm")!.imageUrl, hint: placeholderImages.find(p => p.id === "robotArm")!.imageHint }
    ],
    emergencyLevel: 'Medium',
  },
];
