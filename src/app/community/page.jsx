import { CommunityVotingBoard } from "@/components/community/CommunityVotingBoard";
import { EditorialPageHero } from "@/components/layout/EditorialPageHero";
import { SectionTransitionPair } from "@/components/layout/SectionTransition";
import { COMMUNITY_VOTING_DATA } from "@/data/community";

export const metadata = {
  title: "Community Routine",
  description:
    "Four open supporter suggestion polls, proposal workflow, and secret-ballot governance access for United Thamizhagam FC.",
};

export default function CommunityPage() {
  const { hero } = COMMUNITY_VOTING_DATA;

  return (
    <main className="bg-background">
      <SectionTransitionPair
        firstSection={
          <EditorialPageHero
            word={hero.word}
            description={hero.description}
            bullets={hero.bullets}
          />
        }
        secondSection={<CommunityVotingBoard />}
      />
    </main>
  );
}
