import { MatchesHub } from "@/components/matches/MatchesHub";
import { MATCHES_PAGE_DATA } from "@/data/matches";

export const metadata = {
  title: "Matches",
  description:
    "United Thamizhagam FC match center — scores, goal scorers, timelines, lineups, team stats, and upcoming DIVUP5 fixtures.",
};

export default function MatchesPage() {
  const { completedMatches, upcomingMatches, pastGame } = MATCHES_PAGE_DATA;

  return (
    <main className="bg-background">
      <MatchesHub
        pastGame={pastGame}
        completedMatches={completedMatches}
        upcomingMatches={upcomingMatches}
      />
    </main>
  );
}
