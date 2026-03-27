export const revalidate = 0; // Disable static rendering

import { supabase } from "../utils/supabase";
import { defaultHtml } from "../utils/defaultHtml";

export default async function Home() {
  const { data, error } = await supabase
    .from("page_data")
    .select("html_content")
    .eq("id", 1)
    .single();

  let htmlContent = defaultHtml;

  if (data && data.html_content) {
    htmlContent = data.html_content;
  }

  return (
    <div dangerouslySetInnerHTML={{ __html: htmlContent }} />
  );
}
