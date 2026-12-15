import { notFound, redirect } from "next/navigation";
import { getGroup } from "@/lib/fixtures";
import ScoreHistoryClient from "./ScoreHistoryClient";

export default async function ScoreHistoryPage({
  params,
}: {
  params: Promise<{ groupId: string }>;
}) {
  const { groupId } = await params;
  const group = getGroup(groupId);
  if (!group) notFound();
  if (group.status !== "scored") redirect(`/groups/${groupId}/score/building`);

  return <ScoreHistoryClient group={group} />;
}
