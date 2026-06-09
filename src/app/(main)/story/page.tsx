import { AppHeader } from "@/components/layout/AppHeader";
import { StoryBoard } from "@/components/story/StoryBoard";
import {
  getActiveStoryTopic,
  getArchivedStoryComics,
  getContributionsByTopic,
} from "@/data/stories";

export default function StoryPage() {
  const topic = getActiveStoryTopic();

  return (
    <main className="min-h-screen bg-[#F4F4F7]">
      <AppHeader />

      <section className="mx-auto w-full max-w-7xl px-5 py-6 sm:px-8 lg:py-8">
        <StoryBoard
          topic={topic}
          initialContributions={getContributionsByTopic(topic.id)}
          archivedComics={getArchivedStoryComics()}
        />
      </section>
    </main>
  );
}
