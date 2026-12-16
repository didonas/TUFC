import { notFound } from "next/navigation";
import { PlayerProfileView } from "@/components/squad/PlayerProfileView";
import { getAllSquadPlayers, getSquadPlayerById, getSquadPlayerContext } from "@/data/clubPages";

export const dynamicParams = false;

export function generateStaticParams() {
  return getAllSquadPlayers().map((player) => ({
    slug: player.id,
  }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const player = getSquadPlayerById(slug);

  if (!player) {
    return {
      title: "Player Not Found",
    };
  }

  const plainNumber = String(player.number ?? "").replace(/^#/, "");

  return {
    title: `${player.fullName} (#${plainNumber})`,
    description: `${player.fullName} — ${player.tier} ${player.role}. ${player.quote}`,
  };
}

export default async function SquadPlayerPage({ params }) {
  const { slug } = await params;
  const context = getSquadPlayerContext(slug);

  if (!context?.player) {
    notFound();
  }

  const { player, prevPlayer, nextPlayer } = context;

  return (
    <PlayerProfileView
      key={player.id}
      player={player}
      prevPlayer={prevPlayer ? { id: prevPlayer.id, fullName: prevPlayer.fullName } : null}
      nextPlayer={nextPlayer ? { id: nextPlayer.id, fullName: nextPlayer.fullName } : null}
    />
  );
}
