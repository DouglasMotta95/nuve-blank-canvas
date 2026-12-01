import { Link } from "@tanstack/react-router";
import { toast } from "sonner";
import { useKits, useProducts, coverOf, priceOf } from "@/lib/catalog";
import { useCart } from "@/lib/cart";
import { brl } from "@/lib/format";

export function HomeKitsSection() {
  const { data: kits } = useKits();
  const { data: products } = useProducts();
  const cart = useCart();

  function addKit(slugs: string[]) {
    let added = 0;
    for (const slug of slugs) {
      const product = (products ?? []).find((item) => item.slug === slug);
      if (!product) continue;
      cart.add({
        product_id: product.id,
        slug: product.slug,
        sku: product.sku,
        name: product.name,
        unit_price_cents: priceOf(product),
        image: coverOf(product)?.url ?? null,
      });
      added += 1;
    }
    if (added > 0) {
      toast.success("Kit adicionado à sacola. O desconto vigente será aplicado automaticamente quando elegível.");
    }
  }

  if (!kits?.length) return null;

  return (
    <section id="kits" aria-labelledby="kits-title" className="border-t border-border bg-cream/60">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-14 lg:px-4">
        <div className="text-center">
          <p className="eyebrow">Kits e combinações</p>
          <h2 id="kits-title" className="mt-2 font-display text-4xl text-ink">Escolha seu ritual NUVE</h2>
        </div>

        <div className="mt-8 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {kits.map((kit) => {
            const slugs: string[] = Array.isArray(kit.product_slugs)
              ? kit.product_slugs.filter((slug): slug is string => typeof slug === "string")
              : [];
            const total = slugs.reduce<number>((sum, slug) => {
              const product = (products ?? []).find((item) => item.slug === slug);
              return sum + (product ? priceOf(product) : 0);
            }, 0);
            const percent = Number(kit.percent_off ?? 10);
            const displayTotal = slugs.length >= 2
              ? Math.round(total * (1 - Math.max(0, Math.min(percent, 100)) / 100))
              : total;

            return (
              <article key={kit.id} className="flex min-w-0 flex-col border border-border bg-card">
                {kit.image && (
                  <div className="flex min-h-[220px] items-center justify-center bg-cream p-3">
                    <img
                      src={kit.image}
                      alt={kit.name}
                      loading="lazy"
                      decoding="async"
                      sizes="(max-width: 639px) 100vw, (max-width: 1279px) 50vw, 25vw"
                      className="max-h-[240px] max-w-full object-contain"
                    />
                  </div>
                )}
                <div className="flex flex-1 flex-col p-5">
                  <h3 className="font-display text-2xl leading-tight text-ink">{kit.name}</h3>
                  <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-ash">{kit.description}</p>
                  <div className="mt-4 flex-1" />
                  {displayTotal < total && <p className="text-xs text-ash line-through">{brl(total)}</p>}
                  <p className="font-display text-2xl text-ink">{brl(displayTotal)}</p>
                  {percent > 0 && <p className="mt-1 text-[10px] uppercase tracking-[0.14em] text-clay">{percent}% OFF no kit cadastrado</p>}
                  <button
                    type="button"
                    disabled={!products || slugs.length === 0}
                    onClick={() => addKit(slugs)}
                    className="mt-5 min-h-12 bg-ink px-4 py-3 text-[11px] uppercase tracking-[0.18em] text-ivory disabled:opacity-50"
                  >
                    Adicionar kit
                  </button>
                </div>
              </article>
            );
          })}
        </div>

        <div className="mt-7 text-center">
          <Link to="/kits" className="inline-block border-b border-clay pb-1 text-[11px] uppercase tracking-[0.2em] text-clay">
            Ver todos os kits e combinações
          </Link>
        </div>
      </div>
    </section>
  );
}
