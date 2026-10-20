import prisma from "@/lib/prisma";
import LegoLeaderboardClient from "./LegoLeaderboardClient";

export const metadata = {
  title: "Leaderboard | E-Cell SVNIT",
  description: "Live standings for the Lego Startup.",
};

export const dynamic = "force-dynamic";

export default async function LegoLeaderboardPage() {
  const entries = await prisma.leaderboardEntry.findMany({
    orderBy: [
      { event: "asc" },
      { points: "desc" },
      { teamName: "asc" },
    ],
  });

  const events = Object.entries(
    entries.reduce((grouped, entry) => {
      grouped[entry.event] ||= [];
      if (grouped[entry.event].length < 10) {
        grouped[entry.event].push({
          rank: grouped[entry.event].length + 1,
          teamName: entry.teamName,
          points: entry.points,
        });
      }
      return grouped;
    }, Object.create(null)),
  ).map(([key, teams]) => ({ key, teams }));

  return <LegoLeaderboardClient events={events} />;
}
