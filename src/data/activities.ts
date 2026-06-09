export type Activity = {
  slug: string;
  title: string;
  description: string;
  color: string;
  tint: string;
  tag: string;
  icon: string;
  status: "open" | "locked" | "new";
  difficulty: "Easy" | "Normal" | "Hard";
  questionType: "word" | "dialogue" | "sentence";
  prompt: string;
  question: string;
  options: string[];
  answerIndex: number;
  guide: {
    title: string;
    body: string;
    goals: string[];
  };
  isComingSoon?: boolean;
};

export type QuestionType = Activity["questionType"];

export type ActivityQuestion = {
  id: string;
  activitySlug: string;
  level: number;
  order: number;
  type: QuestionType;
  prompt: string;
  question: string;
  options: string[];
  answerIndex: number;
};

export type UserActivityProgress = {
  userId: string;
  activitySlug: string;
  unlockedLevels: number[];
  completedLevels: number[];
  completedQuestionIds: string[];
  selectedAnswers: Record<string, number>;
};

export const activities: Activity[] = [
  {
    slug: "context-detective",
    title: "맥락탐정",
    description: "맥락을 읽는 능력을 테스트합니다.\n이거 맞히면 렌즈 인정!",
    color: "#6362F1",
    tint: "#E7E7FD",
    tag: "FILE.CONTEXT",
    icon: "Search",
    status: "open",
    difficulty: "Normal",
    questionType: "dialogue",
    prompt:
      "공랑 (A): 이거 네가 어제 밤새서 만든 거야\n글린 (B): 진짜? 언제 다 했어...\n공랑 (A): 거의 새벽 5시까지 했어. 조금 급하게 만든 거긴 한데\n글린 (B): 와... 진짜 대단하다. 이렇게까지 할 줄은 몰랐네",
    question: "이 대화의 관계로 가장 적절한 것은?",
    options: ["친한 친구", "회사 상사와 부하", "고객과 직원", "처음 만난 사람"],
    answerIndex: 0,
    guide: {
      title: "맥락탐정 가이드",
      body: "대화 속 말투와 정보의 양을 보고 인물 사이의 거리감을 추론하는 활동입니다.",
      goals: ["호칭과 반응에서 친밀도 읽기", "말의 숨은 감정 파악하기", "상황 근거를 답과 연결하기"],
    },
  },
  {
    slug: "love-language",
    title: "연애어 해석기",
    description: "연인 사이의 미묘한 언어를 해독하세요.\n이건 좀 헷갈릴걸?",
    color: "#FF6B9E",
    tint: "#FFE4EE",
    tag: "FILE.RELATION",
    icon: "MessagesSquare",
    status: "open",
    difficulty: "Hard",
    questionType: "dialogue",
    prompt:
      "글랑 (여자): 연락하지마\n글린 (남자): 어? 알겠어...\n글랑 (여자): 됐어 그냥 알아서 해\n글린 (남자): ...?",
    question: "“연락하지마”의 실제 의미는? (여자)",
    options: [
      "진짜 연락하지 말라는 뜻",
      "계속 연락해서 풀어달라는 의미",
      "관계를 끝내자는 의미",
      "화가 없는 상태",
    ],
    answerIndex: 1,
    guide: {
      title: "연애어 해석기 가이드",
      body: "표면의 문장보다 앞뒤 감정과 관계의 흐름을 함께 읽어야 하는 활동입니다.",
      goals: ["감정 표현의 반어 읽기", "대화 전후의 긴장감 파악하기", "상대가 기대하는 행동 추론하기"],
    },
  },
  {
    slug: "slang-quiz",
    title: "신조어 퀴즈",
    description: "너 아직도 그 말 써?\n요즘 유행하는 신조어를 마스터하세요.",
    color: "#FFB800",
    tint: "#FFF3BE",
    tag: "FILE.TREND",
    icon: "Zap",
    status: "open",
    difficulty: "Easy",
    questionType: "word",
    prompt: "할렐야루",
    question: "단어의 의미로 가장 적절한 것은?",
    options: ["화가 난 상태", "기분 좋고 신난 상태", "조용한 분위기", "슬픈 감정"],
    answerIndex: 1,
    guide: {
      title: "신조어 퀴즈 가이드",
      body: "단어 자체를 외우는 것보다 어떤 상황에서 쓰이는지 이해하는 활동입니다.",
      goals: ["실제 사용 맥락 이해하기", "비슷한 의미 중 적절한 것 고르기", "새 표현을 예문으로 확장하기"],
    },
  },
  {
    slug: "spelling-detector",
    title: "맞춤법 탐지기",
    description: "틀리면 창피한 맞춤법.\n완벽한 문장력을 갖춰보세요.",
    color: "#4CAF50",
    tint: "#DCF7E4",
    tag: "FILE.SPELL",
    icon: "Languages",
    status: "open",
    difficulty: "Normal",
    questionType: "sentence",
    prompt: "오늘은 일이 많아서\n다 못 할 것 같다 / 갔다",
    question: "문장의 의미로 가장 적절한 것은?",
    options: ["같다", "갔다"],
    answerIndex: 0,
    guide: {
      title: "맞춤법 탐지기 가이드",
      body: "소리로는 비슷하지만 의미가 달라지는 표현을 문장 안에서 구분합니다.",
      goals: ["헷갈리는 표기 구별하기", "문맥에 맞는 단어 선택하기", "자주 틀리는 표현 정리하기"],
    },
  },
  {
    slug: "pangyo-language",
    title: "판교어 퀴즈",
    description: "회의실에서 오가는 묘한 표현들.\n일잘러 언어를 해석해보세요.",
    color: "#94A3B8",
    tint: "#F1F5F9",
    tag: "FILE.WORK",
    icon: "MessagesSquare",
    status: "locked",
    difficulty: "Normal",
    questionType: "word",
    prompt: "Coming soon",
    question: "새로운 실험이 준비 중입니다.",
    options: ["기다리기"],
    answerIndex: 0,
    guide: {
      title: "새 연구소 가이드",
      body: "다음 활동이 공개되면 이곳에서 바로 시작할 수 있습니다.",
      goals: ["새 활동 예고 확인하기", "열린 활동 먼저 완료하기", "학습 기록 누적하기"],
    },
    isComingSoon: true,
  },
  {
    slug: "subway-letter",
    title: "지하철 편지",
    description: "스쳐 지나간 문장 속 단서들.\n짧은 편지를 읽고 마음을 추리하세요.",
    color: "#94A3B8",
    tint: "#F1F5F9",
    tag: "FILE.STORY",
    icon: "Search",
    status: "locked",
    difficulty: "Normal",
    questionType: "dialogue",
    prompt: "Coming soon",
    question: "새로운 실험이 준비 중입니다.",
    options: ["기다리기"],
    answerIndex: 0,
    guide: {
      title: "지하철 편지 가이드",
      body: "낯선 문장 속 말투와 상황 단서를 읽어내는 활동입니다.",
      goals: ["문장 속 화자 추론하기", "감정의 방향 읽기", "다음 장면 상상하기"],
    },
    isComingSoon: true,
  },
  {
    slug: "mbti-tone-analyzer",
    title: "MBTI 말투 분석기",
    description: "같은 말도 다르게 들리는 이유.\n말투에서 성향과 의도를 찾아보세요.",
    color: "#94A3B8",
    tint: "#F1F5F9",
    tag: "FILE.TONE",
    icon: "MessagesSquare",
    status: "locked",
    difficulty: "Normal",
    questionType: "dialogue",
    prompt: "Coming soon",
    question: "새로운 실험이 준비 중입니다.",
    options: ["기다리기"],
    answerIndex: 0,
    guide: {
      title: "MBTI 말투 분석기 가이드",
      body: "표현 방식과 반응 패턴을 통해 대화의 성격을 읽어보는 활동입니다.",
      goals: ["말투의 온도 파악하기", "응답 방식 비교하기", "상대가 선호하는 표현 찾기"],
    },
    isComingSoon: true,
  },
  {
    slug: "ai-prompt-terms",
    title: "AI 프롬포트 용어 퀴즈",
    description: "프롬프트 속 자주 쓰는 말들.\nAI에게 잘 말하는 법을 익혀보세요.",
    color: "#94A3B8",
    tint: "#F1F5F9",
    tag: "FILE.PROMPT",
    icon: "Zap",
    status: "locked",
    difficulty: "Normal",
    questionType: "word",
    prompt: "Coming soon",
    question: "새로운 실험이 준비 중입니다.",
    options: ["기다리기"],
    answerIndex: 0,
    guide: {
      title: "AI 프롬포트 용어 퀴즈 가이드",
      body: "AI 활용에 필요한 기본 용어를 문해력 관점에서 익히는 활동입니다.",
      goals: ["프롬프트 용어 이해하기", "지시문 구조 파악하기", "좋은 요청 문장 만들기"],
    },
    isComingSoon: true,
  },
];

const questionVariants = [
  {
    promptSuffix: "",
    questionSuffix: "",
  },
  {
    promptSuffix: "\n관찰 포인트: 말투와 반응의 속도",
    questionSuffix: " 핵심 근거는?",
  },
  {
    promptSuffix: "\n힌트: 앞뒤 상황을 먼저 떠올리기",
    questionSuffix: " 가장 덜 어울리는 답은?",
  },
  {
    promptSuffix: "\n추가 조건: 상대의 감정이 드러난 표현에 집중",
    questionSuffix: " 다음 행동으로 알맞은 것은?",
  },
  {
    promptSuffix: "\n마지막 확인: 문장 전체의 흐름을 다시 보기",
    questionSuffix: " 최종 선택은?",
  },
];

export const activityQuestions: ActivityQuestion[] = activities.flatMap(
  (activity) =>
    Array.from({ length: 3 }, (_, levelIndex) => {
      const level = levelIndex + 1;

      return questionVariants.map((variant, questionIndex) => {
        const order = questionIndex + 1;
        const shiftedOptions =
          order % 2 === 0
            ? [...activity.options.slice(1), activity.options[0]]
            : activity.options;
        const shiftedAnswerIndex =
          order % 2 === 0
            ? activity.answerIndex === 0
              ? activity.options.length - 1
              : activity.answerIndex - 1
            : activity.answerIndex;

        return {
          id: `${activity.slug}-l${level}-q${order}`,
          activitySlug: activity.slug,
          level,
          order,
          type: activity.questionType,
          prompt:
            level === 1
              ? `${activity.prompt}${variant.promptSuffix}`
              : `${activity.prompt}${variant.promptSuffix}\nLevel ${level} 상황 카드`,
          question: `${activity.question}${variant.questionSuffix}`,
          options: shiftedOptions,
          answerIndex: shiftedAnswerIndex,
        };
      });
    }).flat()
);

export const demoProgress: UserActivityProgress[] = activities.map(
  (activity) => ({
    userId: "demo-user",
    activitySlug: activity.slug,
    unlockedLevels: activity.isComingSoon ? [] : [1, 2, 3],
    completedLevels: activity.isComingSoon ? [] : [1],
    completedQuestionIds: activity.isComingSoon
      ? []
      : activityQuestions
          .filter(
            (question) =>
              question.activitySlug === activity.slug && question.level === 1
          )
          .map((question) => question.id),
    selectedAnswers: {},
  })
);

export function getActivityQuestions(activitySlug: string) {
  return activityQuestions.filter(
    (question) => question.activitySlug === activitySlug
  );
}

export function getActivityProgress(activitySlug: string) {
  return (
    demoProgress.find((progress) => progress.activitySlug === activitySlug) ?? {
      userId: "demo-user",
      activitySlug,
      unlockedLevels: [],
      completedLevels: [],
      completedQuestionIds: [],
      selectedAnswers: {},
    }
  );
}
