import { createFileRoute, Link, useRouter } from "@tanstack/react-router";
import { useProducts, useReviews, useSetting } from "@/lib/catalog";
import { ProductCard } from "@/components/site/ProductCard";
import { HomeKitsSection } from "@/components/site/HomeKitsSection";
import { queryOptions, useSuspenseQuery } from "@tanstack/react-query";
import { getPublicBanners } from "@/lib/public-banners.functions";
import { Button } from "@/components/ui/button";

type HomeContent = {
  hero_eyebrow?: string;
  hero_title?: string;
  hero_subtitle?: string;
  hero_primary_label?: string;
  hero_secondary_label?: string;
  products_eyebrow?: string;
  products_title?: string;
  products_subtitle?: string;
  show_products?: boolean;
  reviews_eyebrow?: string;
  reviews_title?: string;
};

const homeBannersQuery = queryOptions({
  queryKey: ["home-banners"],
  queryFn: () => getPublicBanners(),
  staleTime: 0,
});

function HomeError() {
  const router = useRouter();
  return <div role="alert" className="px-4 py-16 text-center"><p className="text-ash">Não foi possível carregar a página.</p><Button onClick={() => void router.invalidate()} className="mt-4">Tentar novamente</Button></div>;
}

export const Route = createFileRoute("/")({
  loader: ({ context }) => context.queryClient.fetchQuery(homeBannersQuery),
  errorComponent: HomeError,
  notFoundComponent: () => <p className="px-4 py-16 text-center">Página não encontrada.</p>,
  head: () => ({
    meta: [
      { title: "NUVE Advance Skincare — Tecnologia, ativos e autocuidado" },
      { name: "description", content: "Conheça os séruns NUVE. Skincare sofisticado, formulações desenvolvidas no Japão e 10% OFF levando 2 ou mais unidades elegíveis." },
      { property: "og:title", content: "NUVE Advance Skincare" },
      { property: "og:description", content: "Tecnologia Japonesa. Ativos selecionados. Skincare para a vida real." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Home,
});

function Home() {
  const { data: banners } = useSuspenseQuery({ ...homeBannersQuery, initialData: Route.useLoaderData() });
  const { data: reviews } = useReviews();
  const { data: products } = useProducts();
  const { data: home } = useSetting<HomeContent>("home_content");

  const principal = (banners ?? []).find((banner) => banner.placement === "hero");
  const about = (banners ?? []).find((banner) => banner.placement === "about");

  return (
    <div className="overflow-x-hidden">
      <section aria-label="Banner principal NUVE" className="w-full bg-cream">
        <h1 className="sr-only">NUVE Advanced Skincare</h1>
        {principal && <img
          src={principal.image_desktop}
          alt={principal?.alt_text ?? "NUVE Advanced Skincare — Sua melhor versão"}
          fetchPriority="high"
          decoding="async"
          className="block h-auto w-full"
        />}
        <div className="flex justify-center px-4 py-4">
          <Button asChild className="min-h-12 w-full rounded-none bg-clay px-8 text-[11px] uppercase tracking-[0.22em] text-ivory hover:bg-clay/90 sm:w-auto">
            <Link to="/loja">Conheça a NUVE →</Link>
          </Button>
        </div>
      </section>

      {home?.show_products !== false && (
        <section id="produtos" aria-labelledby="produtos-title" className="scroll-mt-24 border-t border-border bg-ivory">
          <div className="mx-auto max-w-[1400px] px-4 py-12 sm:px-6 sm:py-14 lg:px-6">
            <div className="text-center">
              <p className="eyebrow">{home?.products_eyebrow ?? "A linha"}</p>
              <h2 id="produtos-title" className="mt-2 font-display text-4xl text-ink md:text-5xl">{home?.products_title ?? "Conheça nossos produtos"}</h2>
              <p className="mx-auto mt-3 max-w-[58ch] text-sm leading-relaxed text-ash">{home?.products_subtitle ?? "Escolha a fórmula que mais combina com sua rotina ou combine dois produtos e receba 10% OFF automático quando elegível."}</p>
            </div>
            <div className="mt-8 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
              {(products ?? []).map((product) => <ProductCard key={product.id} product={product} compact />)}
            </div>
            <div className="mt-8 flex flex-col items-center justify-between gap-4 border-y border-border py-5 text-center sm:flex-row sm:text-left">
              <p className="font-display text-2xl text-ink">Encontre o cuidado ideal para sua rotina.</p>
              <Link to="/loja" className="inline-flex min-h-12 shrink-0 items-center justify-center bg-clay px-7 text-[11px] uppercase tracking-[0.2em] text-ivory">
                Comprar na loja
              </Link>
            </div>
          </div>
        </section>
      )}

      {(reviews?.length ?? 0) > 0 && (
        <section id="depoimentos" aria-labelledby="depoimentos-title" className="mx-auto max-w-6xl px-4 py-14 sm:px-6 md:py-16">
          <div className="text-center"><p className="eyebrow">{home?.reviews_eyebrow ?? "Experiências NUVE"}</p><h2 id="depoimentos-title" className="mt-2 font-display text-4xl text-ink">{home?.reviews_title ?? "O que nossas clientes contam"}</h2></div>
          <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-3">{(reviews ?? []).slice(0, 3).map((review) => <figure key={review.id} className="border border-border bg-card p-6"><div className="text-clay" aria-label={`${review.rating} de 5 estrelas`}>{"★".repeat(review.rating)}</div><blockquote className="mt-3 text-sm leading-relaxed text-ash">“{review.comment}”</blockquote><figcaption className="mt-4 text-[11px] uppercase tracking-[0.18em] text-ink">{review.author_name}</figcaption></figure>)}</div>
        </section>
      )}

      <HomeKitsSection />

      {about && (
        <section id="a-marca-nuve" aria-labelledby="marca-title" className="border-t border-border bg-blush/35">
          <picture className="block w-full bg-cream/50">
            {about.image_mobile && <source media="(max-width: 639px)" srcSet={about.image_mobile} />}
            <img src={about.image_desktop} alt={about.alt_text ?? about.title ?? "A marca NUVE"} loading="lazy" decoding="async" className="block h-auto w-full object-contain object-center" />
          </picture>
          <div className="mx-auto max-w-6xl px-5 py-9 sm:px-8 sm:py-10">
            <p className="eyebrow">A marca NUVE</p>
            <h2 id="marca-title" className="mt-3 max-w-[18ch] font-display text-3xl leading-tight text-ink md:text-4xl">{about.title ?? "A marca NUVE"}</h2>
            {about.subtitle && <p className="mt-3 max-w-[52ch] text-sm leading-relaxed text-ash">{about.subtitle}</p>}
            <a href={about.cta_link || "/sobre"} className="mt-5 inline-block border-b border-clay pb-1 text-[11px] uppercase tracking-[0.2em] text-clay">{about.cta_label ?? "Conheça a NUVE"}</a>
          </div>
        </section>
      )}

    </div>
  );
}
