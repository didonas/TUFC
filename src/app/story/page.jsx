import { EditorialPageHero } from "@/components/layout/EditorialPageHero";
import { SectionTransitionPair } from "@/components/layout/SectionTransition";
import { StoryRoadmapSection } from "@/components/story/StoryRoadmapSection";

export const metadata = {
  title: "Story & Journey",
  description:
    "How United Thamizhagam FC started in response to 'no football culture' — our mission, Day-count log, crest reveal, and 150/150 trials milestone.",
};

export default function StoryPage() {
  return (
    <main className="bg-background">
      <SectionTransitionPair
        firstSection={
          <EditorialPageHero
            word="journey"
            description="Born in response to 'no football culture' — our mission, Day-count log, crest reveal, and 150/150 closed trials."
            bullets={[
              "From Day 01 spark to full club mission",
              "Crest reveal & Tamil Nadu roots",
              "150/150 trials closed ahead of Matchday 01",
            ]}
          />
        }
        secondSection={<StoryRoadmapSection />}
      />
    </main>
  );
}
