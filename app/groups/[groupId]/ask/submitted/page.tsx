import { notFound } from "next/navigation";
import { getGroup } from "@/lib/fixtures";
import SubmittedClient from "./SubmittedClient";

export default async function SubmittedPage({
  params,
  searchParams,
}: {
  params: Promise<{ groupId: string }>;
  searchParams: Promise<{ q?: string }>;
}) {
  const { groupId } = await params;
  const { q } = await searchParams;
  const group = getGroup(groupId);
  if (!group) notFound();

  return <SubmittedClient group={group} question={q ?? "Your question"} />;
}
