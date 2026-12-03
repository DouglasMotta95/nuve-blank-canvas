import { createServerFn } from "@tanstack/react-start";
import { createClient } from "@supabase/supabase-js";
import type { Database } from "@/integrations/supabase/types";
import type { Banner } from "@/lib/catalog";

export const getPublicBanners = createServerFn({ method: "GET" }).handler(async (): Promise<Banner[]> => {
  const url = process.env["SUPABASE_URL"];
  const key = process.env["SUPABASE_PUBLISHABLE_KEY"];
  if (!url || !key) throw new Error("Não foi possível carregar o banner.");
  const client = createClient<Database>(url, key, {
    auth: { persistSession: false, autoRefreshToken: false },
    global: { fetch: (input, init) => {
      const headers = new Headers(init?.headers);
      if (key.startsWith("sb_") && headers.get("Authorization") === `Bearer ${key}`) headers.delete("Authorization");
      headers.set("apikey", key);
      return fetch(input, { ...init, headers });
    } },
  });
  const { data, error } = await client.from("banners")
    .select("id,title,subtitle,cta_label,cta_link,image_desktop,image_mobile,image_fit,sort_order,active,placement,alt_text")
    .eq("active", true).order("sort_order");
  if (error) throw error;
  return data ?? [];
});