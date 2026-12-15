import { notFound } from "next/navigation";
import { getGroup } from "@/lib/fixtures";
import AskClient from "./AskClient";

export default async function AskPage({ params }: { params: Promise<{ groupId: string }> }) {
  const { groupId } = await params;
  const group = getGroup(groupId);
  if (!group) notFound();

  return <AskClient group={group} />;
}
