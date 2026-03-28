export const revalidate = 0;
export const dynamic = 'force-dynamic';
export const fetchCache = 'force-no-store';

import { supabase } from "../utils/supabase";
import { defaultStructuredData, StructuredData } from "../utils/defaultStructuredData";
import ClientLifeMap from "./ClientLifeMap";

export default async function Page2() {
  const { data, error } = await supabase
    .from("structured_content")
    .select("data")
    .eq("id", 1)
    .single();

  let siteData: StructuredData = defaultStructuredData;

  // Supabase에 저장된 JSON 데이터가 있다면 덮어쓰기
  if (data && data.data) {
    siteData = data.data as StructuredData;
  }

  return <ClientLifeMap siteData={siteData} />;
}

