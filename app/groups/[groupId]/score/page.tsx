import { notFound, redirect } from "next/navigation";
import { getGroup } from "@/lib/fixtures";
import ScoreResultsClient from "./ScoreResultsClient";

export default async function ScoreResultsPage({
  params,
}: {
  params: Promise<{ groupId: string }>;
}) {
  const { groupId } = await params;
  const group = getGroup(groupId);
  if (!group) notFound();
  if (group.status !== "scored") redirect(`/groups/${groupId}/score/building`);

  return <ScoreResultsClient group={group} />;
}
