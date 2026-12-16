import { FoundingBoardShowcase } from "@/components/founding/FoundingBoardShowcase";
import { EditorialPageHero } from "@/components/layout/EditorialPageHero";
import { SectionTransitionPair } from "@/components/layout/SectionTransition";
import { FOUNDING_TEAM_DATA } from "@/data/foundingTeam";

export const metadata = {
  title: "Founding Team",
  description:
    "Seven confirmed founding leaders steering United Thamizhagam FC alongside technical partner FC Technologies.",
};

export default function FoundingTeamPage() {
  const { hero } = FOUNDING_TEAM_DATA;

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
        secondSection={<FoundingBoardShowcase />}
      />
    </main>
  );
}
