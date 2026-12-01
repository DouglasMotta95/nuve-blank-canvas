DROP POLICY IF EXISTS "auth read kits" ON public.kits;
CREATE POLICY "auth read kits"
ON public.kits
FOR SELECT
TO authenticated
USING (active);

DROP POLICY IF EXISTS "auth read promotions" ON public.promotions;
CREATE POLICY "auth read promotions"
ON public.promotions
FOR SELECT
TO authenticated
USING (active);

DROP POLICY IF EXISTS "auth read banners" ON public.banners;
CREATE POLICY "auth read banners"
ON public.banners
FOR SELECT
TO authenticated
USING (active);

DROP POLICY IF EXISTS "auth read product images" ON public.product_images;
CREATE POLICY "auth read product images"
ON public.product_images
FOR SELECT
TO authenticated
USING (
  active
  AND EXISTS (
    SELECT 1
    FROM public.products AS p
    WHERE p.id = product_images.product_id
      AND p.active
  )
);

DROP POLICY IF EXISTS "public read product images" ON public.product_images;
CREATE POLICY "public read product images"
ON public.product_images
FOR SELECT
TO anon
USING (
  active
  AND EXISTS (
    SELECT 1
    FROM public.products AS p
    WHERE p.id = product_images.product_id
      AND p.active
  )
);