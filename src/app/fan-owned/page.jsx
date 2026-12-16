import { EditorialPageHero } from "@/components/layout/EditorialPageHero";
import { SectionTransitionPair } from "@/components/layout/SectionTransition";
import { FanOwnedHub } from "@/components/fan-owned/FanOwnedHub";
import { FAN_OWNED_DATA } from "@/data/fanOwned";

export const metadata = {
  title: "100% Fan-Owned",
  description:
    "Plain-language guide to 100% fan ownership at United Thamizhagam FC, charter safeguards, annual governance cycle, and Year 01 accounts.",
};

export default function FanOwnedPage() {
  const { hero } = FAN_OWNED_DATA;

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
        secondSection={<FanOwnedHub data={FAN_OWNED_DATA} />}
      />
    </main>
  );
}
