import { ActivityPlayer } from "@/components/activity/ActivityPlayer";
import { AppHeader } from "@/components/layout/AppHeader";
import {
  activities,
  getActivityProgress,
  getActivityQuestions,
} from "@/data/activities";

type ActivityPageProps = {
  params: Promise<{
    activityType: string;
  }>;
};

export default async function ActivityPage({ params }: ActivityPageProps) {
  const { activityType } = await params;
  const activity =
    activities.find((item) => item.slug === activityType) ?? activities[0];

  return (
    <main className="min-h-screen bg-[#F4F4F7]">
      <AppHeader compact />
      <ActivityPlayer
        activity={activity}
        questions={getActivityQuestions(activity.slug)}
        progress={getActivityProgress(activity.slug)}
      />
    </main>
  );
}
