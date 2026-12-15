import { notFound, redirect } from "next/navigation";
import { getGroup } from "@/lib/fixtures";
import ListenClient from "./ListenClient";

export default async function ListenPage({ params }: { params: Promise<{ groupId: string }> }) {
  const { groupId } = await params;
  const group = getGroup(groupId);
  if (!group) notFound();
  if (group.status !== "scored") redirect(`/groups/${groupId}/score/building`);

  return <ListenClient group={group} />;
}
