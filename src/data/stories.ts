export type WeeklyStoryTopic = {
  id: string;
  weekLabel: string;
  startsAt: string;
  endsAt: string;
  title: string;
  description: string;
  status: "active" | "archived";
};

export type StoryContribution = {
  id: string;
  topicId: string;
  authorName: string;
  role: string;
  text: string;
  createdAt: string;
};

export type StoryComic = {
  id: string;
  topicId: string;
  title: string;
  episodeCount: number;
  status: "ready" | "generating";
  thumbnailTone: string;
};

export const weeklyStoryTopics: WeeklyStoryTopic[] = [
  {
    id: "story-2026-w24",
    weekLabel: "2026 WEEK 24",
    startsAt: "2026-06-08",
    endsAt: "2026-06-14",
    title: "퇴근길에 이상한 메시지를 받았다",
    description:
      "커뮤니티와 협력하여 이어 쓰는 짧은 서사를 구축해 보세요. 각 줄은 다음 사람의 선택지를 바꾸는 맥락이 됩니다.",
    status: "active",
  },
  {
    id: "story-2026-w23",
    weekLabel: "2026 WEEK 23",
    startsAt: "2026-06-01",
    endsAt: "2026-06-07",
    title: "비 오는 날 우산을 두고 간 사람",
    description:
      "놓고 간 물건 하나에서 시작된 오해와 호의를 이어 쓴 지난 주제입니다.",
    status: "archived",
  },
  {
    id: "story-2026-w22",
    weekLabel: "2026 WEEK 22",
    startsAt: "2026-05-25",
    endsAt: "2026-05-31",
    title: "엘리베이터가 없는 13층",
    description:
      "평범한 건물 안내문 뒤에 숨은 이상한 규칙을 상상한 지난 주제입니다.",
    status: "archived",
  },
];

export const storyContributions: StoryContribution[] = [
  {
    id: "contrib-001",
    topicId: "story-2026-w24",
    authorName: "글랑",
    role: "STORY_SEEKER",
    text: "처음엔 장난인 줄 알았는데, 다음 역 전광판에 내 이름이 떠 있었다.",
    createdAt: "2026-06-09T09:12:00+09:00",
  },
  {
    id: "contrib-002",
    topicId: "story-2026-w24",
    authorName: "라보",
    role: "GLANG_PLAYER",
    text: "지하철 문이 닫히기 직전, 모르는 번호로 딱 한 줄이 왔다. 지금 내리지 마.",
    createdAt: "2026-06-09T10:20:00+09:00",
  },
  {
    id: "contrib-003",
    topicId: "story-2026-w24",
    authorName: "문장수집가",
    role: "GLANG_GUEST",
    text: "사람들은 아무렇지 않게 서 있었지만, 내 폰 화면만 보랏빛으로 번졌다.",
    createdAt: "2026-06-09T11:04:00+09:00",
  },
];

export const storyComics: StoryComic[] = [
  {
    id: "comic-2026-w23",
    topicId: "story-2026-w23",
    title: "비 오는 날 우산을 두고 간 사람",
    episodeCount: 6,
    status: "ready",
    thumbnailTone: "#EDEDFF",
  },
  {
    id: "comic-2026-w22",
    topicId: "story-2026-w22",
    title: "엘리베이터가 없는 13층",
    episodeCount: 4,
    status: "ready",
    thumbnailTone: "#FFF4C7",
  },
];

export function getActiveStoryTopic() {
  return (
    weeklyStoryTopics.find((topic) => topic.status === "active") ??
    weeklyStoryTopics[0]
  );
}

export function getContributionsByTopic(topicId: string) {
  return storyContributions.filter(
    (contribution) => contribution.topicId === topicId
  );
}

export function getArchivedStoryComics() {
  return storyComics.map((comic) => ({
    ...comic,
    topic: weeklyStoryTopics.find((topic) => topic.id === comic.topicId),
  }));
}
