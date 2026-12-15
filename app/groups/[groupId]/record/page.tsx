import { notFound } from "next/navigation";
import { getGroup } from "@/lib/fixtures";
import RecordClient from "./RecordClient";

export default async function RecordPage({ params }: { params: Promise<{ groupId: string }> }) {
  const { groupId } = await params;
  const group = getGroup(groupId);
  if (!group) notFound();

  return <RecordClient group={group} />;
}
