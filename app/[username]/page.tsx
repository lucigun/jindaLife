import { createClient } from "../../utils/supabase/server";
import { defaultStructuredData, StructuredData } from "../../utils/defaultStructuredData";
import ClientLifeMap from "../ClientLifeMap";
import { notFound } from "next/navigation";

export const revalidate = 0;

export default async function UserProfilePage({ params }: { params: any }) {
  const resolvedParams = await Promise.resolve(params);
  const supabase = await createClient();

  const { data, error } = await supabase
    .from("structured_content")
    .select("data")
    .eq("username", resolvedParams.username)
    .maybeSingle();

  if (error || !data) {
    console.error(`[UserProfilePage] DB Fetch Failed for username=${resolvedParams.username}:`, error);
    return notFound();
  }

  const siteData: StructuredData = data.data as StructuredData || defaultStructuredData;

  return <ClientLifeMap siteData={siteData} />;
}
