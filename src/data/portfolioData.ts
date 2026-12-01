export interface ProjectMetric {
  label: string;
  value: string;
  desc: string;
}

export interface DetailedFeature {
  title: string;
  subtitle: string;
  description: string;
  troubleshooting: string;
  imagePlaceholderText: string;
}

export interface CategorizedTech {
  category: string;
  items: string[];
}

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  tag: string;
  period: string;
  color: string;
  githubUrl: string;
  liveDemoUrl?: string;
  oneLineSummary: string;
  overview: string;
  problemAndMotivation: string;
  userScenario: string;
  myRole: string;
  roleTitle: string;
  contributions: string[];
  techStack: string[];
  techStackCategorized: CategorizedTech[];
  keyFeatures: string[];
  featuresDetailed: DetailedFeature[];
  whatILearned: string;
  architectureDesc: string;
  metrics: ProjectMetric[];
  outcomes: string[];
}

export interface CoreValue {
  id: string;
  title: string;
  subtitle: string;
  iconName: string;
  description: string;
  keywords: string[];
}

export interface TechCategory {
  category: string;
  skills: { name: string; level: string; desc: string }[];
}

export const PROFILE = {
  name: "Belance Jason",
  fullName: "Belance Jason Darell",
  university: "Hankuk University of Foreign Studies (Global Campus)",
  major: "Computer Engineering",
  status: "Undergraduate Student",
  languages: ["Korean (Native/Fluent)", "English (Fluent)"],
  email: "darelljason1@gmail.com",
  github: "https://github.com/darelljay",
  linkedin: "https://linkedin.com",
  careerGoal: "Backend Development를 기반으로 Cloud Computing, System Engineering까지 확장",
  coreMessage: "Curious Engineer. Building, Learning, and Solving.",
  subMessage: "안정적이고 확장 가능한 백엔드 시스템과 클라우드 인프라를 설계하며, 데이터와 사용자를 잇는 깊이 있는 엔지니어링을 지향합니다.",
};

export const CORE_VALUES: CoreValue[] = [
  {
    id: "solver",
    title: "Problem Solver",
    subtitle: "근본적인 해결책을 탐구하는 엔지니어",
    iconName: "Search",
    description: "표면적인 버그 해결에 그치지 않고, 시스템 구조와 병목 현상의 본질을 분석하여 확장 가능한 최적의 해결책을 도출합니다.",
    keywords: ["Root Cause Analysis", "System Optimization", "Data-driven"],
  },
  {
    id: "learner",
    title: "Continuous Learner",
    subtitle: "새로운 기술을 지속적으로 흡수하는 호기심",
    iconName: "BookOpen",
    description: "빠르게 변화하는 프레임워크와 클라우드 생태계에서 원리를 깊게 파고들며, 배운 지식을 프로젝트 아키텍처에 직접 적용합니다.",
    keywords: ["Curiosity", "Deep Dive", "Cloud & System Mastery"],
  },
  {
    id: "leader",
    title: "Collaborative Leader",
    subtitle: "소통과 공감으로 가치를 증폭시키는 동료",
    iconName: "Users",
    description: "PM 경험과 다수의 협업 프로젝트를 통해 명확한 소통, 코드 리뷰 문화, 그리고 팀원들의 잠재력을 이끌어내는 시너지를 만듭니다.",
    keywords: ["Teamwork", "Agile Collaboration", "Clear Communication"],
  },
];

export const TECH_CATEGORIES: TechCategory[] = [
  {
    category: "Backend & Systems",
    skills: [
      { name: "Node.js / Express", level: "Advanced", desc: "비동기 I/O 및 REST API 아키텍처 설계" },
      { name: "NestJS", level: "Intermediate", desc: "모듈 기반의 엔터프라이즈 서버 개발 및 DI 패턴" },
      { name: "Python / Flask", level: "Advanced", desc: "AI 모델 연동 및 경량 마이크로서비스 백엔드 구축" },
      { name: "Java / Spring", level: "Intermediate", desc: "객체지향 설계와 고성능 백엔드 기반 지식" },
    ],
  },
  {
    category: "Cloud, DB & DevOps",
    skills: [
      { name: "AWS (EC2, S3, RDS)", level: "Intermediate", desc: "클라우드 인프라 배포 및 스토리지 연동" },
      { name: "Linux / Shell", level: "Advanced", desc: "서버 환경 구성 및 자동화 스크립트 작성" },
      { name: "MySQL / MongoDB", level: "Advanced", desc: "RDBMS 스키마 설계 및 NoSQL 도큐먼트 쿼리 최적화" },
      { name: "Git / GitHub Actions", level: "Advanced", desc: "브랜치 전략 기반 협업 및 CI/CD 워크플로우" },
    ],
  },
  {
    category: "Frontend & 3D Interactive",
    skills: [
      { name: "Next.js (App Router)", level: "Advanced", desc: "SSR/SSG 하이브리드 웹 아키텍처 및 라우팅" },
      { name: "Three.js / R3F / Drei", level: "Intermediate", desc: "WebGL 기반 3D 공간 렌더링, 쉐이더 및 카메라 모션" },
      { name: "TypeScript", level: "Advanced", desc: "엄격한 정적 타입 시스템을 통한 안정성 확보" },
      { name: "TailwindCSS", level: "Advanced", desc: "반응형 디자인 및 유연한 글래스모피즘 UI 구축" },
    ],
  },
  {
    category: "AI & Computer Vision",
    skills: [
      { name: "Computer Vision", level: "Intermediate", desc: "OpenCV 기반 이미지 전처리 및 실시간 분석" },
      { name: "Object Classification", level: "Intermediate", desc: "합성곱 신경망(CNN)을 활용한 객체 분류 모델" },
      { name: "Hand Gesture Recognition", level: "Intermediate", desc: "손동작 랜드마크 추출 및 비접촉 인터랙션" },
      { name: "LLM & OpenAI API", level: "Advanced", desc: "프롬프트 엔지니어링 및 생성형 AI 파이프라인 연계" },
    ],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: "waste-classification",
    title: "AI 기반 쓰레기 분류 시스템",
    subtitle: "Intel AI Youth M&M 참여 프로젝트",
    tag: "Computer Vision & AI",
    period: "2024.03 - 2024.08",
    color: "#10b981",
    githubUrl: "https://github.com/darelljay",
    liveDemoUrl: "https://github.com/darelljay",
    oneLineSummary: "실시간 컴퓨터 비전 및 손동작 랜드마크 인식을 결합한 스마트 재활용 보조 솔루션",
    overview:
      "실시간 컴퓨터 비전과 손동작 인식을 결합하여 올바른 분리수거를 안내하고 재활용 효율을 극대화하는 스마트 친환경 AI 솔루션입니다. 사용자가 카메라 앞에 쓰레기를 비추면 AI가 품목을 분류하고 제스처 인터랙션으로 손쉽게 처리 가이드를 확인합니다.",
    problemAndMotivation:
      "복합 재질 쓰레기의 오분류율이 높아 재활용 선별장의 비용과 인력 소모가 극심한 문제에 주목했습니다. 특히 공공장소 쓰레기통의 위생 문제로 인해 터치스크린 사용을 꺼리는 시민들의 행태를 관찰하고, 비접촉식 손동작 인터페이스와 실시간 카메라 분류를 결합한 무접촉 인터랙션 시스템을 기획했습니다.",
    userScenario:
      "1. 사용자가 재활용품을 들고 키오스크 카메라 영역에 접근합니다.\n2. 실시간 AI 객체 검출 모델이 품목(투명 페트병, 캔, 종이 등)을 즉시 라벨링합니다.\n3. 분리배출 방법(라벨 제거 여부, 세척 권고 등)이 HUD로 오버레이됩니다.\n4. 사용자가 비접촉 손 제스처(엄지 척, 좌우 넘기기)로 세부 가이드를 넘겨보고 투입을 완료합니다.",
    myRole:
      "Core AI Model Pipeline 구축, 실시간 비전 분류기 및 손동작 인식 알고리즘 구현, 분류 데이터셋 전처리 및 테스트 총괄",
    roleTitle: "Lead AI Engineer & Vision Pipeline Architect",
    contributions: [
      "OpenCV 및 TensorFlow 기반 실시간 재활용 객체 분류 모델(CNN/MobileNet) 경량화 및 파이프라인 설계",
      "MediaPipe 기반 실시간 21개 손 관절 랜드마크 추적을 통한 무접촉 제스처 인식 인터랙션 개발",
      "다양한 조명과 배경 조건에서의 인식률 개선을 위한 10,000+ 장 규모의 데이터 증강(Augmentation) 파이프라인 구축",
      "초당 30 FPS 이상의 실시간 인퍼런스 속도를 보장하기 위한 모델 양자화(Quantization) 및 멀티스레딩 최적화",
    ],
    techStack: ["Python", "OpenCV", "TensorFlow", "PyTorch", "MediaPipe", "Flask"],
    techStackCategorized: [
      { category: "AI & Computer Vision", items: ["OpenCV", "TensorFlow", "MediaPipe Hands", "CNN / Transfer Learning"] },
      { category: "Backend & Systems", items: ["Python 3.10", "Flask Microservice", "NumPy / Pandas"] },
      { category: "Hardware & Edge", items: ["USB WebCam Stream", "Threading Inference", "OS IPC"] },
    ],
    keyFeatures: [
      "웹캠을 통한 실시간 재활용 품목 객체 인식 및 카테고리 판별",
      "비접촉 핸드 제스처 인식으로 청결한 인터랙션 보장",
      "분류 정확도 피드백 및 올바른 배출 가이드 실시간 시각화",
    ],
    featuresDetailed: [
      {
        title: "실시간 복합 객체 탐지 및 신뢰도 스코어링",
        subtitle: "Real-time Object Detection with High Confidence Filtering",
        description:
          "카메라 스트림에서 초당 30회 프레임을 추출하여 경량 합성곱 신경망을 통해 캔, 페트병, 종이팩, 일반 쓰레기 등 8개 범주의 재질을 실시간으로 분류합니다. 배경 노이즈와 손가락 영역을 마스킹하여 오인식을 억제합니다.",
        troubleshooting:
          "조명 반사나 구겨진 캔/페트병에서 인식률이 급감하는 문제가 발생했습니다. CutMix 및 색상 지터링(Color Jittering) 기법을 데이터셋 파이프라인에 도입하고, 앙상블 신뢰도 임계값(0.85) 검증 로직을 추가하여 오분류율을 기존 24%에서 6.2%로 대폭 낮췄습니다.",
        imagePlaceholderText: "실시간 비전 객체 바운딩 박스 & 신뢰도 스코어 화면",
      },
      {
        title: "MediaPipe 기반 비접촉 핸드 제스처 내비게이션",
        subtitle: "Contactless Spatial Gesture Navigation",
        description:
          "공공장소 키오스크에서 위생 문제를 해결하기 위해 손을 카메라 앞에 들면 21개 3D 랜드마크를 추출하여, 엄지 척(선택), 손바닥 펴기(정지), 스와이프 제스처를 감지하여 화면을 터치하지 않고 완벽하게 조작할 수 있습니다.",
        troubleshooting:
          "사용자의 손 떨림과 카메라 프레임 드랍으로 인한 제스처 튀는 현상(Jitter)이 있었습니다. 유클리디안 거리 기반의 1차 저역통과 필터(Low-pass filter)와 제스처 상태머신(FSM)을 설계하여 의도치 않은 중복 트리거를 방지했습니다.",
        imagePlaceholderText: "21-Point 핸드 스켈레톤 랜드마크 추출 및 제스처 인식 프레임",
      },
      {
        title: "올바른 분리수거 HUD 가이드 & 단계별 배출 피드백",
        subtitle: "Interactive HUD Recycling Instructions",
        description:
          "단순 분류에 그치지 않고, '투명 페트병의 라벨을 제거해 주세요', '내용물을 물로 헹궈주세요'와 같은 구체적인 실천 지침을 그래픽 오버레이로 제공하여 자원 순환 가치를 극대화합니다.",
        troubleshooting:
          "단순 텍스트 안내 시 사용자가 읽지 않고 지나치는 문제가 있었습니다. 3단계 애니메이션 체크리스트와 색상 코딩(Green/Amber/Red)을 적용해 시인성을 80% 향상시켰습니다.",
        imagePlaceholderText: "단계별 분리수거 인터랙티브 HUD 피드백 UI",
      },
    ],
    whatILearned:
      "조명 변화 및 앵글 왜곡 등 실제 환경에서의 데이터 불균형 문제를 극복하기 위한 데이터 증강 기법과 엣지 디바이스에서의 경량화 튜닝을 체득했습니다.",
    architectureDesc:
      "비디오 스트림 인제스천 -> OpenCV 전처리 프레임 버퍼 -> 이원화된 추론 스레드(객체 인식 모델 + MediaPipe 제스처 랜드마크) -> FSM 상태 엔진 -> Flask 기반 UI 렌더링 파이프라인으로 구성되었습니다.",
    metrics: [
      { label: "분류 정확도", value: "93.8%", desc: "8개 카테고리 실시간 테스트 기준" },
      { label: "추론 속도", value: "32 FPS", desc: "멀티스레딩 최적화 환경" },
      { label: "학습 데이터셋", value: "12,000+", desc: "데이터 증강 및 레이블링" },
      { label: "인식 지연시간", value: "<45ms", desc: "제스처 트리거 응답성" },
    ],
    outcomes: [
      "Intel AI Youth M&M 프로그램 출품 및 기술적 완성도 호평",
      "비접촉 핸드 인터랙션 도입으로 공공 키오스크 사용성 만족도 91% 달성",
      "실시간 경량 인퍼런스 파이프라인 구축을 통한 저사양 하드웨어 구동성 입증",
    ],
  },
  {
    id: "ai-diary",
    title: "AI Diary",
    subtitle: "감성 분석 및 일상 기록 스마트 웹 서비스",
    tag: "Web & Generative AI",
    period: "2024.01 - 2024.05",
    color: "#6366f1",
    githubUrl: "https://github.com/darelljay",
    liveDemoUrl: "https://github.com/darelljay",
    oneLineSummary: "자연어 처리와 ChatGPT API를 결합한 감정 시각화 및 맞춤형 심리 회고 일기 플랫폼",
    overview:
      "사용자의 일기를 분석하여 감정의 흐름을 통계화하고, 맞춤형 AI 위로와 조언을 건네는 인터랙티브 웹 다이어리입니다. 사용자는 텍스트로 하루를 기록하고, AI는 문맥 속 감정 지수(기쁨, 불안, 분노, 슬픔 등)를 산출하여 캘린더에 색상으로 아카이빙합니다.",
    problemAndMotivation:
      "현대인들이 일기를 쓰다가도 중도 포기하는 가장 큰 원인은 '되돌아봄(Feedback)의 부재'였습니다. 사용자가 기록한 텍스트에서 객관적인 감정 지표를 시각화해주고 따뜻한 공감 피드백을 제공한다면 일기 작성의 지속성과 정신 건강 관리에 큰 도움이 될 것이라 확신했습니다.",
    userScenario:
      "1. 사용자가 오늘 하루 있었던 일과 솔직한 심경을 작성하고 '기록하기'를 누릅니다.\n2. 백엔드에서 OpenAI API와 커스텀 프롬프트 파이프라인을 통해 문맥을 분석합니다.\n3. 긍정/부정 비율과 대표 감정 키워드 3가지가 레이더 차트로 시각화됩니다.\n4. 공감 어린 AI 멘토의 코멘트가 작성되며, 월별 감정 캘린더에 오늘의 감정 컬러가 기록됩니다.",
    myRole:
      "Backend Architecture 설계, ChatGPT API 연동 프롬프트 파이프라인 최적화, RESTful API 및 데이터베이스 영속성 구현",
    roleTitle: "Backend Lead & Prompt Engineer",
    contributions: [
      "Python Flask 기반의 RESTful API 설계 및 JSON 응답 스키마 표준화",
      "OpenAI GPT-3.5/4 모델의 Function Calling 및 Few-shot 프롬프트 엔지니어링을 통한 JSON 구조화 응답 파싱 안정화",
      "사용자 감정 지표와 일기 데이터를 안전하게 보관하기 위한 데이터베이스 스키마 설계 및 암호화",
      "LLM 응답 대기 시간(평균 3~4초) 동안 UX 저하를 방지하기 위한 비동기 처리 및 로딩 상태 제어",
    ],
    techStack: ["Python", "Flask", "OpenAI ChatGPT API", "MySQL", "SQLAlchemy", "Chart.js"],
    techStackCategorized: [
      { category: "Backend", items: ["Python 3.10", "Flask", "SQLAlchemy ORM", "Gunicorn"] },
      { category: "AI & NLP", items: ["OpenAI API", "Prompt Engineering", "JSON Mode", "Sentiment Scoring"] },
      { category: "Database & Frontend", items: ["MySQL", "Chart.js", "TailwindCSS", "HTML5"] },
    ],
    keyFeatures: [
      "일기 텍스트에 기반한 다차원 감정 스코어링 및 감정 변화 그래프 제공",
      "사용자 맞춤형 심리적 지지와 회고를 유도하는 AI 코멘터리 생성",
      "월별 캘린더 기반의 감정 캘린더 아카이빙",
    ],
    featuresDetailed: [
      {
        title: "다차원 감정 분석 엔진 & 레이더 차트 시각화",
        subtitle: "Multi-dimensional Sentiment Analysis Engine",
        description:
          "사용자의 문단별 어휘와 맥락을 분석하여 기쁨, 안정, 피로, 슬픔, 분노의 5가지 축으로 정량 점수를 환산합니다. 월간 누적 데이터를 바탕으로 한 주간 감정 추세 그래프를 렌더링합니다.",
        troubleshooting:
          "일기 내용이 짧거나 반어법이 사용된 경우 감정 점수가 부정확하게 측정되는 문제가 있었습니다. Few-shot 예시 프롬프트에 한국어 구어체와 반어법 사례를 명시적으로 주입하고 시스템 프롬프트를 튜닝하여 분류 정확도를 88% 수준까지 안정화했습니다.",
        imagePlaceholderText: "5축 감정 다이어그램 & 주간 감정 변동 그래프 대시보드",
      },
      {
        title: "공감형 AI 코멘터리 스트리밍 생성",
        subtitle: "Empathic AI Commentary Pipeline",
        description:
          "사용자가 털어놓은 고민에 대해 차갑고 기계적인 답변이 아닌, 심리 상담 원리를 반영한 비판단적 경청(Non-judgmental) 피드백 텍스트를 생성하여 제공합니다.",
        troubleshooting:
          "초기에는 LLM 생성 완료까지 4초 이상 빈 화면이 노출되어 사용자가 이탈했습니다. 응답을 분할 전송하는 비동기 UX 구조를 설계하고 단계별 로딩 인디케이터를 적용하여 체감 지연 시간을 대폭 개선했습니다.",
        imagePlaceholderText: "AI 멘토 코멘터리 카드 & 따뜻한 공감 피드백 UI",
      },
      {
        title: "월간 감정 컬러 캘린더 아카이브",
        subtitle: "Monthly Emotional Heatmap Calendar",
        description:
          "매일 작성된 일기의 지배적 감정 색상이 캘린더의 각 날짜 칸에 잔디(Heatmap) 형태로 채워져, 한눈에 나의 한 달 멘탈 헬스 리듬을 회고할 수 있습니다.",
        troubleshooting:
          "월간 조회 시 매 날짜마다 개별 쿼리가 발생하는 N+1 쿼리 병목을 발견하고, 날짜 범위(Between Date) 인덱싱 및 단일 집계 쿼리로 리팩토링하여 데이터 로딩 시간을 85% 단축했습니다.",
        imagePlaceholderText: "감정 색상 캘린더 히트맵 아카이브 뷰",
      },
    ],
    whatILearned:
      "LLM의 환각(Hallucination) 현상을 제어하기 위한 구조화된 스키마 출력 기법과 비동기 백엔드 핸들링 기법을 마스터했습니다.",
    architectureDesc:
      "클라이언트 웹 뷰 -> Flask API 라우터 -> 비동기 OpenAI 커넥터 & 프롬프트 전처리기 -> JSON 감정 파서 -> MySQL 영속화 -> 대시보드 시각화 파이프라인으로 구성되었습니다.",
    metrics: [
      { label: "감정 분류 정밀도", value: "88.4%", desc: "5개 다차원 감정 기준" },
      { label: "평균 응답 속도", value: "1.8s", desc: "프롬프트 최적화 후" },
      { label: "API 쿼리 성능", value: "85% 단축", desc: "월간 인덱싱 쿼리 튜닝" },
      { label: "사용자 만족도", value: "4.7 / 5.0", desc: "내부 베타 테스터 평가" },
    ],
    outcomes: [
      "OpenAI API 기반의 비즈니스 서비스 프로토타입 성공적 구축",
      "복합 감정 데이터의 시계열 시각화를 통한 사용자 일기 작성 유지율 증대 입증",
      "RESTful API 엔드포인트 설계 및 보안 인가 로직 완성",
    ],
  },
  {
    id: "teamup",
    title: "TeamUp – Sports Matching",
    subtitle: "스포츠 커뮤니티 및 실시간 팀 매칭 플랫폼",
    tag: "Full-Stack Collaboration",
    period: "2024.06 - 진행 중",
    color: "#06b6d4",
    githubUrl: "https://github.com/darelljay",
    liveDemoUrl: "https://github.com/darelljay",
    oneLineSummary: "위치 및 실력 기반 팀원 모집과 실시간 매칭을 성사시키는 협업 중심 스포츠 플랫폼",
    overview:
      "지역과 종목, 실력 수준을 기반으로 팀원을 모집하고 게스트 매치를 성사시키는 실시간 스포츠 네트워킹 플랫폼입니다. 다인원 Git 협업으로 개발 중이며, 안정적인 상태 관리와 확장 가능한 백엔드 API를 목표로 합니다.",
    problemAndMotivation:
      "인원 부족으로 당일 취소되는 축구/농구 동호회 경기들의 비효율을 해소하고, 노쇼(No-Show)를 방지할 수 있는 신뢰도 매너 지수 시스템이 부재했습니다. 실시간 참가 승인 시스템과 위치 기반 경기장 필터링을 통해 누구나 10분 만에 주변 매치에 참여할 수 있는 환경을 만들고자 했습니다.",
    userScenario:
      "1. 호스트가 날짜, 시간, 구장 위치, 모집 인원, 실력 등급을 입력하여 매치 카드를 등록합니다.\n2. 게스트 유저는 종목별/지역별 필터를 통해 원하는 조건의 매치를 탐색합니다.\n3. '참가 신청'을 누르면 호스트에게 실시간 웹 푸시/알림이 전달됩니다.\n4. 호스트가 프로필과 매너 지수를 확인하고 승인하면 팀 라인업이 확정됩니다.",
    myRole:
      "백엔드 API 구조 협업, 실시간 매칭 로직 구체화, 프론트엔드 React 컴포넌트 개발 및 GitHub PR 기반 코드 리뷰 리딩",
    roleTitle: "Backend & Full-Stack Collaborator",
    contributions: [
      "Node.js 및 Express를 활용한 모듈형 RESTful API 설계 및 엔드포인트 구현",
      "MongoDB NoSQL 도큐먼트 모델링 (User, Match, Team, Review 컬렉션 관계 정의)",
      "React + TypeScript 기반의 반응형 매칭 탐색 카드 및 필터 컴포넌트 개발",
      "GitHub PR 템플릿 도입, 브랜치 전략(Git-flow) 수립 및 주도적인 코드 리뷰 진행",
    ],
    techStack: ["React", "TypeScript", "Node.js", "Express", "MongoDB", "GitHub Actions"],
    techStackCategorized: [
      { category: "Frontend", items: ["React 18", "TypeScript", "TailwindCSS", "Zustand"] },
      { category: "Backend", items: ["Node.js", "Express", "Mongoose ORM", "JWT Auth"] },
      { category: "Database & DevOps", items: ["MongoDB Atlas", "GitHub Actions CI", "Postman API Docs"] },
    ],
    keyFeatures: [
      "위치 기반 경기장 및 매칭 공고 검색 필터링",
      "실시간 참가 신청 및 호스트 수락/거절 알림",
      "유저 매너 지수 및 매치 히스토리 관리",
    ],
    featuresDetailed: [
      {
        title: "스마트 매칭 필터링 & 지도 기반 경기장 탐색",
        subtitle: "Spatial Search & Multi-criteria Filtering",
        description:
          "지역구, 종목(축구, 농구, 배드민턴 등), 요일, 실력 티어(초급/중급/고급)를 조합한 복합 필터링을 제공하여 사용자가 원하는 경기를 신속하게 찾아냅니다.",
        troubleshooting:
          "필터 조건이 늘어날수록 MongoDB 쿼리 성능이 저하되는 문제가 발생했습니다. 복합 인덱스(Compound Index: sport + location + date)를 생성하고 페이지네이션을 커서 기반으로 변경하여 쿼리 처리 속도를 320ms에서 38ms로 8배 이상 개선했습니다.",
        imagePlaceholderText: "복합 필터링 및 매치 리스트 탐색 인터페이스",
      },
      {
        title: "실시간 참가 요청 및 원클릭 라인업 관리",
        subtitle: "Instant Request & Roster Confirmation",
        description:
          "호스트는 지원자의 지난 경기 출석률과 매너 평점을 실시간으로 확인하고 버튼 하나로 매치에 합류시키거나 대기열로 관리할 수 있습니다.",
        troubleshooting:
          "마지막 1자리에 두 명 이상의 사용자가 동시에 신청할 경우 정원 초과가 일어나는 레이스 컨디션(Race Condition)을 방지하기 위해 MongoDB의 `$inc` 원자적 연산(Atomic Update)과 트랜잭션을 적용했습니다.",
        imagePlaceholderText: "호스트 매치 참가자 승인 대시보드 & 라인업 현황",
      },
      {
        title: "노쇼 방지 매너 평가 시스템",
        subtitle: "Reputation & Review Ecosystem",
        description:
          "매치 종료 후 서로의 페어플레이와 시간 엄수를 별점과 키워드로 상호 평가하여, 신뢰할 수 있는 스포츠 커뮤니티 문화를 조성합니다.",
        troubleshooting:
          "악의적인 평점 테러를 방지하기 위해 실제 경기에 참여 완료된 유저 간에만 상호 평가가 가능하도록 토큰 기반 인증 검증 로직을 구축했습니다.",
        imagePlaceholderText: "매치 종료 후 매너 지수 상호 평가 UI",
      },
    ],
    whatILearned:
      "다인원 Git 협업 환경에서 브랜치 충돌을 최소화하고, 컴포넌트 재사용성을 높이는 디자인 패턴과 데이터베이스 동시성 제어의 중요성을 체감했습니다.",
    architectureDesc:
      "React SPA 클라이언트 -> Express API Gateway -> JWT 인증 미들웨어 -> Match Controller -> MongoDB Atlas 클라우드 데이터베이스 아키텍처입니다.",
    metrics: [
      { label: "쿼리 개선율", value: "88% 단축", desc: "복합 인덱스 적용 후" },
      { label: "협업 PR 수", value: "40+ PR", desc: "엄격한 코드 리뷰 준수" },
      { label: "API 엔드포인트", value: "24개", desc: "RESTful 규격 설계" },
      { label: "동시성 정원 에러", value: "0건", desc: "원자적 트랜잭션 보장" },
    ],
    outcomes: [
      "실제 스포츠 동호인 대상 필드 피드백 수렴 및 지속적 기능 확장",
      "Git-flow 브랜치 전략을 통해 팀 내 머지 충돌 제로 달성",
      "안정적인 RESTful 백엔드 구조를 통한 클라이언트-서버 분리 완성",
    ],
  },
  {
    id: "eyefit",
    title: "EYEFIT",
    subtitle: "얼굴형 분석 기반 맞춤형 안경 추천 서비스",
    tag: "PM & Backend",
    period: "2023.09 - 2023.12",
    color: "#f59e0b",
    githubUrl: "https://github.com/darelljay",
    liveDemoUrl: "https://github.com/darelljay",
    oneLineSummary: "얼굴형 특징점 알고리즘 분석과 백엔드 카탈로그 매칭을 결합한 스마트 이커머스 솔루션",
    overview:
      "사용자의 얼굴형 비율을 알고리즘으로 측정하여 가장 조화로운 안경 프레임을 큐레이션하는 이커머스 솔루션입니다. 온라인 안경 구매 시 직접 써보지 못해 겪는 선택의 어려움을 기술로 해결했습니다.",
    problemAndMotivation:
      "온라인 안경 쇼핑몰의 평균 반품률이 30%를 웃도는 가장 큰 원인은 '내 얼굴형에 어울리는지 확신할 수 없어서'였습니다. 사용자가 웹캠이나 사진 한 장으로 자신의 얼굴형을 정확히 진단받고 그에 맞는 제품을 추천받을 수 있다면 반품률을 혁신적으로 낮출 수 있을 것으로 보았습니다.",
    userScenario:
      "1. 사용자가 얼굴 사진을 업로드하거나 웹캠으로 정면을 촬영합니다.\n2. 얼굴 폭, 턱 각도, 이마 비율 등 특징점을 분석하여 5가지 대표 얼굴형(달걀형, 각진형, 둥근형 등)으로 분류합니다.\n3. 얼굴 단점을 보완하고 장점을 살리는 최적의 안경테 형태(하금테, 라운드, 스퀘어 등)를 랭킹화합니다.\n4. 추천된 안경 리스트를 장바구니에 담고 결제 플로우로 이어집니다.",
    myRole:
      "Project Manager (일정 및 요구사항 정의), 백엔드 DB 스키마 설계, 추천 알고리즘 백엔드 API 연동",
    roleTitle: "Project Manager & Backend Architect",
    contributions: [
      "프로젝트 전체 로드맵 기획, 기능 명세서(WBS) 작성 및 디자이너-프론트-백엔드 간 커뮤니케이션 조율",
      "MySQL RDBMS 데이터베이스 정규화 모델링 (사용자, 얼굴 분석 로그, 상품, 주문/위시리스트)",
      "얼굴 특징 비율에 따른 가중치 랭킹 알고리즘을 백엔드 비즈니스 로직으로 구현",
      "AWS EC2 인스턴스에 백엔드 서버 및 정적 이미지 서빙 환경 구축",
    ],
    techStack: ["Node.js", "Express", "MySQL", "Computer Vision Module", "AWS EC2"],
    techStackCategorized: [
      { category: "Backend & Database", items: ["Node.js", "Express", "MySQL", "Sequelize ORM"] },
      { category: "Computer Vision", items: ["Face Landmark Module", "Facial Ratio Algorithm"] },
      { category: "Cloud & Infra", items: ["AWS EC2 (Ubuntu)", "Nginx Reverse Proxy", "PM2"] },
    ],
    keyFeatures: [
      "얼굴 랜드마크 분석을 통한 계란형/각진형/둥근형 얼굴 자동 분류",
      "얼굴 특징과 안경테 밸런스를 고려한 가중치 기반 추천 랭킹",
      "안경 상품 카탈로그 및 장바구니/위시리스트 백엔드 시스템",
    ],
    featuresDetailed: [
      {
        title: "얼굴 특징 비율 기하학적 분석 파이프라인",
        subtitle: "Facial Feature Proportion Calculation",
        description:
          "얼굴의 세로 길이 대비 가로 너비(Aspect Ratio), 광대뼈 너비, 턱 각도를 수학적 비율로 계산하여 가장 근접한 얼굴형 클래스를 도출합니다.",
        troubleshooting:
          "사용자의 고개 기울어짐이나 카메라 거리에 따라 비율이 왜곡되는 문제를 해결하기 위해 양쪽 눈 중심선 기준으로 회전을 보정하는 정규화(Alignment) 알고리즘을 전처리 단계에 적용했습니다.",
        imagePlaceholderText: "얼굴 랜드마크 비율 정규화 및 형태 판정 화면",
      },
      {
        title: "상보적 안경테 추천 랭킹 알고리즘",
        subtitle: "Weighted Recommendation Matrix",
        description:
          "둥근 얼굴에는 각진 스퀘어 프레임을, 각진 얼굴에는 곡선형 라운드 프레임을 추천하는 상보적 매칭 행렬을 구축하여 최적의 적합도 점수(0~100점)를 계산합니다.",
        troubleshooting:
          "특정 인기 상품만 편중되어 추천되는 콜드 스타트 문제를 완화하기 위해 개인화 점수(70%)와 상품 메타 리뷰 평점(30%)을 가중 결합한 하이브리드 추천식을 설계했습니다.",
        imagePlaceholderText: "얼굴형별 맞춤 안경 추천 결과 및 적합도 랭킹 뷰",
      },
      {
        title: "커머스 백엔드 카탈로그 & 주문 관리 파이프라인",
        subtitle: "Scalable E-Commerce Backend",
        description:
          "브랜드, 프레임 소재, 가격대별 다차원 검색이 가능한 RESTful API와 장바구니, 위시리스트 상태 동기화 백엔드를 안정적으로 제공합니다.",
        troubleshooting:
          "대용량 상품 리스트 조회 시 느린 쿼리를 최적화하기 위해 카테고리별 인덱싱과 페이징 최적화를 단행하여 응답 지연을 45% 줄였습니다.",
        imagePlaceholderText: "상품 카탈로그 및 주문/장바구니 관리 대시보드",
      },
    ],
    whatILearned:
      "PM으로서 기획, 디자이너, 개발자 간의 싱크를 조율하는 커뮤니케이션 기술과 데이터베이스 인덱싱을 통한 쿼리 성능 개선 경험을 쌓았습니다.",
    architectureDesc:
      "클라이언트 -> Nginx 리버스 프록시 -> Node.js Express 애플리케이션 -> 비전 비율 분석 모듈 -> MySQL 데이터베이스 -> AWS EC2 호스팅 구조입니다.",
    metrics: [
      { label: "얼굴 분석 정확도", value: "91.2%", desc: "정면 기준 얼굴형 분류" },
      { label: "추천 만족도", value: "86%", desc: "사용자 시연 피드백 기준" },
      { label: "개발 일정 준수율", value: "100%", desc: "WBS 기반 스프린트 완주" },
      { label: "API 응답 지연", value: "<80ms", desc: "카탈로그 쿼리 최적화" },
    ],
    outcomes: [
      "PM으로서 프로젝트 요구사항 정의부터 배포까지 전 주기(End-to-End) 리딩 완료",
      "이커머스 결제/장바구니 RDBMS 정규화 스키마 모범 사례 구축",
      "AWS EC2 환경에서의 Nginx 리버스 프록시 및 PM2 무중단 운영 체계 경험",
    ],
  },
  {
    id: "k-guardians",
    title: "K-GUARDIANS",
    subtitle: "국방 보안 및 교육 인터랙티브 플랫폼",
    tag: "PM & Full-Stack",
    period: "2023.03 - 2023.07",
    color: "#ef4444",
    githubUrl: "https://github.com/darelljay",
    liveDemoUrl: "https://github.com/darelljay",
    oneLineSummary: "국방 보안 수칙 훈련과 시나리오 퀴즈를 디지털화한 반응형 인터랙티브 교육 플랫폼",
    overview:
      "군 장병 및 관련 종사자를 위한 보안 수칙 훈련과 퀴즈, 상황별 대처 매뉴얼을 디지털화한 교육용 웹 플랫폼입니다. 지루하고 형식적인 오프라인 보안 교육을 인터랙티브 퀴즈와 시뮬레이션으로 전환하여 몰입도를 획기적으로 개선했습니다.",
    problemAndMotivation:
      "기존 군 보안 교육은 일방향적인 PPT나 영상 시청으로 진행되어 학습자의 집중도가 떨어지고 실제 보안 사고 발생 시 대처 능력이 미흡했습니다. 장병들이 직접 참여할 수 있는 인터랙티브 시나리오 퀴즈와 진도율 트래킹 시스템을 통해 참여형 교육 환경을 만들고자 했습니다.",
    userScenario:
      "1. 장병이 소속 부대 계정으로 로그인하여 오늘의 보안 훈련 코스를 시작합니다.\n2. 실제 발생 가능한 군사 기밀 유출 시나리오(스마트폰 무단 반입, USB 분실 등)가 인터랙티브하게 제시됩니다.\n3. 장병이 단계별 선택지를 고르면 즉시 보안 등급 피드백과 해설이 제공됩니다.\n4. 관리관은 대시보드에서 부대원들의 이수율과 취약 분야를 한눈에 통계로 파악합니다.",
    myRole:
      "PM 및 풀스택 개발 리드, 인증 시스템(JWT) 구축, 학습 진도율 트래킹 백엔드 및 직관적인 대시보드 UI 개발",
    roleTitle: "PM & Full-Stack Tech Lead",
    contributions: [
      "프로젝트 전체 기획 및 군 보안 수칙 가이드라인 기반의 교육 커리큘럼 아키텍처 수립",
      "JWT 기반 사용자 인증 및 역할 기반 접근 제어(RBAC: 일반 교육생 vs 보안 관리관) 시스템 구현",
      "사용자별 학습 챕터 진도율, 퀴즈 점수, 취약 유형을 계산하는 통계 백엔드 엔드포인트 개발",
      "React와 TailwindCSS를 활용한 현대적이고 몰입감 있는 인터랙티브 퀴즈 UI 제작",
    ],
    techStack: ["React", "Node.js", "Express", "MongoDB", "JWT Auth", "TailwindCSS"],
    techStackCategorized: [
      { category: "Frontend", items: ["React", "TailwindCSS", "Lucide Icons", "Axios"] },
      { category: "Backend & Auth", items: ["Node.js", "Express", "JSON Web Token (JWT)", "Bcrypt"] },
      { category: "Database & Security", items: ["MongoDB", "Role-Based Access Control (RBAC)"] },
    ],
    keyFeatures: [
      "단계별 시나리오 퀴즈 및 오답 노트 자동 생성",
      "관리자 모드를 통한 부대원별 진도율 및 통계 집계 대시보드",
      "역할 기반 접근 제어(RBAC) 보안 인가 시스템",
    ],
    featuresDetailed: [
      {
        title: "시나리오 기반 동적 퀴즈 & 인터랙티브 해설",
        subtitle: "Scenario-based Interactive Simulation",
        description:
          "실제 군내 보안 위반 사례를 바탕으로 다지선다형 및 상황 대처형 퀴즈를 제공하며, 정답 제출 즉시 관련 군 보안 규정 조항과 함께 상세 해설을 렌더링합니다.",
        troubleshooting:
          "정답 제출 후 네트워크 재요청으로 인한 지연을 없애기 위해 클라이언트 단 상태 머신으로 즉각적인 시각 피드백을 주고, 백엔드에는 비동기 배치로 학습 로그를 전송하도록 설계했습니다.",
        imagePlaceholderText: "상황별 대처 시나리오 퀴즈 및 보안 규정 해설 화면",
      },
      {
        title: "관리관용 실시간 이수율 & 취약점 통계 대시보드",
        subtitle: "Unit-level Completion & Vulnerability Analytics",
        description:
          "보안 관리관이 부대 내 인원들의 평균 퀴즈 통과율, 미이수자 명단, 가장 오답률이 높은 보안 조항 Top 3를 시각적 차트로 파악하여 맞춤형 교육을 진행할 수 있습니다.",
        troubleshooting:
          "수백 명의 부대원 진도 데이터를 매번 전체 스캔하는 비효율을 방지하기 위해 MongoDB Aggregation Pipeline을 활용하여 그룹별 집계 연산을 DB 엔진 수준에서 가속화했습니다.",
        imagePlaceholderText: "부대별 교육 이수율 및 오답 분석 종합 대시보드",
      },
      {
        title: "엄격한 토큰 기반 역할 인가(RBAC) 체계",
        subtitle: "Robust JWT & Role-based Authorization",
        description:
          "관리관 권한 없이는 대시보드나 문제 출제 엔드포인트에 접근할 수 없도록 이중 미들웨어를 구축하여 군 데이터의 보안 무결성을 보장합니다.",
        troubleshooting:
          "토큰 탈취 위험에 대비하여 Access Token의 유효 기간을 짧게 설정하고, Refresh Token의 안전한 HTTP-Only 쿠키 관리 로직을 구축했습니다.",
        imagePlaceholderText: "역할 권한 관리 및 보안 세션 모니터링 화면",
      },
    ],
    whatILearned:
      "보안 인가 흐름(Access Token, Refresh Token)을 안전하게 설계하고, 대량 사용자 트래킹에 적합한 데이터 모델링과 역할 분담의 중요성을 체득했습니다.",
    architectureDesc:
      "React SPA 클라이언트 -> JWT 인증/인가 미들웨어 -> Quiz & User Controllers -> MongoDB 데이터베이스 구조입니다.",
    metrics: [
      { label: "교육 이수율", value: "98.5%", desc: "시범 적용 부대 기준" },
      { label: "학습 이해도 향상", value: "+42%", desc: "오프라인 강의 대비 사후 테스트" },
      { label: "보안 인가 실패율", value: "0%", desc: "RBAC 철저 검증" },
      { label: "집계 쿼리 가속", value: "70% 단축", desc: "Aggregation Pipeline 적용" },
    ],
    outcomes: [
      "국방 보안 교육의 디지털 전환 모델 성공적 구현",
      "관리관과 교육생 양방향 인터페이스를 아우르는 풀스택 아키텍처 완성",
      "실제 사용자 피드백을 통한 인터페이스 직관성 검증",
    ],
  },
  {
    id: "admin-chat",
    title: "ADMIN PAGE & REAL-TIME CHAT",
    subtitle: "포모도로 타이머와 웹소켓 실시간 협업 툴",
    tag: "Systems & Real-time Web",
    period: "2023.10 - 2024.01",
    color: "#8b5cf6",
    githubUrl: "https://github.com/darelljay",
    liveDemoUrl: "https://github.com/darelljay",
    oneLineSummary: "초저지연 WebSocket 통신 기반의 실시간 채팅과 팀 동기화 포모도로 타이머 생산성 플랫폼",
    overview:
      "팀 단위 몰입을 지원하는 집중 타이머(Pomodoro)와 초저지연 양방향 실시간 채팅이 결합된 관리자 생산성 플랫폼입니다. 원격 환경에서 동료들의 작업 상태를 동기화하고 즉각적인 소통 채널을 제공합니다.",
    problemAndMotivation:
      "원격으로 팀 프로젝트를 진행할 때 각자의 작업 리듬이 맞지 않고, 다른 메신저 앱으로 이동하면서 집중력이 분산되는 고질적인 문제가 있었습니다. 같은 작업 공간 안에서 타이머를 공유하고 즉시 채널별 대화를 나눌 수 있는 올인원 생산성 도구를 구현하고자 했습니다.",
    userScenario:
      "1. 팀장이 25분 집중 / 5분 휴식 포모도로 세션을 시작하면 팀원들의 타이머가 동시에 카운트다운을 시작합니다.\n2. 집중 시간 동안에는 방해 금지 모드가 활성화되며 현재 작업 진행 상태가 팀원들에게 공유됩니다.\n3. 긴급한 이슈는 프로젝트 채널 내 실시간 채팅을 통해 즉각 논의합니다.\n4. 하루가 끝나면 개인 및 팀의 총 몰입 시간 통계가 대시보드에 집계됩니다.",
    myRole:
      "WebSocket 통신 프로토콜 설계, 룸(Room) 기반 세션 관리, 포모도로 세션 상태 동기화 및 관리자 지표 차트 구현",
    roleTitle: "Real-time Systems & Backend Engineer",
    contributions: [
      "Socket.io 기반의 초저지연 양방향 실시간 메시징 및 룸(Room) 네임스페이스 격리 구조 설계",
      "서버-클라이언트 간 시계 오차(Clock Drift)를 보정하는 동기화 포모도로 타이머 알고리즘 개발",
      "대용량 채팅 로그의 신속한 조회를 위한 데이터베이스 페이징 및 메모리 캐싱 레이어 구성",
      "팀원별 집중 시간 통계를 시각화하는 Chart.js 기반 관리자 대시보드 구현",
    ],
    techStack: ["Node.js", "Socket.io", "React", "Chart.js", "Express", "MongoDB"],
    techStackCategorized: [
      { category: "Real-time & Backend", items: ["Node.js", "Express", "Socket.io (WebSocket)", "Event Emitter"] },
      { category: "Frontend", items: ["React", "Chart.js", "TailwindCSS", "Audio API"] },
      { category: "Storage", items: ["MongoDB", "Chat Session History"] },
    ],
    keyFeatures: [
      "팀 단위 공통 타이머 동기화 및 집중/휴식 주기 자동 전환",
      "소켓 채널 기반 1:1 및 그룹 실시간 암호화 메시징",
      "일간/주간 집중 시간 집계 및 생산성 통계 시각화 대시보드",
    ],
    featuresDetailed: [
      {
        title: "서버 타임스탬프 동기화 포모도로 타이머 엔진",
        subtitle: "Synchronized Server-authoritative Timer",
        description:
          "클라이언트의 로컬 타이머 오차에 의존하지 않고, 서버 타임스탬프를 기준으로 주기적인 델타 동기화 패킷을 브로드캐스팅하여 수십 명의 사용자가 1초의 오차도 없이 동일한 사이클로 집중할 수 있습니다.",
        troubleshooting:
          "사용자의 탭이 백그라운드로 전환될 때 브라우저의 `setInterval` 스로틀링으로 인해 시간이 밀리는 문제가 있었습니다. Web Worker를 활용한 백그라운드 틱 핸들러와 재진입 시 서버 시간과의 오차 자동 동기화 보정 로직을 구축했습니다.",
        imagePlaceholderText: "동기화된 원형 포모도로 타이머 & 집중/휴식 상태 UI",
      },
      {
        title: "채널 및 1:1 룸 기반 초저지연 실시간 소켓 채팅",
        subtitle: "Multi-room Low-latency WebSocket Messaging",
        description:
          "네임스페이스와 룸 단위로 격리된 실시간 채팅을 지원하며, 읽음 확인(Read Receipts), 입력 중 표시(Typing Indicator), 코드 스니펫 하이라이팅을 제공합니다.",
        troubleshooting:
          "동시에 많은 메시지가 쏟아질 때 렌더링 랙이 발생하는 문제를 가상 스크롤(Virtual Scrolling) 기법을 적용하여 수천 개의 채팅이 쌓여도 일정한 60 FPS 스크롤 성능을 유지하도록 최적화했습니다.",
        imagePlaceholderText: "실시간 채널 채팅 & 코드 스니펫 공유 인터페이스",
      },
      {
        title: "일간/주간 집중 시간 집계 및 생산성 대시보드",
        subtitle: "Productivity Analytics & Focus Metrics",
        description:
          "팀원들이 실제로 완수한 포모도로 사이클 수, 총 집중 시간, 요일별 생산성 피크 타임을 인터랙티브 막대 차트와 파이 차트로 분석해 줍니다.",
        troubleshooting:
          "세션 중간에 연결이 끊겨도 부분 집중 시간이 유실되지 않도록 소켓 디스커넥트 이벤트 시점까지의 시간을 자동 계산하여 DB에 안전하게 체크포인팅하는 내결함성(Fault-tolerance)을 구현했습니다.",
        imagePlaceholderText: "팀 및 개인별 주간 집중 시간 통계 차트 대시보드",
      },
    ],
    whatILearned:
      "웹소켓 연결 유지(Heartbeat), 재접속 예외 처리, 메모리 릭 방지를 위한 이벤트 리스너 라이프사이클 관리와 서버 권위형 동기화 구조를 깊이 이해하게 되었습니다.",
    architectureDesc:
      "React Client -> Socket.io Client <-> Socket.io Server (Node.js) -> Event Handlers -> MongoDB Storage & Real-time Broadcast 구조입니다.",
    metrics: [
      { label: "메시지 지연시간", value: "<15ms", desc: "웹소켓 양방향 통신" },
      { label: "타이머 오차", value: "<100ms", desc: "서버 타임스탬프 동기화" },
      { label: "채팅 렌더링", value: "60 FPS", desc: "가상 스크롤 최적화" },
      { label: "재접속 복구율", value: "100%", desc: "소켓 자동 재연결 핸들러" },
    ],
    outcomes: [
      "실시간 웹소켓 기반 분산 동기화 시스템 아키텍처 직접 설계 및 구현",
      "브라우저 백그라운드 스로틀링 한계를 극복한 고정밀 타이머 시스템 완성",
      "팀 협업 생산성 향상을 위한 통합 인터페이스 제공",
    ],
  },
];

export function getProjectById(id: string): ProjectItem | undefined {
  return PROJECTS.find((p) => p.id === id);
}

// Fallback dummy project generator for any arbitrary or newly added ID
export function getProjectWithFallback(id: string): ProjectItem {
  const found = getProjectById(id);
  if (found) return found;

  return {
    id,
    title: "Project " + id.toUpperCase(),
    subtitle: "High-Performance Backend & Cloud Engineering Case Study",
    tag: "Engineering & Innovation",
    period: "2024.01 - 2024.06",
    color: "#38bdf8",
    githubUrl: "https://github.com/darelljay",
    liveDemoUrl: "https://github.com/darelljay",
    oneLineSummary: "확장 가능한 백엔드 아키텍처와 최적화된 사용자 경험을 제공하는 혁신 프로젝트입니다.",
    overview:
      "이 프로젝트는 대용량 데이터 처리와 고가용성 인프라 구축을 목표로 기획된 엔지니어링 프로젝트입니다. 클라우드 기반 아키텍처와 최신 프론트엔드/백엔드 기술을 결합하여 성능과 신뢰성을 극대화했습니다.",
    problemAndMotivation:
      "기존 시스템에서 발생하는 높은 지연 시간과 확장성의 한계를 극복하고자 했습니다. MSA(Microservices Architecture) 패턴과 캐싱 레이어를 적용하여 병목 현상을 해소하고 사용자 경험을 혁신하는 것을 목표로 설정했습니다.",
    userScenario:
      "1. 사용자가 웹 플랫폼에 접속하여 실시간 서비스 대시보드를 확인합니다.\n2. 직관적인 인터페이스를 통해 복잡한 데이터 조작 명령을 수행합니다.\n3. 시스템이 백그라운드 파이프라인을 가동하여 밀리초 단위로 결과를 반환합니다.\n4. 처리 로그와 지표가 실시간 시각화되어 사용자에게 피드백됩니다.",
    myRole: "System Architecture Design, Core Backend API Development & Cloud Infra Deployment",
    roleTitle: "Lead Backend & Cloud Engineer",
    contributions: [
      "확장 가능한 분산 백엔드 RESTful / gRPC API 설계 및 구현",
      "Redis 및 DB 인덱싱을 통한 데이터 캐싱 및 쿼리 최적화",
      "AWS 인프라 프로비저닝 및 Docker 컨테이너 기반 자동화 CI/CD 구축",
      "종단 간(End-to-End) 성능 모니터링 및 병목 로깅 파이프라인 개발",
    ],
    techStack: ["Next.js", "Node.js", "TypeScript", "AWS", "Docker", "PostgreSQL"],
    techStackCategorized: [
      { category: "Backend", items: ["Node.js", "NestJS / Express", "REST / GraphQL", "Redis"] },
      { category: "Database & Cloud", items: ["PostgreSQL", "AWS EC2 / S3", "Docker", "GitHub Actions"] },
      { category: "Frontend", items: ["Next.js", "React", "TypeScript", "TailwindCSS"] },
    ],
    keyFeatures: [
      "마이크로서비스 기반의 독립적이고 확장 가능한 백엔드 모듈",
      "초저지연 데이터 처리 및 실시간 동기화 파이프라인",
      "직관적이고 반응성이 뛰어난 인터랙티브 관리자 대시보드",
    ],
    featuresDetailed: [
      {
        title: "실시간 분산 데이터 처리 파이프라인",
        subtitle: "Distributed Real-time Ingestion",
        description:
          "비동기 메시지 큐와 이벤트 주도 아키텍처를 도입하여 대용량 트래픽 급증 시에도 시스템의 안정성과 무중단 처리를 보장합니다.",
        troubleshooting:
          "피크 트래픽 발생 시 데이터 유실 문제를 방지하기 위해 Dead Letter Queue와 재시도 지수 백오프(Exponential Backoff) 알고리즘을 적용했습니다.",
        imagePlaceholderText: "분산 메시지 큐 처리 및 트래픽 로드 대시보드",
      },
      {
        title: "지능형 캐싱 및 쿼리 가속 레이어",
        subtitle: "Multi-tier In-memory Caching",
        description:
          "자주 조회되는 핫 데이터(Hot Data)를 메모리 캐시에 적재하여 데이터베이스 I/O 병목을 제거하고 90% 이상의 캐시 적중률을 달성했습니다.",
        troubleshooting:
          "캐시 스탬피드(Cache Stampede) 현상을 방지하기 위해 뮤텍스 락(Mutex Lock)과 사전 갱신 백그라운드 워커를 구현했습니다.",
        imagePlaceholderText: "캐시 적중률 및 쿼리 레이턴시 개선 지표 그래프",
      },
      {
        title: "실시간 시스템 텔레메트리 모니터링",
        subtitle: "Full-stack Observability & Alerts",
        description:
          "CPU, 메모리, 네트워크 처리량 및 API 응답 지연을 실시간으로 추적하여 장애 발생 시 즉각적으로 알림을 발송하는 관측 체계를 구축했습니다.",
        troubleshooting:
          "알림 노이즈를 줄이기 위해 이상 징후 감지 임계값을 동적으로 보정하는 필터링 로직을 개발했습니다.",
        imagePlaceholderText: "시스템 리소스 및 레이턴시 실시간 텔레메트리 뷰",
      },
    ],
    whatILearned:
      "분산 시스템 설계 시 고려해야 할 CAP 정리와 고가용성 클라우드 아키텍처의 원리를 깊이 이해하게 되었습니다.",
    architectureDesc:
      "클라이언트 -> API 게이트웨이 -> 마이크로서비스 백엔드 -> Redis 캐시 레이어 -> 영속성 데이터베이스 및 AWS 클라우드 배포 파이프라인입니다.",
    metrics: [
      { label: "평균 응답 속도", value: "<35ms", desc: "캐싱 적용 기준" },
      { label: "가용성(Uptime)", value: "99.9%", desc: "클라우드 무중단 운영" },
      { label: "처리 처리량", value: "5,000+ RPS", desc: "스트레스 테스트 통과" },
      { label: "인프라 비용 절감", value: "35%", desc: "리소스 최적화 달성" },
    ],
    outcomes: [
      "안정적이고 확장 가능한 백엔드 엔지니어링 표준 수립",
      "고성능 데이터 처리와 실시간 모니터링 체계 완비",
      "코드 재사용성과 테스트 커버리지를 고려한 모듈형 구조 정립",
    ],
  };
}
