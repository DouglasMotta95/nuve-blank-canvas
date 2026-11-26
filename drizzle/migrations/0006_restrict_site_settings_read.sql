DROP POLICY IF EXISTS "auth read settings" ON public.site_settings;
DROP POLICY IF EXISTS "public read settings" ON public.site_settings;
CREATE POLICY "public read storefront settings" ON public.site_settings FOR SELECT TO anon, authenticated
USING (key = ANY (ARRAY['announcement','social','shipping','whatsapp','social_proof','home_content']));