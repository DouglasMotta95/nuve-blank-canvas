import { createFileRoute, Link } from "@tanstack/react-router";
import { useBanners, useProducts } from "@/lib/catalog";

export const Route = createFileRoute("/ativos")({
  head: () => ({
    meta: [
      { title: "Ativos & Tecnologia — NUVE Advanced Skincare" },
      {
        name: "description",
        content:
          "PDRN, GHK-Cu, niacinamida e peptídeos: entenda os ativos por trás dos séruns NUVE Advanced Skincare.",
      },
      { property: "og:title", content: "Ativos & Tecnologia — NUVE" },
      { property: "og:description", content: "A ciência por trás de cada fórmula NUVE." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Ativos,
});

function Ativos() {
  const { data: products } = useProducts();
  const { data: banners } = useBanners("science");
  const science = banners?.[0];

  return (
    <div>
      {science && <section aria-label="Ciência e tecnologia NUVE" className="w-full border-b border-border bg-ivory">
        <picture className="block w-full bg-cream/50">
          {science.image_mobile && <source media="(max-width: 639px)" srcSet={science.image_mobile} />}
          <img src={science.image_desktop} alt={science.alt_text ?? science.title ?? "Ciência e tecnologia NUVE"} decoding="async" className="block h-auto w-full object-contain object-center" />
        </picture>
        <div className="mx-auto max-w-5xl px-4 py-9">
          {science.title && <h2 className="font-display text-3xl text-ink">{science.title}</h2>}
          {science.subtitle && <p className="mt-3 text-sm leading-relaxed text-ash">{science.subtitle}</p>}
        </div>
      </section>}
      <div className="mx-auto max-w-5xl px-4 py-14">
      <p className="eyebrow">Ativos & tecnologia</p>
      <h1 className="mt-2 font-display text-4xl leading-tight text-ink md:text-5xl">
        A ciência por trás de cada gota
      </h1>
      <p className="mt-4 max-w-[60ch] text-[15px] leading-relaxed text-ash">
        Trabalhamos com ativos de comprovada performance, em concentrações que equilibram resultado e tolerância
        da pele.
      </p>

      <div className="mt-12 space-y-14">
        {(products ?? []).map((p) => (
          <section key={p.id}>
            <h2 className="font-display text-3xl text-ink">{p.name}</h2>
            <p className="mt-1 text-sm text-ash">{p.tagline}</p>
            <div className="mt-5 grid gap-5 md:grid-cols-3">
              {p.actives.map((a) => (
                <div key={a.name} className="border border-border bg-card p-5">
                  <h3 className="font-display text-xl text-ink">{a.name}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-ash">{a.text}</p>
                </div>
              ))}
            </div>
            <Link
              to="/produto/$slug"
              params={{ slug: p.slug }}
              className="mt-5 inline-block border-b border-clay pb-1 text-[11px] uppercase tracking-[0.2em] text-clay"
            >
              Ver {p.name}
            </Link>
          </section>
        ))}
      </div>
      </div>
    </div>
  );
}
